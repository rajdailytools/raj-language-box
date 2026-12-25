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
                ? 'bg-[#800F35] text-white border-[#800F35] shadow-xs'
                : 'bg-[#FFF7E8] dark:bg-[#160D12] text-[#252832] dark:text-slate-200 border-[#252832]/12 dark:border-white/12 hover:border-[#800F35]'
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
              className="text-xs font-semibold text-[#69717D] dark:text-slate-400"
            >
              Original Text
            </label>
            <button
              type="button"
              onClick={() =>
                setInput('break language barriers with free online language tools. practice daily and improve your english writing!')
              }
              className="text-xs font-semibold text-[#800F35] dark:text-[#E5A900] hover:underline cursor-pointer"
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
            className="w-full rounded-xl bg-[#FFF7E8]/60 dark:bg-[#160D12] border border-[#252832]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
          />
          <div className="mt-2 flex items-center justify-between text-xs text-[#69717D] dark:text-slate-400 tabular-nums">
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
            <span className="text-xs font-semibold text-[#69717D] dark:text-slate-400">
              Converted Output ({CASE_MODES.find((m) => m.id === activeCase)?.label})
            </span>
          </div>
          <textarea
            readOnly
            rows={7}
            value={converted}
            placeholder="Converted text will appear immediately..."
            aria-label="Converted text output"
            className="w-full rounded-xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#800F35]/25 p-4 text-sm sm:text-base text-[#252832] dark:text-white focus:outline-none"
          />
          <div className="mt-2.5 flex justify-end">
            <CopyButton text={converted} label="Copy Converted Text" disabled={!converted} size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
