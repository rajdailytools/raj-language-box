import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Globe,
  GraduationCap,
  Layers,
  Users,
  Zap,
} from 'lucide-react';
import {
  TOOL_CATEGORIES,
  TOOLS_CATALOG,
  getToolsByCategory,
} from '../data/toolsCatalog';
import { GUIDE_CATEGORIES, GUIDES_CATALOG, getGuidesByCategory } from '../data/guides';
import { GlobalSearchBar } from '../components/GlobalSearchBar';
import { CircularCategoryOrb } from '../components/CircularCategoryOrb';
import { CircularToolCard } from '../components/CircularToolCard';
import { HeroIllustration } from '../components/HeroIllustration';
import { LearnBooksVisual, TranslateLaptopVisual } from '../components/PromoIllustrations';
import { RajToolBoxNetworkSection } from '../components/RajToolBoxNetworkSection';
import { ToolIcon } from '../components/ToolIcon';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';

const HOME_FAQS = [
  {
    question: 'Are the tools on RajLanguageBox free to use?',
    answer: `Yes. All ${TOOLS_CATALOG.length} language learning, translation, grammar, vocabulary, pronunciation, and text utilities on RajLanguageBox are free to access directly in your browser with no account required.`,
  },
  {
    question: 'Which tools work offline and which require a server API?',
    answer:
      'Vocabulary Builder, Quizzes, Plural Converter, Verb Forms Finder, Spelling & Punctuation Checkers, Counters, Planners, Speaking Prompts, and Speech tools run directly in your browser. Translation tools use a secure backend provider when configured and honestly notify you if unavailable.',
  },
  {
    question: 'Can I save my favourite tools for quick access?',
    answer:
      'Yes. Click the heart icon on any tool card or tool page to save it locally to your Saved Tools page via browser localStorage.',
  },
];

export function HomePage() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  const featuredTools = TOOLS_CATALOG.filter((t) => t.featured).slice(0, 8);
  const popularTools = TOOLS_CATALOG.filter((t) => t.popular).slice(0, 8);
  const totalDots = 5;

  // Gentle auto-scroll carousel that pauses on hover/touch/focus or reduced motion
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 190, behavior: 'smooth' });
      }
    }, 3400);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleScrollSync = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const idx = Math.min(totalDots - 1, Math.round((el.scrollLeft / maxScroll) * (totalDots - 1)));
    setActiveDot(idx);
  };

  const scrollCategories = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const jumpToDot = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (maxScroll * idx) / (totalDots - 1), behavior: 'smooth' });
  };

  useEffect(() => {
    if (window.location.hash === '#rajtoolbox-network') {
      const target = document.getElementById('rajtoolbox-network');
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, []);

  return (
    <>
      <SeoHead
        title="RajLanguageBox – Smart Language Learning & Language Tools Platform"
        description={`Learn, translate, practice, and improve your language skills with ${TOOLS_CATALOG.length} free tools across ${TOOL_CATEGORIES.length} categories and ${GUIDES_CATALOG.length} original language guides on RajLanguageBox.`}
        path="/"
        faqs={HOME_FAQS}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#FFF7E8] to-[#FCEFD5] dark:from-[#1B0E14] dark:via-[#23121A] dark:to-[#180C12] border-b border-[#E7DDE0] dark:border-white/10">
        {/* Soft corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-80 h-80 rounded-full bg-[#E5A900]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#800F35]/10 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-10 sm:pb-12 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-b from-[#FFD24C] to-[#E5A900] text-[#44081E] text-xs font-black tracking-wider uppercase shadow-[0_6px_14px_rgba(229,169,0,0.3)]">
                ALL-IN-ONE
              </span>

              <h1 className="mt-4 text-[34px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] leading-[1.08]">
                Smart Language Tools Platform
              </h1>

              <p className="mt-4 text-[15px] sm:text-[16.5px] font-medium text-[#464B56] dark:text-[#D5C9CD] leading-relaxed max-w-md mx-auto lg:mx-0">
                Learn, translate, practice and improve your language skills with powerful tools and smart utilities – all in one place.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full btn-mustard-3d text-sm sm:text-[15px] font-extrabold whitespace-nowrap"
                >
                  <span>Explore Language Tools</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.6]" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-white/90 dark:bg-[#2E1823] border border-[#E7DDE0] dark:border-white/15 text-[#800F35] dark:text-[#F2C14E] text-sm font-bold hover:border-[#800F35] transition-colors whitespace-nowrap"
                >
                  <span>Browse All Categories</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SEARCH & ADVANCED FILTER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-7">
        <GlobalSearchBar />
      </section>

      {/* 3. POPULAR LANGUAGE TOOL CATEGORIES — CIRCULAR 3D ORB MARQUEE */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#E5A900] to-[#800F35] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Layers className="w-4 h-4" />
            </span>
            <h2 className="text-[19px] sm:text-[24px] font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] truncate">
              Popular Language Tool Categories
            </h2>
          </div>

          <Link
            to="/categories"
            className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-xs sm:text-sm font-extrabold text-[#252832] dark:text-[#FFF7E8] shadow-sm hover:border-[#800F35] hover:text-[#800F35] dark:hover:text-[#F2C14E] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollCategories(-1)}
            aria-label="Scroll categories left"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-20 w-10 h-10 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-[#570D28] dark:text-[#F2C14E] shadow-[0_6px_16px_rgba(87,13,40,0.16)] items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Horizontal Scroll Track */}
          <div
            ref={scrollerRef}
            onScroll={handleScrollSync}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="flex items-center gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth py-3 px-1 sm:px-6"
          >
            {TOOL_CATEGORIES.map((category) => (
              <CircularCategoryOrb
                key={category.id}
                category={category}
                toolCount={getToolsByCategory(category.id).length}
                size="md"
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollCategories(1)}
            aria-label="Scroll categories right"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-20 w-10 h-10 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-[#570D28] dark:text-[#F2C14E] shadow-[0_6px_16px_rgba(87,13,40,0.16)] items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-2 flex items-center justify-center gap-2">
          {Array.from({ length: totalDots }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => jumpToDot(i)}
              aria-label={`Jump to categories page ${i + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeDot === i
                  ? 'w-6 bg-[#800F35] dark:bg-[#F2C14E]'
                  : 'w-2.5 bg-[#D4C7CC] dark:bg-white/20 hover:bg-[#E5A900]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 4. EXPLORE LANGUAGE GUIDES (10 CATEGORIES A–J) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-[#800F35] text-white flex items-center justify-center shrink-0 shadow-sm">
              <BookOpen className="w-4 h-4" />
            </span>
            <h2 className="text-[19px] sm:text-[24px] font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] truncate">
              Explore Language Guides
            </h2>
          </div>

          <Link
            to="/guides"
            className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-xs sm:text-sm font-extrabold text-[#252832] dark:text-[#FFF7E8] shadow-sm hover:border-[#800F35] hover:text-[#800F35] dark:hover:text-[#F2C14E] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>All {GUIDES_CATALOG.length}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5 sm:gap-3">
          {GUIDE_CATEGORIES.map((guideCat) => {
            const guideCount = getGuidesByCategory(guideCat.id).length;
            const orbClass =
              guideCat.tone === 'mustard'
                ? 'orb-mustard'
                : guideCat.tone === 'grey'
                ? 'orb-grey'
                : 'orb-burgundy';
            return (
              <Link
                key={guideCat.id}
                to={`/guides?category=${guideCat.id}`}
                className="group card-cream-3d rounded-2xl py-3 px-2 flex flex-col items-center justify-center gap-1.5 text-center hover:-translate-y-0.5 hover:border-[#E5A900] transition-all"
              >
                <span
                  className={`w-10 h-10 rounded-full ${orbClass} flex items-center justify-center transition-transform group-hover:scale-105`}
                >
                  <ToolIcon name={guideCat.iconName} className="w-4 h-4 text-white" />
                </span>
                <span className="text-[11.5px] font-extrabold text-[#252832] dark:text-[#FFF7E8] group-hover:text-[#800F35] dark:group-hover:text-[#F2C14E] leading-tight line-clamp-2">
                  {guideCat.shortName}
                </span>
                <span className="text-[10px] font-bold text-[#69717D] dark:text-[#B5A5AC]">
                  {guideCount} guides
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. TWO SIDE-BY-SIDE PROMOTIONAL CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-9 sm:pt-11">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Promo 1: Learn & Practice Any Language */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#800F35] from-0% via-[#D497A6] via-28% to-[#FFF6E5] to-52% p-5 sm:p-6 flex items-center justify-between gap-4 border border-[#E7DDE0] dark:border-white/10 shadow-[0_14px_30px_-14px_rgba(87,13,40,0.28)]">
            <LearnBooksVisual />
            <div className="flex-1 min-w-0 text-right">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#44081E] leading-tight">
                Learn &amp; Practice Any Language
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#44081E]/80 max-w-[260px] ml-auto">
                Vocabulary, grammar, translation and writing tools for all learners.
              </p>
              <Link
                to="/tools/vocabulary-builder"
                className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full btn-mustard-3d text-xs sm:text-sm font-extrabold"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Promo 2: Translate & Convert Instantly */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#E5A900] via-[#F4CA5E] to-[#FFFDF7] p-5 sm:p-6 flex items-center justify-between gap-4 border border-[#E7DDE0] dark:border-white/10 shadow-[0_14px_30px_-14px_rgba(165,112,0,0.22)]">
            <TranslateLaptopVisual />
            <div className="flex-1 min-w-0 text-right">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#570D28] leading-tight">
                Translate &amp; Convert Instantly
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#4A1C2B]/85 max-w-[260px] ml-auto">
                Text, words, sentences and documents in multiple languages.
              </p>
              <Link
                to="/tools/text-translator"
                className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full btn-mustard-3d text-xs sm:text-sm font-extrabold"
              >
                <span>Use Translator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 5-COLUMN HIGHLIGHTS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10">
        <div className="card-cream-3d rounded-3xl px-4 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EFE5E8] dark:divide-white/10">
          {[
            { icon: GraduationCap, title: `${TOOLS_CATALOG.length} Language Tools`, color: 'text-[#800F35] dark:text-[#F2C14E]' },
            { icon: Zap, title: 'Fast & Accurate', color: 'text-[#E5A900]' },
            { icon: Users, title: 'For Students & Pros', color: 'text-[#800F35] dark:text-[#F2C14E]' },
            { icon: Globe, title: 'Global Languages', color: 'text-[#800F35] dark:text-[#F2C14E]' },
            { icon: Cloud, title: 'Free & Easy to Use', color: 'text-[#69717D] dark:text-[#D5C9CD]' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center justify-center gap-2.5 pt-2 sm:pt-0 lg:px-3"
              >
                <Icon className={`w-6 h-6 shrink-0 ${item.color}`} />
                <span className="text-[13px] font-extrabold text-[#252832] dark:text-[#FFF7E8] leading-tight">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. FEATURED LANGUAGE TOOLS (CIRCULAR 3D ICON CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
              Handpicked Essentials
            </p>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
              Featured Language Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="text-sm font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline whitespace-nowrap"
          >
            All {TOOLS_CATALOG.length} Tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {featuredTools.map((tool, i) => (
            <CircularToolCard
              key={tool.id}
              tool={tool}
              toneOverride={i % 3 === 0 ? 'burgundy' : i % 3 === 1 ? 'mustard' : 'grey'}
            />
          ))}
        </div>
      </section>

      {/* 8. POPULAR TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#E5A900]">
              Learner Favorites
            </p>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
              Popular Tools
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-sm font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline whitespace-nowrap"
          >
            Browse Categories →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {popularTools.map((tool, i) => (
            <CircularToolCard
              key={tool.id}
              tool={tool}
              toneOverride={i % 3 === 0 ? 'mustard' : i % 3 === 1 ? 'grey' : 'burgundy'}
            />
          ))}
        </div>
      </section>

      {/* 9. EXPLORE THE RAJTOOLBOX NETWORK (26 OFFICIAL WEBSITES) */}
      <RajToolBoxNetworkSection />

      {/* LOWER-PAGE ADSTERRA PLACEMENTS (never blocking hero/search/categories/tools/bottom nav) */}
      <div className="max-w-7xl mx-auto px-0 sm:px-6 pt-12 md:hidden">
        <AdsterraBanner unit="banner320x50" slotLabel="Mobile banner advertisement" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <AdsterraNativeBanner />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14">
        <AdsterraBanner unit="banner300x250" slotLabel="Lower page banner advertisement" />
      </div>
    </>
  );
}
