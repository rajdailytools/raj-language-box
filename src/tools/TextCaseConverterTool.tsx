import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { CaseType, convertTextCase } from '../utils/textAnalytics';
import { CopyButton } from '../components/CopyButton';

const CASE_MODES: Array<{ id: CaseType; label: string; sample: string }> = [
  { id: 'upper', label: 'UPPERCASE', sample: 'HELLO WORLD' },
  { id: 'lower', label: 'lowercase', sample: 'hello world' },
  { id: 'title', label: 'Title Case', sample: 'Break Language Barriers with Tools' },
  { id: 'sentence', label: 'Sentence case', sample: 'Break language barriers today.' },
  { id: 'capitalized', label: 'Capitalized Case', sample: 'Every Single Word Capitalized' },
  { id: 'alternating', label: 'aLtErNaTiNg cAsE', sample: 'aLtErNaTiNg cAsE' },
];

export function TextCaseConverterTool() {
  const [input, setInput] = useState('');
  const [activeCase, setActiveCase] = useState<CaseType>('title');

  const converted = convertTextCase(input, activeCase);
  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      {/* Case Selection Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {CASE_MODES.map((mode) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => setActiveCase(mode.id)}
            className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all text-center cursor-pointer ${
              activeCase === mode.id
                ? 'bg-[#0D9488] text-white border-[#0D9488] shadow-xs'
                : 'bg-[#F0FDFA] dark:bg-[#081B25] text-[#102A43] dark:text-slate-200 border-[#102A43]/12 dark:border-white/12 hover:border-[#0D9488]'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="case-input"
              className="text-xs font-semibold text-[#64748B] dark:text-slate-400"
            >
              Original Text
            </label>
            <button
              type="button"
              onClick={() =>
                setInput('break language barriers with free online language tools. practice daily and improve your english writing!')
              }
              className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline cursor-pointer"
            >
              Load Sample
            </button>
          </div>
          <textarea
            id="case-input"
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste or type text here to convert its capitalization..."
            className="w-full rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
          />
          <div className="mt-2 flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
            <span>{input.length} chars · {wordCount} words</span>
            <button
              type="button"
              onClick={() => setInput('')}
              disabled={!input}
              className="inline-flex items-center gap-1 font-semibold hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Input</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
              Converted Output ({CASE_MODES.find((m) => m.id === activeCase)?.label})
            </span>
          </div>
          <textarea
            readOnly
            rows={7}
            value={converted}
            placeholder="Converted text will appear immediately..."
            aria-label="Converted text output"
            className="w-full rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/25 p-4 text-sm sm:text-base text-[#102A43] dark:text-white focus:outline-none"
          />
          <div className="mt-2.5 flex justify-end">
            <CopyButton text={converted} label="Copy Converted Text" disabled={!converted} size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
