import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Info,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface SpeakingTopic {
  id: string;
  title: string;
  category: string;
  durationMinutes: number;
  completedDates: string[];
}

interface SpeakingState {
  dailyGoalMinutes: number;
  topics: SpeakingTopic[];
  dailyLog: Record<string, number>; // YYYY-MM-DD -> minutes practiced
}

const CATEGORIES = ['Daily Life', 'Job Interview', 'Presentation', 'Storytelling', 'Debate'];

const PROMPT_IDEAS: Array<{ title: string; category: string; durationMinutes: number }> = [
  { title: 'Introduce yourself and your learning goals clearly in 2 minutes', category: 'Daily Life', durationMinutes: 5 },
  { title: 'Explain a challenge you solved at school or work (STAR method)', category: 'Job Interview', durationMinutes: 10 },
  { title: 'Summarize an article or book chapter you read this week', category: 'Presentation', durationMinutes: 8 },
  { title: 'Describe a memorable travel experience with vivid details', category: 'Storytelling', durationMinutes: 5 },
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getLast7Days(): Array<{ iso: string; label: string }> {
  const days: Array<{ iso: string; label: string }> = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - i);
    const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
      dt.getDate()
    ).padStart(2, '0')}`;
    const label = dt.toLocaleDateString('en-US', { weekday: 'short' });
    days.push({ iso, label });
  }
  return days;
}

function calculateStreak(dailyLog: Record<string, number>, goalMinutes: number): number {
  let streak = 0;
  const cursor = new Date();
  const todayIso = getTodayIso();

  // If today hasn't met goal yet, check starting from yesterday so active streak stays encouraging
  if ((dailyLog[todayIso] || 0) < Math.min(1, goalMinutes)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  for (let i = 0; i < 365; i++) {
    const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(
      cursor.getDate()
    ).padStart(2, '0')}`;
    if ((dailyLog[iso] || 0) > 0) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

const INITIAL_STATE: SpeakingState = {
  dailyGoalMinutes: 15,
  topics: [
    {
      id: 'topic-1',
      title: 'Two-minute daily reflection: describe your plans for today',
      category: 'Daily Life',
      durationMinutes: 5,
      completedDates: [],
    },
    {
      id: 'topic-2',
      title: 'Practice answering "Tell me about your strengths and projects"',
      category: 'Job Interview',
      durationMinutes: 10,
      completedDates: [],
    },
  ],
  dailyLog: {},
};

export function SpeakingPracticePlannerTool() {
  const [state, setState] = useLocalStorage<SpeakingState>(
    'rajlanguagebox_speaking_planner_v1',
    INITIAL_STATE
  );
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [duration, setDuration] = useState(10);

  // Countdown Timer state
  const [activeTimerTopicId, setActiveTimerTopicId] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const today = getTodayIso();
  const todayMinutes = state.dailyLog[today] || 0;
  const goalPct = Math.min(100, Math.round((todayMinutes / Math.max(1, state.dailyGoalMinutes)) * 100));
  const streak = useMemo(
    () => calculateStreak(state.dailyLog, state.dailyGoalMinutes),
    [state.dailyLog, state.dailyGoalMinutes]
  );
  const last7Days = useMemo(() => getLast7Days(), []);
  const weeklyTotal = last7Days.reduce((acc, d) => acc + (state.dailyLog[d.iso] || 0), 0);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newTopic: SpeakingTopic = {
      id: `topic-${Date.now()}`,
      title: title.trim(),
      category,
      durationMinutes: Math.max(1, Math.min(120, Number(duration) || 5)),
      completedDates: [],
    };
    setState((prev) => ({
      ...prev,
      topics: [newTopic, ...prev.topics],
    }));
    setTitle('');
  };

  const addPromptIdea = (idea: (typeof PROMPT_IDEAS)[number]) => {
    const exists = state.topics.some((t) => t.title === idea.title);
    if (exists) return;
    setState((prev) => ({
      ...prev,
      topics: [
        {
          id: `topic-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: idea.title,
          category: idea.category,
          durationMinutes: idea.durationMinutes,
          completedDates: [],
        },
        ...prev.topics,
      ],
    }));
  };

  const toggleCompleteToday = (topic: SpeakingTopic) => {
    const alreadyDone = topic.completedDates.includes(today);
    setState((prev) => {
      const nextTopics = prev.topics.map((t) => {
        if (t.id !== topic.id) return t;
        return {
          ...t,
          completedDates: alreadyDone
            ? t.completedDates.filter((d) => d !== today)
            : [...t.completedDates, today],
        };
      });
      const currentLog = prev.dailyLog[today] || 0;
      const nextLogVal = alreadyDone
        ? Math.max(0, currentLog - topic.durationMinutes)
        : currentLog + topic.durationMinutes;

      return {
        ...prev,
        topics: nextTopics,
        dailyLog: {
          ...prev.dailyLog,
          [today]: nextLogVal,
        },
      };
    });
  };

  const deleteTopic = (id: string) => {
    setState((prev) => ({
      ...prev,
      topics: prev.topics.filter((t) => t.id !== id),
    }));
    if (activeTimerTopicId === id) {
      setTimerRunning(false);
      setActiveTimerTopicId(null);
    }
  };

  const startTimerForTopic = (topic: SpeakingTopic) => {
    setActiveTimerTopicId(topic.id);
    setSecondsLeft(topic.durationMinutes * 60);
    setTimerRunning(true);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const activeTopic = state.topics.find((t) => t.id === activeTimerTopicId);
  const maxChartVal = Math.max(
    state.dailyGoalMinutes,
    ...last7Days.map((d) => state.dailyLog[d.iso] || 0),
    10
  );

  return (
    <div className="space-y-6">
      {/* Honest Scope Disclosure */}
      <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-300">
        <Info className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
        <span>
          This tool is a self-guided speaking habit, topic, timer, and weekly streak planner stored locally in your browser. It does not record audio or perform automated pronunciation grading.
        </span>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#102A43] text-white p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#14B8A6]">Today’s Goal Progress</span>
            <span className="text-xs font-mono text-slate-300 tabular-nums">{goalPct}%</span>
          </div>
          <p className="text-3xl font-extrabold mt-2 tabular-nums">
            {todayMinutes}{' '}
            <span className="text-sm font-normal text-slate-300">
              / {state.dailyGoalMinutes} mins
            </span>
          </p>
          <div className="w-full h-2 rounded-full bg-white/15 mt-3 overflow-hidden">
            <div
              className="h-full bg-[#14B8A6] transition-all duration-300"
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] dark:text-slate-400">
            <span>Daily Practice Streak</span>
            <Flame className="w-4 h-4 text-[#FF7A70]" />
          </div>
          <p className="text-3xl font-extrabold text-[#102A43] dark:text-white mt-2 tabular-nums">
            {streak} {streak === 1 ? 'Day' : 'Days'}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2">
            Complete any session today to keep your streak active.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] dark:text-slate-400">
            <span>Daily Target (Minutes)</span>
            <Clock className="w-4 h-4 text-[#0D9488]" />
          </div>
          <div className="flex items-center gap-2 mt-2">
            {[10, 15, 20, 30].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => setState((prev) => ({ ...prev, dailyGoalMinutes: mins }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                  state.dailyGoalMinutes === mins
                    ? 'bg-[#0D9488] text-white'
                    : 'bg-white dark:bg-[#102A38] border border-[#102A43]/12 dark:border-white/12 text-[#102A43] dark:text-white hover:border-[#0D9488]'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>
          <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2 tabular-nums">
            7-day total: <strong className="text-[#102A43] dark:text-white">{weeklyTotal} mins</strong>
          </p>
        </div>
      </div>

      {/* Live Session Timer Banner (when active) */}
      {activeTopic && (
        <div className="rounded-2xl bg-[#0D9488]/10 dark:bg-[#0D9488]/15 border border-[#0D9488]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
              Active Practice Session · {activeTopic.category}
            </p>
            <p className="text-sm sm:text-base font-bold text-[#102A43] dark:text-white mt-0.5">
              {activeTopic.title}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl font-extrabold text-[#102A43] dark:text-white tabular-nums">
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pause timer' : 'Resume timer'}
              className="h-10 px-4 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{timerRunning ? 'Pause' : 'Resume'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(activeTopic.durationMinutes * 60);
              }}
              aria-label="Reset timer"
              className="h-10 w-10 rounded-xl bg-white dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 flex items-center justify-center text-[#102A43] dark:text-white cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Split: Add Topic + Topic List & Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-5">
          <form
            onSubmit={handleAddTopic}
            className="rounded-2xl bg-[#F0FDFA]/80 dark:bg-[#081B25] border border-[#0D9488]/18 dark:border-white/10 p-5 space-y-4"
          >
            <h3 className="text-base font-bold text-[#102A43] dark:text-white">
              Add Practice Topic
            </h3>

            <div>
              <label
                htmlFor="sp-topic"
                className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1"
              >
                Speaking Topic or Prompt
              </label>
              <input
                id="sp-topic"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Explain my favorite technology project in 3 minutes"
                className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="sp-cat"
                  className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1"
                >
                  Category
                </label>
                <select
                  id="sp-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="sp-duration"
                  className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1"
                >
                  Duration (mins)
                </label>
                <input
                  id="sp-duration"
                  type="number"
                  min={1}
                  max={120}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white tabular-nums focus:outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Topic</span>
            </button>
          </form>

          {/* Weekly Progress Bar Chart */}
          <div className="rounded-2xl bg-[#F0FDFA]/80 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#102A43] dark:text-white">
                7-Day Weekly Progress
              </h3>
              <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                Goal: {state.dailyGoalMinutes}m/day
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-32 pt-4">
              {last7Days.map((day) => {
                const mins = state.dailyLog[day.iso] || 0;
                const barHeight = Math.max(6, Math.round((mins / maxChartVal) * 100));
                const metGoal = mins >= state.dailyGoalMinutes;
                return (
                  <div key={day.iso} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[11px] font-mono text-[#64748B] dark:text-slate-400 tabular-nums">
                      {mins > 0 ? `${mins}m` : '0'}
                    </span>
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          metGoal
                            ? 'bg-[#0D9488]'
                            : mins > 0
                            ? 'bg-[#14B8A6]/70'
                            : 'bg-[#102A43]/10 dark:bg-white/10'
                        }`}
                        style={{ height: `${barHeight}%` }}
                      />
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        day.iso === today
                          ? 'text-[#0D9488] dark:text-[#14B8A6]'
                          : 'text-[#64748B] dark:text-slate-400'
                      }`}
                    >
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Practice Topics List & Starter Prompts */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#102A43] dark:text-white">
              Your Speaking Topics ({state.topics.length})
            </h3>

            {state.topics.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#102A43]/20 dark:border-white/15 p-8 text-center text-sm text-[#64748B]">
                Add a speaking topic on the left or pick a starter prompt below.
              </div>
            ) : (
              state.topics.map((topic) => {
                const doneToday = topic.completedDates.includes(today);
                return (
                  <div
                    key={topic.id}
                    className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      doneToday
                        ? 'bg-[#0D9488]/8 border-[#0D9488]/35'
                        : 'bg-[#F0FDFA]/50 dark:bg-[#081B25] border-[#102A43]/10 dark:border-white/10'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-slate-400 mb-1">
                        <span className="font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                          {topic.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{topic.durationMinutes} mins</span>
                        {doneToday && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#0D9488]">Completed today</span>
                          </>
                        )}
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-[#102A43] dark:text-white">
                        {topic.title}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startTimerForTopic(topic)}
                        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-xs font-semibold text-[#102A43] dark:text-white hover:border-[#0D9488] cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 text-[#0D9488]" />
                        <span>Timer</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompleteToday(topic)}
                        className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          doneToday
                            ? 'bg-[#0D9488] text-white'
                            : 'bg-[#102A43] dark:bg-[#14B8A6] text-white dark:text-[#081B25]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{doneToday ? 'Done' : 'Complete'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteTopic(topic.id)}
                        aria-label={`Delete topic ${topic.title}`}
                        className="p-2 rounded-lg text-[#64748B] hover:text-[#EA5E54] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-4 border-t border-[#102A43]/10 dark:border-white/10 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              Curated Speaking Prompts (Click to add)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROMPT_IDEAS.map((idea) => (
                <button
                  key={idea.title}
                  type="button"
                  onClick={() => addPromptIdea(idea)}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 hover:border-[#0D9488] text-left transition-colors cursor-pointer"
                >
                  <p className="text-[11px] font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                    {idea.category} · {idea.durationMinutes} mins
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#102A43] dark:text-slate-100 mt-1 leading-snug">
                    {idea.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
