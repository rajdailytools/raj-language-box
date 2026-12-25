import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { VERB_DATASET } from '../data/verbsData';
import { findVerbForms } from '../utils/textAnalytics';
import { CopyButton } from '../components/CopyButton';

const FEATURED_VERBS = ['write', 'speak', 'go', 'teach', 'begin', 'choose', 'understand', 'study'];

export function VerbFormsFinderTool() {
  const [query, setQuery] = useState('write');
  const [tableFilter, setTableFilter] = useState('');

  const outcome = useMemo(() => findVerbForms(query), [query]);

  const filteredTable = useMemo(() => {
    const q = tableFilter.trim().toLowerCase();
    if (!q) return VERB_DATASET.slice(0, 24);
    return VERB_DATASET.filter(
      (v) =>
        v.base.includes(q) ||
        v.pastSimple.includes(q) ||
        v.pastParticiple.includes(q)
    ).slice(0, 30);
  }, [tableFilter]);

  const copySummary = outcome
    ? `Verb: ${outcome.record.base} (${outcome.record.type})\nV1 Base: ${outcome.record.base}\nV2 Past Simple: ${outcome.record.pastSimple}\nV3 Past Participle: ${outcome.record.pastParticiple}\nV4 Present Participle (-ing): ${outcome.record.presentParticiple}\nV5 3rd Person Singular: ${outcome.record.thirdPerson}\nExample: ${outcome.record.example}`
    : '';

  return (
    <div className="space-y-7">
      <div className="space-y-3">
        <label
          htmlFor="verb-search"
          className="block text-xs font-semibold text-[#69717D] dark:text-slate-400"
        >
          Enter an English Verb (Base, Past, or Participle form)
        </label>
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#800F35] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="verb-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., write, went, spoken, teach, study..."
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#FFF7E8]/70 dark:bg-[#160D12] border border-[#252832]/15 dark:border-white/15 text-sm sm:text-base text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#69717D] dark:text-slate-400 font-medium">Quick verbs:</span>
          {FEATURED_VERBS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setQuery(v)}
              className="px-3 py-1.5 rounded-lg bg-[#FFF7E8] dark:bg-[#160D12] border border-[#800F35]/20 text-[#800F35] dark:text-[#E5A900] hover:bg-[#800F35] hover:text-white font-medium transition-colors cursor-pointer"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {outcome ? (
        <div className="rounded-2xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#800F35]/25 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#252832]/10 dark:border-white/10">
            <div>
              <p className="text-xs font-semibold text-[#800F35] dark:text-[#E5A900]">
                {outcome.record.type} Verb ·{' '}
                {outcome.fromDataset ? 'Curated Built-in Dataset' : 'Regular Rule Estimate'}
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#252832] dark:text-white capitalize mt-0.5">
                to {outcome.record.base}
              </h3>
            </div>
            <CopyButton text={copySummary} label="Copy All Forms" size="sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { label: 'V1 · Base Form', value: outcome.record.base },
              { label: 'V2 · Past Simple', value: outcome.record.pastSimple },
              { label: 'V3 · Past Participle', value: outcome.record.pastParticiple },
              { label: 'V4 · Present (-ing)', value: outcome.record.presentParticiple },
              { label: 'V5 · 3rd Person (-s)', value: outcome.record.thirdPerson },
            ].map((form) => (
              <div
                key={form.label}
                className="rounded-xl bg-white dark:bg-[#24131C] border border-[#252832]/10 dark:border-white/10 p-4"
              >
                <p className="text-xs font-medium text-[#69717D] dark:text-slate-400">
                  {form.label}
                </p>
                <p className="text-lg font-extrabold text-[#252832] dark:text-white mt-1">
                  {form.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white dark:bg-[#24131C] border border-[#252832]/10 dark:border-white/10 p-4">
            <p className="text-xs font-semibold text-[#69717D] dark:text-slate-400 mb-1">
              Example Sentence
            </p>
            <p className="text-sm sm:text-base text-[#252832] dark:text-slate-100 italic">
              "{outcome.record.example}"
            </p>
          </div>

          {outcome.note && (
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#69717D] dark:text-slate-300 bg-white/80 dark:bg-[#24131C]/80 rounded-xl p-3.5 border border-[#252832]/10 dark:border-white/10">
              <Info className="w-4 h-4 text-[#800F35] shrink-0 mt-0.5" />
              <span>{outcome.note}</span>
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-[#69717D] dark:text-slate-400">
          Enter a valid single English verb (letters only) to display its five tense forms.
        </p>
      )}

      {/* Built-in Reference Table */}
      <div className="pt-4 border-t border-[#252832]/10 dark:border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#252832] dark:text-white">
              Built-in English Verb Dataset ({VERB_DATASET.length} Verbs)
            </h3>
            <p className="text-xs text-[#69717D] dark:text-slate-400">
              Click any row to inspect all five forms and its example sentence.
            </p>
          </div>
          <input
            type="text"
            value={tableFilter}
            onChange={(e) => setTableFilter(e.target.value)}
            placeholder="Filter reference table..."
            aria-label="Filter verb reference table"
            className="h-9 px-3.5 rounded-lg bg-[#FFF7E8]/70 dark:bg-[#160D12] border border-[#252832]/15 dark:border-white/15 text-xs sm:text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
          />
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#252832]/10 dark:border-white/10">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#FFF7E8] dark:bg-[#160D12] text-[#69717D] dark:text-slate-400 border-b border-[#252832]/10 dark:border-white/10">
                <th className="py-2.5 px-3.5 font-bold">Base (V1)</th>
                <th className="py-2.5 px-3.5 font-bold">Past Simple (V2)</th>
                <th className="py-2.5 px-3.5 font-bold">Past Participle (V3)</th>
                <th className="py-2.5 px-3.5 font-bold">-ing Form</th>
                <th className="py-2.5 px-3.5 font-bold">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252832]/8 dark:divide-white/8">
              {filteredTable.map((v) => (
                <tr
                  key={v.base}
                  onClick={() => setQuery(v.base)}
                  className="bg-white dark:bg-[#24131C] hover:bg-[#FFF7E8] dark:hover:bg-[#160D12] cursor-pointer transition-colors"
                >
                  <td className="py-2.5 px-3.5 font-bold text-[#800F35] dark:text-[#E5A900]">
                    {v.base}
                  </td>
                  <td className="py-2.5 px-3.5 text-[#252832] dark:text-white">{v.pastSimple}</td>
                  <td className="py-2.5 px-3.5 text-[#252832] dark:text-white">{v.pastParticiple}</td>
                  <td className="py-2.5 px-3.5 text-[#69717D] dark:text-slate-300">{v.presentParticiple}</td>
                  <td className="py-2.5 px-3.5 text-[#69717D] dark:text-slate-400">{v.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
