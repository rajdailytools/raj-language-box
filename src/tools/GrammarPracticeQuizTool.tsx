import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { GRAMMAR_QUESTIONS } from '../data/practiceData';

export function GrammarPracticeQuizTool({ mode }: { mode: 'practice' | 'quiz' }) {
  const [topic, setTopic] = useState<'All' | 'Tenses' | 'Articles' | 'Prepositions' | 'Agreement'>('All');
  const [level, setLevel] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<Array<{ q: string; correct: boolean; explanation: string; rightAnswer: string }>>([]);

  const pool = useMemo(() => {
    const filtered = GRAMMAR_QUESTIONS.filter((item) => {
      const okTopic = mode === 'quiz' || topic === 'All' || item.topic === topic;
      const okLevel = level === 'All' || item.level === level;
      return okTopic && okLevel;
    });
    return filtered.length > 0 ? filtered : GRAMMAR_QUESTIONS;
  }, [topic, level, mode]);

  const current = pool[index];
  const finished = index >= pool.length;

  const reset = (newTopic = topic, newLevel = level) => {
    setTopic(newTopic);
    setLevel(newLevel);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setAnswered([]);
  };

  const handleChoose = (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    const isCorrect = optIdx === current.answerIndex;
    if (isCorrect) setScore((s) => s + 1);
    setAnswered((prev) => [
      ...prev,
      {
        q: current.prompt,
        correct: isCorrect,
        explanation: current.explanation,
        rightAnswer: current.options[current.answerIndex],
      },
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {mode === 'practice' &&
            (['All', 'Tenses', 'Articles', 'Prepositions', 'Agreement'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => reset(t, level)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  topic === t
                    ? 'bg-[#800F35] text-white'
                    : 'bg-[#FFF7E8] dark:bg-[#2D1B25] text-[#570D28] dark:text-stone-200 border border-[#E7DDE0] dark:border-white/15'
                }`}
              >
                {t}
              </button>
            ))}
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => reset(topic, lv)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                level === lv
                  ? 'bg-[#E5A900] text-[#252832]'
                  : 'bg-[#F1F2F4] dark:bg-[#2D1B25] text-[#252832] dark:text-stone-200 border border-[#E7DDE0] dark:border-white/15'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>

        <span className="text-xs font-bold text-[#69717D] dark:text-stone-300 tabular-nums">
          Score: {score} / {answered.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-2xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/45 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#800F35] dark:text-[#F2C14E]">Session Complete</p>
              <h3 className="text-2xl font-extrabold text-[#252832] dark:text-white tabular-nums">
                You scored {score} out of {pool.length} ({Math.round((score / pool.length) * 100)}%)
              </h3>
            </div>
            <button type="button" onClick={() => reset()} className="inline-flex items-center gap-2 h-10 px-5 rounded-xl btn-burgundy-3d text-white text-sm font-semibold cursor-pointer">
              <RotateCcw className="w-4 h-4" />
              Restart
            </button>
          </div>

          <div className="space-y-2.5 pt-2">
            {answered.map((item, i) => (
              <div key={i} className="rounded-xl bg-white dark:bg-[#23151D] border border-[#E7DDE0] dark:border-white/10 p-3.5 text-sm">
                <p className="font-semibold text-[#252832] dark:text-white">
                  {i + 1}. {item.q}
                </p>
                <p className={`text-xs font-bold mt-1 ${item.correct ? 'text-emerald-700 dark:text-emerald-400' : 'text-[#800F35] dark:text-[#F2C14E]'}`}>
                  {item.correct ? 'Correct' : `Correct answer: ${item.rightAnswer}`}
                </p>
                <p className="text-xs text-[#69717D] dark:text-stone-300 mt-0.5">{item.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#69717D] dark:text-stone-400 tabular-nums">
            <span>
              Question {index + 1} of {pool.length} · {current.topic} · {current.level}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[#570D28] dark:text-white leading-snug">
            {current.prompt}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options.map((opt, optIdx) => {
              const isChosen = selected === optIdx;
              const isRight = optIdx === current.answerIndex;
              let style =
                'bg-white dark:bg-[#23151D] border-[#E7DDE0] dark:border-white/15 text-[#252832] dark:text-white hover:border-[#800F35]';
              if (selected !== null) {
                if (isRight) style = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-900 dark:text-emerald-200';
                else if (isChosen) style = 'bg-rose-50 dark:bg-rose-950/40 border-[#800F35] text-[#570D28] dark:text-rose-200';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => handleChoose(optIdx)}
                  className={`flex items-center justify-between gap-2 px-4 py-3.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${style}`}
                >
                  <span>{opt}</span>
                  {selected !== null && isRight && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />}
                  {selected !== null && isChosen && !isRight && <XCircle className="w-4 h-4 shrink-0 text-[#800F35]" />}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E5A900]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#252832] dark:text-stone-100 leading-relaxed">
                <strong>Explanation:</strong> {current.explanation}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIndex((i) => i + 1);
                  setSelected(null);
                }}
                className="h-10 px-5 rounded-xl btn-mustard-3d text-[#252832] text-sm font-bold shrink-0 cursor-pointer"
              >
                {index + 1 === pool.length ? 'View Summary' : 'Next Question'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
