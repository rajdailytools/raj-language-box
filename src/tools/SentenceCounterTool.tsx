import { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { analyzeTextStats } from '../utils/textAnalytics';
import { CopyButton } from '../components/CopyButton';

const SAMPLE_PASSAGE = `Clear writing starts with balanced sentence length. When every sentence carries one focused idea, readers move smoothly from point to point.

Dr. Sharma reminded students that short paragraphs improve comprehension on mobile screens. Always review your draft aloud before publishing!`;

export function SentenceCounterTool() {
  const [text, setText] = useState('');

  const stats = useMemo(() => analyzeTextStats(text), [text]);

  const statsSummary = `Sentences: ${stats.sentences}\nWords: ${stats.words}\nCharacters: ${stats.characters}\nCharacters (no spaces): ${stats.charactersNoSpaces}\nParagraphs: ${stats.paragraphs}\nAverage words/sentence: ${stats.avgWordsPerSentence}`;

  return (
    <div className="space-y-6">
      {/* Live Metric Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {[
          { label: 'Sentences', value: stats.sentences, highlight: true },
          { label: 'Words', value: stats.words },
          { label: 'Characters', value: stats.characters },
          { label: 'Paragraphs', value: stats.paragraphs },
        ].map((metric) => (
          <div
            key={metric.label}
            className={`rounded-2xl p-4 border ${
              metric.highlight
                ? 'bg-[#0D9488] text-white border-[#0D9488]'
                : 'bg-[#F0FDFA] dark:bg-[#081B25] text-[#102A43] dark:text-white border-[#102A43]/10 dark:border-white/10'
            }`}
          >
            <p
              className={`text-xs font-semibold ${
                metric.highlight ? 'text-teal-50' : 'text-[#64748B] dark:text-slate-400'
              }`}
            >
              {metric.label}
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold mt-1 tabular-nums">
              {metric.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Secondary Stats Bar */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#64748B] dark:text-slate-300 bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 rounded-xl px-4 py-3 tabular-nums">
        <span>
          Characters (no spaces): <strong className="text-[#102A43] dark:text-white">{stats.charactersNoSpaces.toLocaleString()}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Avg. words/sentence: <strong className="text-[#102A43] dark:text-white">{stats.avgWordsPerSentence}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Est. reading time: <strong className="text-[#102A43] dark:text-white">{stats.readingTimeMinutes} min</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Est. speaking time: <strong className="text-[#102A43] dark:text-white">{stats.speakingTimeMinutes} min</strong>
        </span>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="sentence-counter-input"
            className="text-xs font-semibold text-[#64748B] dark:text-slate-400"
          >
            Paste or Type Your Text
          </label>
          <button
            type="button"
            onClick={() => setText(SAMPLE_PASSAGE)}
            className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline cursor-pointer"
          >
            Load Sample Text
          </button>
        </div>

        <textarea
          id="sentence-counter-input"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste an essay, email, or article to count sentences, words, characters, and paragraphs in real time..."
          className="w-full rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 p-4 text-sm sm:text-base text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0D9488]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={text} label="Copy Text" disabled={!text} />
        <CopyButton text={statsSummary} label="Copy Statistics" disabled={!text} />
        <button
          type="button"
          onClick={() => setText('')}
          disabled={!text}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#102A43]/15 dark:border-white/15 text-sm font-semibold text-[#64748B] hover:text-[#EA5E54] disabled:opacity-40 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear</span>
        </button>
      </div>
    </div>
  );
}
