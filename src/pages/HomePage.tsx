import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Globe,
  Languages,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  TOOL_CATEGORIES,
  TOOLS_CATALOG,
  getToolsByCategory,
} from '../data/toolsCatalog';
import { HeroSearchBar } from '../components/HeroSearchBar';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';

const HERO_IMG = '/src/assets/images/hero_language_studio_1796713597485.jpg';
const GLOBAL_IMG = '/src/assets/images/featured_global_languages_1796713599625.jpg';

const HOME_FAQS = [
  {
    question: 'Are the tools on RajLanguageBox free to use?',
    answer:
      'Yes. All 18 language, grammar, vocabulary, and text utility tools on RajLanguageBox are free to access directly in your web browser with no account registration required.',
  },
  {
    question: 'Which tools work offline and which require an external API?',
    answer:
      'Tools such as Vocabulary Builder, English Vocabulary Quiz, Plural Converter, Verb Forms Finder, Sentence Counter, Text Case Converter, Reading Level Checker, and Speaking Practice Planner run 100% locally in your browser. Translation and server-assisted grammar or rewriting tools use a secure backend provider when configured, and clearly disclose when operating in local fallback mode.',
  },
  {
    question: 'Can I translate between English and Hindi on RajLanguageBox?',
    answer:
      'Yes. RajLanguageBox includes a full Multilingual Text Translator as well as dedicated English to Hindi and Hindi to English translator pages designed for clean Unicode Devanagari output.',
  },
  {
    question: 'How is my vocabulary list and speaking practice progress saved?',
    answer:
      'Your saved words in Vocabulary Builder and your daily goals, topics, and streaks in English Speaking Practice Planner are stored privately in your browser’s localStorage on your device.',
  },
  {
    question: 'What is the connection between RajLanguageBox and RajToolBox Network?',
    answer:
      'RajLanguageBox is a dedicated language technology and learning platform within the RajToolBox Network, founded by Raj Singh Sengar to deliver practical, focused browser utilities.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Free Online Tools',
    description:
      'Access 18 practical language, writing, and vocabulary utilities directly in your browser without subscriptions or paywalls.',
    icon: Sparkles,
  },
  {
    title: 'Easy to Use',
    description:
      'Clean, distraction-free workspaces with clear controls, sample inputs, and instant copy actions.',
    icon: BookOpen,
  },
  {
    title: 'Multiple Language Support',
    description:
      'Dedicated workflows for English, Hindi (Devanagari), and global languages with script detection.',
    icon: Globe,
  },
  {
    title: 'Mobile Friendly',
    description:
      'Touch-friendly inputs and responsive layouts crafted for Android phones, iPhones, tablets, and desktops.',
    icon: Smartphone,
  },
  {
    title: 'Fast Processing',
    description:
      'Local text counters, morphology rules, quizzes, and planners respond instantaneously as you type.',
    icon: Zap,
  },
  {
    title: 'Privacy Focused',
    description:
      'Local utilities keep your text strictly on your device, and personal study data stays in browser storage.',
    icon: ShieldCheck,
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose a language tool',
    description: 'Browse by category or use the global search bar to open any of the 18 dedicated tools.',
  },
  {
    step: '02',
    title: 'Enter your text or information',
    description: 'Type, paste your passage, or click a built-in example to populate the editor.',
  },
  {
    step: '03',
    title: 'Select the required options',
    description: 'Pick target languages, rewriting tones, difficulty levels, or text casing styles.',
  },
  {
    step: '04',
    title: 'Generate your result',
    description: 'View clean, structured output with transparent provider indicators and explanations.',
  },
  {
    step: '05',
    title: 'Copy or save locally',
    description: 'Copy formatted results in one click, export CSV word lists, or track daily streaks locally.',
  },
];

export function HomePage() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [globalImgFailed, setGlobalImgFailed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const popularTools = TOOLS_CATALOG.filter((t) => t.popular);

  return (
    <>
      <SeoHead
        title="RajLanguageBox – Free Online Language, Translation & Grammar Tools"
        description="Translate text, improve English grammar, discover word meanings, build vocabulary and explore 18 free online language tools with RajLanguageBox."
        path="/"
        faqs={HOME_FAQS}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#102A43]/8 dark:border-white/8 bg-gradient-to-b from-white via-[#F0FDFA] to-[#F0FDFA] dark:from-[#0B2330] dark:via-[#081B25] dark:to-[#081B25]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#14B8A6]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#FF7A70]/8 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#0D9488] dark:text-[#14B8A6] mb-3">
                RajToolBox Network · 18 Free Language &amp; Writing Utilities
              </p>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#102A43] dark:text-white leading-[1.12] max-w-2xl">
                Break Language Barriers with Free Online Language Tools
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed max-w-2xl">
                Translate text, improve English grammar, discover word meanings, build vocabulary
                and explore powerful language tools with RajLanguageBox.
              </p>

              <div className="mt-7">
                <HeroSearchBar />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/tools/text-translator"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm sm:text-base font-semibold shadow-sm transition-colors whitespace-nowrap"
                >
                  <Languages className="w-4 h-4" />
                  <span>Open Translator</span>
                </Link>

                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-white dark:bg-[#102A38] border border-[#102A43]/15 dark:border-white/15 hover:border-[#0D9488] text-[#102A43] dark:text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4 text-[#0D9488] dark:text-[#14B8A6]" />
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#64748B] dark:text-slate-400">
                <span>English &amp; Hindi Ready</span>
                <span aria-hidden="true">·</span>
                <span>No Login Required</span>
                <span aria-hidden="true">·</span>
                <span>Local Privacy-First Storage</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] rounded-3xl overflow-hidden bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/12 shadow-[0_20px_50px_-24px_rgba(16,42,67,0.28)]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMG}
                    alt="Multilingual illustration showing English, Hindi, and global communication speech bubbles around a stylized globe"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#102A43] via-[#0D9488] to-[#14B8A6] text-white text-center">
                    <Globe className="w-16 h-16 mb-4 opacity-90" />
                    <p className="text-xl font-bold">Hello · नमस्ते · Bonjour</p>
                    <p className="text-sm text-teal-50 mt-2">
                      18 Focused Language, Translation &amp; Grammar Utilities
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE-ONLY 320x50 BANNER BELOW HERO INTRO */}
      <div className="max-w-7xl mx-auto px-0 sm:px-6 pt-8 md:hidden">
        <AdsterraBanner unit="banner320x50" slotLabel="Mobile banner advertisement" />
      </div>

      {/* POPULAR TOOLS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] mb-1.5">
              Most Used Utilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
              Popular Language Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline whitespace-nowrap"
          >
            <span>Browse all 18 tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* TOOL CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] mb-1.5">
            Organized by Workflow
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
            Explore Tool Categories
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
            Every tool is grouped cleanly so students, writers, and bilingual readers can jump straight to the right utility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOL_CATEGORIES.map((category, idx) => {
            const catTools = getToolsByCategory(category.id);
            return (
              <Link
                key={category.id}
                to={`/tools/category/${category.slug}`}
                className="group rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D9488]/50 hover:shadow-[0_12px_30px_-14px_rgba(13,148,136,0.2)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-3 tabular-nums">
                    <span className="text-[#0D9488] dark:text-[#14B8A6]">0{idx + 1}.</span>
                    <span>{catTools.length} tools</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#14B8A6] transition-colors mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed mb-4">
                    {category.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#102A43]/8 dark:border-white/8 flex items-center justify-between text-xs font-medium text-[#64748B] dark:text-slate-400">
                  <span className="truncate pr-3">
                    {catTools
                      .slice(0, 2)
                      .map((t) => t.name)
                      .join(' · ')}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#0D9488] dark:text-[#14B8A6] shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* NATIVE BANNER BETWEEN CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <AdsterraNativeBanner />
      </div>

      {/* WHY CHOOSE RAJLANGUAGEBOX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <div className="rounded-3xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                Built for Clarity &amp; Reliability
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] dark:text-white leading-tight">
                Why Choose RajLanguageBox?
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                Designed inside the RajToolBox Network, every utility focuses on transparent
                behavior, fast interaction, and honest language processing—without clutter,
                popups, or fabricated claims.
              </p>
              <div className="rounded-2xl overflow-hidden border border-[#102A43]/10 dark:border-white/10 aspect-video bg-[#F0FDFA] dark:bg-[#081B25]">
                {!globalImgFailed ? (
                  <img
                    src={GLOBAL_IMG}
                    alt="Interconnected turquoise ribbon arcs wrapping a deep navy globe representing global language pathways"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setGlobalImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#102A43] to-[#0D9488] text-white">
                    <Globe className="w-12 h-12 opacity-80" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-[#F0FDFA]/70 dark:bg-[#081B25]/80 border border-[#0D9488]/12 dark:border-white/8"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#102A38] border border-[#0D9488]/20 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#102A43] dark:text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] mb-1.5">
            Simple Five-Step Flow
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
            How RajLanguageBox Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-5 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-bold font-mono text-[#FF7A70] mb-3 tabular-nums">
                  {item.step}.
                </span>
                <h3 className="text-base font-bold text-[#102A43] dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 300x250 BANNER AFTER HOW IT WORKS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <AdsterraBanner unit="banner300x250" slotLabel="Mid-page banner advertisement" />
      </div>

      {/* USEFUL LANGUAGE LEARNING CONTENT + FAQ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
              Practical Language Guide
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
              Everyday Tools for Students, Writers &amp; Bilingual Readers
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
              Whether you are translating Hindi announcements into clear English, checking an
              assignment for punctuation slips, memorizing irregular verbs, or setting a daily
              spoken English habit, keeping every utility in one consistent workspace removes
              friction from learning.
            </p>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
              Combine the{' '}
              <Link
                to="/tools/word-meaning-finder"
                className="text-[#0D9488] dark:text-[#14B8A6] font-semibold hover:underline"
              >
                Word Meaning Finder
              </Link>{' '}
              with the{' '}
              <Link
                to="/tools/vocabulary-builder"
                className="text-[#0D9488] dark:text-[#14B8A6] font-semibold hover:underline"
              >
                Vocabulary Builder
              </Link>{' '}
              and{' '}
              <Link
                to="/tools/english-vocabulary-quiz"
                className="text-[#0D9488] dark:text-[#14B8A6] font-semibold hover:underline"
              >
                English Vocabulary Quiz
              </Link>{' '}
              to turn unfamiliar words into active fluency.
            </p>
            <div className="pt-2">
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0D9488] dark:text-[#14B8A6] hover:underline"
              >
                <span>Explore the full directory of 18 tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-xl sm:text-2xl font-bold text-[#102A43] dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#102A43] dark:text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0D9488] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-3 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed border-t border-[#102A43]/6 dark:border-white/8">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
