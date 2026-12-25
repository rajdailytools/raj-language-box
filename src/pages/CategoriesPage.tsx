import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import {
  TOOL_CATEGORIES,
  TOOLS_CATALOG,
  getToolsByCategory,
} from '../data/toolsCatalog';
import { CircularCategoryOrb } from '../components/CircularCategoryOrb';
import { SeoHead } from '../components/SeoHead';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOL_CATEGORIES;
    return TOOL_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <SeoHead
        title={`All ${TOOL_CATEGORIES.length} Language Tool Categories | RajLanguageBox`}
        description={`Browse all ${TOOL_CATEGORIES.length} language learning, translation, grammar, vocabulary, writing, and speaking categories with ${TOOLS_CATALOG.length} free tools.`}
        path="/categories"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]">
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">Categories</span>
        </nav>

        <header className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            {TOOL_CATEGORIES.length} Categories · {TOOLS_CATALOG.length} Published Tools
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
            Language Tool Categories
          </h1>
          <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0]">
            Pick any circular category icon to explore all working tools inside it.
          </p>

          <div className="relative max-w-md mx-auto pt-2">
            <Search className="w-4 h-4 text-[#69717D] absolute left-4 top-[calc(50%+4px)] -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search categories..."
              className="w-full h-11 pl-10 pr-9 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 shadow-sm text-sm text-[#252832] dark:text-[#FFF7E8] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-[calc(50%+4px)] -translate-y-1/2 text-[#69717D] hover:text-[#800F35] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {filtered.length === 0 ? (
          <div className="text-center py-16 card-cream-3d rounded-3xl">
            <p className="font-bold text-[#252832] dark:text-[#FFF7E8]">No categories matched “{query}”.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 px-4 py-1.5 rounded-full btn-mustard-3d text-xs font-extrabold cursor-pointer"
            >
              Show All Categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-8 gap-x-4 justify-items-center pt-2">
            {filtered.map((category) => (
              <div key={category.id} className="flex flex-col items-center text-center max-w-[175px]">
                <CircularCategoryOrb
                  category={category}
                  toolCount={getToolsByCategory(category.id).length}
                  size="lg"
                />
                <p className="mt-2.5 text-[11.5px] text-[#69717D] dark:text-[#C8BBC0] line-clamp-2 leading-snug">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
