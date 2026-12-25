import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  getToolsByCategory,
  resolveCategoryBySlug,
  ToolType,
} from '../data/toolsCatalog';
import { CircularToolCard } from '../components/CircularToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function CategoryDetailPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = resolveCategoryBySlug(categorySlug);

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<ToolType | 'all'>('all');

  const categoryTools = useMemo(
    () => (category ? getToolsByCategory(category.id) : []),
    [category]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categoryTools.filter((tool) => {
      if (typeFilter !== 'all' && tool.toolType !== typeFilter) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        tool.languages.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [categoryTools, query, typeFilter]);

  if (!category) {
    return <NotFoundPage />;
  }

  const toneClass =
    category.tone === 'mustard'
      ? 'orb-mustard'
      : category.tone === 'grey'
      ? 'orb-grey'
      : 'orb-burgundy';

  return (
    <>
      <SeoHead
        title={`${category.name} – ${categoryTools.length} Free Tools | RajLanguageBox`}
        description={category.description}
        path={`/category/${category.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: `/category/${category.slug}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]">
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/categories" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Categories
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">{category.name}</span>
        </nav>

        <header className="card-cream-3d rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <div className={`w-24 h-24 rounded-full ${toneClass} flex items-center justify-center shrink-0 relative`}>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[10%] left-[20%] right-[20%] h-[25%] rounded-full bg-gradient-to-b from-white/40 to-transparent"
            />
            <ToolIcon name={category.iconName} className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
              {categoryTools.length} {categoryTools.length === 1 ? 'Tool' : 'Tools'} Available
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0] max-w-2xl leading-relaxed">
              {category.description}
            </p>
            <div className="pt-1">
              <Link
                to="/categories"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Categories</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Search & Filter inside category */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#69717D] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search inside ${category.name}...`}
              className="w-full h-11 pl-10 pr-9 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-[#FFF7E8] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#69717D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as ToolType | 'all')}
            aria-label="Filter by tool type"
            className="h-11 px-4 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#252832] dark:text-[#FFF7E8] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
          >
            <option value="all">All Tool Types</option>
            <option value="browser-local">Instant Local Tools</option>
            <option value="browser-speech">Browser Speech Tools</option>
            <option value="server-assisted">Server-Assisted Tools</option>
          </select>
        </div>

        {/* Circular 3D Icon Tool Cards */}
        {filteredTools.length === 0 ? (
          <div className="card-cream-3d rounded-3xl p-12 text-center space-y-3">
            <p className="text-base font-bold text-[#252832] dark:text-[#FFF7E8]">
              No tools matched your search or filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTypeFilter('all');
              }}
              className="px-5 py-2 rounded-full btn-mustard-3d text-xs font-extrabold cursor-pointer"
            >
              Reset Filters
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
