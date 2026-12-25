import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Download, Mic, MicOff, Pause, Play, Square, Trash2, Volume2 } from 'lucide-react';
import { TRICKY_PRONUNCIATION_WORDS } from '../data/practiceData';
import { CopyButton } from '../components/CopyButton';

function useSpeechVoices() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!supported) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  return { supported, voices };
}

export function PronunciationPracticeTool() {
  const { supported, voices } = useSpeechVoices();
  const [text, setText] = useState('Schedule');
  const [rate, setRate] = useState(0.85);
  const [voiceName, setVoiceName] = useState('');

  const speak = (sampleText: string, overrideRate?: number) => {
    if (!supported || !sampleText.trim()) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(sampleText);
    u.rate = overrideRate ?? rate;
    const chosen = voices.find((v) => v.name === voiceName);
    if (chosen) u.voice = chosen;
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="space-y-5">
      {!supported && (
        <div role="alert" className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-[#800F35]/30 p-4 flex items-center gap-2 text-sm text-[#570D28] dark:text-rose-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Your current browser does not support Web Speech Synthesis playback. Try Chrome, Edge, or Safari.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="pp-text" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Word or Phrase to Practice</label>
          <input id="pp-text" value={text} onChange={(e) => setText(e.target.value)} className="w-full h-11 px-3.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white" />
        </div>
        <div>
          <label htmlFor="pp-voice" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Browser Voice ({voices.length} available)</label>
          <select id="pp-voice" value={voiceName} onChange={(e) => setVoiceName(e.target.value)} className="w-full h-11 px-3.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white">
            <option value="">Default System Voice</option>
            {voices.map((v) => (
              <option key={`${v.name}-${v.lang}`} value={v.name}>{v.name} ({v.lang})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="text-xs font-semibold text-[#69717D] dark:text-stone-300 flex items-center gap-3 tabular-nums">
          <span>Speed: {rate.toFixed(2)}x</span>
          <input type="range" min={0.6} max={1.4} step={0.05} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="accent-[#800F35]" />
        </label>
        <button type="button" onClick={() => speak(text, 0.7)} disabled={!supported || !text.trim()} className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E7DDE0] text-sm font-semibold text-[#570D28] dark:text-[#F2C14E] disabled:opacity-50 cursor-pointer">
          <Volume2 className="w-4 h-4" />
          Slow (0.7x)
        </button>
        <button type="button" onClick={() => speak(text)} disabled={!supported || !text.trim()} className="inline-flex items-center gap-2 h-10 px-5 rounded-xl btn-mustard-3d text-[#252832] text-sm font-bold disabled:opacity-50 cursor-pointer">
          <Play className="w-4 h-4" />
          Listen
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {TRICKY_PRONUNCIATION_WORDS.map((item) => (
          <button
            key={item.word}
            type="button"
            onClick={() => {
              setText(item.word);
              speak(item.word);
            }}
            className="text-left rounded-xl bg-white dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-3.5 hover:border-[#800F35] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#570D28] dark:text-[#F2C14E]">{item.word}</span>
              <Volume2 className="w-3.5 h-3.5 text-[#E5A900]" />
            </div>
            <p className="text-[11px] font-mono text-[#69717D] mt-0.5">{item.ipa}</p>
            <p className="text-xs text-[#69717D] dark:text-stone-300 mt-1">{item.tip}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function TextToSpeechReaderTool() {
  const { supported, voices } = useSpeechVoices();
  const [text, setText] = useState('Welcome to RajLanguageBox. Listen carefully to sentence rhythm and punctuation pauses to strengthen comprehension.');
  const [voiceName, setVoiceName] = useState('');
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [status, setStatus] = useState<'idle' | 'speaking' | 'paused'>('idle');

  const handlePlay = () => {
    if (!supported || !text.trim()) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    u.pitch = pitch;
    const chosen = voices.find((v) => v.name === voiceName);
    if (chosen) u.voice = chosen;
    u.onend = () => setStatus('idle');
    u.onerror = () => setStatus('idle');
    setStatus('speaking');
    window.speechSynthesis.speak(u);
  };

  const handlePauseResume = () => {
    if (!supported) return;
    if (status === 'speaking') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('speaking');
    }
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  return (
    <div className="space-y-4">
      <textarea
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text to read aloud..."
        className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <select value={voiceName} onChange={(e) => setVoiceName(e.target.value)} className="h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white">
          <option value="">Default Browser Voice</option>
          {voices.map((v) => <option key={`${v.name}-${v.lang}`} value={v.name}>{v.name} ({v.lang})</option>)}
        </select>
        <label className="text-xs font-semibold text-[#69717D] dark:text-stone-300 flex items-center gap-2 tabular-nums">
          <span>Speed: {rate.toFixed(1)}x</span>
          <input type="range" min={0.5} max={1.8} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="flex-1 accent-[#800F35]" />
        </label>
        <label className="text-xs font-semibold text-[#69717D] dark:text-stone-300 flex items-center gap-2 tabular-nums">
          <span>Pitch: {pitch.toFixed(1)}</span>
          <input type="range" min={0.6} max={1.5} step={0.1} value={pitch} onChange={(e) => setPitch(Number(e.target.value))} className="flex-1 accent-[#E5A900]" />
        </label>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" onClick={handlePlay} disabled={!supported || !text.trim()} className="inline-flex items-center gap-2 h-11 px-5 rounded-xl btn-burgundy-3d text-white text-sm font-semibold disabled:opacity-50 cursor-pointer">
          <Play className="w-4 h-4" />
          Read Aloud
        </button>
        <button type="button" onClick={handlePauseResume} disabled={status === 'idle'} className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E7DDE0] text-sm font-semibold text-[#570D28] dark:text-[#F2C14E] disabled:opacity-40 cursor-pointer">
          <Pause className="w-4 h-4" />
          {status === 'paused' ? 'Resume' : 'Pause'}
        </button>
        <button type="button" onClick={handleStop} disabled={status === 'idle'} className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#69717D] disabled:opacity-40 cursor-pointer">
          <Square className="w-4 h-4" />
          Stop
        </button>
      </div>
    </div>
  );
}

interface SpeechRecInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function SpeechToTextConverterTool() {
  const [lang, setLang] = useState('en-US');
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const recRef = useRef<SpeechRecInstance | null>(null);

  const SpeechRecCtor =
    typeof window !== 'undefined'
      ? (window as unknown as { SpeechRecognition?: new () => SpeechRecInstance; webkitSpeechRecognition?: new () => SpeechRecInstance }).SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecInstance }).webkitSpeechRecognition
      : undefined;

  const supported = Boolean(SpeechRecCtor);

  useEffect(() => {
    return () => {
      recRef.current?.stop();
    };
  }, []);

  const toggleListening = () => {
    if (!SpeechRecCtor) return;
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }

    try {
      setError('');
      const rec = new SpeechRecCtor();
      rec.lang = lang;
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (event) => {
        let full = '';
        for (let i = 0; i < event.results.length; i++) {
          full += event.results[i][0].transcript + ' ';
        }
        setTranscript(full.trim());
      };
      rec.onerror = (event) => {
        setError(event.error === 'not-allowed' ? 'Microphone permission was denied. Allow mic access in browser settings to dictate.' : `Speech recognition error: ${event.error || 'unknown'}`);
        setListening(false);
      };
      rec.onend = () => setListening(false);
      recRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      setError('Could not start speech recognition on this browser.');
      setListening(false);
    }
  };

  const download = () => {
    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'speech-transcript.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {!supported && (
        <div role="alert" className="rounded-xl bg-[#FFF7E8] dark:bg-[#2D1B25] border border-[#E5A900]/45 p-4 flex items-center gap-2 text-sm text-[#570D28] dark:text-[#F2C14E]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Speech-to-Text requires browser SpeechRecognition support (best in Chrome, Edge, or modern Safari).</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="h-11 px-3.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white">
          <option value="en-US">English (US)</option>
          <option value="en-GB">English (UK)</option>
          <option value="en-IN">English (India)</option>
          <option value="hi-IN">Hindi (India)</option>
          <option value="es-ES">Spanish</option>
          <option value="fr-FR">French</option>
          <option value="de-DE">German</option>
          <option value="ja-JP">Japanese</option>
        </select>

        <button
          type="button"
          onClick={toggleListening}
          disabled={!supported}
          className={`inline-flex items-center gap-2 h-11 px-5 rounded-xl text-sm font-bold disabled:opacity-45 cursor-pointer ${
            listening ? 'btn-burgundy-3d text-white' : 'btn-mustard-3d text-[#252832]'
          }`}
        >
          {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          {listening ? 'Stop Listening' : 'Start Listening'}
        </button>

        {transcript && <CopyButton text={transcript} label="Copy Text" size="sm" />}
        {transcript && (
          <button type="button" onClick={download} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E7DDE0] text-xs font-semibold text-[#570D28] dark:text-[#F2C14E] cursor-pointer">
            <Download className="w-3.5 h-3.5" />
            TXT
          </button>
        )}
        <button type="button" onClick={() => setTranscript('')} disabled={!transcript} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-semibold text-[#69717D] disabled:opacity-40 cursor-pointer">
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>

      {error && <p className="text-xs font-semibold text-[#800F35] dark:text-rose-300">{error}</p>}

      <textarea
        rows={6}
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        placeholder="Click Start Listening and speak clearly. Your transcribed text will appear here..."
        className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-4 text-sm sm:text-base text-[#252832] dark:text-white"
      />
    </div>
  );
}
