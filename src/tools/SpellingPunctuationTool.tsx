import { useState } from 'react';
import { CheckCircle2, SpellCheck, Trash2 } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { GrammarIssue, runLocalGrammarCheck } from '../services/languageService';

export function SpellingCheckerTool() {
  const [text, setText] = useState('I beleive we will recieve teh definately seperate enviroment report tommorow.');
  const [corrected, setCorrected] = useState('');
  const [issues, setIssues] = useState<GrammarIssue[]>([]);
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (!text.trim()) return;
    const outcome = runLocalGrammarCheck(text);
    const spellOnly = outcome.issues.filter(
      (item) => item.type === 'spelling' || item.explanation.includes('Duplicate word')
    );
    setCorrected(outcome.correctedText);
    setIssues(spellOnly);
    setChecked(true);
  };

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="spell-in" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1.5">
          English Draft
        </label>
        <textarea
          id="spell-in"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste text to scan for common English spelling mistakes and duplicate words..."
          className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCheck}
          disabled={!text.trim()}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-xl btn-burgundy-3d text-white text-sm font-semibold disabled:opacity-50 cursor-pointer"
        >
          <SpellCheck className="w-4 h-4" />
          Check Spelling
        </button>
        {checked && <CopyButton text={corrected} label="Copy Corrected" />}
        <button
          type="button"
          onClick={() => { setText(''); setCorrected(''); setIssues([]); setChecked(false); }}
          className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#69717D] hover:text-[#800F35] cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          Reset
        </button>
      </div>

      {checked && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/40 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#570D28] dark:text-[#F2C14E]">
                Corrected Preview ({issues.length} spelling issue{issues.length === 1 ? '' : 's'} flagged)
              </span>
              <button
                type="button"
                onClick={() => setText(corrected)}
                className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline cursor-pointer"
              >
                Apply to Editor
              </button>
            </div>
            <p className="text-sm sm:text-base text-[#252832] dark:text-white leading-relaxed">{corrected}</p>
          </div>

          {issues.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {issues.map((issue, idx) => (
                <div key={`${issue.original}-${idx}`} className="rounded-xl bg-white dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4">
                  <p className="text-sm font-bold text-[#252832] dark:text-white">
                    <span className="line-through text-[#69717D] mr-2">{issue.original}</span>
                    <span className="text-[#800F35] dark:text-[#F2C14E]">→ {issue.suggestion}</span>
                  </p>
                  <p className="text-xs text-[#69717D] dark:text-stone-300 mt-1">{issue.explanation}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm font-medium text-[#570D28] dark:text-[#F2C14E] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              No common misspellings detected in local dictionary check.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function PunctuationCheckerTool() {
  const [text, setText] = useState('hello world ,how are you ??i am learning english today');
  const [output, setOutput] = useState('');
  const [notes, setNotes] = useState<string[]>([]);

  const handleFix = () => {
    if (!text.trim()) return;
    let next = text;
    const found: string[] = [];

    if (/\s+([.,!?;:])/.test(next)) {
      found.push('Removed stray spaces before punctuation marks.');
      next = next.replace(/\s+([.,!?;:])/g, '$1');
    }
    if (/([.,!?;:])\1+/.test(next)) {
      found.push('Collapsed repeated punctuation marks (such as "??" or ",,").');
      next = next.replace(/([,;:!?])\1+/g, '$1').replace(/\.{4,}/g, '...');
    }
    if (/([,;!?])([A-Za-z])/.test(next)) {
      found.push('Added missing spaces after punctuation marks.');
      next = next.replace(/([,;!?])([A-Za-z])/g, '$1 $2');
    }
    if (/(^|\s)i(\s|[.,!?']|$)/.test(next)) {
      found.push('Capitalized standalone pronoun "I".');
      next = next.replace(/(^|\s)i(?=\s|[.,!?']|$)/g, '$1I');
    }
    const capped = next.trim().replace(/(^|[.!?]\s+)([a-z])/g, (_, pre, ch) => {
      return pre + ch.toUpperCase();
    });
    if (capped !== next.trim()) {
      found.push('Capitalized sentence openings.');
    }
    next = capped;

    if (next.length > 0 && !/[.!?]$/.test(next)) {
      found.push('Added terminal period (.) at the end of the passage.');
      next += '.';
    }

    setOutput(next);
    setNotes(found);
  };

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="punct-in" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1.5">
          Text to Punctuate
        </label>
        <textarea
          id="punct-in"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={handleFix} disabled={!text.trim()} className="inline-flex items-center gap-2 h-11 px-6 rounded-xl btn-mustard-3d text-[#252832] text-sm font-bold disabled:opacity-50 cursor-pointer">
          <CheckCircle2 className="w-4 h-4" />
          Check Punctuation
        </button>
        {output && <CopyButton text={output} label="Copy Fixed" />}
        <button type="button" onClick={() => { setText(''); setOutput(''); setNotes([]); }} className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#69717D] hover:text-[#800F35] cursor-pointer">
          <Trash2 className="w-4 h-4" />
          Reset
        </button>
      </div>

      {output && (
        <div className="space-y-3">
          <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/45 p-4">
            <p className="text-xs font-bold text-[#570D28] dark:text-[#F2C14E] mb-1.5">Punctuated Result</p>
            <p className="text-sm sm:text-base text-[#252832] dark:text-white leading-relaxed">{output}</p>
          </div>
          {notes.length > 0 ? (
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#69717D] dark:text-stone-300">
              {notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          ) : (
            <p className="text-sm text-[#570D28] dark:text-[#F2C14E] font-medium">Punctuation spacing and capitalization look clean.</p>
          )}
        </div>
      )}
    </div>
  );
}
