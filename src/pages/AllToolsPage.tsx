import { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import {
  TOOL_CATEGORIES,
  TOOLS_CATALOG,
  ToolCategoryId,
  getCategoryName,
  getToolsByCategory,
} from '../data/toolsCatalog';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';

export function AllToolsPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const activeCategory = TOOL_CATEGORIES.find((c) => c.slug === categorySlug);

  const filteredTools = useMemo(() => {
    const base = activeCategory
      ? getToolsByCategory(activeCategory.id as ToolCategoryId)
      : TOOLS_CATALOG;

    const q = query.trim().toLowerCase();
    if (!q) return base;

    return base.filter((tool) => {
      const cat = getCategoryName(tool.category).toLowerCase();
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        cat.includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  const pageTitle = activeCategory
    ? `${activeCategory.name} – Free Online Language Tools | RajLanguageBox`
    : 'All 18 Language, Translation & Text Tools | RajLanguageBox';

  const pageDescription = activeCategory
    ? activeCategory.description
    : 'Browse all 18 free online translation, English learning, grammar, vocabulary, text utility, and language analysis tools on RajLanguageBox.';

  const breadcrumbs = activeCategory
    ? [
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/tools' },
        { name: activeCategory.name, path: `/tools/category/${activeCategory.slug}` },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/tools' },
      ];

  const handleCategoryChange = (slug: string | null) => {
    if (!slug) {
      navigate('/tools');
    } else {
      navigate(`/tools/category/${slug}`);
    }
  };

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        path={activeCategory ? `/tools/category/${activeCategory.slug}` : '/tools'}
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mb-6"
        >
          <Link to="/" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          {activeCategory ? (
            <>
              <Link to="/tools" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6]">
                All Tools
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-[#102A43] dark:text-white">
                {activeCategory.name}
              </span>
            </>
          ) : (
            <span className="font-semibold text-[#102A43] dark:text-white">All Tools</span>
          )}
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] mb-1.5">
              RajLanguageBox Directory · {filteredTools.length} tool
              {filteredTools.length === 1 ? '' : 's'} shown
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
              {activeCategory ? activeCategory.name : 'All Language & Text Tools'}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
              {pageDescription}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#0D9488] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value) {
                  setSearchParams({ q: e.target.value });
                } else {
                  setSearchParams({});
                }
              }}
              placeholder="Filter tools by name or keyword..."
              aria-label="Filter tools"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0D9488]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchParams({});
                }}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#102A43] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter tools by category"
          className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#102A43]/10 dark:border-white/10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!activeCategory}
            onClick={() => handleCategoryChange(null)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              !activeCategory
                ? 'bg-[#0D9488] text-white shadow-xs'
                : 'bg-white dark:bg-[#102A38] text-[#172B3A] dark:text-slate-200 border border-[#102A43]/10 dark:border-white/10 hover:border-[#0D9488]'
            }`}
          >
            All Tools ({TOOLS_CATALOG.length})
          </button>

          {TOOL_CATEGORIES.map((cat) => {
            const isSelected = activeCategory?.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#0D9488] text-white shadow-xs'
                    : 'bg-white dark:bg-[#102A38] text-[#172B3A] dark:text-slate-200 border border-[#102A43]/10 dark:border-white/10 hover:border-[#0D9488]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-12 text-center">
            <h2 className="text-lg font-bold text-[#102A43] dark:text-white mb-2">
              No tools match "{query}"
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400 mb-5">
              Clear your search filter or switch to All Tools to browse all 18 language utilities.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSearchParams({});
                handleCategoryChange(null);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}

        {/* Mobile-only 320x50 banner & Native Banner below the tool directory */}
        <div className="-mx-4 sm:mx-0 mt-10 md:hidden">
          <AdsterraBanner unit="banner320x50" slotLabel="Mobile directory banner" />
        </div>

        <div className="mt-12">
          <AdsterraNativeBanner />
        </div>
      </div>
    </>
  );
}
