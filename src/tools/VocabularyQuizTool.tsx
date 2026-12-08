import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  QuizCategory,
  QuizDifficulty,
} from '../data/quizData';

export function VocabularyQuizTool() {
  const [difficulty, setDifficulty] = useState<'all' | QuizDifficulty>('beginner');
  const [category, setCategory] = useState<'all' | QuizCategory>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Array<{ questionId: string; chosen: number; correct: boolean }>>([]);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const diffOk = difficulty === 'all' || q.difficulty === difficulty;
      const catOk = category === 'all' || q.category === category;
      return diffOk && catOk;
    });
  }, [difficulty, category]);

  const currentQuestion = questions[currentIdx];

  const resetQuiz = (nextDiff = difficulty, nextCat = category) => {
    setDifficulty(nextDiff);
    setCategory(nextCat);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    setAnswers((prev) => [
      ...prev,
      { questionId: currentQuestion.id, chosen: optionIdx, correct: isCorrect },
    ]);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const score = answers.filter((a) => a.correct).length;
  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Difficulty & Category Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#102A43]/10 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mr-1">
            Level:
          </span>
          {(['beginner', 'intermediate', 'advanced', 'all'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => resetQuiz(lvl, category)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                difficulty === lvl
                  ? 'bg-[#0D9488] text-white'
                  : 'bg-[#F0FDFA] dark:bg-[#081B25] text-[#172B3A] dark:text-slate-300 border border-[#102A43]/10 dark:border-white/10 hover:border-[#0D9488]'
              }`}
            >
              {lvl === 'all' ? 'All Levels' : lvl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mr-1">
            Focus:
          </span>
          {(['all', 'meaning', 'synonym', 'antonym'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => resetQuiz(difficulty, cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#102A43] dark:bg-[#14B8A6] text-white dark:text-[#081B25]'
                  : 'bg-[#F0FDFA] dark:bg-[#081B25] text-[#172B3A] dark:text-slate-300 border border-[#102A43]/10 dark:border-white/10 hover:border-[#0D9488]'
              }`}
            >
              {cat === 'all' ? 'Mixed' : `${cat}s`}
            </button>
          ))}
        </div>
      </div>

      {questions.length === 0 ? (
        <p className="text-sm text-[#64748B]">No questions match this filter combination.</p>
      ) : finished ? (
        /* Quiz Summary Screen */
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/25 p-6 sm:p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-7 h-7" />
            </div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
              Quiz Completed
            </p>
            <h3 className="text-3xl font-extrabold text-[#102A43] dark:text-white mt-1 tabular-nums">
              {score} / {questions.length} Correct ({percentage}%)
            </h3>
            <p className="text-sm text-[#64748B] dark:text-slate-300 mt-2 max-w-md mx-auto">
              {percentage >= 80
                ? 'Strong command of these vocabulary terms. Try stepping up to the next difficulty tier.'
                : percentage >= 50
                ? 'Solid progress. Review the explanations below and retake the quiz to lock in tricky words.'
                : 'Great starting practice. Read each explanation carefully and try another round.'}
            </p>
            <button
              type="button"
              onClick={() => resetQuiz()}
              className="mt-5 inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restart Quiz</span>
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#102A43] dark:text-white">
              Answer Review
            </h4>
            {questions.map((q, idx) => {
              const ans = answers[idx];
              const isRight = ans?.correct;
              return (
                <div
                  key={q.id}
                  className="rounded-xl bg-[#F0FDFA]/50 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-bold text-[#102A43] dark:text-white">
                      {idx + 1}. {q.prompt}
                    </p>
                    <span
                      className={`text-xs font-semibold shrink-0 inline-flex items-center gap-1 ${
                        isRight ? 'text-[#0D9488]' : 'text-[#EA5E54]'
                      }`}
                    >
                      {isRight ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {isRight ? 'Correct' : 'Missed'}
                    </span>
                  </div>
                  <p className="text-xs text-[#0D9488] dark:text-[#14B8A6] font-semibold mt-1.5">
                    Correct Answer: {q.options[q.correctIndex]}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Active Question View */
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="font-semibold text-[#64748B] dark:text-slate-400 tabular-nums">
              Question {currentIdx + 1} of {questions.length} ·{' '}
              <span className="capitalize text-[#0D9488] dark:text-[#14B8A6]">
                {currentQuestion.difficulty} · {currentQuestion.category}
              </span>
            </span>
            <span className="font-bold text-[#102A43] dark:text-white tabular-nums">
              Score: {score}
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#F0FDFA] dark:bg-[#081B25] overflow-hidden border border-[#102A43]/8 dark:border-white/8">
            <div
              className="h-full bg-[#0D9488] transition-all duration-200"
              style={{ width: `${((currentIdx + (selectedOption !== null ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>

          <div className="rounded-2xl bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#102A43] dark:text-white mb-5">
              {currentQuestion.prompt}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options.map((opt, idx) => {
                const isChosen = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let styleClass =
                  'bg-white dark:bg-[#102A38] border-[#102A43]/12 dark:border-white/12 text-[#172B3A] dark:text-slate-100 hover:border-[#0D9488]';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    styleClass =
                      'bg-[#0D9488]/12 border-[#0D9488] text-[#102A43] dark:text-white font-semibold';
                  } else if (isChosen && !isCorrect) {
                    styleClass =
                      'bg-[#FF7A70]/15 border-[#EA5E54] text-[#102A43] dark:text-white';
                  } else {
                    styleClass =
                      'bg-white/60 dark:bg-[#102A38]/50 border-[#102A43]/8 dark:border-white/8 text-[#64748B] opacity-75';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={selectedOption !== null}
                    className={`p-4 rounded-xl border text-left text-sm sm:text-base transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0" />
                    )}
                    {selectedOption !== null && isChosen && !isCorrect && (
                      <XCircle className="w-5 h-5 text-[#EA5E54] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="mt-5 pt-4 border-t border-[#102A43]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#172B3A] dark:text-slate-200 leading-relaxed">
                  <strong className="text-[#0D9488] dark:text-[#14B8A6] mr-1.5">
                    {selectedOption === currentQuestion.correctIndex ? 'Correct:' : 'Explanation:'}
                  </strong>
                  {currentQuestion.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold shrink-0 cursor-pointer"
                >
                  <span>{currentIdx + 1 >= questions.length ? 'View Results' : 'Next Question'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
