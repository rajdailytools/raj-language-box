import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TOOLS_CATALOG, getCategoryName } from '../data/toolsCatalog';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_SUGGESTIONS = [
  'English to Hindi',
  'Grammar Checker',
  'Word Meaning',
  'Synonyms',
  'Verb Forms',
  'Readability',
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS_CATALOG.slice(0, 6);
    return TOOLS_CATALOG.filter((tool) => {
      const catName = getCategoryName(tool.category).toLowerCase();
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        catName.includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query]);

  if (!isOpen) return null;

  const openTool = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#081B25]/60 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajLanguageBox tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#102A43]/10 dark:border-white/10">
          <Search className="w-5 h-5 text-[#0D9488] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools by name, keyword, or category (e.g., Hindi, grammar, plural)..."
            className="w-full bg-transparent text-[#172B3A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-slate-400 text-base focus:outline-none"
            aria-label="Search language tools"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#64748B] hover:text-[#172B3A] dark:hover:text-white px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#172B3A] dark:hover:text-white hover:bg-[#F0FDFA] dark:hover:bg-[#081B25] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-[#102A43]/8 dark:border-white/8 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#64748B] dark:text-slate-400 font-medium">Suggestions:</span>
          {QUICK_SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 rounded-md bg-[#F0FDFA] dark:bg-[#081B25] text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#0D9488] hover:text-white transition-colors font-medium cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="text-base font-semibold text-[#102A43] dark:text-white mb-1">
                No matching language tools found for "{query}"
              </p>
              <p className="text-sm text-[#64748B] dark:text-slate-400 mb-4">
                Try searching for translation, grammar, vocabulary, synonyms, verbs, or readability.
              </p>
              <button
                type="button"
                onClick={() => openTool('/tools')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors"
              >
                Browse All 18 Tools
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="px-3 py-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                {query.trim()
                  ? `${results.length} tool${results.length === 1 ? '' : 's'} found`
                  : 'Popular Language Tools'}
              </div>
              {results.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => openTool(tool.path)}
                  className="w-full flex items-center justify-between gap-4 px-3 py-3 rounded-xl text-left hover:bg-[#F0FDFA] dark:hover:bg-[#081B25] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 flex items-center justify-center text-[#0D9488] dark:text-[#14B8A6] shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#102A43] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#14B8A6]">
                        <span className="truncate">{tool.name}</span>
                        <span className="text-xs font-normal text-[#64748B] dark:text-slate-400 shrink-0">
                          · {getCategoryName(tool.category)}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                        {tool.shortDescription}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0D9488] shrink-0 transition-transform group-hover:translate-x-0.5" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
