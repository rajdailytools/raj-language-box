import { useState } from 'react';
import { Loader2, ScanSearch, Trash2 } from 'lucide-react';
import { DetectionResult, detectLanguage } from '../services/languageService';
import { CopyButton } from '../components/CopyButton';

const SAMPLE_SNIPPETS = [
  { label: 'Hindi', text: 'नमस्ते, भाषा तकनीक हमारे दैनिक जीवन को सरल बनाती है।' },
  { label: 'English', text: 'Learning new languages expands your perspective and strengthens communication.' },
  { label: 'Spanish', text: 'Hola, muchas gracias por compartir esta guía clara sobre el idioma.' },
  { label: 'French', text: 'Bonjour, apprendre une nouvelle langue demande de la pratique régulière.' },
  { label: 'Japanese', text: 'こんにちは、新しい言葉を毎日少しずつ学ぶことが大切です。' },
];

export function LanguageDetectorTool() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDetect = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const outcome = await detectLanguage(text.trim());
      setResult(outcome);
    } finally {
      setLoading(false);
    }
  };

  const summaryCopy = result
    ? `Detected Language: ${result.language}\nISO Code: ${result.isoCode}\nScript: ${result.script}${
        result.confidenceLabel ? `\nConfidence: ${result.confidenceLabel}` : ''
      }`
    : '';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#69717D] dark:text-slate-400 font-medium">Test sample text:</span>
        {SAMPLE_SNIPPETS.map((sample) => (
          <button
            key={sample.label}
            type="button"
            onClick={() => {
              setText(sample.text);
              setResult(null);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#FFF7E8] dark:bg-[#160D12] border border-[#800F35]/20 text-[#800F35] dark:text-[#E5A900] hover:bg-[#800F35] hover:text-white font-medium transition-colors cursor-pointer"
          >
            {sample.label}
          </button>
        ))}
      </div>

      <div>
        <label
          htmlFor="detect-input"
          className="block text-xs font-semibold text-[#69717D] dark:text-slate-400 mb-1.5"
        >
          Text to Identify
        </label>
        <textarea
          id="detect-input"
          dir="auto"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste text in any language (Hindi, English, Spanish, Arabic, Japanese, Tamil, French, etc.)..."
          className="w-full rounded-xl bg-[#FFF7E8]/60 dark:bg-[#160D12] border border-[#252832]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white placeholder:text-[#69717D] focus:outline-none focus:border-[#800F35]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleDetect}
          disabled={loading || !text.trim()}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#800F35] hover:bg-[#570D28] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ScanSearch className="w-4 h-4" />}
          <span>Detect Language</span>
        </button>

        <CopyButton text={summaryCopy} label="Copy Result" disabled={!result} />

        <button
          type="button"
          onClick={() => {
            setText('');
            setResult(null);
          }}
          disabled={!text && !result}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#252832]/15 dark:border-white/15 text-sm font-semibold text-[#69717D] hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear</span>
        </button>
      </div>

      {result && (
        <div
          aria-live="polite"
          className="rounded-2xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#800F35]/25 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#800F35] dark:text-[#E5A900]">
                Detected Language
              </p>
              <h3 className="text-2xl font-extrabold text-[#252832] dark:text-white mt-0.5">
                {result.language}
                {result.nativeName && result.nativeName !== result.language ? (
                  <span className="ml-2 text-lg font-semibold text-[#69717D] dark:text-slate-400">
                    ({result.nativeName})
                  </span>
                ) : null}
              </h3>
            </div>
            <span className="text-xs font-medium text-[#69717D] dark:text-slate-400">
              Engine: {result.provider}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#252832]/10 dark:border-white/10">
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#24131C] border border-[#252832]/8 dark:border-white/8">
              <p className="text-xs text-[#69717D] dark:text-slate-400">ISO 639-1 Code</p>
              <p className="text-base font-bold font-mono text-[#252832] dark:text-white mt-0.5">
                {result.isoCode}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#24131C] border border-[#252832]/8 dark:border-white/8">
              <p className="text-xs text-[#69717D] dark:text-slate-400">Writing Script</p>
              <p className="text-base font-bold text-[#252832] dark:text-white mt-0.5">
                {result.script}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#24131C] border border-[#252832]/8 dark:border-white/8">
              <p className="text-xs text-[#69717D] dark:text-slate-400">Confidence</p>
              <p className="text-base font-bold text-[#252832] dark:text-white mt-0.5">
                {result.confidenceLabel ? result.confidenceLabel : 'Not scored in local mode'}
              </p>
            </div>
          </div>

          {result.notes && (
            <p className="text-xs sm:text-sm text-[#69717D] dark:text-slate-300">
              {result.notes}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
