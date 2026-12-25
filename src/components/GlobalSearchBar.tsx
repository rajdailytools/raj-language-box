import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  TOOL_CATEGORIES,
  TOOLS_CATALOG,
  ToolCategoryId,
  ToolType,
  getAllSupportedLanguages,
  getCategoryName,
} from '../data/toolsCatalog';
import { COUNTRIES } from '../data/countriesData';
import { ToolIcon } from './ToolIcon';

export interface ToolFilterState {
  query: string;
  category: ToolCategoryId | 'all';
  country: string;
  language: string;
  toolType: ToolType | 'all';
}

interface GlobalSearchBarProps {
  mode?: 'autocomplete' | 'controlled';
  value?: ToolFilterState;
  onChange?: (next: ToolFilterState) => void;
  totalMatches?: number;
  placeholder?: string;
}

const RECENT_SEARCHES_KEY = 'rajlanguagebox_recent_searches_v1';

const SUGGESTED_SEARCHES = [
  'English to Hindi',
  'Grammar Checker',
  'Vocabulary Builder',
  'Pronunciation',
  'Word Counter',
  'Essay Helper',
];

function readRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term: string) {
  const cleaned = term.trim();
  if (!cleaned || typeof window === 'undefined') return;
  try {
    const current = readRecentSearches().filter((x) => x.toLowerCase() !== cleaned.toLowerCase());
    const next = [cleaned, ...current].slice(0, 5);
    window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage issues
  }
}

export function GlobalSearchBar({
  mode = 'autocomplete',
  value,
  onChange,
  totalMatches,
  placeholder = 'Search language tools, translators or categories...',
}: GlobalSearchBarProps) {
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [internalQuery, setInternalQuery] = useState(value?.query ?? '');
  const [internalFilters, setInternalFilters] = useState<Omit<ToolFilterState, 'query'>>({
    category: value?.category ?? 'all',
    country: value?.country ?? 'all',
    language: value?.language ?? 'all',
    toolType: value?.toolType ?? 'all',
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => readRecentSearches());

  const activeState: ToolFilterState = value ?? {
    query: internalQuery,
    ...internalFilters,
  };

  const allLanguages = useMemo(() => getAllSupportedLanguages(), []);

  const updateState = (patch: Partial<ToolFilterState>) => {
    const next: ToolFilterState = { ...activeState, ...patch };
    if (onChange) {
      onChange(next);
    } else {
      if (patch.query !== undefined) setInternalQuery(patch.query);
      setInternalFilters({
        category: next.category,
        country: next.country,
        language: next.language,
        toolType: next.toolType,
      });
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeFilterCount =
    (activeState.category !== 'all' ? 1 : 0) +
    (activeState.country !== 'all' ? 1 : 0) +
    (activeState.language !== 'all' ? 1 : 0) +
    (activeState.toolType !== 'all' ? 1 : 0);

  const liveMatches = useMemo(() => {
    const q = activeState.query.trim().toLowerCase();
    return TOOLS_CATALOG.filter((tool) => {
      if (activeState.category !== 'all' && !tool.categories.includes(activeState.category)) return false;
      if (activeState.country !== 'all' && !tool.countries.includes(activeState.country)) return false;
      if (
        activeState.language !== 'all' &&
        !tool.languages.some((l) => l.toLowerCase() === activeState.language.toLowerCase())
      ) {
        return false;
      }
      if (activeState.toolType !== 'all' && tool.toolType !== activeState.toolType) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        tool.languages.some((l) => l.toLowerCase().includes(q)) ||
        getCategoryName(tool.category).toLowerCase().includes(q)
      );
    });
  }, [activeState]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeState.query.trim()) {
      saveRecentSearch(activeState.query);
      setRecentSearches(readRecentSearches());
    }
    if (mode === 'autocomplete') {
      const params = new URLSearchParams();
      if (activeState.query.trim()) params.set('q', activeState.query.trim());
      if (activeState.category !== 'all') params.set('category', activeState.category);
      if (activeState.country !== 'all') params.set('country', activeState.country);
      if (activeState.language !== 'all') params.set('language', activeState.language);
      if (activeState.toolType !== 'all') params.set('type', activeState.toolType);
      setShowDropdown(false);
      navigate(`/tools${params.toString() ? `?${params.toString()}` : ''}`);
    } else {
      setShowDropdown(false);
    }
  };

  const applySuggestion = (term: string) => {
    saveRecentSearch(term);
    setRecentSearches(readRecentSearches());
    updateState({ query: term });
    if (mode === 'autocomplete') {
      setShowDropdown(false);
      navigate(`/tools?q=${encodeURIComponent(term)}`);
    } else {
      setShowDropdown(false);
    }
  };

  const clearAll = () => {
    updateState({
      query: '',
      category: 'all',
      country: 'all',
      language: 'all',
      toolType: 'all',
    });
  };

  return (
    <div ref={wrapperRef} className="w-full relative">
      <form onSubmit={handleSubmit} className="flex items-center gap-2.5 sm:gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-5 h-5 text-[#252832] dark:text-[#FCE79A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={activeState.query}
            onFocus={() => setShowDropdown(true)}
            onChange={(e) => {
              updateState({ query: e.target.value });
              setShowDropdown(true);
            }}
            placeholder={placeholder}
            aria-label="Search language tools, translators or categories"
            className="w-full h-12 sm:h-[52px] pl-12 pr-10 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 shadow-[0_6px_18px_rgba(87,13,40,0.08)] text-[14px] sm:text-[15px] text-[#252832] dark:text-[#FFF7E8] placeholder:text-[#69717D] dark:placeholder:text-[#B5A5AC] focus:outline-none focus:ring-2 focus:ring-[#E5A900] focus:border-[#E5A900] transition-shadow"
          />
          {activeState.query && (
            <button
              type="button"
              onClick={() => updateState({ query: '' })}
              aria-label="Clear search query"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#69717D] hover:bg-[#F1F2F4] dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Deep Burgundy 3D Filter Button */}
        <button
          type="button"
          onClick={() => setShowFilters((s) => !s)}
          aria-expanded={showFilters}
          aria-label="Toggle tool filters"
          className="relative h-12 sm:h-[52px] px-4 sm:px-5 rounded-full btn-burgundy-3d flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="hidden sm:inline text-sm font-bold">Filters</span>
          {activeFilterCount > 0 && (
            <span className="absolute -top-1.5 -right-1 w-5 h-5 rounded-full bg-[#F2C14E] text-[#44081E] text-[11px] font-black flex items-center justify-center shadow">
              {activeFilterCount}
            </span>
          )}
        </button>
      </form>

      {/* Autocomplete / Recent / Suggestions Dropdown */}
      {showDropdown && mode === 'autocomplete' && (
        <div className="absolute left-0 right-0 sm:right-[112px] top-[calc(100%+8px)] z-40 rounded-3xl bg-[#FFFDF9] dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 shadow-[0_20px_48px_rgba(87,13,40,0.18)] overflow-hidden">
          {activeState.query.trim().length === 0 ? (
            <div className="p-4 space-y-4">
              {recentSearches.length > 0 && (
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC] mb-2">
                    Recent Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => applySuggestion(term)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F1F2F4] dark:bg-white/10 text-[#252832] dark:text-[#FFF7E8] hover:bg-[#FFF7E8] hover:text-[#800F35] cursor-pointer"
                      >
                        <Clock className="w-3 h-3" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC] mb-2">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => applySuggestion(term)}
                      className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#FFF7E8] dark:bg-[#2E1823] text-[#800F35] dark:text-[#F2C14E] border border-[#E7DDE0] dark:border-[#F2C14E]/25 hover:bg-[#800F35] hover:text-white transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : liveMatches.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-sm font-bold text-[#252832] dark:text-[#FFF7E8]">
                No tools matched “{activeState.query}”
              </p>
              <p className="text-xs text-[#69717D] dark:text-[#B5A5AC] mt-1">
                Try searching for a language, category, or clear active filters.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-3 px-4 py-1.5 rounded-full text-xs font-bold bg-[#800F35] text-white cursor-pointer"
              >
                Clear All
              </button>
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto divide-y divide-[#F1ECEE] dark:divide-white/10">
              {liveMatches.slice(0, 7).map((tool) => (
                <Link
                  key={tool.slug}
                  to={tool.path}
                  onClick={() => {
                    saveRecentSearch(tool.name);
                    setShowDropdown(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[#FFF7E8] dark:hover:bg-white/5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full orb-burgundy flex items-center justify-center shrink-0">
                    <ToolIcon name={tool.iconName} className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-extrabold text-[#252832] dark:text-[#FFF7E8] truncate">
                      {tool.name}
                    </p>
                    <p className="text-xs text-[#69717D] dark:text-[#B5A5AC] truncate">
                      {getCategoryName(tool.category)} · {tool.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
              {liveMatches.length > 7 && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full py-2.5 text-center text-xs font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:bg-[#FFF7E8] dark:hover:bg-white/5 cursor-pointer"
                >
                  View all {liveMatches.length} matching tools →
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Expandable Multi-Filter Panel */}
      {showFilters && (
        <div className="mt-3 p-4 sm:p-5 rounded-3xl card-cream-3d">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="block">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                Category
              </span>
              <select
                value={activeState.category}
                onChange={(e) => updateState({ category: e.target.value as ToolCategoryId | 'all' })}
                className="mt-1 w-full h-10 px-3 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-[#FFF7E8] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
              >
                <option value="all">All Categories ({TOOL_CATEGORIES.length})</option>
                {TOOL_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                Country
              </span>
              <select
                value={activeState.country}
                onChange={(e) => updateState({ country: e.target.value })}
                className="mt-1 w-full h-10 px-3 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-[#FFF7E8] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
              >
                <option value="all">All Countries ({COUNTRIES.length})</option>
                {COUNTRIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                Language
              </span>
              <select
                value={activeState.language}
                onChange={(e) => updateState({ language: e.target.value })}
                className="mt-1 w-full h-10 px-3 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-[#FFF7E8] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
              >
                <option value="all">All Languages</option>
                {allLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                Tool Type
              </span>
              <select
                value={activeState.toolType}
                onChange={(e) => updateState({ toolType: e.target.value as ToolType | 'all' })}
                className="mt-1 w-full h-10 px-3 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-[#FFF7E8] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
              >
                <option value="all">All Types</option>
                <option value="browser-local">Instant Local Tool</option>
                <option value="browser-speech">Browser Speech Tool</option>
                <option value="server-assisted">Server-Assisted (with fallback)</option>
              </select>
            </label>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E7DDE0] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#69717D] dark:text-[#B5A5AC]">
              Showing <strong className="text-[#800F35] dark:text-[#F2C14E]">{totalMatches ?? liveMatches.length}</strong> of{' '}
              {TOOLS_CATALOG.length} language tools
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearAll}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#F1F2F4] dark:bg-white/10 text-[#252832] dark:text-[#FFF7E8] hover:bg-[#E7DDE0] cursor-pointer"
              >
                Clear All
              </button>
              {mode === 'autocomplete' && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-1.5 rounded-full text-xs font-extrabold btn-mustard-3d cursor-pointer"
                >
                  Apply Filters ({liveMatches.length})
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Active Filter Chips */}
      {(activeFilterCount > 0 || (mode === 'controlled' && activeState.query.trim())) && (
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {activeState.category !== 'all' && (
            <button
              type="button"
              onClick={() => updateState({ category: 'all' })}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#800F35] text-white cursor-pointer"
            >
              <span>{getCategoryName(activeState.category)}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {activeState.country !== 'all' && (
            <button
              type="button"
              onClick={() => updateState({ country: 'all' })}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#E5A900] text-[#44081E] cursor-pointer"
            >
              <span>{COUNTRIES.find((c) => c.slug === activeState.country)?.name ?? activeState.country}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {activeState.language !== 'all' && (
            <button
              type="button"
              onClick={() => updateState({ language: 'all' })}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#69717D] text-white cursor-pointer"
            >
              <span>{activeState.language}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {activeState.toolType !== 'all' && (
            <button
              type="button"
              onClick={() => updateState({ toolType: 'all' })}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#570D28] text-[#FCE79A] cursor-pointer"
            >
              <span>{activeState.toolType}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline px-1 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
