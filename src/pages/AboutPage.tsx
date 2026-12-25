import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Globe,
  ShieldCheck,
  User,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RajToolBoxNetworkSection } from '../components/RajToolBoxNetworkSection';
import { TOOL_CATEGORIES, TOOLS_CATALOG } from '../data/toolsCatalog';
import { GUIDE_CATEGORIES, GUIDES_CATALOG } from '../data/guides';

const ABOUT_IMG = '/src/assets/images/about_language_workspace_1796713599428.jpg';

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      <SeoHead
        title="About Us – RajLanguageBox | RajToolBox Network"
        description={`Learn about RajLanguageBox, founded by Raj Singh Sengar (B.Sc. Physics) as part of the RajToolBox Network, offering ${TOOLS_CATALOG.length} free language tools and ${GUIDES_CATALOG.length} original language guides.`}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 space-y-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]"
        >
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">About Us</span>
        </nav>

        <header className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            RajToolBox Network · Founded by Raj Singh Sengar
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] leading-tight">
            About RajLanguageBox
          </h1>
          <p className="text-base sm:text-lg text-[#69717D] dark:text-[#C8BBC0] leading-relaxed max-w-3xl">
            RajLanguageBox is an online language learning, translation, writing, and reference platform under the RajToolBox Network. We provide {TOOLS_CATALOG.length} free interactive tools across {TOOL_CATEGORIES.length} categories alongside {GUIDES_CATALOG.length} original language guides organized across {GUIDE_CATEGORIES.length} learning sections.
          </p>
        </header>

        <div className="rounded-3xl overflow-hidden border border-[#E7DDE0] dark:border-white/10 aspect-video bg-[#FFF7E8] dark:bg-[#24131C]">
          {!imgFailed ? (
            <img
              src={ABOUT_IMG}
              alt="Clean language researcher study desk with dictionaries, open notebook, and morning light"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#570D28] via-[#800F35] to-[#E5A900] text-white">
              <BookOpen className="w-14 h-14 opacity-90" />
            </div>
          )}
        </div>

        {/* Core Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="card-cream-3d rounded-3xl p-6 space-y-2.5">
            <Globe className="w-6 h-6 text-[#800F35] dark:text-[#F2C14E]" />
            <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">Our Mission</h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Make everyday language work—translation, grammar checks, vocabulary building, pronunciation practice, writing clarity, and structured study—accessible and free directly in the browser.
            </p>
          </div>

          <div className="card-cream-3d rounded-3xl p-6 space-y-2.5">
            <BookOpen className="w-6 h-6 text-[#E5A900]" />
            <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">How Our Tools &amp; Guides Help</h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Pair hands-on utilities (translators, word counters, quizzes, speech practice, and script converters) with concise, step-by-step reference guides designed for students, writers, and independent learners.
            </p>
          </div>

          <div className="card-cream-3d rounded-3xl p-6 space-y-2.5">
            <ShieldCheck className="w-6 h-6 text-[#800F35] dark:text-[#F2C14E]" />
            <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">Founder &amp; Network</h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Founded by <strong className="text-[#252832] dark:text-white">Raj Singh Sengar</strong> (B.Sc. Physics) under the{' '}
              <a
                href="https://www.rajtoolbox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline"
              >
                RajToolBox Network
              </a>
              .
            </p>
            <Link
              to="/about-founder"
              className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline"
            >
              <User className="w-3.5 h-3.5" />
              <span>Read Founder Profile</span>
            </Link>
          </div>
        </section>

        {/* Languages & Resources Supported */}
        <section className="card-cream-3d rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
            Languages, Scripts &amp; Platform Capabilities
          </h2>
          <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
            Accurate communication matters across education, travel, work, and daily reading. Our tools and guides support multilingual learning with care for real writing systems—including Latin, Devanagari, Bengali, Tamil, Telugu, Gujarati, Gurmukhi, Kannada, Malayalam, Odia, Arabic, Urdu (with right-to-left rendering), Japanese, Korean, Chinese, and Cyrillic scripts.
          </p>
          <ul className="space-y-2.5 text-sm text-[#252832] dark:text-[#EAE1E4] list-disc pl-5">
            <li>
              <strong>Instant Browser-Local Tools:</strong> Vocabulary Builder, Quizzes, Spelling &amp; Punctuation Checkers, Plural Converter, Verb Forms Finder, Counters, Planners, Speaking Prompts, Word Finder, and Script Comparator run locally in your browser.
            </li>
            <li>
              <strong>Browser Speech Utilities:</strong> Pronunciation Practice Tool, Text to Speech Reader, and Speech to Text Converter use your browser’s Web Speech API when supported by your device.
            </li>
            <li>
              <strong>Server-Assisted &amp; Dictionary Tools:</strong> Translators, Grammar Checker, Sentence Rewriter, and Paraphraser connect to configured backend routes and honestly notify you if a live provider is unavailable.
            </li>
            <li>
              <strong>148 Original Language Guides:</strong> Organized across 10 sections covering learning fundamentals, English grammar, vocabulary, translation concepts, pronunciation, writing, Indian regional languages, international languages, professional English, and language technology.
            </li>
          </ul>
        </section>

        {/* Honest Translation Limitations Notice */}
        <section className="rounded-3xl bg-[#FFF7E8] dark:bg-[#24131C] border border-[#E5A900]/45 p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-[#800F35] dark:text-[#F2C14E]">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">
              Important Note on Translation &amp; Language Accuracy
            </h2>
          </div>
          <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
            Automated translation, grammar suggestions, and educational reference tools are intended to support learning and everyday drafting. They are <strong>not certified translations</strong> and cannot guarantee 100% accuracy for every idiom, dialect, cultural nuance, or specialized context. Always review critical academic, legal, medical, financial, or official documents with a qualified human specialist.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full btn-mustard-3d text-sm font-extrabold"
            >
              <span>Explore All {TOOLS_CATALOG.length} Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#800F35] dark:text-[#F2C14E] hover:border-[#E5A900]"
            >
              <span>Browse Language Guides</span>
            </Link>
            <Link
              to="/about-founder"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#252832] dark:text-[#FFF7E8] hover:border-[#800F35]"
            >
              <span>About Founder</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#252832] dark:text-[#FFF7E8] hover:border-[#800F35]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </section>

        {/* Explore the RajToolBox Network */}
        <RajToolBoxNetworkSection compact />
      </div>
    </>
  );
}
