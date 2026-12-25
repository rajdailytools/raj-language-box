import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Clock, Search, X } from 'lucide-react';
import {
  GUIDE_CATEGORIES,
  GUIDES_CATALOG,
  GuideCategoryId,
  getGuideCategoryById,
  getGuidesByCategory,
} from '../data/guides';
import { ToolIcon } from '../components/ToolIcon';
import { SeoHead } from '../components/SeoHead';

export function GuidesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') as GuideCategoryId | null;
  const validCategory =
    rawCategory && GUIDE_CATEGORIES.some((c) => c.id === rawCategory) ? rawCategory : 'all';

  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const setActiveCategory = (next: GuideCategoryId | 'all') => {
    const params = new URLSearchParams(searchParams);
    if (next === 'all') {
      params.delete('category');
    } else {
      params.set('category', next);
    }
    setSearchParams(params, { replace: true });
  };

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDES_CATALOG.filter((guide) => {
      if (validCategory !== 'all' && guide.category !== validCategory) return false;
      if (!q) return true;
      const catName = getGuideCategoryById(guide.category)?.name ?? '';
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.summary.toLowerCase().includes(q) ||
        guide.intro.toLowerCase().includes(q) ||
        catName.toLowerCase().includes(q)
      );
    });
  }, [query, validCategory]);

  const activeCategoryObj =
    validCategory !== 'all' ? getGuideCategoryById(validCategory) : undefined;

  const groupedToShow = useMemo(() => {
    if (query.trim() || validCategory !== 'all') {
      return null;
    }
    return GUIDE_CATEGORIES.map((category) => ({
      category,
      guides: getGuidesByCategory(category.id),
    }));
  }, [query, validCategory]);

  const orbClass = (tone: 'burgundy' | 'mustard' | 'grey') =>
    tone === 'burgundy' ? 'orb-burgundy' : tone === 'mustard' ? 'orb-mustard' : 'orb-grey';

  return (
    <>
      <SeoHead
        title={`Language Guides – ${GUIDES_CATALOG.length} Original Learning Guides | RajLanguageBox`}
        description={`Explore ${GUIDES_CATALOG.length} structured language learning guides across ${GUIDE_CATEGORIES.length} categories covering English grammar, vocabulary, translation, pronunciation, writing, regional scripts, world languages, and language technology.`}
        path="/guides"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Language Guides', path: '/guides' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]"
        >
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">Language Guides</span>
        </nav>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            <BookOpen className="w-4 h-4" />
            <span>
              {GUIDES_CATALOG.length} Guides · {GUIDE_CATEGORIES.length} Categories (A–J)
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] leading-tight">
            Language Guides
          </h1>
          <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0] max-w-3xl leading-relaxed">
            Clear, practical reference guides to help you understand grammar rules, build vocabulary, compare scripts and writing systems, improve pronunciation, translate accurately, and use modern language technology.
          </p>
        </header>

        {/* Search Input */}
        <div className="relative max-w-2xl">
          <Search
            className="w-5 h-5 text-[#800F35] dark:text-[#F2C14E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides by topic, grammar rule, script, or language..."
            aria-label="Search language guides"
            className="w-full h-12 pl-12 pr-10 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 shadow-[0_6px_18px_rgba(87,13,40,0.07)] text-sm sm:text-[15px] text-[#252832] dark:text-[#FFF7E8] placeholder:text-[#69717D] dark:placeholder:text-[#B5A5AC] focus:outline-none focus:ring-2 focus:ring-[#E5A900]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear guide search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#69717D] hover:bg-[#F1F2F4] dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 10 Category Filter Chips (A–J) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition-all cursor-pointer ${
              validCategory === 'all'
                ? 'bg-[#800F35] text-white border-[#800F35]'
                : 'bg-white dark:bg-[#24131C] text-[#252832] dark:text-[#FFF7E8] border-[#E7DDE0] dark:border-white/10 hover:border-[#E5A900]'
            }`}
          >
            All Guides ({GUIDES_CATALOG.length})
          </button>
          {GUIDE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer ${
                validCategory === cat.id
                  ? 'bg-[#800F35] text-white border-[#800F35]'
                  : 'bg-white dark:bg-[#24131C] text-[#252832] dark:text-[#FFF7E8] border-[#E7DDE0] dark:border-white/10 hover:border-[#E5A900]'
              }`}
            >
              {cat.code}. {cat.shortName}
            </button>
          ))}
        </div>

        {/* Category Overview Jump Grid when viewing All with no query */}
        {groupedToShow && (
          <section aria-label="Guide categories overview" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {GUIDE_CATEGORIES.map((cat) => {
              const count = getGuidesByCategory(cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className="group card-cream-3d rounded-2xl p-4 text-center flex flex-col items-center gap-2.5 hover:-translate-y-0.5 hover:border-[#E5A900] transition-all cursor-pointer"
                >
                  <span
                    className={`w-12 h-12 rounded-full ${orbClass(cat.tone)} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
                  >
                    <ToolIcon name={cat.iconName} className="w-5 h-5 text-white" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
                      Section {cat.code}
                    </p>
                    <h2 className="text-[13px] font-extrabold text-[#252832] dark:text-[#FFF7E8] leading-snug">
                      {cat.shortName}
                    </h2>
                    <p className="text-[11px] font-semibold text-[#69717D] dark:text-[#B5A5AC]">
                      {count} guides
                    </p>
                  </div>
                </button>
              );
            })}
          </section>
        )}

        {/* Active Filtered Heading */}
        {activeCategoryObj && (
          <div className="card-cream-3d rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span
                className={`w-12 h-12 rounded-full ${orbClass(activeCategoryObj.tone)} flex items-center justify-center shrink-0`}
              >
                <ToolIcon name={activeCategoryObj.iconName} className="w-5 h-5 text-white" />
              </span>
              <div className="space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
                  Category {activeCategoryObj.code}
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                  {activeCategoryObj.name}
                </h2>
                <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] max-w-2xl">
                  {activeCategoryObj.description}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="px-4 py-2 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-xs font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:border-[#800F35] whitespace-nowrap cursor-pointer"
            >
              Show All Sections
            </button>
          </div>
        )}

        {/* Grouped Sections View */}
        {groupedToShow ? (
          <div className="space-y-12">
            {groupedToShow.map(({ category, guides }) => (
              <section key={category.id} id={`guide-cat-${category.id}`} className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E7DDE0] dark:border-white/10 pb-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-full ${orbClass(category.tone)} flex items-center justify-center shrink-0`}
                    >
                      <ToolIcon name={category.iconName} className="w-4 h-4 text-white" />
                    </span>
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
                        Category {category.code} · {guides.length} Guides
                      </p>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                        {category.name}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className="text-xs sm:text-sm font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline cursor-pointer"
                  >
                    Filter section →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {guides.map((guide) => (
                    <Link
                      key={guide.slug}
                      to={`/guides/${guide.slug}`}
                      className="group card-cream-3d rounded-2xl p-5 flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:border-[#E5A900] transition-all"
                    >
                      <div className="space-y-2">
                        <h3 className="text-[15.5px] font-extrabold text-[#252832] dark:text-[#FFF7E8] group-hover:text-[#800F35] dark:group-hover:text-[#F2C14E] leading-snug">
                          {guide.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#69717D] dark:text-[#C8BBC0] leading-relaxed line-clamp-3">
                          {guide.summary}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#EFE5E8] dark:border-white/10 text-xs font-bold">
                        <span className="inline-flex items-center gap-1 text-[#69717D] dark:text-[#B5A5AC]">
                          <Clock className="w-3.5 h-3.5" />
                          {guide.readTimeMinutes} min read
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#800F35] dark:text-[#F2C14E]">
                          Read guide
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          /* Filtered Grid View */
          <section className="space-y-4">
            <p className="text-xs font-bold text-[#69717D] dark:text-[#B5A5AC]">
              Showing{' '}
              <strong className="text-[#800F35] dark:text-[#F2C14E]">
                {filteredGuides.length}
              </strong>{' '}
              {filteredGuides.length === 1 ? 'guide' : 'guides'}
            </p>

            {filteredGuides.length === 0 ? (
              <div className="card-cream-3d rounded-3xl py-14 px-6 text-center space-y-3">
                <p className="text-base font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                  No guides matched “{query}”.
                </p>
                <p className="text-sm text-[#69717D] dark:text-[#C8BBC0]">
                  Try searching for grammar, Hindi, Urdu, Unicode, IELTS, or clear your filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-5 py-2 rounded-full btn-mustard-3d text-xs font-extrabold cursor-pointer"
                >
                  Clear Search &amp; Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGuides.map((guide) => {
                  const cat = getGuideCategoryById(guide.category);
                  return (
                    <Link
                      key={guide.slug}
                      to={`/guides/${guide.slug}`}
                      className="group card-cream-3d rounded-2xl p-5 flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:border-[#E5A900] transition-all"
                    >
                      <div className="space-y-2">
                        {cat && (
                          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
                            {cat.code}. {cat.shortName}
                          </p>
                        )}
                        <h3 className="text-[15.5px] font-extrabold text-[#252832] dark:text-[#FFF7E8] group-hover:text-[#800F35] dark:group-hover:text-[#F2C14E] leading-snug">
                          {guide.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#69717D] dark:text-[#C8BBC0] leading-relaxed line-clamp-3">
                          {guide.summary}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#EFE5E8] dark:border-white/10 text-xs font-bold">
                        <span className="inline-flex items-center gap-1 text-[#69717D] dark:text-[#B5A5AC]">
                          <Clock className="w-3.5 h-3.5" />
                          {guide.readTimeMinutes} min read
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#800F35] dark:text-[#F2C14E]">
                          Read guide
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </>
  );
}
