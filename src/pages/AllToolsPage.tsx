import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  TOOL_CATEGORIES,
  TOOLS_CATALOG,
  ToolCategoryId,
  ToolType,
  getCategoryName,
  resolveCategoryBySlug,
} from '../data/toolsCatalog';
import { GlobalSearchBar, ToolFilterState } from '../components/GlobalSearchBar';
import { CircularToolCard } from '../components/CircularToolCard';
import { SeoHead } from '../components/SeoHead';

export function AllToolsPage() {
  const [searchParams] = useSearchParams();

  const initialCatParam = searchParams.get('category');
  const resolvedInitialCat = initialCatParam ? resolveCategoryBySlug(initialCatParam)?.id : undefined;

  const [filters, setFilters] = useState<ToolFilterState>({
    query: searchParams.get('q') ?? '',
    category: (resolvedInitialCat as ToolCategoryId) || 'all',
    country: searchParams.get('country') ?? 'all',
    language: searchParams.get('language') ?? 'all',
    toolType: (searchParams.get('type') as ToolType) || 'all',
  });

  const filteredTools = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return TOOLS_CATALOG.filter((tool) => {
      if (filters.category !== 'all' && !tool.categories.includes(filters.category)) return false;
      if (filters.country !== 'all' && !tool.countries.includes(filters.country)) return false;
      if (
        filters.language !== 'all' &&
        !tool.languages.some((l) => l.toLowerCase() === filters.language.toLowerCase())
      ) {
        return false;
      }
      if (filters.toolType !== 'all' && tool.toolType !== filters.toolType) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        tool.languages.some((l) => l.toLowerCase().includes(q)) ||
        getCategoryName(tool.category).toLowerCase().includes(q)
      );
    });
  }, [filters]);

  return (
    <>
      <SeoHead
        title={`All ${TOOLS_CATALOG.length} Language Tools | RajLanguageBox`}
        description={`Search and filter all ${TOOLS_CATALOG.length} free language learning, translation, grammar, vocabulary, writing, speaking, and text tools on RajLanguageBox.`}
        path="/tools"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-7">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]">
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">All Tools</span>
        </nav>

        <header className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            {TOOLS_CATALOG.length} Tools · {TOOL_CATEGORIES.length} Categories
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
            All Language Tools
          </h1>
          <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0] max-w-2xl">
            Filter by category, country, language, or tool type to jump right into the workspace you need.
          </p>
        </header>

        <GlobalSearchBar
          mode="controlled"
          value={filters}
          onChange={setFilters}
          totalMatches={filteredTools.length}
        />

        {/* Quick horizontal category filter chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, category: 'all' }))}
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition-all cursor-pointer ${
              filters.category === 'all'
                ? 'bg-[#800F35] text-white border-[#800F35]'
                : 'bg-white dark:bg-[#24131C] text-[#252832] dark:text-[#FFF7E8] border-[#E7DDE0] dark:border-white/10 hover:border-[#E5A900]'
            }`}
          >
            All ({TOOLS_CATALOG.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, category: cat.id }))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer ${
                filters.category === cat.id
                  ? 'bg-[#800F35] text-white border-[#800F35]'
                  : 'bg-white dark:bg-[#24131C] text-[#252832] dark:text-[#FFF7E8] border-[#E7DDE0] dark:border-white/10 hover:border-[#E5A900]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        <p className="text-xs font-bold text-[#69717D] dark:text-[#B5A5AC]">
          Showing <strong className="text-[#800F35] dark:text-[#F2C14E]">{filteredTools.length}</strong>{' '}
          {filteredTools.length === 1 ? 'tool' : 'tools'}
        </p>

        {filteredTools.length === 0 ? (
          <div className="card-cream-3d rounded-3xl py-14 px-6 text-center space-y-3">
            <p className="text-base font-extrabold text-[#252832] dark:text-[#FFF7E8]">
              No matching language tools found.
            </p>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0]">
              Try a broader keyword or clear your active filters.
            </p>
            <button
              type="button"
              onClick={() =>
                setFilters({ query: '', category: 'all', country: 'all', language: 'all', toolType: 'all' })
              }
              className="px-5 py-2 rounded-full btn-mustard-3d text-xs font-extrabold cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredTools.map((tool, i) => (
              <CircularToolCard
                key={tool.id}
                tool={tool}
                toneOverride={i % 3 === 0 ? 'burgundy' : i % 3 === 1 ? 'mustard' : 'grey'}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
