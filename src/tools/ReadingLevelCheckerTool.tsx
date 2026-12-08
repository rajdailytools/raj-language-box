import { useMemo, useState } from 'react';
import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import { analyzeEnglishReadability } from '../utils/textAnalytics';

const SAMPLE_TEXTS = [
  {
    label: 'Plain English Article',
    text: 'Learning a new language becomes easier when you practice a little each day. Start with simple sentences and common words. Read short stories aloud to build natural rhythm. Over time, your confidence grows and complex grammar starts to feel familiar.',
  },
  {
    label: 'Academic Passage',
    text: 'Contemporary computational linguistics investigates morphological patterns and syntactic structures across multilingual corpora. Nevertheless, quantitative readability formulas predominantly evaluate surface-level lexical syllabification and sentence length rather than conceptual density or rhetorical coherence.',
  },
];

export function ReadingLevelCheckerTool() {
  const [text, setText] = useState(SAMPLE_TEXTS[0].text);

  const report = useMemo(() => analyzeEnglishReadability(text), [text]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#64748B] dark:text-slate-400 font-medium">Compare samples:</span>
          {SAMPLE_TEXTS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setText(s.text)}
              className="px-3 py-1.5 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#0D9488] hover:text-white font-medium transition-colors cursor-pointer"
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setText('')}
          disabled={!text}
          className="inline-flex items-center gap-1 font-semibold text-[#64748B] hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      <div>
        <label
          htmlFor="readability-input"
          className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
        >
          English Text Passage
        </label>
        <textarea
          id="readability-input"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste an English paragraph or article (50+ words recommended) to estimate reading difficulty..."
          className="w-full rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
        />
      </div>

      {report.hasNonLatinWarning && (
        <div
          role="alert"
          className="rounded-xl bg-[#FF7A70]/12 border border-[#FF7A70]/40 p-4 flex items-start gap-3 text-sm"
        >
          <AlertTriangle className="w-5 h-5 text-[#EA5E54] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-[#102A43] dark:text-white">
              English-Only Readability Formula Warning
            </p>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 mt-1">
              Non-Latin characters (such as Hindi Devanagari or other scripts) were detected. Flesch Reading Ease and Flesch-Kincaid Grade Level are calibrated exclusively for English and are not reliable measurements for Hindi or other languages.
            </p>
          </div>
        </div>
      )}

      {report.words > 0 && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#102A43] text-white p-5">
              <p className="text-xs font-semibold text-[#14B8A6]">Flesch Reading Ease</p>
              <p className="text-4xl font-extrabold mt-1 tabular-nums">
                {report.fleschReadingEase}
                <span className="text-base font-normal text-slate-300"> / 100</span>
              </p>
              <p className="text-sm font-semibold text-white mt-2">{report.levelLabel}</p>
            </div>

            <div className="rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 p-5">
              <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                Flesch-Kincaid Grade Level
              </p>
              <p className="text-4xl font-extrabold text-[#102A43] dark:text-white mt-1 tabular-nums">
                Grade {report.fleschKincaidGrade}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2">
                Approximate U.S. school grade level
              </p>
            </div>

            <div className="rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 p-5">
              <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                Gunning Fog Index
              </p>
              <p className="text-4xl font-extrabold text-[#102A43] dark:text-white mt-1 tabular-nums">
                {report.gunningFog}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2">
                Estimated years of formal schooling
              </p>
            </div>
          </div>

          {/* Visual Reading Ease Bar */}
          <div className="rounded-xl bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#102A43] dark:text-white">Readability Scale (0 = Technical · 100 = Very Easy)</span>
              <span className="text-[#0D9488] dark:text-[#14B8A6] tabular-nums">{report.fleschReadingEase} / 100</span>
            </div>
            <div className="w-full h-3 rounded-full bg-[#102A43]/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF7A70] via-[#14B8A6] to-[#0D9488] transition-all duration-300"
                style={{ width: `${Math.max(4, report.fleschReadingEase)}%` }}
              />
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 pt-1">
              {report.audienceSummary}
            </p>
          </div>

          {/* Granular Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 tabular-nums">
            {[
              { label: 'English Words', value: report.words },
              { label: 'Sentences', value: report.sentences },
              { label: 'Est. Syllables', value: report.syllables },
              { label: 'Complex Words (3+ syl)', value: report.complexWords },
              { label: 'Avg. Words / Sentence', value: report.avgWordsPerSentence },
              { label: 'Avg. Syllables / Word', value: report.avgSyllablesPerWord },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-3.5"
              >
                <p className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                  {item.label}
                </p>
                <p className="text-lg font-bold text-[#102A43] dark:text-white mt-0.5">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Limitations Disclosure */}
          <div className="rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-300">
            <Info className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-[#102A43] dark:text-white">
                Formula Limitations &amp; Guidance
              </p>
              <p>
                Flesch Reading Ease (<code className="font-mono text-xs">206.835 − 1.015 × ASL − 84.6 × ASW</code>) estimates surface complexity from English word length and sentence length only. It does not measure factual accuracy, specialized subject difficulty, or non-English scripts such as Hindi.
                {report.isShortSample ? ' Note: Your sample has fewer than 40 words, so scores may fluctuate widely until you add a longer passage.' : ''}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
