import { useEffect, useState } from 'react';
import { Loader2, PenLine, RefreshCw, Trash2 } from 'lucide-react';
import { RewriteResult, rewriteText } from '../services/languageService';
import { CopyButton } from '../components/CopyButton';

interface RewriteParaphraseToolProps {
  mode: 'sentence' | 'paraphrase';
}

const SENTENCE_STYLES = [
  { id: 'clear', label: 'Clear & Direct' },
  { id: 'formal', label: 'Formal' },
  { id: 'concise', label: 'Concise' },
  { id: 'simple', label: 'Simple' },
  { id: 'academic', label: 'Academic' },
];

const PARAPHRASE_STYLES = [
  { id: 'standard', label: 'Standard' },
  { id: 'fluency', label: 'Fluency' },
  { id: 'formal', label: 'Formal' },
  { id: 'simple', label: 'Simple' },
  { id: 'concise', label: 'Concise' },
];

const SAMPLE_TEXT = {
  sentence: 'In order to get a good result, you really have to practice writing every single day.',
  paraphrase:
    'Due to the fact that reading daily is very important, students can obtain a big vocabulary quickly. In order to improve writing skills, learners should actually review their sentences carefully and make a decision to keep phrasing clear.',
};

export function RewriteParaphraseTool({ mode }: RewriteParaphraseToolProps) {
  const styles = mode === 'sentence' ? SENTENCE_STYLES : PARAPHRASE_STYLES;
  const [style, setStyle] = useState(styles[0].id);
  const [text, setText] = useState('');
  const [result, setResult] = useState<RewriteResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setStyle(mode === 'sentence' ? SENTENCE_STYLES[0].id : PARAPHRASE_STYLES[0].id);
    setText('');
    setResult(null);
  }, [mode]);

  const inputWords = text.trim() ? text.trim().split(/\s+/).length : 0;
  const outputWords = result?.primary.trim() ? result.primary.trim().split(/\s+/).length : 0;

  const handleRun = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const data = await rewriteText(text.trim(), style, mode);
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Style Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mr-1">
            {mode === 'sentence' ? 'Rewriting Style:' : 'Paraphrasing Style:'}
          </span>
          {styles.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStyle(item.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                style === item.id
                  ? 'bg-[#0D9488] text-white'
                  : 'bg-[#F0FDFA] dark:bg-[#081B25] text-[#172B3A] dark:text-slate-300 border border-[#102A43]/10 dark:border-white/10 hover:border-[#0D9488]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setText(SAMPLE_TEXT[mode]);
            setResult(null);
          }}
          className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline cursor-pointer"
        >
          Load Sample {mode === 'sentence' ? 'Sentence' : 'Passage'}
        </button>
      </div>

      {/* Input / Output Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="flex flex-col">
          <label
            htmlFor="rewrite-input"
            className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
          >
            {mode === 'sentence' ? 'Original Sentence' : 'Original Text'}
          </label>
          <textarea
            id="rewrite-input"
            rows={mode === 'sentence' ? 5 : 8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              mode === 'sentence'
                ? 'Enter a sentence you would like to rewrite...'
                : 'Paste a paragraph you would like to paraphrase...'
            }
            className="w-full rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0D9488]"
          />
          <div className="mt-2 flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
            <span>{inputWords} words · {text.length} chars</span>
            <button
              type="button"
              onClick={() => {
                setText('');
                setResult(null);
              }}
              disabled={!text && !result}
              className="inline-flex items-center gap-1 font-semibold hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
              {mode === 'sentence' ? 'Rewritten Result' : 'Paraphrased Output'}
            </span>
            {result && (
              <span className="text-xs font-medium text-[#0D9488] dark:text-[#14B8A6] tabular-nums">
                {outputWords} words
              </span>
            )}
          </div>

          <div
            aria-live="polite"
            className="flex-1 min-h-[160px] rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#102A43]/12 dark:border-white/12 p-4 flex flex-col justify-between"
          >
            {loading ? (
              <div className="flex-1 flex items-center justify-center gap-2 text-[#0D9488] py-8">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-sm font-medium">
                  {mode === 'sentence' ? 'Rewriting sentence...' : 'Paraphrasing passage...'}
                </span>
              </div>
            ) : result ? (
              <div className="space-y-4">
                <p className="text-sm sm:text-base text-[#102A43] dark:text-white leading-relaxed whitespace-pre-wrap">
                  {result.primary}
                </p>

                {result.alternatives.length > 0 && (
                  <div className="pt-3 border-t border-[#102A43]/10 dark:border-white/10 space-y-2.5">
                    <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                      Alternative Variations
                    </p>
                    {result.alternatives.map((alt, i) => (
                      <div
                        key={i}
                        className="rounded-lg bg-white dark:bg-[#102A38] border border-[#102A43]/8 dark:border-white/8 p-3 flex items-start justify-between gap-3"
                      >
                        <p className="text-xs sm:text-sm text-[#172B3A] dark:text-slate-200 leading-relaxed">
                          {alt}
                        </p>
                        <CopyButton text={alt} label="Copy" size="sm" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                Choose a style and click{' '}
                {mode === 'sentence' ? 'Rewrite Sentence' : 'Paraphrase Text'} to generate suggestions.
              </p>
            )}

            <div className="mt-4 pt-3 border-t border-[#102A43]/8 dark:border-white/8 flex items-center justify-between gap-2">
              <span className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                {result ? `Mode: ${result.provider}` : 'Ready'}
              </span>
              <CopyButton
                text={result?.primary || ''}
                label="Copy Output"
                disabled={!result?.primary}
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={handleRun}
          disabled={loading || !text.trim()}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : mode === 'sentence' ? (
            <PenLine className="w-4 h-4" />
          ) : (
            <RefreshCw className="w-4 h-4" />
          )}
          <span>{mode === 'sentence' ? 'Rewrite Sentence' : 'Paraphrase Text'}</span>
        </button>
      </div>
    </div>
  );
}
