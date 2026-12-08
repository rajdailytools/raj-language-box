import { useMemo, useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TOOLS_CATALOG, getCategoryName } from '../data/toolsCatalog';
import { ToolIcon } from './ToolIcon';

export function HeroSearchBar() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS_CATALOG.filter((t) => t.popular).slice(0, 5);
    return TOOLS_CATALOG.filter((tool) => {
      const cat = getCategoryName(tool.category).toLowerCase();
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        cat.includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matches.length > 0 && query.trim()) {
      navigate(matches[0].path);
      setFocused(false);
    } else {
      navigate(query.trim() ? `/tools?q=${encodeURIComponent(query.trim())}` : '/tools');
      setFocused(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className="w-5 h-5 text-[#0D9488] absolute left-4 pointer-events-none" />
        <input
          type="text"
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 18 language tools (e.g., English to Hindi, Grammar, Verbs)..."
          aria-label="Search RajLanguageBox language tools"
          className="w-full h-14 pl-12 pr-32 rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-[#172B3A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-slate-400 text-sm sm:text-base shadow-[0_8px_24px_-12px_rgba(16,42,67,0.16)] focus:outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/15 transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search query"
            className="absolute right-26 p-1.5 text-[#64748B] hover:text-[#172B3A] dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="absolute right-2 h-10 px-4 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>

      {focused && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/12 dark:border-white/15 shadow-xl overflow-hidden">
          {matches.length === 0 ? (
            <div className="p-5 text-center">
              <p className="text-sm font-semibold text-[#102A43] dark:text-white">
                No tools found matching "{query}"
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                Try keywords like translate, Hindi, grammar, synonyms, plural, or readability.
              </p>
            </div>
          ) : (
            <div className="p-2">
              <div className="px-3 py-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                {query.trim() ? 'Matching Tools' : 'Suggested Tools'}
              </div>
              {matches.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    setFocused(false);
                    navigate(tool.path);
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F0FDFA] dark:hover:bg-[#081B25] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#102A43] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#14B8A6] truncate">
                        {tool.name}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                        {getCategoryName(tool.category)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0D9488] shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
