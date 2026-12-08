import { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { convertToPlural } from '../utils/textAnalytics';
import { CopyButton } from '../components/CopyButton';

const SAMPLE_WORDS = [
  'child, city, leaf, box, analysis, sheep, roof, tomato, mouse, person',
  'cactus, syllabus, thesis, criterion, knife, baby, boy, quiz',
];

export function PluralConverterTool() {
  const [input, setInput] = useState('child, city, leaf, box, analysis, sheep');

  const results = useMemo(() => {
    const tokens = input
      .split(/[\n,]+/)
      .map((w) => w.trim())
      .filter(Boolean);
    return tokens.map((word) => convertToPlural(word));
  }, [input]);

  const copyPayload = results.map((r) => `${r.singular} → ${r.plural}`).join('\n');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#64748B] dark:text-slate-400 font-medium">Load examples:</span>
          <button
            type="button"
            onClick={() => setInput(SAMPLE_WORDS[0])}
            className="px-3 py-1.5 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#0D9488] hover:text-white font-medium transition-colors cursor-pointer"
          >
            Mixed Irregulars
          </button>
          <button
            type="button"
            onClick={() => setInput(SAMPLE_WORDS[1])}
            className="px-3 py-1.5 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#0D9488] hover:text-white font-medium transition-colors cursor-pointer"
          >
            Latin, Greek &amp; -f Rules
          </button>
        </div>

        <button
          type="button"
          onClick={() => setInput('')}
          disabled={!input}
          className="inline-flex items-center gap-1 font-semibold text-[#64748B] hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      <div>
        <label
          htmlFor="plural-input"
          className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
        >
          Enter Singular English Noun(s) (comma or new-line separated)
        </label>
        <textarea
          id="plural-input"
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g., child, city, leaf, box, mouse, analysis..."
          className="w-full rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
        />
      </div>

      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[#102A43] dark:text-white tabular-nums">
              Conversion Results ({results.length} {results.length === 1 ? 'word' : 'words'})
            </h3>
            <CopyButton text={copyPayload} label="Copy All Results" size="sm" />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#102A43]/10 dark:border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F0FDFA] dark:bg-[#081B25] text-xs font-bold text-[#64748B] dark:text-slate-400 border-b border-[#102A43]/10 dark:border-white/10">
                  <th className="py-3 px-4">Singular</th>
                  <th className="py-3 px-4">Plural</th>
                  <th className="py-3 px-4">Applied Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102A43]/8 dark:divide-white/8 text-sm">
                {results.map((item, idx) => (
                  <tr
                    key={`${item.singular}-${idx}`}
                    className="bg-white dark:bg-[#102A38] hover:bg-[#F0FDFA]/40 dark:hover:bg-[#081B25]/50"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#102A43] dark:text-white">
                      {item.singular}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0D9488] dark:text-[#14B8A6]">
                      {item.plural}
                    </td>
                    <td className="py-3.5 px-4 text-xs sm:text-sm text-[#64748B] dark:text-slate-300">
                      {item.rule}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
