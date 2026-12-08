import { useState } from 'react';
import { AlertCircle, Loader2, Search, Volume2 } from 'lucide-react';
import { DictionaryLookupResult, lookupEnglishWord } from '../services/languageService';
import { CopyButton } from '../components/CopyButton';

const QUICK_WORDS = ['eloquent', 'resilient', 'abundant', 'concise', 'diligent', 'optimistic', 'curious'];

export function WordMeaningFinderTool() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<DictionaryLookupResult | null>(null);
  const [notFoundWord, setNotFoundWord] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const runSearch = async (targetWord: string) => {
    const clean = targetWord.trim();
    if (!clean) return;
    setQuery(clean);
    setLoading(true);
    setNotFoundWord(null);
    try {
      const outcome = await lookupEnglishWord(clean);
      if (outcome && outcome.entry.meanings.length > 0) {
        setResult(outcome);
      } else {
        setResult(null);
        setNotFoundWord(clean);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  const speakWord = (word: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const plainSummary = result
    ? `${result.entry.word} ${result.entry.phonetic || ''}\n` +
      result.entry.meanings
        .map(
          (m) =>
            `[${m.partOfSpeech}] ${m.definitions
              .map((d, i) => `${i + 1}. ${d.definition}`)
              .join(' ')}`
        )
        .join('\n')
    : '';

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#0D9488] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter an English word (e.g., eloquent, resilient, concise)..."
            aria-label="Enter an English word to find its meaning"
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm sm:text-base text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          <span>Find Meaning</span>
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#64748B] dark:text-slate-400 font-medium">Try words:</span>
        {QUICK_WORDS.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => runSearch(w)}
            className="px-3 py-1.5 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#0D9488] hover:text-white font-medium transition-colors cursor-pointer"
          >
            {w}
          </button>
        ))}
      </div>

      {notFoundWord && (
        <div
          role="alert"
          className="rounded-xl bg-[#FF7A70]/10 border border-[#FF7A70]/35 p-4 flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-[#EA5E54] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-[#102A43] dark:text-white">
              No dictionary entry found for "{notFoundWord}"
            </p>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 mt-1">
              Check the spelling or try searching the base form of the word. RajLanguageBox only displays real dictionary entries and never fabricates meanings.
            </p>
          </div>
        </div>
      )}

      {result && (
        <div aria-live="polite" className="space-y-5">
          <div className="rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/25 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#102A43]/10 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A43] dark:text-white capitalize">
                  {result.entry.word}
                </h3>
                {result.entry.phonetic && (
                  <span className="font-mono text-sm text-[#0D9488] dark:text-[#14B8A6]">
                    {result.entry.phonetic}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => speakWord(result.entry.word)}
                  aria-label={`Pronounce ${result.entry.word}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-xs font-semibold text-[#102A43] dark:text-white hover:border-[#0D9488] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Listen</span>
                </button>
              </div>
              <CopyButton text={plainSummary} label="Copy Entry" size="sm" />
            </div>

            <div className="mt-5 space-y-6">
              {result.entry.meanings.map((meaning, mIdx) => (
                <div key={`${meaning.partOfSpeech}-${mIdx}`} className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
                    {meaning.partOfSpeech}
                  </p>
                  <ol className="space-y-3">
                    {meaning.definitions.map((def, dIdx) => (
                      <li key={dIdx} className="pl-4 border-l border-[#0D9488]/30 space-y-1">
                        <p className="text-sm sm:text-base text-[#102A43] dark:text-white font-medium leading-relaxed">
                          {dIdx + 1}. {def.definition}
                        </p>
                        {def.example && (
                          <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 italic">
                            Example: "{def.example}"
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            {(result.entry.synonyms.length > 0 || result.entry.antonyms.length > 0) && (
              <div className="mt-6 pt-5 border-t border-[#102A43]/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-5">
                {result.entry.synonyms.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-[#102A43] dark:text-white mb-2">
                      Synonyms
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.entry.synonyms.slice(0, 12).map((syn) => (
                        <button
                          key={syn}
                          type="button"
                          onClick={() => runSearch(syn)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#102A38] border border-[#102A43]/12 dark:border-white/12 text-xs font-medium text-[#0D9488] dark:text-[#14B8A6] hover:border-[#0D9488] cursor-pointer"
                        >
                          {syn}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {result.entry.antonyms.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-[#102A43] dark:text-white mb-2">
                      Antonyms
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.entry.antonyms.slice(0, 12).map((ant) => (
                        <button
                          key={ant}
                          type="button"
                          onClick={() => runSearch(ant)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#102A38] border border-[#102A43]/12 dark:border-white/12 text-xs font-medium text-[#EA5E54] dark:text-[#FF7A70] hover:border-[#FF7A70] cursor-pointer"
                        >
                          {ant}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <p className="mt-5 text-xs text-[#64748B] dark:text-slate-400">
              Source: {result.source}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
