import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Globe, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { TOOL_CATEGORIES, TOOLS_CATALOG } from '../data/toolsCatalog';
import { COUNTRIES } from '../data/countriesData';

const ABOUT_IMG = '/src/assets/images/about_language_workspace_1796713599428.jpg';

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      <SeoHead
        title="About Us – RajLanguageBox | RajToolBox Network"
        description={`Learn about RajLanguageBox, founded by Raj Singh Sengar as part of the RajToolBox Network, offering ${TOOLS_CATALOG.length} free language tools across ${TOOL_CATEGORIES.length} categories.`}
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
            RajLanguageBox is a tools-only international language learning and text utilities platform under the RajToolBox Network. We publish {TOOLS_CATALOG.length} practical utilities across {TOOL_CATEGORIES.length} categories and {COUNTRIES.length} country hubs.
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

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="card-cream-3d rounded-3xl p-6 space-y-2.5">
            <Globe className="w-6 h-6 text-[#800F35] dark:text-[#F2C14E]" />
            <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">Our Mission</h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Make everyday language work—translation, grammar, vocabulary, pronunciation, speaking practice, and writing—fast, accessible, and distraction-free on every device.
            </p>
          </div>

          <div className="card-cream-3d rounded-3xl p-6 space-y-2.5">
            <BookOpen className="w-6 h-6 text-[#E5A900]" />
            <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">Honest Tools</h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Local algorithms run instantaneously inside your browser, while server-assisted translation or grammar tools clearly disclose provider availability.
            </p>
          </div>

          <div className="card-cream-3d rounded-3xl p-6 space-y-2.5">
            <ShieldCheck className="w-6 h-6 text-[#800F35] dark:text-[#F2C14E]" />
            <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">Founder &amp; Network</h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Founded by <strong className="text-[#252832] dark:text-white">Raj Singh Sengar</strong> inside the{' '}
              <strong className="text-[#252832] dark:text-white">RajToolBox Network</strong> at{' '}
              <span className="font-mono text-xs">rajlanguagebox.online</span>.
            </p>
          </div>
        </section>

        <section className="card-cream-3d rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
            Tools-Only Platform Breakdown
          </h2>
          <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
            RajLanguageBox does not host a blog or filler article publishing system. Every page focuses directly on helping learners use working tools:
          </p>
          <ul className="space-y-2.5 text-sm text-[#252832] dark:text-[#EAE1E4] list-disc pl-5">
            <li>
              <strong>Instant Browser-Local Tools:</strong> Vocabulary Builder, Quizzes, Spelling &amp; Punctuation Checkers, Plural Converter, Verb Forms Finder, Counters, Planners, Speaking Prompts, Word Finder, and Script Comparator.
            </li>
            <li>
              <strong>Browser Speech Utilities:</strong> Pronunciation Practice Tool, Text to Speech Reader, and Speech to Text Converter powered by your browser’s Web Speech API.
            </li>
            <li>
              <strong>Server-Assisted &amp; Dictionary Tools:</strong> Translators, Grammar Checker, Sentence Rewriter, Text Paraphraser, and Dictionary/Thesaurus tools connect to configured backend routes or public lexical datasets with honest fallbacks.
            </li>
          </ul>
          <div className="pt-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full btn-mustard-3d text-sm font-extrabold"
            >
              <span>Explore All {TOOLS_CATALOG.length} Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
