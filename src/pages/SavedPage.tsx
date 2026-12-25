import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, ChevronRight, Trash2 } from 'lucide-react';
import { TOOLS_CATALOG } from '../data/toolsCatalog';
import { useFavorites } from '../hooks/useFavorites';
import { CircularToolCard } from '../components/CircularToolCard';
import { SeoHead } from '../components/SeoHead';

export function SavedPage() {
  const { favorites, clearFavorites } = useFavorites();

  const savedTools = favorites
    .map((slug) => TOOLS_CATALOG.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <SeoHead
        title="Saved Tools – Your Favourite Language Utilities | RajLanguageBox"
        description="Quickly reopen your saved translation, grammar, vocabulary, writing, and speaking tools stored locally in your browser."
        path="/saved"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Saved Tools', path: '/saved' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]">
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">Saved Tools</span>
        </nav>

        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
              Stored Locally on Your Device
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
              Saved Tools ({savedTools.length})
            </h1>
          </div>

          {savedTools.length > 0 && (
            <button
              type="button"
              onClick={clearFavorites}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-xs font-bold text-[#800F35] dark:text-[#F2C14E] hover:bg-[#800F35] hover:text-white transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </header>

        {savedTools.length === 0 ? (
          <div className="card-cream-3d rounded-3xl py-16 px-6 text-center max-w-xl mx-auto space-y-4">
            <div className="w-20 h-20 rounded-full orb-burgundy mx-auto flex items-center justify-center">
              <Bookmark className="w-9 h-9 text-white" />
            </div>
            <h2 className="text-xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
              No saved tools yet
            </h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Tap the heart icon on any tool card or tool page to bookmark it here for instant access anytime—no login required.
            </p>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full btn-mustard-3d text-sm font-extrabold"
            >
              <span>Explore All Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {savedTools.map((tool, i) => (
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
