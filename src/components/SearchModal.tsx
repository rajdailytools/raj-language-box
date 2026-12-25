import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TOOLS_CATALOG, TOOL_CATEGORIES, getCategoryName } from '../data/toolsCatalog';
import { GUIDES_CATALOG } from '../data/guides';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchingTools = useMemo(() => {
    if (!trimmed) return TOOLS_CATALOG.slice(0, 8);
    return TOOLS_CATALOG.filter(
      (tool) =>
        tool.name.toLowerCase().includes(trimmed) ||
        tool.shortDescription.toLowerCase().includes(trimmed) ||
        tool.keywords.some((k) => k.toLowerCase().includes(trimmed)) ||
        tool.languages.some((l) => l.toLowerCase().includes(trimmed)) ||
        getCategoryName(tool.category).toLowerCase().includes(trimmed)
    ).slice(0, 10);
  }, [trimmed]);

  const matchingCategories = useMemo(() => {
    if (!trimmed) return [];
    return TOOL_CATEGORIES.filter(
      (c) => c.name.toLowerCase().includes(trimmed) || c.description.toLowerCase().includes(trimmed)
    ).slice(0, 4);
  }, [trimmed]);

  const matchingGuides = useMemo(() => {
    if (!trimmed) return [];
    return GUIDES_CATALOG.filter(
      (g) =>
        g.title.toLowerCase().includes(trimmed) ||
        g.summary.toLowerCase().includes(trimmed)
    ).slice(0, 4);
  }, [trimmed]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajLanguageBox"
    >
      <div className="fixed inset-0 bg-[#1B0710]/65 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#FFFDF9] dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.35)] overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E7DDE0] dark:border-white/10">
          <Search className="w-5 h-5 text-[#800F35] dark:text-[#F2C14E] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, categories, languages, or guides..."
            className="flex-1 bg-transparent text-[15px] text-[#252832] dark:text-[#FFF7E8] placeholder:text-[#69717D] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full bg-[#F1F2F4] dark:bg-white/10 flex items-center justify-center text-[#252832] dark:text-[#FFF7E8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
          {matchingCategories.length > 0 && (
            <div>
              <p className="px-3 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                Categories
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchingCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-2xl hover:bg-[#FFF7E8] dark:hover:bg-white/5"
                  >
                    <span className="w-8 h-8 rounded-full orb-mustard flex items-center justify-center shrink-0">
                      <ToolIcon name={cat.iconName} className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-sm font-bold text-[#252832] dark:text-[#FFF7E8] truncate">
                      {cat.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchingGuides.length > 0 && (
            <div>
              <p className="px-3 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                Language Guides
              </p>
              <div className="space-y-1">
                {matchingGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    to={`/guides/${guide.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl hover:bg-[#FFF7E8] dark:hover:bg-white/5 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#252832] dark:text-[#FFF7E8] truncate">
                        {guide.title}
                      </p>
                      <p className="text-xs text-[#69717D] dark:text-[#B5A5AC] truncate">
                        {guide.summary}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#800F35] dark:text-[#F2C14E] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="px-3 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
              {trimmed ? `Matching Tools (${matchingTools.length})` : 'Popular Tools'}
            </p>
            {matchingTools.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-[#69717D] dark:text-[#B5A5AC]">
                No tools matched “{query}”. Try searching for Translator, Grammar, or Vocabulary.
              </p>
            ) : (
              <div className="space-y-1">
                {matchingTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={tool.path}
                    onClick={onClose}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#FFF7E8] dark:hover:bg-white/5 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-full orb-burgundy flex items-center justify-center shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-extrabold text-[#252832] dark:text-[#FFF7E8] truncate">
                        {tool.name}
                      </p>
                      <p className="text-xs text-[#69717D] dark:text-[#B5A5AC] truncate">
                        {getCategoryName(tool.category)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#800F35] dark:text-[#F2C14E] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
