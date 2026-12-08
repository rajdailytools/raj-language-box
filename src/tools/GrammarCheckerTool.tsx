import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Trash2 } from 'lucide-react';
import { GrammarResult, checkEnglishGrammar } from '../services/languageService';
import { CopyButton } from '../components/CopyButton';

const SAMPLE_DRAFT =
  'i beleive he dont have a apple for lunch today , and they was very tired becuase of the the long walk';

export function GrammarCheckerTool() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<GrammarResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const outcome = await checkEnglishGrammar(text);
      setResult(outcome);
    } finally {
      setLoading(false);
    }
  };

  const renderHighlightedOriginal = () => {
    if (!result || result.issues.length === 0) return text;
    let segments: Array<{ text: string; flagged: boolean }> = [{ text, flagged: false }];

    for (const issue of result.issues) {
      if (!issue.original || issue.original.length < 2 || issue.original.includes('Missing') || issue.original.includes('Multiple') || issue.original.includes('Space before')) {
        continue;
      }
      const nextSegments: Array<{ text: string; flagged: boolean }> = [];
      for (const seg of segments) {
        if (seg.flagged) {
          nextSegments.push(seg);
          continue;
        }
        const idx = seg.text.indexOf(issue.original);
        if (idx === -1) {
          nextSegments.push(seg);
        } else {
          if (idx > 0) nextSegments.push({ text: seg.text.slice(0, idx), flagged: false });
          nextSegments.push({ text: issue.original, flagged: true });
          const rest = seg.text.slice(idx + issue.original.length);
          if (rest) nextSegments.push({ text: rest, flagged: false });
        }
      }
      segments = nextSegments;
    }

    return segments.map((s, i) =>
      s.flagged ? (
        <mark
          key={i}
          className="rounded px-1 py-0.5 bg-[#FF7A70]/25 text-[#102A43] dark:text-white underline decoration-[#EA5E54] decoration-wavy underline-offset-2"
        >
          {s.text}
        </mark>
      ) : (
        <span key={i}>{s.text}</span>
      )
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={() => {
            setText(SAMPLE_DRAFT);
            setResult(null);
          }}
          className="px-3 py-1.5 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#0D9488] hover:text-white font-semibold transition-colors cursor-pointer"
        >
          Load Sample Draft with Errors
        </button>
        <span className="text-[#64748B] dark:text-slate-400 tabular-nums">
          {text.length.toLocaleString()} characters
        </span>
      </div>

      <div>
        <label
          htmlFor="grammar-input"
          className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
        >
          English Text Input
        </label>
        <textarea
          id="grammar-input"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste an English sentence or paragraph to check grammar, spelling, and punctuation..."
          className="w-full rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0D9488]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          disabled={loading || !text.trim()}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>Check Grammar</span>
        </button>

        {result && (
          <CopyButton text={result.correctedText} label="Copy Corrected Text" />
        )}

        <button
          type="button"
          onClick={() => {
            setText('');
            setResult(null);
          }}
          disabled={!text && !result}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#102A43]/15 dark:border-white/15 text-sm font-semibold text-[#64748B] hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear</span>
        </button>
      </div>

      {result && (
        <div aria-live="polite" className="space-y-5 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-300 bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 rounded-xl px-4 py-2.5">
            <span className="font-semibold text-[#102A43] dark:text-white">
              Active Engine: {result.provider}
            </span>
            <span>
              {result.issues.length === 0
                ? 'No issues detected'
                : `${result.issues.length} suggestion${result.issues.length === 1 ? '' : 's'} found`}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-xl bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-4">
              <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-2">
                Highlighted Review
              </p>
              <p className="text-sm sm:text-base text-[#172B3A] dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                {renderHighlightedOriginal()}
              </p>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#081B25] border border-[#0D9488]/30 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                    Suggested Corrected Text
                  </p>
                  <button
                    type="button"
                    onClick={() => setText(result.correctedText)}
                    className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline cursor-pointer"
                  >
                    Apply to Editor
                  </button>
                </div>
                <p className="text-sm sm:text-base text-[#102A43] dark:text-white leading-relaxed whitespace-pre-wrap">
                  {result.correctedText}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#102A43]/8 dark:border-white/8 flex justify-end">
                <CopyButton text={result.correctedText} label="Copy Corrected" size="sm" />
              </div>
            </div>
          </div>

          {result.issues.length === 0 ? (
            <div className="rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 p-4 flex items-center gap-3 text-sm text-[#102A43] dark:text-white">
              <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0" />
              <span>No obvious grammar, spelling, or punctuation issues were detected by the active checker.</span>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#102A43] dark:text-white">
                Detailed Suggestions ({result.issues.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.issues.map((issue, idx) => (
                  <div
                    key={`${issue.original}-${idx}`}
                    className="rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold capitalize text-[#EA5E54] dark:text-[#FF7A70] inline-flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {issue.type}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#102A43] dark:text-white">
                      <span className="line-through text-[#64748B] mr-2">{issue.original}</span>
                      <span className="text-[#0D9488] dark:text-[#14B8A6]">→ {issue.suggestion}</span>
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                      {issue.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
