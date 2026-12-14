import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function createApiRouter(): express.Router {
  const router = express.Router();

  router.get('/providers/status', (_req, res) => {
    const configured = Boolean(getGeminiClient());
    res.json({
      configured,
      translation: configured ? 'server-gemini' : 'unconfigured',
      grammar: configured ? 'server-gemini' : 'local-rules',
      rewrite: configured ? 'server-gemini' : 'local-rules',
      detection: configured ? 'server-gemini' : 'local-script',
      dictionary: 'dictionary-api-with-local-dataset',
    });
  });

  router.post('/translate', async (req, res) => {
    try {
      const { text, sourceLang = 'auto', targetLang } = req.body ?? {};
      if (typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Please enter text to translate.', code: 'EMPTY_INPUT' });
        return;
      }
      if (text.length > 5000) {
        res.status(400).json({ error: 'Text exceeds the 5,000 character limit.', code: 'INPUT_TOO_LONG' });
        return;
      }
      if (typeof targetLang !== 'string' || !targetLang.trim()) {
        res.status(400).json({ error: 'Please select a target language.', code: 'MISSING_TARGET' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'No external translation provider is currently configured on the server. Configure GEMINI_API_KEY in your server environment to enable live translation.',
          code: 'PROVIDER_UNCONFIGURED',
        });
        return;
      }

      const sourceInstruction =
        sourceLang === 'auto'
          ? 'Auto-detect the source language of the input text.'
          : `The source language is ${sourceLang}.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `${sourceInstruction} Translate the following text accurately and naturally into ${targetLang}. Preserve formatting, paragraph breaks, and punctuation.\n\nText:\n${text}`,
        config: {
          systemInstruction:
            'You are a precise professional translator. Return structured JSON with the exact translated text, detected source language name, and optional transliteration when translating into or from non-Latin scripts such as Hindi (Devanagari). Never add commentary outside the JSON fields.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              translatedText: {
                type: Type.STRING,
                description: 'The accurate translation in the target language.',
              },
              detectedSourceLanguage: {
                type: Type.STRING,
                description: 'The detected or confirmed source language name in English.',
              },
              transliteration: {
                type: Type.STRING,
                description:
                  'Optional phonetic Roman transliteration when target is a non-Latin script like Hindi, Arabic, Japanese, etc. Empty string if not applicable.',
              },
            },
            required: ['translatedText', 'detectedSourceLanguage'],
          },
        },
      });

      const raw = (response.text ?? '').trim();
      const parsed = JSON.parse(raw);
      res.json({
        translatedText: parsed.translatedText ?? '',
        detectedSourceLanguage: parsed.detectedSourceLanguage ?? sourceLang,
        transliteration: parsed.transliteration || '',
        provider: 'RajLanguageBox Server Translation API',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Translation request failed.';
      res.status(502).json({
        error: `Translation provider error: ${message}`,
        code: 'PROVIDER_ERROR',
      });
    }
  });

  router.post('/detect-language', async (req, res) => {
    try {
      const { text } = req.body ?? {};
      if (typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Please enter text to detect its language.', code: 'EMPTY_INPUT' });
        return;
      }
      if (text.length > 4000) {
        res.status(400).json({ error: 'Text exceeds the 4,000 character limit.', code: 'INPUT_TOO_LONG' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Server language detection API is not configured.',
          code: 'PROVIDER_UNCONFIGURED',
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Identify the primary language, ISO 639-1 code, writing script, and confidence level (high, medium, or low) for the following text:\n\n${text}`,
        config: {
          systemInstruction:
            'You are a computational linguistics language identifier. Identify the language accurately and honestly. If text is ambiguous or mixed, note that clearly in notes.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              language: { type: Type.STRING },
              nativeName: { type: Type.STRING },
              isoCode: { type: Type.STRING },
              script: { type: Type.STRING },
              confidenceLabel: { type: Type.STRING, description: 'High, Medium, or Low' },
              notes: { type: Type.STRING },
            },
            required: ['language', 'isoCode', 'script', 'confidenceLabel'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        ...parsed,
        provider: 'RajLanguageBox Server Language Detector',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Detection request failed.';
      res.status(502).json({ error: `Detection error: ${message}`, code: 'PROVIDER_ERROR' });
    }
  });

  router.post('/grammar-check', async (req, res) => {
    try {
      const { text } = req.body ?? {};
      if (typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Please enter English text to check.', code: 'EMPTY_INPUT' });
        return;
      }
      if (text.length > 5000) {
        res.status(400).json({ error: 'Text exceeds the 5,000 character limit.', code: 'INPUT_TOO_LONG' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Server grammar API is not configured.',
          code: 'PROVIDER_UNCONFIGURED',
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Check the following English text for grammar, spelling, and punctuation errors. Return the full corrected text and a list of individual issues found.\n\nText:\n${text}`,
        config: {
          systemInstruction:
            'You are a careful English copy editor. Only flag genuine grammar, spelling, or punctuation errors. Keep the author tone and meaning intact. If there are no issues, return the original text unchanged and an empty issues array.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              correctedText: { type: Type.STRING },
              issues: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING },
                    suggestion: { type: Type.STRING },
                    type: {
                      type: Type.STRING,
                      description: 'grammar, spelling, punctuation, or clarity',
                    },
                    explanation: { type: Type.STRING },
                  },
                  required: ['original', 'suggestion', 'type', 'explanation'],
                },
              },
            },
            required: ['correctedText', 'issues'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        correctedText: parsed.correctedText ?? text,
        issues: Array.isArray(parsed.issues) ? parsed.issues : [],
        mode: 'server-api',
        provider: 'RajLanguageBox Server Grammar Engine',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Grammar check failed.';
      res.status(502).json({ error: `Grammar provider error: ${message}`, code: 'PROVIDER_ERROR' });
    }
  });

  router.post('/rewrite', async (req, res) => {
    try {
      const { text, style = 'clear', mode = 'sentence' } = req.body ?? {};
      if (typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Please enter text to rewrite.', code: 'EMPTY_INPUT' });
        return;
      }
      if (text.length > 5000) {
        res.status(400).json({ error: 'Text exceeds the 5,000 character limit.', code: 'INPUT_TOO_LONG' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Server rewrite API is not configured.',
          code: 'PROVIDER_UNCONFIGURED',
        });
        return;
      }

      const prompt =
        mode === 'sentence'
          ? `Rewrite the following sentence in a "${style}" style. Provide 3 distinct, natural, accurate variations that preserve the original meaning:\n\n${text}`
          : `Paraphrase the following passage in a "${style}" style. Preserve all factual meaning while improving wording and sentence flow. Provide 1 polished primary paraphrase and 1 alternative version:\n\n${text}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a skilled English editor. Produce clear, natural rewrites matching the requested style without inventing facts.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              primary: { type: Type.STRING },
              alternatives: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['primary', 'alternatives'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        primary: parsed.primary ?? '',
        alternatives: Array.isArray(parsed.alternatives) ? parsed.alternatives : [],
        mode: 'server-api',
        provider: 'RajLanguageBox Server Writing Engine',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Rewrite failed.';
      res.status(502).json({ error: `Rewrite provider error: ${message}`, code: 'PROVIDER_ERROR' });
    }
  });

  router.get('/dictionary/:word', async (req, res) => {
    const word = String(req.params.word || '').trim().toLowerCase();
    if (!word || !/^[a-zA-Z\-'\s]{1,48}$/.test(word)) {
      res.status(400).json({ error: 'Please enter a valid English word.' });
      return;
    }

    try {
      const [dictResp, synResp, antResp] = await Promise.allSettled([
        fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`),
        fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(word)}&max=24`),
        fetch(`https://api.datamuse.com/words?rel_ant=${encodeURIComponent(word)}&max=20`),
      ]);

      let dictData: unknown = null;
      if (dictResp.status === 'fulfilled' && dictResp.value.ok) {
        dictData = await dictResp.value.json();
      }

      let synonyms: string[] = [];
      if (synResp.status === 'fulfilled' && synResp.value.ok) {
        const list = (await synResp.value.json()) as Array<{ word?: string }>;
        synonyms = list.map((item) => item.word || '').filter(Boolean);
      }

      let antonyms: string[] = [];
      if (antResp.status === 'fulfilled' && antResp.value.ok) {
        const list = (await antResp.value.json()) as Array<{ word?: string }>;
        antonyms = list.map((item) => item.word || '').filter(Boolean);
      }

      if (!dictData && synonyms.length === 0 && antonyms.length === 0) {
        res.status(404).json({ error: `No dictionary entry found for "${word}".`, code: 'NOT_FOUND' });
        return;
      }

      res.json({
        word,
        entries: dictData,
        datamuseSynonyms: synonyms,
        datamuseAntonyms: antonyms,
        source: 'Free Dictionary API & Datamuse',
      });
    } catch {
      res.status(503).json({
        error: 'External dictionary service is temporarily unreachable.',
        code: 'UPSTREAM_UNAVAILABLE',
      });
    }
  });

  return router;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '1mb' }));

  app.use('/api', createApiRouter());

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`RajLanguageBox server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
