import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Dices, RefreshCw, Volume2 } from 'lucide-react';
import { CURATED_DICTIONARY } from '../data/dictionaryData';
import { CopyButton } from '../components/CopyButton';

const ALL_DICT_ENTRIES = Object.values(CURATED_DICTIONARY);

function speakWord(word: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = 'en-US';
    window.speechSynthesis.speak(utter);
  } catch {
    // Gracefully ignore speech errors
  }
}

export function WordOfDayTool() {
  const dayIndex = useMemo(() => {
    const now = new Date();
    const seed = now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
    return seed % ALL_DICT_ENTRIES.length;
  }, []);

  const [idx, setIdx] = useState(dayIndex);
  const entry = ALL_DICT_ENTRIES[idx] || ALL_DICT_ENTRIES[0];
  const primaryMeaning = entry.meanings[0];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-br from-[#FFF7E8] via-[#FFFDF9] to-[#F8F0F3] dark:from-[#2D1B25] dark:via-[#23151D] dark:to-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E]">
            {idx === dayIndex ? "Today's Featured Word" : 'Browsing Curated Word Bank'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakWord(entry.word)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-xs font-semibold text-[#570D28] dark:text-[#F2C14E] hover:border-[#800F35] cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Listen
            </button>
            <button
              type="button"
              onClick={() => setIdx((prev) => (prev + 1) % ALL_DICT_ENTRIES.length)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg btn-mustard-3d text-[#252832] text-xs font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Next Word
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#570D28] dark:text-white capitalize">
            {entry.word}
          </h3>
          {entry.phonetic && (
            <p className="text-sm font-mono text-[#69717D] dark:text-stone-300 mt-1">
              {entry.phonetic} · {primaryMeaning?.partOfSpeech}
            </p>
          )}
        </div>

        {primaryMeaning?.definitions[0] && (
          <div className="space-y-2">
            <p className="text-base text-[#252832] dark:text-stone-100 leading-relaxed">
              {primaryMeaning.definitions[0].definition}
            </p>
            {primaryMeaning.definitions[0].example && (
              <p className="text-sm italic text-[#69717D] dark:text-stone-300">
                “{primaryMeaning.definitions[0].example}”
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E7DDE0] dark:border-white/10 text-sm">
          <div>
            <p className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E] mb-1">Synonyms</p>
            <p className="text-[#252832] dark:text-stone-200">
              {entry.synonyms.slice(0, 6).join(', ') || '—'}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#69717D] dark:text-stone-400 mb-1">Antonyms</p>
            <p className="text-[#252832] dark:text-stone-200">
              {entry.antonyms.slice(0, 6).join(', ') || '—'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <CopyButton
            text={`${entry.word} (${primaryMeaning?.partOfSpeech ?? ''}): ${primaryMeaning?.definitions[0]?.definition ?? ''}`}
            label="Copy Word Card"
            size="sm"
          />
          <Link
            to="/tools/vocabulary-builder"
            className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline"
          >
            Save inside Vocabulary Builder →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function WordFinderTool() {
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');
  const [contains, setContains] = useState('');
  const [exactLen, setExactLen] = useState('');

  const matches = useMemo(() => {
    const p = prefix.trim().toLowerCase();
    const s = suffix.trim().toLowerCase();
    const c = contains.trim().toLowerCase();
    const len = exactLen.trim() ? Number(exactLen.trim()) : null;

    return ALL_DICT_ENTRIES.filter((entry) => {
      const w = entry.word.toLowerCase();
      if (p && !w.startsWith(p)) return false;
      if (s && !w.endsWith(s)) return false;
      if (c && !w.includes(c)) return false;
      if (len && Number.isFinite(len) && w.length !== len) return false;
      return true;
    });
  }, [prefix, suffix, contains, exactLen]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label htmlFor="wf-pre" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Starts with</label>
          <input id="wf-pre" value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="e.g., con" className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]" />
        </div>
        <div>
          <label htmlFor="wf-suf" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Ends with</label>
          <input id="wf-suf" value={suffix} onChange={(e) => setSuffix(e.target.value)} placeholder="e.g., nt" className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]" />
        </div>
        <div>
          <label htmlFor="wf-con" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Contains</label>
          <input id="wf-con" value={contains} onChange={(e) => setContains(e.target.value)} placeholder="e.g., qu" className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]" />
        </div>
        <div>
          <label htmlFor="wf-len" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Exact length</label>
          <input id="wf-len" type="number" min={2} max={20} value={exactLen} onChange={(e) => setExactLen(e.target.value)} placeholder="e.g., 7" className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]" />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#69717D] dark:text-stone-300">
        <span className="tabular-nums font-semibold">{matches.length} curated dictionary match{matches.length === 1 ? '' : 'es'}</span>
        {(prefix || suffix || contains || exactLen) && (
          <button type="button" onClick={() => { setPrefix(''); setSuffix(''); setContains(''); setExactLen(''); }} className="font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline cursor-pointer">
            Clear Filters
          </button>
        )}
      </div>

      {matches.length === 0 ? (
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-8 text-center text-sm text-[#69717D] dark:text-stone-300">
          No words in the curated offline dictionary match those filters. Try clearing one pattern filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {matches.slice(0, 24).map((entry) => (
            <div key={entry.word} className="rounded-xl bg-white dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4 flex flex-col justify-between gap-2">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#570D28] dark:text-[#F2C14E] capitalize">{entry.word}</span>
                  <span className="text-[11px] text-[#69717D] tabular-nums">{entry.word.length} letters</span>
                </div>
                <p className="text-xs text-[#69717D] dark:text-stone-300 mt-1 line-clamp-2">
                  {entry.meanings[0]?.definitions[0]?.definition}
                </p>
              </div>
              <CopyButton text={entry.word} label="Copy" size="sm" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function RandomWordGeneratorTool() {
  const [count, setCount] = useState(3);
  const [showMeanings, setShowMeanings] = useState(true);
  const [seed, setSeed] = useState(1);

  const drawn = useMemo(() => {
    const arr = [...ALL_DICT_ENTRIES];
    let s = seed * 9301 + 49297;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, Math.min(count, arr.length));
  }, [count, seed]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <label className="text-xs font-semibold text-[#69717D] dark:text-stone-300 flex items-center gap-2">
          Count:
          <select value={count} onChange={(e) => setCount(Number(e.target.value))} className="h-10 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#252832] dark:text-white">
            {[1, 2, 3, 5, 8, 10].map((n) => <option key={n} value={n}>{n} word{n === 1 ? '' : 's'}</option>)}
          </select>
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#252832] dark:text-stone-200 cursor-pointer">
          <input type="checkbox" checked={showMeanings} onChange={(e) => setShowMeanings(e.target.checked)} className="accent-[#800F35]" />
          Show Definitions
        </label>

        <button type="button" onClick={() => setSeed((s) => s + 1)} className="inline-flex items-center gap-2 h-10 px-5 rounded-xl btn-mustard-3d text-[#252832] text-sm font-bold cursor-pointer">
          <Dices className="w-4 h-4" />
          Generate Words
        </button>

        <CopyButton text={drawn.map((w) => w.word).join(', ')} label="Copy List" size="sm" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {drawn.map((entry) => (
          <div key={entry.word} className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-lg font-extrabold text-[#570D28] dark:text-[#F2C14E] capitalize">{entry.word}</span>
              <span className="text-xs text-[#69717D]">{entry.meanings[0]?.partOfSpeech}</span>
            </div>
            {showMeanings && (
              <p className="text-xs sm:text-sm text-[#252832] dark:text-stone-200 leading-relaxed">
                {entry.meanings[0]?.definitions[0]?.definition}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
