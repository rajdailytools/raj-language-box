import { useEffect, useState } from 'react';
import { Eye, EyeOff, Pause, Play, RefreshCw, Volume2 } from 'lucide-react';
import { CONVERSATION_PROMPTS, DAILY_SPEAKING_TOPICS, DIALOGUE_SCRIPTS } from '../data/practiceData';
import { CopyButton } from '../components/CopyButton';

function speakLine(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    window.speechSynthesis.speak(u);
  } catch {}
}

export function ConversationPromptsTool() {
  const [idx, setIdx] = useState(0);
  const prompt = CONVERSATION_PROMPTS[idx];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {CONVERSATION_PROMPTS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              i === idx ? 'bg-[#800F35] text-white' : 'bg-[#FFF7E8] dark:bg-[#2D1B25] text-[#570D28] dark:text-stone-200 border border-[#E7DDE0]'
            }`}
          >
            {item.category}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/40 p-6 space-y-4">
        <p className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E]">{prompt.category} · {prompt.level}</p>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#570D28] dark:text-white leading-snug">
          {prompt.prompt}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E7DDE0] dark:border-white/10 text-sm">
          <div>
            <p className="text-xs font-bold text-[#570D28] dark:text-[#F2C14E] mb-1.5">Follow-Up Questions</p>
            <ul className="list-disc pl-4 space-y-1 text-[#252832] dark:text-stone-200">
              {prompt.followUps.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold text-[#69717D] mb-1.5">Useful Starter Phrases</p>
            <ul className="list-disc pl-4 space-y-1 text-[#252832] dark:text-stone-200">
              {prompt.starterPhrases.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
        <button type="button" onClick={() => setIdx((p) => (p + 1) % CONVERSATION_PROMPTS.length)} className="inline-flex items-center gap-2 h-10 px-4 rounded-xl btn-mustard-3d text-[#252832] text-sm font-bold cursor-pointer">
          <RefreshCw className="w-4 h-4" />
          Next Prompt
        </button>
      </div>
    </div>
  );
}

export function DailySpeakingTopicsTool() {
  const daySeed = new Date().getDate() % DAILY_SPEAKING_TOPICS.length;
  const [idx, setIdx] = useState(daySeed);
  const [secondsLeft, setSecondsLeft] = useState(90);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  const item = DAILY_SPEAKING_TOPICS[idx];
  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-br from-[#FFF7E8] to-white dark:from-[#2D1B25] dark:to-[#1A1015] border border-[#E7DDE0] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E]">
            {idx === daySeed ? "Today's Speaking Cue Card" : 'Shuffled Speaking Topic'}
          </span>
          <button type="button" onClick={() => { setIdx((i) => (i + 1) % DAILY_SPEAKING_TOPICS.length); setRunning(false); setSecondsLeft(90); }} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline cursor-pointer">
            <RefreshCw className="w-3.5 h-3.5" />
            New Topic
          </button>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-[#570D28] dark:text-white leading-snug">{item.topic}</h3>

        <p className="text-xs sm:text-sm text-[#69717D] dark:text-stone-300">
          Suggested vocabulary: <strong className="text-[#252832] dark:text-white">{item.words.join(' · ')}</strong>
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <span className="font-mono text-3xl font-extrabold text-[#570D28] dark:text-[#F2C14E] tabular-nums mr-2">
            {mins}:{secs}
          </span>
          {[60, 90, 120].map((sec) => (
            <button key={sec} type="button" onClick={() => { setRunning(false); setSecondsLeft(sec); }} className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#23151D] border border-[#E7DDE0] text-xs font-bold text-[#252832] dark:text-stone-200 cursor-pointer">
              {sec}s
            </button>
          ))}
          <button type="button" onClick={() => setRunning((r) => !r)} className="inline-flex items-center gap-1.5 h-10 px-5 rounded-xl btn-burgundy-3d text-white text-sm font-semibold cursor-pointer">
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Pause' : 'Start Timer'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function DialoguePracticeTool() {
  const [idx, setIdx] = useState(0);
  const [hideSpeaker, setHideSpeaker] = useState<'none' | 'A' | 'B'>('none');
  const script = DIALOGUE_SCRIPTS[idx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {DIALOGUE_SCRIPTS.map((s, i) => (
            <button key={s.id} type="button" onClick={() => setIdx(i)} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${i === idx ? 'bg-[#800F35] text-white' : 'bg-[#FFF7E8] dark:bg-[#2D1B25] text-[#570D28] dark:text-stone-200 border border-[#E7DDE0]'}`}>
              {s.title}
            </button>
          ))}
        </div>

        <button type="button" onClick={() => setHideSpeaker((p) => (p === 'none' ? 'B' : p === 'B' ? 'A' : 'none'))} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E7DDE0] text-xs font-bold text-[#570D28] dark:text-[#F2C14E] cursor-pointer">
          {hideSpeaker === 'none' ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {hideSpeaker === 'none' ? 'Hide Speaker B' : hideSpeaker === 'B' ? 'Hide Speaker A' : 'Show All Lines'}
        </button>
      </div>

      <div className="space-y-2.5">
        {script.lines.map((line, i) => {
          const hidden = hideSpeaker === line.speaker;
          return (
            <div key={i} className={`rounded-xl p-4 border flex items-start justify-between gap-3 ${line.speaker === 'A' ? 'bg-white dark:bg-[#1A1015] border-[#E7DDE0]' : 'bg-[#FFF7E8] dark:bg-[#2D1B25] border-[#E5A900]/35'}`}>
              <div>
                <p className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E]">{line.name} (Speaker {line.speaker})</p>
                <p className={`text-sm sm:text-base mt-0.5 text-[#252832] dark:text-white ${hidden ? 'blur-xs select-none' : ''}`}>
                  {line.text}
                </p>
              </div>
              <button type="button" onClick={() => speakLine(line.text)} aria-label={`Listen to ${line.name}`} className="w-8 h-8 rounded-lg bg-[#FFFDF9] dark:bg-[#23151D] border border-[#E7DDE0] flex items-center justify-center text-[#800F35] dark:text-[#F2C14E] shrink-0 cursor-pointer">
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[#69717D] dark:text-stone-300">
          Key phrases: <strong className="text-[#570D28] dark:text-[#F2C14E]">{script.keyExpressions.join(' · ')}</strong>
        </p>
        <CopyButton text={script.lines.map((l) => `${l.name}: ${l.text}`).join('\n')} label="Copy Script" size="sm" />
      </div>
    </div>
  );
}
