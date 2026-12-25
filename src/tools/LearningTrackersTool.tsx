import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { READING_PASSAGES } from '../data/practiceData';

const PLANNER_KEY = 'rlb_english_planner_v1';
const TRACKER_KEY = 'rlb_language_tracker_v1';

const DEFAULT_DAYS = [
  { day: 'Monday', skill: 'Vocabulary', task: 'Learn 5 new words in Vocabulary Builder', to: '/tools/vocabulary-builder', done: false },
  { day: 'Tuesday', skill: 'Grammar', task: 'Run a 10-question Grammar Practice drill', to: '/tools/grammar-practice-tool', done: false },
  { day: 'Wednesday', skill: 'Speaking', task: 'Answer 2 Conversation Practice Prompts aloud', to: '/tools/conversation-practice-prompts', done: false },
  { day: 'Thursday', skill: 'Reading', task: 'Complete 1 Reading Comprehension passage', to: '/tools/reading-comprehension-practice', done: false },
  { day: 'Friday', skill: 'Writing', task: 'Draft a short paragraph and run Grammar Checker', to: '/tools/english-grammar-checker', done: false },
  { day: 'Saturday', skill: 'Pronunciation', task: 'Shadow 4 words in Pronunciation Practice Tool', to: '/tools/pronunciation-practice-tool', done: false },
  { day: 'Sunday', skill: 'Review', task: 'Take the English Vocabulary Quiz to recap', to: '/tools/english-vocabulary-quiz', done: false },
];

export function EnglishLearningPlannerTool() {
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [minutes, setMinutes] = useState(25);
  const [days, setDays] = useState(() => {
    try {
      const saved = localStorage.getItem(PLANNER_KEY);
      if (saved) return JSON.parse(saved) as typeof DEFAULT_DAYS;
    } catch {}
    return DEFAULT_DAYS;
  });

  useEffect(() => {
    try { localStorage.setItem(PLANNER_KEY, JSON.stringify(days)); } catch {}
  }, [days]);

  const doneCount = days.filter((d) => d.done).length;
  const pct = Math.round((doneCount / days.length) * 100);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <select value={level} onChange={(e) => setLevel(e.target.value as typeof level)} className="h-10 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] text-sm font-semibold text-[#252832] dark:text-white">
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="h-10 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] text-sm font-semibold text-[#252832] dark:text-white">
            {[15, 25, 30, 45, 60].map((m) => <option key={m} value={m}>{m} mins/day</option>)}
          </select>
        </div>

        <button type="button" onClick={() => setDays(DEFAULT_DAYS)} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E7DDE0] text-xs font-semibold text-[#69717D] hover:text-[#800F35] cursor-pointer">
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Week
        </button>
      </div>

      <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/35 p-4 space-y-2">
        <div className="flex justify-between text-xs font-bold text-[#570D28] dark:text-[#F2C14E] tabular-nums">
          <span>{level} Track · {minutes} mins/day</span>
          <span>{doneCount} / {days.length} completed ({pct}%)</span>
        </div>
        <div className="h-2.5 rounded-full bg-[#E7DDE0] dark:bg-white/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#800F35] to-[#E5A900] transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {days.map((d, idx) => (
          <div key={d.day} className={`rounded-xl border p-4 flex items-start gap-3 transition-colors ${d.done ? 'bg-[#FFF7E8]/70 dark:bg-[#2D1B25]/60 border-[#E5A900]/50' : 'bg-white dark:bg-[#1A1015] border-[#E7DDE0] dark:border-white/12'}`}>
            <button
              type="button"
              onClick={() => setDays((prev) => prev.map((item, i) => (i === idx ? { ...item, done: !item.done } : item)))}
              aria-label={`Mark ${d.day} complete`}
              className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer ${d.done ? 'bg-[#800F35] border-[#800F35] text-white' : 'border-[#E7DDE0] bg-white dark:bg-[#23151D]'}`}
            >
              {d.done && <Check className="w-3.5 h-3.5" />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E]">{d.day} · {d.skill} · {minutes} min</p>
              <p className={`text-sm font-medium mt-0.5 ${d.done ? 'line-through text-[#69717D]' : 'text-[#252832] dark:text-white'}`}>{d.task}</p>
              <Link to={d.to} className="inline-block text-xs font-semibold text-[#800F35] dark:text-[#F2C14E] hover:underline mt-1">
                Open tool →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PracticeLogEntry {
  id: string;
  date: string;
  language: string;
  skill: 'Reading' | 'Writing' | 'Listening' | 'Speaking' | 'Vocabulary';
  minutes: number;
  note: string;
}

export function LanguagePracticeTrackerTool() {
  const [entries, setEntries] = useState<PracticeLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(TRACKER_KEY);
      if (saved) return JSON.parse(saved) as PracticeLogEntry[];
    } catch {}
    return [
      { id: 'seed-1', date: new Date().toISOString().slice(0, 10), language: 'English', skill: 'Vocabulary', minutes: 15, note: 'Reviewed 8 academic flashcards' },
    ];
  });
  const [language, setLanguage] = useState('English');
  const [skill, setSkill] = useState<PracticeLogEntry['skill']>('Speaking');
  const [minutes, setMinutes] = useState(20);
  const [note, setNote] = useState('');

  useEffect(() => {
    try { localStorage.setItem(TRACKER_KEY, JSON.stringify(entries)); } catch {}
  }, [entries]);

  const totalMins = entries.reduce((sum, e) => sum + e.minutes, 0);
  const bySkill = (['Reading', 'Writing', 'Listening', 'Speaking', 'Vocabulary'] as const).map((sk) => ({
    skill: sk,
    mins: entries.filter((e) => e.skill === sk).reduce((s, e) => s + e.minutes, 0),
  }));

  const addEntry = () => {
    if (minutes <= 0) return;
    setEntries((prev) => [
      {
        id: `${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        language: language.trim() || 'English',
        skill,
        minutes,
        note: note.trim(),
      },
      ...prev,
    ]);
    setNote('');
  };

  const exportCsv = () => {
    const header = 'Date,Language,Skill,Minutes,Note';
    const rows = entries.map((e) => `${e.date},"${e.language}",${e.skill},${e.minutes},"${e.note.replace(/"/g, '""')}"`);
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'language-practice-log.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        <input value={language} onChange={(e) => setLanguage(e.target.value)} placeholder="Language" className="h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] text-sm text-[#252832] dark:text-white" />
        <select value={skill} onChange={(e) => setSkill(e.target.value as PracticeLogEntry['skill'])} className="h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] text-sm font-semibold text-[#252832] dark:text-white">
          <option>Reading</option>
          <option>Writing</option>
          <option>Listening</option>
          <option>Speaking</option>
          <option>Vocabulary</option>
        </select>
        <input type="number" min={1} max={300} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] text-sm text-[#252832] dark:text-white tabular-nums" />
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Quick note..." className="h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] text-sm text-[#252832] dark:text-white" />
        <button type="button" onClick={addEntry} className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl btn-burgundy-3d text-white text-sm font-semibold cursor-pointer">
          <Plus className="w-4 h-4" />
          Log Session
        </button>
      </div>

      <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-[#570D28] dark:text-[#F2C14E] tabular-nums">
            Total Logged: {totalMins} minutes · {entries.length} session{entries.length === 1 ? '' : 's'}
          </p>
          <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline cursor-pointer">
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs tabular-nums">
          {bySkill.map((b) => (
            <div key={b.skill} className="rounded-lg bg-white dark:bg-[#23151D] border border-[#E7DDE0] dark:border-white/10 p-2.5">
              <p className="text-[#69717D]">{b.skill}</p>
              <p className="font-extrabold text-[#252832] dark:text-white text-base">{b.mins}m</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {entries.map((entry) => (
          <div key={entry.id} className="rounded-xl bg-white dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 px-4 py-3 flex items-center justify-between gap-3 text-sm">
            <div className="min-w-0">
              <p className="font-bold text-[#252832] dark:text-white">
                {entry.language} · {entry.skill} · <span className="text-[#800F35] dark:text-[#F2C14E] tabular-nums">{entry.minutes} min</span>
              </p>
              <p className="text-xs text-[#69717D] dark:text-stone-400 truncate">
                {entry.date}{entry.note ? ` · ${entry.note}` : ''}
              </p>
            </div>
            <button type="button" onClick={() => setEntries((p) => p.filter((x) => x.id !== entry.id))} aria-label="Remove session" className="text-[#69717D] hover:text-[#800F35] cursor-pointer p-1">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReadingComprehensionTool() {
  const [passageIdx, setPassageIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const passage = READING_PASSAGES[passageIdx];

  const switchPassage = (idx: number) => {
    setPassageIdx(idx);
    setAnswers({});
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {READING_PASSAGES.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => switchPassage(idx)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              passageIdx === idx ? 'bg-[#800F35] text-white' : 'bg-[#FFF7E8] dark:bg-[#2D1B25] text-[#570D28] dark:text-stone-200 border border-[#E7DDE0]'
            }`}
          >
            {p.level}: {p.title}
          </button>
        ))}
      </div>

      <article className="rounded-2xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-5 sm:p-7 space-y-3">
        <p className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E]">{passage.level} Passage</p>
        <h3 className="text-xl font-extrabold text-[#570D28] dark:text-white">{passage.title}</h3>
        <p className="text-sm sm:text-base text-[#252832] dark:text-stone-200 leading-relaxed">{passage.text}</p>
      </article>

      <div className="space-y-4">
        {passage.questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          return (
            <div key={q.question} className="rounded-xl bg-white dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4 space-y-3">
              <p className="font-bold text-sm sm:text-base text-[#252832] dark:text-white">{qIdx + 1}. {q.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isRight = optIdx === q.answerIndex;
                  const isPicked = picked === optIdx;
                  let cls = 'bg-[#FFFDF9] dark:bg-[#23151D] border-[#E7DDE0] text-[#252832] dark:text-stone-200 hover:border-[#800F35]';
                  if (picked !== undefined) {
                    if (isRight) cls = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-900 dark:text-emerald-200';
                    else if (isPicked) cls = 'bg-rose-50 dark:bg-rose-950/40 border-[#800F35] text-[#570D28] dark:text-rose-200';
                  }
                  return (
                    <button key={opt} type="button" onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))} className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium cursor-pointer ${cls}`}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {picked !== undefined && (
                <p className="text-xs text-[#69717D] dark:text-stone-300">
                  <strong>Note:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
