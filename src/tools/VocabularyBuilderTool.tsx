import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Edit3,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface VocabEntry {
  id: string;
  word: string;
  meaning: string;
  example: string;
  category: string;
  mastered: boolean;
  createdAt: string;
}

const CATEGORIES = ['Academic', 'Daily Life', 'Business', 'Exam Prep', 'Literature'];

const STARTER_WORDS: VocabEntry[] = [
  {
    id: 'starter-1',
    word: 'Eloquent',
    meaning: 'Fluent, clear, and persuasive in speaking or writing.',
    example: 'She gave an eloquent presentation on multilingual literacy.',
    category: 'Academic',
    mastered: false,
    createdAt: '2026-01-01',
  },
  {
    id: 'starter-2',
    word: 'Concise',
    meaning: 'Giving clear, complete information in very few words.',
    example: 'Write a concise summary before expanding into full paragraphs.',
    category: 'Business',
    mastered: false,
    createdAt: '2026-01-01',
  },
  {
    id: 'starter-3',
    word: 'Resilient',
    meaning: 'Able to recover quickly and adapt after setbacks or difficulties.',
    example: 'Resilient language learners stay steady even after difficult tests.',
    category: 'Daily Life',
    mastered: true,
    createdAt: '2026-01-01',
  },
];

export function VocabularyBuilderTool() {
  const [words, setWords] = useLocalStorage<VocabEntry[]>(
    'rajlanguagebox_vocabulary_v1',
    STARTER_WORDS
  );
  const [mode, setMode] = useState<'list' | 'practice'>('list');

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [word, setWord] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [formError, setFormError] = useState('');

  // Filter state
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Practice mode state
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const filteredWords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return words.filter((entry) => {
      const catOk = activeCategory === 'All' || entry.category === activeCategory;
      const searchOk =
        !q ||
        entry.word.toLowerCase().includes(q) ||
        entry.meaning.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [words, search, activeCategory]);

  const masteredCount = words.filter((w) => w.mastered).length;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) {
      setFormError('Please enter both the word and its meaning.');
      return;
    }
    setFormError('');

    if (editingId) {
      setWords((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                word: word.trim(),
                meaning: meaning.trim(),
                example: example.trim(),
                category,
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      const newEntry: VocabEntry = {
        id: `vocab-${Date.now()}`,
        word: word.trim(),
        meaning: meaning.trim(),
        example: example.trim(),
        category,
        mastered: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setWords((prev) => [newEntry, ...prev]);
    }

    setWord('');
    setMeaning('');
    setExample('');
  };

  const handleEdit = (entry: VocabEntry) => {
    setEditingId(entry.id);
    setWord(entry.word);
    setMeaning(entry.meaning);
    setExample(entry.example);
    setCategory(entry.category);
    setMode('list');
  };

  const handleDelete = (id: string) => {
    setWords((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setWord('');
      setMeaning('');
      setExample('');
    }
  };

  const toggleMastered = (id: string) => {
    setWords((prev) =>
      prev.map((item) => (item.id === id ? { ...item, mastered: !item.mastered } : item))
    );
  };

  const handleExportCsv = () => {
    if (words.length === 0) return;
    const header = ['Word', 'Category', 'Meaning', 'Example', 'Mastered'];
    const rows = words.map((w) =>
      [w.word, w.category, w.meaning, w.example, w.mastered ? 'Yes' : 'No']
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rajlanguagebox-vocabulary.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const practicePool = filteredWords.length > 0 ? filteredWords : words;
  const safeIndex = practicePool.length > 0 ? cardIndex % practicePool.length : 0;
  const currentCard = practicePool[safeIndex];

  return (
    <div className="space-y-6">
      {/* Top Bar: Mode Switch & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#102A43]/10 dark:border-white/10">
        <div className="inline-flex items-center p-1 rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10">
          <button
            type="button"
            onClick={() => setMode('list')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'list'
                ? 'bg-[#0D9488] text-white'
                : 'text-[#172B3A] dark:text-slate-300 hover:text-[#0D9488]'
            }`}
          >
            Word Notebook ({words.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('practice');
              setCardIndex(0);
              setRevealed(false);
            }}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'practice'
                ? 'bg-[#0D9488] text-white'
                : 'text-[#172B3A] dark:text-slate-300 hover:text-[#0D9488]'
            }`}
          >
            Flashcard Practice
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs sm:text-sm">
          <span className="text-[#64748B] dark:text-slate-300 tabular-nums">
            Mastered: <strong className="text-[#0D9488] dark:text-[#14B8A6]">{masteredCount}</strong> / {words.length}
          </span>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={words.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#102A43]/15 dark:border-white/15 text-xs font-semibold text-[#102A43] dark:text-slate-200 hover:border-[#0D9488] disabled:opacity-40 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {mode === 'list' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Add / Edit Word Form */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-5 rounded-2xl bg-[#F0FDFA]/80 dark:bg-[#081B25] border border-[#0D9488]/18 dark:border-white/10 p-5 space-y-4 h-fit"
          >
            <h3 className="text-base font-bold text-[#102A43] dark:text-white">
              {editingId ? 'Edit Saved Word' : 'Add a New Word'}
            </h3>

            <div>
              <label htmlFor="vb-word" className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
                Word *
              </label>
              <input
                id="vb-word"
                type="text"
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="e.g., Pragmatic"
                className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label htmlFor="vb-category" className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
                Category
              </label>
              <select
                id="vb-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="vb-meaning" className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
                Meaning / Definition *
              </label>
              <textarea
                id="vb-meaning"
                rows={2}
                value={meaning}
                onChange={(e) => setMeaning(e.target.value)}
                placeholder="Write a clear, memorable definition..."
                className="w-full p-3 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label htmlFor="vb-example" className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
                Example Sentence
              </label>
              <textarea
                id="vb-example"
                rows={2}
                value={example}
                onChange={(e) => setExample(e.target.value)}
                placeholder="Use the word naturally in a sentence..."
                className="w-full p-3 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            {formError && <p className="text-xs font-semibold text-[#EA5E54]">{formError}</p>}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{editingId ? 'Update Word' : 'Save Word'}</span>
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setWord('');
                    setMeaning('');
                    setExample('');
                  }}
                  className="h-10 px-4 rounded-xl border border-[#102A43]/15 text-sm font-semibold text-[#64748B] cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {/* Word List & Filters */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#0D9488] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your saved vocabulary..."
                  aria-label="Search saved vocabulary"
                  className="w-full h-10 pl-10 pr-3 rounded-xl bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                aria-label="Filter vocabulary by category"
                className="h-10 px-3 rounded-xl bg-[#F0FDFA]/70 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm font-medium text-[#102A43] dark:text-white focus:outline-none focus:border-[#0D9488]"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#102A43]/20 dark:border-white/15 p-8 text-center">
                <BookOpen className="w-8 h-8 text-[#0D9488] mx-auto mb-2 opacity-70" />
                <p className="text-sm font-semibold text-[#102A43] dark:text-white">
                  No matching words in your list
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                  Add a new word using the form or clear your search filter.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredWords.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl bg-[#F0FDFA]/50 dark:bg-[#081B25] border border-[#102A43]/10 dark:border-white/10 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-base font-bold text-[#102A43] dark:text-white">
                            {entry.word}
                          </h4>
                          <span className="text-xs font-medium text-[#0D9488] dark:text-[#14B8A6]">
                            · {entry.category}
                          </span>
                          {entry.mastered && (
                            <span className="text-xs font-semibold text-[#0F766E] dark:text-[#14B8A6]">
                              · Mastered
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#172B3A] dark:text-slate-200 mt-1">
                          {entry.meaning}
                        </p>
                        {entry.example && (
                          <p className="text-xs text-[#64748B] dark:text-slate-400 italic mt-1.5">
                            "{entry.example}"
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleMastered(entry.id)}
                          title={entry.mastered ? 'Unmark mastered' : 'Mark mastered'}
                          aria-label={`Toggle mastered for ${entry.word}`}
                          className={`p-2 rounded-lg transition-colors cursor-pointer ${
                            entry.mastered
                              ? 'text-[#0D9488] bg-[#0D9488]/10'
                              : 'text-[#64748B] hover:text-[#0D9488]'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEdit(entry)}
                          title="Edit word"
                          aria-label={`Edit ${entry.word}`}
                          className="p-2 rounded-lg text-[#64748B] hover:text-[#102A43] dark:hover:text-white cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(entry.id)}
                          title="Delete word"
                          aria-label={`Delete ${entry.word}`}
                          className="p-2 rounded-lg text-[#64748B] hover:text-[#EA5E54] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Flashcard Practice Mode */
        <div className="max-w-xl mx-auto py-4 space-y-5">
          {!currentCard ? (
            <div className="text-center py-10">
              <p className="text-sm font-semibold text-[#102A43] dark:text-white">
                Add at least one word to begin Flashcard Practice.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] dark:text-slate-400 tabular-nums">
                <span>
                  Card {safeIndex + 1} of {practicePool.length} · {currentCard.category}
                </span>
                <span>{currentCard.mastered ? 'Marked Mastered' : 'In Review'}</span>
              </div>

              <div
                onClick={() => setRevealed((r) => !r)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRevealed((r) => !r);
                  }
                }}
                className="min-h-[240px] rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border-2 border-[#0D9488]/30 p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:border-[#0D9488]"
              >
                <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] mb-2">
                  {revealed ? 'Definition & Example' : 'Click card to reveal meaning'}
                </p>
                <h3 className="text-3xl font-extrabold text-[#102A43] dark:text-white">
                  {currentCard.word}
                </h3>

                {revealed && (
                  <div className="mt-5 pt-5 border-t border-[#102A43]/10 dark:border-white/10 space-y-2 w-full">
                    <p className="text-base text-[#172B3A] dark:text-slate-100 font-medium">
                      {currentCard.meaning}
                    </p>
                    {currentCard.example && (
                      <p className="text-sm text-[#64748B] dark:text-slate-400 italic">
                        "{currentCard.example}"
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleMastered(currentCard.id)}
                  className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    currentCard.mastered
                      ? 'bg-[#0D9488] text-white border-[#0D9488]'
                      : 'bg-white dark:bg-[#081B25] text-[#102A43] dark:text-white border-[#102A43]/15 dark:border-white/15 hover:border-[#0D9488]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{currentCard.mastered ? 'Mastered' : 'Mark Mastered'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRevealed(false);
                      setCardIndex((prev) => (prev - 1 + practicePool.length) % practicePool.length);
                    }}
                    className="h-10 px-4 rounded-xl border border-[#102A43]/15 dark:border-white/15 text-sm font-semibold text-[#102A43] dark:text-white hover:border-[#0D9488] cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRevealed(false);
                      setCardIndex((prev) => (prev + 1) % practicePool.length);
                    }}
                    className="h-10 px-5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold cursor-pointer"
                  >
                    Next Word
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCardIndex(0);
                      setRevealed(false);
                    }}
                    aria-label="Restart flashcard deck"
                    className="h-10 w-10 rounded-xl border border-[#102A43]/15 dark:border-white/15 flex items-center justify-center text-[#64748B] hover:text-[#0D9488] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
