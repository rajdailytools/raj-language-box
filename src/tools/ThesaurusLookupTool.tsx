import { useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, Loader2, Search } from 'lucide-react';
import { DictionaryLookupResult, lookupEnglishWord } from '../services/languageService';
import { CopyButton } from '../components/CopyButton';

interface ThesaurusLookupToolProps {
  mode: 'synonym' | 'antonym';
}

const SUGGESTIONS = {
  synonym: ['important', 'eloquent', 'concise', 'happy', 'strong', 'bright', 'improve'],
  antonym: ['abundant', 'ancient', 'brave', 'calm', 'expand', 'optimistic', 'generous'],
};

export function ThesaurusLookupTool({ mode }: ThesaurusLookupToolProps) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<DictionaryLookupResult | null>(null);
  const [searchedWord, setSearchedWord] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedWord, setCopiedWord] = useState<string | null>(null);

  useEffect(() => {
    setQuery('');
    setResult(null);
    setSearchedWord(null);
  }, [mode]);

  const handleSearch = async (target: string) => {
    const clean = target.trim();
    if (!clean) return;
    setQuery(clean);
    setSearchedWord(clean);
    setLoading(true);
    try {
      const outcome = await lookupEnglishWord(clean);
      setResult(outcome);
    } finally {
      setLoading(false);
    }
  };

  const wordList =
    mode === 'synonym' ? result?.entry.synonyms || [] : result?.entry.antonyms || [];

  const groupedByPos = (result?.entry.meanings || [])
    .map((m) => ({
      partOfSpeech: m.partOfSpeech,
      definition: m.definitions[0]?.definition,
      items: mode === 'synonym' ? m.synonyms : m.antonyms,
    }))
    .filter((g) => g.items.length > 0);

  const primaryMeaning = result?.entry.meanings[0]?.definitions[0]?.definition;

  const copySingle = async (word: string) => {
    try {
      await navigator.clipboard.writeText(word);
      setCopiedWord(word);
      setTimeout(() => setCopiedWord(null), 1300);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch(query);
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#0D9488] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              mode === 'synonym'
                ? 'Enter a word to find synonyms (e.g., concise, important, eloquent)...'
                : 'Enter a word to find antonyms (e.g., abundant, brave, expand)...'
            }
            aria-label={`Search ${mode}s`}
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm sm:text-base text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          <span>{mode === 'synonym' ? 'Find Synonyms' : 'Find Antonyms'}</span>
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#64748B] dark:text-slate-400 font-medium">Try examples:</span>
        {SUGGESTIONS[mode].map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => handleSearch(w)}
            className="px-3 py-1.5 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#0D9488] hover:text-white font-medium transition-colors cursor-pointer"
          >
            {w}
          </button>
        ))}
      </div>

      {searchedWord && !loading && wordList.length === 0 && (
        <div
          role="status"
          className="rounded-xl bg-[#FF7A70]/10 border border-[#FF7A70]/35 p-4 flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-[#EA5E54] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-[#102A43] dark:text-white">
              No {mode}s found for "{searchedWord}"
            </p>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 mt-1">
              {mode === 'antonym'
                ? 'Many concrete nouns do not have logical opposites. Try an adjective, verb, or abstract noun, or verify spelling.'
                : 'Check the spelling or try the base form of the word.'}
            </p>
          </div>
        </div>
      )}

      {result && wordList.length > 0 && (
        <div
          aria-live="polite"
          className="rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/25 p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#102A43]/10 dark:border-white/10">
            <div>
              <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] capitalize">
                {wordList.length} {mode}s found for
              </p>
              <h3 className="text-2xl font-extrabold text-[#102A43] dark:text-white capitalize mt-0.5">
                {result.entry.word}
              </h3>
              {primaryMeaning && (
                <p className="text-sm text-[#64748B] dark:text-slate-300 mt-1.5 max-w-2xl">
                  <strong>Meaning:</strong> {primaryMeaning}
                </p>
              )}
            </div>
            <CopyButton
              text={wordList.join(', ')}
              label={`Copy All ${mode === 'synonym' ? 'Synonyms' : 'Antonyms'}`}
              size="sm"
            />
          </div>

          {groupedByPos.length > 0 && (
            <div className="space-y-4">
              {groupedByPos.map((group) => (
                <div key={group.partOfSpeech} className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    As {group.partOfSpeech}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((w) => (
                      <button
                        key={`${group.partOfSpeech}-${w}`}
                        type="button"
                        onClick={() => copySingle(w)}
                        title="Click to copy word"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/12 dark:border-white/12 text-sm font-semibold text-[#102A43] dark:text-white hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors cursor-pointer"
                      >
                        <span>{w}</span>
                        {copiedWord === w ? (
                          <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                        ) : (
                          <Copy className="w-3 h-3 opacity-45" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2 pt-2 border-t border-[#102A43]/8 dark:border-white/8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              All Related {mode === 'synonym' ? 'Synonyms' : 'Antonyms'} (Click to copy)
            </p>
            <div className="flex flex-wrap gap-2">
              {wordList.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => copySingle(w)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/12 dark:border-white/12 text-sm font-medium text-[#172B3A] dark:text-slate-100 hover:border-[#0D9488] transition-colors cursor-pointer"
                >
                  <span>{w}</span>
                  {copiedWord === w && <Check className="w-3.5 h-3.5 text-[#0D9488]" />}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Source: {result.source}
          </p>
        </div>
      )}
    </div>
  );
}
