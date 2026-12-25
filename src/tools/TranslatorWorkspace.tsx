import { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeftRight, Loader2, Trash2 } from 'lucide-react';
import {
  ProviderStatus,
  TranslationResult,
  fetchProviderStatus,
  translateText,
} from '../services/languageService';
import { CopyButton } from '../components/CopyButton';

const LANGUAGES = [
  { code: 'English', label: 'English' },
  { code: 'Hindi', label: 'Hindi (हिन्दी)' },
  { code: 'Spanish', label: 'Spanish (Español)' },
  { code: 'French', label: 'French (Français)' },
  { code: 'German', label: 'German (Deutsch)' },
  { code: 'Bengali', label: 'Bengali (বাংলা)' },
  { code: 'Tamil', label: 'Tamil (தமிழ்)' },
  { code: 'Telugu', label: 'Telugu (తెలుగు)' },
  { code: 'Marathi', label: 'Marathi (मराठी)' },
  { code: 'Gujarati', label: 'Gujarati (ગુજરાતી)' },
  { code: 'Urdu', label: 'Urdu (اردو)' },
  { code: 'Arabic', label: 'Arabic (العربية)' },
  { code: 'Japanese', label: 'Japanese (日本語)' },
  { code: 'Korean', label: 'Korean (한국어)' },
  { code: 'Chinese (Simplified)', label: 'Chinese (中文)' },
  { code: 'Russian', label: 'Russian (Русский)' },
  { code: 'Portuguese', label: 'Portuguese (Português)' },
  { code: 'Italian', label: 'Italian (Italiano)' },
];

interface TranslatorWorkspaceProps {
  mode: 'multi' | 'en-hi' | 'hi-en';
}

const SAMPLES: Record<'multi' | 'en-hi' | 'hi-en', Array<{ label: string; text: string }>> = {
  multi: [
    { label: 'Greeting', text: 'Good morning! Clear communication helps people learn together across languages.' },
    { label: 'Study Note', text: 'Daily reading and writing practice builds confidence in any new language.' },
  ],
  'en-hi': [
    { label: 'Everyday Greeting', text: 'Good morning! How are you doing today?' },
    { label: 'Education', text: 'Consistent practice makes learning English and Hindi much easier.' },
    { label: 'Workplace', text: 'Thank you for your help. Please share the updated schedule by evening.' },
  ],
  'hi-en': [
    { label: 'अभिवादन', text: 'नमस्ते! आज आपका दिन कैसा चल रहा है?' },
    { label: 'शिक्षा', text: 'नियमित अभ्यास से किसी भी नई भाषा को सीखना आसान हो जाता है।' },
    { label: 'संवाद', text: 'आपकी सहायता के लिए बहुत-बहुत धन्यवाद। कृपया यह जानकारी साझा करें।' },
  ],
};

export function TranslatorWorkspace({ mode }: TranslatorWorkspaceProps) {
  const [sourceLang, setSourceLang] = useState<string>(
    mode === 'en-hi' ? 'English' : mode === 'hi-en' ? 'Hindi' : 'auto'
  );
  const [targetLang, setTargetLang] = useState<string>(
    mode === 'en-hi' ? 'Hindi' : mode === 'hi-en' ? 'English' : 'Hindi'
  );
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [providerStatus, setProviderStatus] = useState<ProviderStatus | null>(null);

  useEffect(() => {
    setSourceLang(mode === 'en-hi' ? 'English' : mode === 'hi-en' ? 'Hindi' : 'auto');
    setTargetLang(mode === 'en-hi' ? 'Hindi' : mode === 'hi-en' ? 'English' : 'Hindi');
    setInputText('');
    setResult(null);
    setError(null);
  }, [mode]);

  useEffect(() => {
    fetchProviderStatus().then(setProviderStatus);
  }, []);

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const charCount = inputText.length;

  const handleSwap = () => {
    if (sourceLang === 'auto') {
      const detected = result?.detectedSourceLanguage;
      if (detected && LANGUAGES.some((l) => l.code.toLowerCase() === detected.toLowerCase())) {
        const matched = LANGUAGES.find((l) => l.code.toLowerCase() === detected.toLowerCase())!;
        setSourceLang(targetLang);
        setTargetLang(matched.code);
      } else {
        setSourceLang(targetLang);
        setTargetLang('English');
      }
    } else {
      const prevSource = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(prevSource);
    }

    if (result?.translatedText) {
      setInputText(result.translatedText);
      setResult(null);
    }
    setError(null);
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setError('Please enter text to translate.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await translateText(inputText.trim(), sourceLang, targetLang);
      setResult(data);
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : 'Translation failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setError(null);
  };

  const isLockedPair = mode !== 'multi';

  return (
    <div className="space-y-5">
      {/* Provider status note */}
      {providerStatus && !providerStatus.configured && (
        <div
          role="status"
          className="rounded-xl bg-[#FF7A70]/10 dark:bg-[#FF7A70]/15 border border-[#FF7A70]/35 px-4 py-3 text-xs sm:text-sm text-[#252832] dark:text-slate-100 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#EA5E54] dark:text-[#FF7A70] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Backend Translation Provider Not Configured</p>
            <p className="text-[#69717D] dark:text-slate-300 mt-0.5">
              Live translation requires a server-side provider (such as <code className="font-mono text-xs">GEMINI_API_KEY</code> in your server environment). RajLanguageBox will never generate fake translations when no provider is connected.
            </p>
          </div>
        </div>
      )}

      {/* Language Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-center">
        <div>
          <label
            htmlFor="source-lang"
            className="block text-xs font-semibold text-[#69717D] dark:text-slate-400 mb-1.5"
          >
            Source Language
          </label>
          {isLockedPair ? (
            <div className="h-11 px-4 rounded-xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#252832]/12 dark:border-white/12 flex items-center text-sm font-semibold text-[#252832] dark:text-white">
              {LANGUAGES.find((l) => l.code === sourceLang)?.label || sourceLang}
            </div>
          ) : (
            <select
              id="source-lang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#252832]/15 dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
            >
              <option value="auto">Auto-Detect Language</option>
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="flex justify-center sm:pt-5">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap source and target languages"
            title="Swap languages"
            className="w-11 h-11 rounded-xl border border-[#252832]/15 dark:border-white/15 bg-white dark:bg-[#160D12] text-[#800F35] dark:text-[#E5A900] hover:bg-[#800F35] hover:text-white hover:border-[#800F35] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        <div>
          <label
            htmlFor="target-lang"
            className="block text-xs font-semibold text-[#69717D] dark:text-slate-400 mb-1.5"
          >
            Target Language
          </label>
          {isLockedPair ? (
            <div className="h-11 px-4 rounded-xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#252832]/12 dark:border-white/12 flex items-center text-sm font-semibold text-[#252832] dark:text-white">
              {LANGUAGES.find((l) => l.code === targetLang)?.label || targetLang}
            </div>
          ) : (
            <select
              id="target-lang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#252832]/15 dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Quick sample pills (interactive buttons) */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#69717D] dark:text-slate-400 font-medium">Try a sample:</span>
        {SAMPLES[mode].map((sample) => (
          <button
            key={sample.label}
            type="button"
            onClick={() => {
              setInputText(sample.text);
              setError(null);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#FFF7E8] dark:bg-[#160D12] border border-[#800F35]/20 text-[#800F35] dark:text-[#E5A900] hover:bg-[#800F35] hover:text-white font-medium transition-colors cursor-pointer"
          >
            {sample.label}
          </button>
        ))}
      </div>

      {/* Two-Column Input & Output Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="flex flex-col">
          <label
            htmlFor="translator-input"
            className="text-xs font-semibold text-[#69717D] dark:text-slate-400 mb-1.5"
          >
            Input Text
          </label>
          <textarea
            id="translator-input"
            dir="auto"
            rows={7}
            maxLength={5000}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              sourceLang === 'Hindi'
                ? 'यहाँ हिन्दी टेक्स्ट लिखें या पेस्ट करें...'
                : 'Type or paste your text here to translate...'
            }
            className="w-full rounded-xl bg-[#FFF7E8]/60 dark:bg-[#160D12] border border-[#252832]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white placeholder:text-[#69717D] dark:placeholder:text-slate-500 focus:outline-none focus:border-[#800F35] focus:ring-3 focus:ring-[#800F35]/15 resize-y"
          />
          <div className="mt-2.5 flex items-center justify-between text-xs text-[#69717D] dark:text-slate-400 tabular-nums">
            <span>
              {charCount.toLocaleString()} / 5,000 chars · {wordCount.toLocaleString()} words
            </span>
            <button
              type="button"
              onClick={handleClear}
              disabled={!inputText && !result}
              className="inline-flex items-center gap-1.5 font-semibold text-[#69717D] hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-[#69717D] dark:text-slate-400">
              Translation Result
            </span>
            {result?.detectedSourceLanguage && (
              <span className="text-xs font-medium text-[#800F35] dark:text-[#E5A900]">
                Source: {result.detectedSourceLanguage}
              </span>
            )}
          </div>

          <div
            aria-live="polite"
            className="flex-1 min-h-[188px] rounded-xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#252832]/12 dark:border-white/12 p-4 flex flex-col justify-between"
          >
            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-2 text-[#800F35] dark:text-[#E5A900] py-8">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="text-sm font-medium">Translating to {targetLang}...</span>
              </div>
            ) : error ? (
              <div className="flex-1 flex items-start gap-2.5 text-sm text-[#EA5E54] dark:text-[#FF7A70] py-2">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Translation Unavailable</p>
                  <p className="text-xs sm:text-sm text-[#69717D] dark:text-slate-300 mt-1">
                    {error}
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-3">
                <p
                  dir="auto"
                  className="text-base sm:text-lg text-[#252832] dark:text-white leading-relaxed whitespace-pre-wrap"
                >
                  {result.translatedText}
                </p>
                {result.transliteration && (
                  <div className="pt-3 border-t border-[#252832]/10 dark:border-white/10">
                    <p className="text-xs font-semibold text-[#69717D] dark:text-slate-400 mb-0.5">
                      Pronunciation Guide
                    </p>
                    <p className="text-sm text-[#800F35] dark:text-[#E5A900] italic">
                      {result.transliteration}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#69717D] dark:text-slate-400">
                Your translated {targetLang} text will appear here after you click Translate.
              </p>
            )}

            <div className="mt-4 pt-3 border-t border-[#252832]/8 dark:border-white/8 flex items-center justify-between gap-2">
              <span className="text-xs text-[#69717D] dark:text-slate-400 truncate">
                {result ? `Provider: ${result.provider}` : 'Ready'}
              </span>
              <CopyButton
                text={result?.translatedText || ''}
                label="Copy Translation"
                disabled={!result?.translatedText}
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={handleTranslate}
          disabled={loading || !inputText.trim()}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#800F35] hover:bg-[#570D28] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>
            {mode === 'en-hi'
              ? 'Translate to Hindi'
              : mode === 'hi-en'
              ? 'Translate to English'
              : `Translate to ${targetLang}`}
          </span>
        </button>
      </div>
    </div>
  );
}
