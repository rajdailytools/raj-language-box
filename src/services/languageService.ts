import { CURATED_DICTIONARY, DictionaryEntry } from '../data/dictionaryData';

export interface ProviderStatus {
  configured: boolean;
  translation: 'server-gemini' | 'unconfigured';
  grammar: 'server-gemini' | 'local-rules';
  rewrite: 'server-gemini' | 'local-rules';
  detection: 'server-gemini' | 'local-script';
  dictionary: string;
}

export interface TranslationResult {
  translatedText: string;
  detectedSourceLanguage: string;
  transliteration?: string;
  provider: string;
}

export interface DetectionResult {
  language: string;
  nativeName?: string;
  isoCode: string;
  script: string;
  confidenceLabel?: string;
  notes?: string;
  provider: string;
  isLocalFallback: boolean;
}

export interface GrammarIssue {
  original: string;
  suggestion: string;
  type: 'grammar' | 'spelling' | 'punctuation' | 'clarity';
  explanation: string;
}

export interface GrammarResult {
  correctedText: string;
  issues: GrammarIssue[];
  mode: 'server-api' | 'local-rules';
  provider: string;
}

export interface RewriteResult {
  primary: string;
  alternatives: string[];
  mode: 'server-api' | 'local-rules';
  provider: string;
}

export interface DictionaryLookupResult {
  entry: DictionaryEntry;
  source: string;
}

export async function fetchProviderStatus(): Promise<ProviderStatus> {
  try {
    const res = await fetch('/api/providers/status');
    if (!res.ok) throw new Error('Status unavailable');
    return (await res.json()) as ProviderStatus;
  } catch {
    return {
      configured: false,
      translation: 'unconfigured',
      grammar: 'local-rules',
      rewrite: 'local-rules',
      detection: 'local-script',
      dictionary: 'dictionary-api-with-local-dataset',
    };
  }
}

export async function translateText(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<TranslationResult> {
  const res = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, sourceLang, targetLang }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data.error ||
        'Translation service is currently unavailable. Please configure a backend translation provider.'
    );
  }
  return data as TranslationResult;
}

// Local Unicode Script & Common Stopword Detector (Honest local fallback)
export function detectLanguageLocally(input: string): DetectionResult {
  const text = input.trim();
  const scripts: Array<{ regex: RegExp; language: string; nativeName: string; isoCode: string; script: string }> = [
    { regex: /[\u0900-\u097F]/g, language: 'Hindi (or Devanagari-script language)', nativeName: 'हिन्दी', isoCode: 'hi', script: 'Devanagari' },
    { regex: /[\u0980-\u09FF]/g, language: 'Bengali / Assamese', nativeName: 'বাংলা', isoCode: 'bn', script: 'Bengali' },
    { regex: /[\u0B80-\u0BFF]/g, language: 'Tamil', nativeName: 'தமிழ்', isoCode: 'ta', script: 'Tamil' },
    { regex: /[\u0C00-\u0C7F]/g, language: 'Telugu', nativeName: 'తెలుగు', isoCode: 'te', script: 'Telugu' },
    { regex: /[\u0A80-\u0AFF]/g, language: 'Gujarati', nativeName: 'ગુજરાતી', isoCode: 'gu', script: 'Gujarati' },
    { regex: /[\u0A00-\u0A7F]/g, language: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', isoCode: 'pa', script: 'Gurmukhi' },
    { regex: /[\u0600-\u06FF]/g, language: 'Arabic / Urdu / Persian', nativeName: 'العربية / اردو', isoCode: 'ar', script: 'Arabic' },
    { regex: /[\u3040-\u309F\u30A0-\u30FF]/g, language: 'Japanese', nativeName: '日本語', isoCode: 'ja', script: 'Hiragana / Katakana' },
    { regex: /[\uAC00-\uD7AF]/g, language: 'Korean', nativeName: '한국어', isoCode: 'ko', script: 'Hangul' },
    { regex: /[\u4E00-\u9FFF]/g, language: 'Chinese', nativeName: '中文', isoCode: 'zh', script: 'Han (CJK)' },
    { regex: /[\u0400-\u04FF]/g, language: 'Russian (or Cyrillic-script language)', nativeName: 'Русский', isoCode: 'ru', script: 'Cyrillic' },
    { regex: /[\u0370-\u03FF]/g, language: 'Greek', nativeName: 'Ελληνικά', isoCode: 'el', script: 'Greek' },
  ];

  let bestScript: { matchCount: number; item: (typeof scripts)[number] } | null = null;
  for (const item of scripts) {
    const matches = text.match(item.regex);
    if (matches && matches.length > (bestScript?.matchCount ?? 0)) {
      bestScript = { matchCount: matches.length, item };
    }
  }

  if (bestScript && bestScript.matchCount >= 2) {
    return {
      language: bestScript.item.language,
      nativeName: bestScript.item.nativeName,
      isoCode: bestScript.item.isoCode,
      script: bestScript.item.script,
      notes: 'Identified via Unicode script analysis in local offline mode.',
      provider: 'Local Script & Stopword Detector',
      isLocalFallback: true,
    };
  }

  // Latin script stopword matching
  const words = text.toLowerCase().match(/[a-zà-ÿ]+/gi) || [];
  const profiles: Array<{ language: string; nativeName: string; isoCode: string; markers: string[] }> = [
    { language: 'English', nativeName: 'English', isoCode: 'en', markers: ['the', 'and', 'is', 'are', 'to', 'of', 'in', 'that', 'have', 'for', 'with', 'this', 'you', 'not', 'from', 'they', 'we'] },
    { language: 'Spanish', nativeName: 'Español', isoCode: 'es', markers: ['el', 'la', 'de', 'que', 'y', 'en', 'los', 'las', 'por', 'con', 'para', 'una', 'como', 'pero', 'más', 'hola', 'gracias'] },
    { language: 'French', nativeName: 'Français', isoCode: 'fr', markers: ['le', 'la', 'les', 'de', 'des', 'et', 'est', 'dans', 'pour', 'une', 'que', 'qui', 'avec', 'sur', 'pas', 'bonjour', 'merci'] },
    { language: 'German', nativeName: 'Deutsch', isoCode: 'de', markers: ['der', 'die', 'das', 'und', 'ist', 'in', 'zu', 'den', 'nicht', 'mit', 'auf', 'für', 'ein', 'eine', 'ich', 'sie', 'danke'] },
    { language: 'Portuguese', nativeName: 'Português', isoCode: 'pt', markers: ['o', 'a', 'os', 'as', 'de', 'do', 'da', 'que', 'em', 'para', 'com', 'não', 'uma', 'por', 'mais', 'olá', 'obrigado'] },
    { language: 'Italian', nativeName: 'Italiano', isoCode: 'it', markers: ['il', 'lo', 'la', 'di', 'che', 'e', 'in', 'un', 'una', 'per', 'con', 'non', 'sono', 'come', 'ciao', 'grazie'] },
    { language: 'Hindi (Romanized / Hinglish)', nativeName: 'हिंग्लिश', isoCode: 'hi-Latn', markers: ['hai', 'hain', 'kya', 'mein', 'aap', 'kaise', 'nahi', 'aur', 'tum', 'hum', 'namaste', 'dhanyavaad', 'bahut', 'accha'] },
  ];

  let topLang = profiles[0];
  let topScore = 0;
  for (const prof of profiles) {
    let score = 0;
    for (const w of words) {
      if (prof.markers.includes(w)) score++;
    }
    if (score > topScore) {
      topScore = score;
      topLang = prof;
    }
  }

  if (topScore === 0) {
    return {
      language: 'Unable to determine with certainty',
      isoCode: 'und',
      script: 'Latin / Mixed',
      notes: 'Enter a longer sentence (at least 4–5 words) for more accurate local detection.',
      provider: 'Local Script & Stopword Detector',
      isLocalFallback: true,
    };
  }

  return {
    language: topLang.language,
    nativeName: topLang.nativeName,
    isoCode: topLang.isoCode,
    script: 'Latin',
    notes: 'Detected locally using common vocabulary frequency. Confidence percentages are omitted in local heuristic mode.',
    provider: 'Local Script & Stopword Detector',
    isLocalFallback: true,
  };
}

export async function detectLanguage(text: string): Promise<DetectionResult> {
  try {
    const res = await fetch('/api/detect-language', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (res.ok) {
      const data = await res.json();
      return {
        ...data,
        isLocalFallback: false,
      };
    }
  } catch {
    // Fall back to local detector transparently
  }
  return detectLanguageLocally(text);
}

// Local rule-based English grammar & spelling checker (clearly labeled when used)
const COMMON_MISSPELLINGS: Record<string, string> = {
  teh: 'the',
  recieve: 'receive',
  beleive: 'believe',
  definately: 'definitely',
  seperate: 'separate',
  occured: 'occurred',
  untill: 'until',
  wich: 'which',
  becuase: 'because',
  beacuse: 'because',
  freind: 'friend',
  goverment: 'government',
  enviroment: 'environment',
  langauge: 'language',
  grammer: 'grammar',
  vocabualry: 'vocabulary',
  acheive: 'achieve',
  accomodate: 'accommodate',
  wierd: 'weird',
  thier: 'their',
  tommorow: 'tomorrow',
  neccessary: 'necessary',
  sucessful: 'successful',
  writting: 'writing',
  alot: 'a lot',
  dont: "don't",
  cant: "can't",
  wont: "won't",
  didnt: "didn't",
  doesnt: "doesn't",
  isnt: "isn't",
  wasnt: "wasn't",
  havent: "haven't",
  im: "I'm",
  ive: "I've",
};

export function runLocalGrammarCheck(input: string): GrammarResult {
  const issues: GrammarIssue[] = [];
  let corrected = input;

  // 1. Multiple spaces
  if (/ {2,}/.test(corrected)) {
    issues.push({
      original: 'Multiple consecutive spaces',
      suggestion: 'Single space',
      type: 'punctuation',
      explanation: 'Replace extra consecutive spaces with a single space for clean formatting.',
    });
    corrected = corrected.replace(/ {2,}/g, ' ');
  }

  // 2. Repeated words (e.g. "the the")
  const repeatedRegex = /\b([a-zA-Z]+)\s+\1\b/gi;
  let repMatch: RegExpExecArray | null;
  while ((repMatch = repeatedRegex.exec(corrected)) !== null) {
    issues.push({
      original: repMatch[0],
      suggestion: repMatch[1],
      type: 'grammar',
      explanation: `Duplicate word "${repMatch[1]}" repeated back-to-back.`,
    });
  }
  corrected = corrected.replace(/\b([a-zA-Z]+)\s+\1\b/gi, '$1');

  // 3. Lowercase pronoun "i"
  if (/(^|\s)i(\s|[.,!?']|$)/.test(corrected)) {
    issues.push({
      original: 'i',
      suggestion: 'I',
      type: 'grammar',
      explanation: 'The first-person singular pronoun "I" is always capitalized in English.',
    });
    corrected = corrected.replace(/(^|\s)i(?=\s|[.,!?']|$)/g, '$1I');
  }

  // 4. Common misspellings & missing apostrophes
  const wordMatches = corrected.match(/\b[a-zA-Z]+\b/g) || [];
  const seenWords = new Set<string>();
  for (const w of wordMatches) {
    const lower = w.toLowerCase();
    if (COMMON_MISSPELLINGS[lower] && !seenWords.has(lower)) {
      seenWords.add(lower);
      const replacement =
        w[0] === w[0].toUpperCase() && COMMON_MISSPELLINGS[lower][0] !== 'I'
          ? COMMON_MISSPELLINGS[lower][0].toUpperCase() + COMMON_MISSPELLINGS[lower].slice(1)
          : COMMON_MISSPELLINGS[lower];
      issues.push({
        original: w,
        suggestion: replacement,
        type: 'spelling',
        explanation: `"${w}" appears to be misspelled or missing an apostrophe; use "${replacement}".`,
      });
      corrected = corrected.replace(new RegExp(`\\b${w}\\b`, 'g'), replacement);
    }
  }

  // 5. Article a/an checks
  const aVowelRegex = /\b(a)\s+([aeiou][a-z]*)\b/gi;
  const vowelExceptions = new Set(['university', 'uniform', 'unique', 'unit', 'user', 'useful', 'european', 'one', 'once']);
  corrected = corrected.replace(aVowelRegex, (full, art, nextWord) => {
    if (vowelExceptions.has(nextWord.toLowerCase())) return full;
    const suggestion = (art === 'A' ? 'An' : 'an') + ' ' + nextWord;
    issues.push({
      original: full,
      suggestion,
      type: 'grammar',
      explanation: `Use "an" instead of "a" before words starting with a vowel sound ("${nextWord}").`,
    });
    return suggestion;
  });

  // 6. Common verb agreement phrases
  const grammarPatterns: Array<{ regex: RegExp; replace: string; explanation: string }> = [
    { regex: /\b(he|she|it)\s+don't\b/gi, replace: "$1 doesn't", explanation: 'Third-person singular subjects take "doesn\'t" instead of "don\'t".' },
    { regex: /\b(he|she|it)\s+have\b/gi, replace: '$1 has', explanation: 'Third-person singular subjects take "has" instead of "have".' },
    { regex: /\b(they|we|you)\s+was\b/gi, replace: '$1 were', explanation: 'Plural subjects and "you" take "were" instead of "was".' },
    { regex: /\b(could|would|should)\s+of\b/gi, replace: '$1 have', explanation: 'Use "have" instead of "of" after modal verbs (could/would/should).' },
    { regex: /\byour\s+welcome\b/gi, replace: "you're welcome", explanation: 'Use the contraction "you\'re" (you are) in "you\'re welcome".' },
  ];

  for (const rule of grammarPatterns) {
    const matches = corrected.match(rule.regex);
    if (matches) {
      for (const m of matches) {
        const sug = m.replace(rule.regex, rule.replace);
        issues.push({
          original: m,
          suggestion: sug,
          type: 'grammar',
          explanation: rule.explanation,
        });
      }
      corrected = corrected.replace(rule.regex, rule.replace);
    }
  }

  // 7. Space before punctuation
  if (/\s+([.,!?;:])/.test(corrected)) {
    issues.push({
      original: 'Space before punctuation',
      suggestion: 'Remove leading space',
      type: 'punctuation',
      explanation: 'In English punctuation, commas, periods, and question marks follow the word directly with no leading space.',
    });
    corrected = corrected.replace(/\s+([.,!?;:])/g, '$1');
  }

  // 8. Sentence capitalization
  const trimmed = corrected.trim();
  if (trimmed.length > 0 && /^[a-z]/.test(trimmed)) {
    issues.push({
      original: trimmed.slice(0, Math.min(18, trimmed.length)),
      suggestion: trimmed[0].toUpperCase() + trimmed.slice(1, Math.min(18, trimmed.length)),
      type: 'punctuation',
      explanation: 'Capitalize the first letter of the opening sentence.',
    });
    corrected = trimmed[0].toUpperCase() + trimmed.slice(1);
  }

  // 9. Missing ending punctuation
  if (corrected.trim().length > 10 && !/[.!?]$/.test(corrected.trim())) {
    issues.push({
      original: 'Missing end punctuation',
      suggestion: 'Add a period (.) at the end',
      type: 'punctuation',
      explanation: 'Complete sentences should end with appropriate terminal punctuation.',
    });
    corrected = corrected.trim() + '.';
  }

  return {
    correctedText: corrected,
    issues,
    mode: 'local-rules',
    provider: 'Basic Rule-Based Grammar Checker (Local Mode)',
  };
}

export async function checkEnglishGrammar(text: string): Promise<GrammarResult> {
  try {
    const res = await fetch('/api/grammar-check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (res.ok) {
      return (await res.json()) as GrammarResult;
    }
  } catch {
    // Fallback honestly to local rule-based checker
  }
  return runLocalGrammarCheck(text);
}

// Local rule-based rewriter & paraphraser (honestly labeled as basic local fallback)
const FORMAL_MAP: Array<[RegExp, string]> = [
  [/\bcan't\b/gi, 'cannot'],
  [/\bwon't\b/gi, 'will not'],
  [/\bdon't\b/gi, 'do not'],
  [/\bdoesn't\b/gi, 'does not'],
  [/\bdidn't\b/gi, 'did not'],
  [/\bisn't\b/gi, 'is not'],
  [/\baren't\b/gi, 'are not'],
  [/\bI'm\b/g, 'I am'],
  [/\bget\b/gi, 'obtain'],
  [/\bhelp\b/gi, 'assist'],
  [/\bshow\b/gi, 'demonstrate'],
  [/\bbig\b/gi, 'substantial'],
  [/\bgood\b/gi, 'effective'],
  [/\bfast\b/gi, 'rapid'],
  [/\ba lot of\b/gi, 'numerous'],
  [/\bthanks\b/gi, 'thank you'],
  [/\bhi\b/gi, 'Hello'],
];

const SIMPLE_MAP: Array<[RegExp, string]> = [
  [/\butilize\b/gi, 'use'],
  [/\bdemonstrate\b/gi, 'show'],
  [/\bobtain\b/gi, 'get'],
  [/\bassist\b/gi, 'help'],
  [/\bcommence\b/gi, 'start'],
  [/\bterminate\b/gi, 'end'],
  [/\bnumerous\b/gi, 'many'],
  [/\bsubstantial\b/gi, 'large'],
  [/\bin order to\b/gi, 'to'],
  [/\bdue to the fact that\b/gi, 'because'],
  [/\bat this point in time\b/gi, 'now'],
  [/\bsubsequently\b/gi, 'later'],
  [/\bconsequently\b/gi, 'so'],
];

const CONCISE_MAP: Array<[RegExp, string]> = [
  [/\bin order to\b/gi, 'to'],
  [/\bdue to the fact that\b/gi, 'because'],
  [/\bat this point in time\b/gi, 'now'],
  [/\bin the event that\b/gi, 'if'],
  [/\bfor the purpose of\b/gi, 'for'],
  [/\bvery\s+/gi, ''],
  [/\breally\s+/gi, ''],
  [/\bactually\s+/gi, ''],
  [/\bbasically\s+/gi, ''],
  [/\bhas the ability to\b/gi, 'can'],
  [/\bmake a decision\b/gi, 'decide'],
];

const SYNONYM_SWAP_MAP: Array<[RegExp, string]> = [
  [/\bimportant\b/gi, 'essential'],
  [/\buseful\b/gi, 'practical'],
  [/\bclear\b/gi, 'straightforward'],
  [/\bimprove\b/gi, 'strengthen'],
  [/\bcreate\b/gi, 'build'],
  [/\blearn\b/gi, 'master'],
  [/\bquick\b/gi, 'rapid'],
  [/\beasy\b/gi, 'simple'],
  [/\bhard\b/gi, 'challenging'],
  [/\bmake\b/gi, 'produce'],
  [/\bstart\b/gi, 'begin'],
  [/\bcheck\b/gi, 'review'],
];

function applyRuleList(input: string, rules: Array<[RegExp, string]>): string {
  let out = input.trim();
  for (const [pattern, replacement] of rules) {
    out = out.replace(pattern, replacement);
  }
  out = out.replace(/ {2,}/g, ' ').trim();
  if (out.length > 0) {
    out = out[0].toUpperCase() + out.slice(1);
  }
  return out;
}

export function runLocalRewrite(text: string, style: string): RewriteResult {
  const cleaned = text.trim();
  let primary = cleaned;
  const alternatives: string[] = [];

  if (style === 'formal' || style === 'academic') {
    primary = applyRuleList(cleaned, FORMAL_MAP);
    alternatives.push(applyRuleList(primary, SYNONYM_SWAP_MAP));
  } else if (style === 'concise') {
    primary = applyRuleList(cleaned, CONCISE_MAP);
    alternatives.push(applyRuleList(primary, SIMPLE_MAP));
  } else if (style === 'simple' || style === 'casual') {
    primary = applyRuleList(cleaned, SIMPLE_MAP);
    alternatives.push(applyRuleList(cleaned, CONCISE_MAP));
  } else {
    primary = applyRuleList(cleaned, SYNONYM_SWAP_MAP);
    alternatives.push(applyRuleList(cleaned, CONCISE_MAP));
    alternatives.push(applyRuleList(cleaned, FORMAL_MAP));
  }

  const uniqueAlts = Array.from(new Set(alternatives)).filter((a) => a && a !== primary);
  if (uniqueAlts.length === 0) {
    uniqueAlts.push(applyRuleList(cleaned, [...CONCISE_MAP, ...SYNONYM_SWAP_MAP]));
  }

  return {
    primary,
    alternatives: uniqueAlts,
    mode: 'local-rules',
    provider: 'Local Rule-Based Mode (Basic Replacement Engine)',
  };
}

export async function rewriteText(
  text: string,
  style: string,
  mode: 'sentence' | 'paraphrase'
): Promise<RewriteResult> {
  try {
    const res = await fetch('/api/rewrite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, style, mode }),
    });
    if (res.ok) {
      return (await res.json()) as RewriteResult;
    }
  } catch {
    // Fallback honestly to local rule-based rewrite
  }
  return runLocalRewrite(text, style);
}

// Genuine Dictionary Lookup (Server proxy -> Direct Public Dictionary/Datamuse API -> Curated Built-in Dataset)
export async function lookupEnglishWord(rawWord: string): Promise<DictionaryLookupResult | null> {
  const word = rawWord.trim().toLowerCase();
  if (!word) return null;

  // 1. Try server dictionary endpoint first
  try {
    const res = await fetch(`/api/dictionary/${encodeURIComponent(word)}`);
    if (res.ok) {
      const payload = await res.json();
      const parsed = normalizeApiDictionaryPayload(word, payload.entries, payload.datamuseSynonyms || [], payload.datamuseAntonyms || []);
      if (parsed) {
        return { entry: parsed, source: payload.source || 'Free Dictionary API & Datamuse' };
      }
    }
  } catch {
    // Continue to direct fetch or local dataset
  }

  // 2. Try direct browser fetch to public Free Dictionary API + Datamuse (works on Vercel static deploy too)
  try {
    const [dictResp, synResp, antResp] = await Promise.allSettled([
      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`),
      fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(word)}&max=24`),
      fetch(`https://api.datamuse.com/words?rel_ant=${encodeURIComponent(word)}&max=20`),
    ]);

    let dictJson: unknown = null;
    if (dictResp.status === 'fulfilled' && dictResp.value.ok) {
      dictJson = await dictResp.value.json();
    }

    let dmSyns: string[] = [];
    if (synResp.status === 'fulfilled' && synResp.value.ok) {
      const list = (await synResp.value.json()) as Array<{ word?: string }>;
      dmSyns = list.map((x) => x.word || '').filter(Boolean);
    }

    let dmAnts: string[] = [];
    if (antResp.status === 'fulfilled' && antResp.value.ok) {
      const list = (await antResp.value.json()) as Array<{ word?: string }>;
      dmAnts = list.map((x) => x.word || '').filter(Boolean);
    }

    const parsed = normalizeApiDictionaryPayload(word, dictJson, dmSyns, dmAnts);
    if (parsed) {
      return { entry: parsed, source: 'Free Dictionary API & Datamuse' };
    }
  } catch {
    // Fallback to built-in curated dictionary dataset
  }

  // 3. Built-in curated dictionary dataset (honest offline lookup, never fabricated)
  if (CURATED_DICTIONARY[word]) {
    return {
      entry: CURATED_DICTIONARY[word],
      source: 'RajLanguageBox Built-in Curated Dictionary Dataset',
    };
  }

  return null;
}

interface RawDictApiEntry {
  word?: string;
  phonetic?: string;
  phonetics?: Array<{ text?: string }>;
  meanings?: Array<{
    partOfSpeech?: string;
    definitions?: Array<{ definition?: string; example?: string; synonyms?: string[]; antonyms?: string[] }>;
    synonyms?: string[];
    antonyms?: string[];
  }>;
}

function normalizeApiDictionaryPayload(
  word: string,
  entries: unknown,
  dmSynonyms: string[],
  dmAntonyms: string[]
): DictionaryEntry | null {
  const localRef = CURATED_DICTIONARY[word];
  const synSet = new Set<string>(dmSynonyms);
  const antSet = new Set<string>(dmAntonyms);

  if (Array.isArray(entries) && entries.length > 0) {
    const first = entries[0] as RawDictApiEntry;
    const phonetic =
      first.phonetic || first.phonetics?.find((p) => p.text)?.text || localRef?.phonetic;

    const meanings = (first.meanings || []).map((m) => {
      const mSyns = new Set<string>(m.synonyms || []);
      const mAnts = new Set<string>(m.antonyms || []);
      const defs = (m.definitions || []).slice(0, 4).map((d) => {
        (d.synonyms || []).forEach((s) => {
          mSyns.add(s);
          synSet.add(s);
        });
        (d.antonyms || []).forEach((a) => {
          mAnts.add(a);
          antSet.add(a);
        });
        return {
          definition: d.definition || '',
          example: d.example,
        };
      });
      mSyns.forEach((s) => synSet.add(s));
      mAnts.forEach((a) => antSet.add(a));
      return {
        partOfSpeech: m.partOfSpeech || 'word',
        definitions: defs.filter((d) => d.definition),
        synonyms: Array.from(mSyns),
        antonyms: Array.from(mAnts),
      };
    });

    if (localRef) {
      localRef.synonyms.forEach((s) => synSet.add(s));
      localRef.antonyms.forEach((a) => antSet.add(a));
    }

    return {
      word: first.word || word,
      phonetic,
      meanings,
      synonyms: Array.from(synSet).slice(0, 30),
      antonyms: Array.from(antSet).slice(0, 24),
    };
  }

  if (dmSynonyms.length > 0 || dmAntonyms.length > 0) {
    return {
      word,
      phonetic: localRef?.phonetic,
      meanings: localRef?.meanings || [],
      synonyms: Array.from(synSet).slice(0, 30),
      antonyms: Array.from(antSet).slice(0, 24),
    };
  }

  return null;
}
