import { useMemo, useState } from 'react';
import { ArrowLeftRight, Download, Trash2 } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { analyzeTextStats } from '../utils/textAnalytics';
import { detectLanguageLocally } from '../services/languageService';

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const SCRIPT_MATCHERS: Array<{ name: string; regex: RegExp }> = [
  { name: 'Latin', regex: /[A-Za-zÀ-ÿ]/g },
  { name: 'Devanagari (Hindi)', regex: /[\u0900-\u097F]/g },
  { name: 'Bengali', regex: /[\u0980-\u09FF]/g },
  { name: 'Tamil', regex: /[\u0B80-\u0BFF]/g },
  { name: 'Telugu', regex: /[\u0C00-\u0C7F]/g },
  { name: 'Gujarati', regex: /[\u0A80-\u0AFF]/g },
  { name: 'Arabic / Urdu', regex: /[\u0600-\u06FF]/g },
  { name: 'Japanese Kana', regex: /[\u3040-\u309F\u30A0-\u30FF]/g },
  { name: 'Chinese / Kanji', regex: /[\u4E00-\u9FFF]/g },
  { name: 'Korean Hangul', regex: /[\uAC00-\uD7AF]/g },
  { name: 'Cyrillic', regex: /[\u0400-\u04FF]/g },
];

export function MultiLanguageConverterTool() {
  const [text, setText] = useState('Hello   “world” — नमस्ते   दुनिया!\n\nThis tool cleans   mixed scripts cleanly.');
  const [output, setOutput] = useState('');

  const scriptBreakdown = useMemo(() => {
    const counts = SCRIPT_MATCHERS.map((s) => ({
      name: s.name,
      count: (text.match(s.regex) || []).length,
    })).filter((s) => s.count > 0);
    const total = counts.reduce((acc, c) => acc + c.count, 0);
    return counts.map((c) => ({ ...c, pct: total ? Math.round((c.count / total) * 100) : 0 }));
  }, [text]);

  const applyTransform = (kind: 'clean' | 'quotes' | 'nfc' | 'strip-empty' | 'ascii-only') => {
    if (!text.trim()) {
      setOutput('');
      return;
    }
    let result = text;
    if (kind === 'clean') {
      result = text.normalize('NFC').replace(/[ \t]{2,}/g, ' ').replace(/[ \t]+\n/g, '\n').trim();
    } else if (kind === 'quotes') {
      result = text
        .replace(/[“”„]/g, '"')
        .replace(/[‘’‚]/g, "'")
        .replace(/[–—]/g, '-');
    } else if (kind === 'nfc') {
      result = text.normalize('NFC');
    } else if (kind === 'strip-empty') {
      result = text
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .join('\n');
    } else if (kind === 'ascii-only') {
      result = text.replace(/[^\x09\x0A\x0D\x20-\x7E]/g, '');
    }
    setOutput(result);
  };

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="ml-input" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1.5">
          Multilingual Text Input
        </label>
        <textarea
          id="ml-input"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste English, Hindi, Arabic, French, Japanese, or mixed-script text..."
          className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => applyTransform('clean')} className="px-4 py-2 rounded-xl btn-burgundy-3d text-white text-xs sm:text-sm font-semibold cursor-pointer">
          Clean Extra Spaces
        </button>
        <button type="button" onClick={() => applyTransform('quotes')} className="px-4 py-2 rounded-xl btn-mustard-3d text-[#252832] text-xs sm:text-sm font-semibold cursor-pointer">
          Straighten Quotes &amp; Dashes
        </button>
        <button type="button" onClick={() => applyTransform('nfc')} className="px-4 py-2 rounded-xl bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E7DDE0] dark:border-white/15 text-[#570D28] dark:text-[#F2C14E] text-xs sm:text-sm font-semibold hover:border-[#800F35] cursor-pointer">
          Unicode NFC Normalize
        </button>
        <button type="button" onClick={() => applyTransform('strip-empty')} className="px-4 py-2 rounded-xl bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E7DDE0] dark:border-white/15 text-[#570D28] dark:text-[#F2C14E] text-xs sm:text-sm font-semibold hover:border-[#800F35] cursor-pointer">
          Remove Empty Lines
        </button>
        <button type="button" onClick={() => applyTransform('ascii-only')} className="px-4 py-2 rounded-xl bg-[#F1F2F4] dark:bg-[#2D1B25] border border-[#E7DDE0] dark:border-white/15 text-[#252832] dark:text-stone-200 text-xs sm:text-sm font-semibold hover:border-[#800F35] cursor-pointer">
          Keep ASCII Only
        </button>
        <button type="button" onClick={() => { setText(''); setOutput(''); }} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E7DDE0] dark:border-white/15 text-xs sm:text-sm font-semibold text-[#69717D] hover:text-[#800F35] cursor-pointer">
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>

      {scriptBreakdown.length > 0 && (
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4 space-y-2.5">
          <p className="text-xs font-bold text-[#570D28] dark:text-[#F2C14E]">
            Detected Unicode Script Breakdown
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {scriptBreakdown.map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-[#252832] dark:text-stone-200 tabular-nums">
                  <span>{item.name}</span>
                  <span>{item.count} chars ({item.pct}%)</span>
                </div>
                <div className="h-2 rounded-full bg-[#E7DDE0] dark:bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#800F35] to-[#E5A900]" style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {output !== '' && (
        <div className="rounded-xl bg-white dark:bg-[#1A1015] border border-[#E5A900]/45 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#570D28] dark:text-[#F2C14E]">Converted Output</span>
            <div className="flex items-center gap-2">
              <CopyButton text={output} label="Copy Output" size="sm" />
              <button
                type="button"
                onClick={() => downloadTextFile('converted-text.txt', output)}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#E7DDE0] dark:border-white/15 text-xs font-semibold text-[#570D28] dark:text-[#F2C14E] hover:border-[#800F35] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                TXT
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base text-[#252832] dark:text-white leading-relaxed">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}

export function ScriptComparatorTool() {
  const [textA, setTextA] = useState('Clear communication builds lasting understanding across cultures and languages.');
  const [textB, setTextB] = useState('स्पष्ट संवाद विभिन्न संस्कृतियों और भाषाओं के बीच स्थायी समझ का निर्माण करता है।');

  const analysis = useMemo(() => {
    const statsA = analyzeTextStats(textA);
    const statsB = analyzeTextStats(textB);
    const langA = textA.trim() ? detectLanguageLocally(textA) : null;
    const langB = textB.trim() ? detectLanguageLocally(textB) : null;

    const wordsA = new Set((textA.toLowerCase().match(/[\p{L}]+/gu) || []));
    const wordsB = new Set((textB.toLowerCase().match(/[\p{L}]+/gu) || []));
    const shared = Array.from(wordsA).filter((w) => wordsB.has(w));
    const expansionPct =
      statsA.characters > 0
        ? Math.round(((statsB.characters - statsA.characters) / statsA.characters) * 100)
        : 0;

    return { statsA, statsB, langA, langB, shared, expansionPct };
  }, [textA, textB]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => {
            setTextA('Good morning! How can I help you learn English today?');
            setTextB('सुप्रभात! आज मैं आपकी अंग्रेजी सीखने में कैसे मदद कर सकता हूँ?');
          }}
          className="px-3 py-1.5 rounded-lg bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E7DDE0] dark:border-white/15 font-semibold text-[#570D28] dark:text-[#F2C14E] cursor-pointer"
        >
          Sample: EN vs HI
        </button>
        <button
          type="button"
          onClick={() => {
            setTextA('Practice speaking every day for better fluency and clarity.');
            setTextB('Pratiquez votre expression orale chaque jour pour gagner en fluidité.');
          }}
          className="px-3 py-1.5 rounded-lg bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E7DDE0] dark:border-white/15 font-semibold text-[#570D28] dark:text-[#F2C14E] cursor-pointer"
        >
          Sample: EN vs FR
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cmp-a" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1.5">
            Text A ({analysis.langA?.language || 'Empty'})
          </label>
          <textarea
            id="cmp-a"
            rows={5}
            value={textA}
            onChange={(e) => setTextA(e.target.value)}
            className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-3.5 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
          />
        </div>
        <div>
          <label htmlFor="cmp-b" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1.5">
            Text B ({analysis.langB?.language || 'Empty'})
          </label>
          <textarea
            id="cmp-b"
            rows={5}
            value={textB}
            onChange={(e) => setTextB(e.target.value)}
            className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-3.5 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#800F35]"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4">
          <p className="text-xs text-[#69717D] dark:text-stone-400">Scripts</p>
          <p className="text-sm font-bold text-[#570D28] dark:text-[#F2C14E] mt-1">
            {analysis.langA?.script || '—'} <ArrowLeftRight className="inline w-3.5 h-3.5 mx-1" /> {analysis.langB?.script || '—'}
          </p>
        </div>
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4">
          <p className="text-xs text-[#69717D] dark:text-stone-400">Words (A / B)</p>
          <p className="text-lg font-extrabold text-[#252832] dark:text-white mt-0.5">
            {analysis.statsA.words} / {analysis.statsB.words}
          </p>
        </div>
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4">
          <p className="text-xs text-[#69717D] dark:text-stone-400">Length Expansion</p>
          <p className="text-lg font-extrabold text-[#800F35] dark:text-[#F2C14E] mt-0.5">
            {analysis.expansionPct > 0 ? `+${analysis.expansionPct}%` : `${analysis.expansionPct}%`}
          </p>
        </div>
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4">
          <p className="text-xs text-[#69717D] dark:text-stone-400">Shared Words</p>
          <p className="text-lg font-extrabold text-[#252832] dark:text-white mt-0.5">
            {analysis.shared.length}
          </p>
        </div>
      </div>

      {analysis.shared.length > 0 && (
        <p className="text-xs text-[#69717D] dark:text-stone-300">
          Shared tokens: <strong className="text-[#570D28] dark:text-[#F2C14E]">{analysis.shared.slice(0, 18).join(', ')}</strong>
        </p>
      )}
    </div>
  );
}
