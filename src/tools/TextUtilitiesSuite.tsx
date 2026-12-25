import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { analyzeTextStats } from '../utils/textAnalytics';
import { CopyButton } from '../components/CopyButton';

const STOPWORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out',
  'with', 'that', 'this', 'from', 'have', 'they', 'will', 'your', 'has', 'been', 'into', 'than', 'then',
  'them', 'were', 'what', 'when', 'who', 'is', 'in', 'to', 'of', 'a', 'an', 'on', 'at', 'by', 'as', 'it', 'be',
]);

export function WordCounterTool() {
  const [text, setText] = useState('Practice builds fluency. Fluency builds confidence across languages and cultures.');
  const [goal, setGoal] = useState(100);
  const stats = useMemo(() => analyzeTextStats(text), [text]);
  const uniqueWords = useMemo(() => new Set((text.toLowerCase().match(/[\p{L}\p{N}'-]+/gu) || [])).size, [text]);
  const pct = goal > 0 ? Math.min(100, Math.round((stats.words / goal) * 100)) : 0;

  return (
    <div className="space-y-4">
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text to count words live..." className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 tabular-nums">
        {[
          ['Words', stats.words],
          ['Unique Words', uniqueWords],
          ['Characters', stats.characters],
          ['Sentences', stats.sentences],
          ['Paragraphs', stats.paragraphs],
          ['Read Time', `${stats.readingTimeMinutes} min`],
        ].map(([label, val]) => (
          <div key={String(label)} className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] p-3.5">
            <p className="text-xs text-[#69717D]">{label}</p>
            <p className="text-xl font-extrabold text-[#570D28] dark:text-[#F2C14E] mt-0.5">{val}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4 text-xs text-[#69717D] dark:text-stone-300">
        <label className="flex items-center gap-2">
          Target words:
          <input type="number" min={10} max={10000} value={goal} onChange={(e) => setGoal(Number(e.target.value))} className="w-24 h-8 px-2 rounded-lg border border-[#E7DDE0] bg-white dark:bg-[#1A1015] text-[#252832] dark:text-white tabular-nums" />
        </label>
        <div className="flex-1 min-w-[140px] h-2.5 rounded-full bg-[#E7DDE0] dark:bg-white/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#800F35] to-[#E5A900]" style={{ width: `${pct}%` }} />
        </div>
        <span className="font-bold tabular-nums">{pct}%</span>
        <CopyButton text={`${stats.words} words, ${uniqueWords} unique, ${stats.characters} characters, ${stats.sentences} sentences`} label="Copy Stats" size="sm" />
      </div>
    </div>
  );
}

export function CharacterCounterTool() {
  const [text, setText] = useState('RajLanguageBox – Smart Language Tools Platform for learners everywhere.');
  const chars = text.length;
  const noSpaces = text.replace(/\s/g, '').length;
  const lines = text ? text.split('\n').length : 0;
  const bytes = new TextEncoder().encode(text).length;

  const limits = [
    { label: 'SEO Title', max: 60 },
    { label: 'Meta Description', max: 160 },
    { label: 'SMS Segment', max: 160 },
    { label: 'Short Social Post', max: 280 },
  ];

  return (
    <div className="space-y-4">
      <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type text to count exact characters and UTF-8 bytes..." className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
        {[['With Spaces', chars], ['Without Spaces', noSpaces], ['Lines', lines], ['UTF-8 Bytes', bytes]].map(([l, v]) => (
          <div key={String(l)} className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] p-3.5">
            <p className="text-xs text-[#69717D]">{l}</p>
            <p className="text-xl font-extrabold text-[#570D28] dark:text-[#F2C14E]">{v}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 tabular-nums">
        {limits.map((lim) => {
          const pct = Math.min(100, Math.round((chars / lim.max) * 100));
          const over = chars > lim.max;
          return (
            <div key={lim.label} className="rounded-xl bg-white dark:bg-[#1A1015] border border-[#E7DDE0] p-3 space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#252832] dark:text-white">{lim.label}</span>
                <span className={over ? 'text-[#800F35]' : 'text-[#69717D]'}>{chars} / {lim.max}</span>
              </div>
              <div className="h-2 rounded-full bg-[#E7DDE0] dark:bg-white/10 overflow-hidden">
                <div className={`h-full ${over ? 'bg-[#800F35]' : 'bg-[#E5A900]'}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ReadingTimeCalculatorTool() {
  const [text, setText] = useState('Consistent language study works best when sessions are short, structured, and joyful. Reading aloud for five minutes each morning strengthens pronunciation, rhythm, and confidence in speaking with others.');
  const [readWpm, setReadWpm] = useState(200);
  const [speakWpm, setSpeakWpm] = useState(130);

  const words = useMemo(() => (text.trim().match(/[\p{L}\p{N}'-]+/gu) || []).length, [text]);
  const formatDur = (minsFloat: number) => {
    const totalSec = Math.round(minsFloat * 60);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m} min ${s} sec`;
  };

  return (
    <div className="space-y-4">
      <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] p-4 text-sm sm:text-base text-[#252832] dark:text-white" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 tabular-nums">
        <label className="text-xs font-semibold text-[#69717D] space-y-1">
          <span>Silent Reading Speed: {readWpm} WPM</span>
          <input type="range" min={100} max={450} step={10} value={readWpm} onChange={(e) => setReadWpm(Number(e.target.value))} className="w-full accent-[#800F35]" />
        </label>
        <label className="text-xs font-semibold text-[#69717D] space-y-1">
          <span>Speaking Speed: {speakWpm} WPM</span>
          <input type="range" min={90} max={220} step={5} value={speakWpm} onChange={(e) => setSpeakWpm(Number(e.target.value))} className="w-full accent-[#E5A900]" />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] p-4">
          <p className="text-xs text-[#69717D]">Word Count</p>
          <p className="text-2xl font-extrabold text-[#252832] dark:text-white">{words}</p>
        </div>
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] p-4">
          <p className="text-xs text-[#69717D]">Silent Reading Time</p>
          <p className="text-2xl font-extrabold text-[#800F35] dark:text-[#F2C14E]">{formatDur(words / readWpm)}</p>
        </div>
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] p-4">
          <p className="text-xs text-[#69717D]">Aloud Speaking Time</p>
          <p className="text-2xl font-extrabold text-[#570D28] dark:text-[#F2C14E]">{formatDur(words / speakWpm)}</p>
        </div>
      </div>
    </div>
  );
}

export function AlphabeticalWordSorterTool() {
  const [input, setInput] = useState('zebra\napple\nmango\napple\nbanana\ncherry');
  const [mode, setMode] = useState<'az' | 'za' | 'short' | 'long'>('az');
  const [dedupe, setDedupe] = useState(true);
  const [commaOut, setCommaOut] = useState(false);

  const sorted = useMemo(() => {
    const raw = input.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean);
    const list = dedupe
      ? Array.from(new Map(raw.map((item) => [item.toLowerCase(), item])).values())
      : raw;

    list.sort((a, b) => {
      if (mode === 'az') return a.localeCompare(b);
      if (mode === 'za') return b.localeCompare(a);
      if (mode === 'short') return a.length - b.length || a.localeCompare(b);
      return b.length - a.length || a.localeCompare(b);
    });
    return commaOut ? list.join(', ') : list.join('\n');
  }, [input, mode, dedupe, commaOut]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
        <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className="h-10 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] text-[#252832] dark:text-white">
          <option value="az">A → Z</option>
          <option value="za">Z → A</option>
          <option value="short">Shortest First</option>
          <option value="long">Longest First</option>
        </select>
        <label className="inline-flex items-center gap-2 cursor-pointer text-[#252832] dark:text-stone-200">
          <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} className="accent-[#800F35]" />
          Remove Duplicates
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-[#252832] dark:text-stone-200">
          <input type="checkbox" checked={commaOut} onChange={(e) => setCommaOut(e.target.checked)} className="accent-[#E5A900]" />
          Comma-Separated Output
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea rows={7} value={input} onChange={(e) => setInput(e.target.value)} className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] p-3.5 text-sm text-[#252832] dark:text-white" />
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/45 p-3.5 flex flex-col justify-between">
          <pre className="whitespace-pre-wrap font-sans text-sm text-[#252832] dark:text-white">{sorted || 'Sorted output will appear here.'}</pre>
          <div className="pt-3 flex justify-end">
            <CopyButton text={sorted} label="Copy Sorted" size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WordFrequencyCounterTool() {
  const [text, setText] = useState('Clear writing uses clear words so readers stay clear about every single idea in your writing.');
  const [skipStop, setSkipStop] = useState(true);

  const freq = useMemo(() => {
    const tokens = text.toLowerCase().match(/[\p{L}]+/gu) || [];
    const filtered = skipStop ? tokens.filter((w) => !STOPWORDS.has(w) && w.length > 1) : tokens;
    const map = new Map<string, number>();
    filtered.forEach((w) => map.set(w, (map.get(w) || 0) + 1));
    const total = filtered.length || 1;
    return Array.from(map.entries())
      .map(([word, count]) => ({ word, count, pct: Number(((count / total) * 100).toFixed(1)) }))
      .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
      .slice(0, 15);
  }, [text, skipStop]);

  const exportCsv = () => {
    const rows = ['Word,Count,Percent', ...freq.map((r) => `"${r.word}",${r.count},${r.pct}`)];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'word-frequency.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] p-4 text-sm text-[#252832] dark:text-white" />
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
        <label className="inline-flex items-center gap-2 cursor-pointer text-[#252832] dark:text-stone-200">
          <input type="checkbox" checked={skipStop} onChange={(e) => setSkipStop(e.target.checked)} className="accent-[#800F35]" />
          Ignore Common Stopwords (the, and, is...)
        </label>
        <button type="button" onClick={exportCsv} disabled={freq.length === 0} className="inline-flex items-center gap-1.5 text-[#800F35] dark:text-[#F2C14E] hover:underline cursor-pointer">
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>
      <div className="space-y-2 tabular-nums">
        {freq.map((row) => (
          <div key={row.word} className="flex items-center gap-3 text-sm">
            <span className="w-28 font-bold text-[#570D28] dark:text-[#F2C14E] truncate">{row.word}</span>
            <div className="flex-1 h-2.5 rounded-full bg-[#E7DDE0] dark:bg-white/10 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#800F35] to-[#E5A900]" style={{ width: `${Math.min(100, row.pct * 2.5)}%` }} />
            </div>
            <span className="w-24 text-right text-xs text-[#69717D]">{row.count}x ({row.pct}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}
