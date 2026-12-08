import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Globe, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

const ABOUT_IMG = '/src/assets/images/about_language_workspace_1796713599428.jpg';

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      <SeoHead
        title="About Us – RajLanguageBox | RajToolBox Network"
        description="Learn about RajLanguageBox, founded by Raj Singh Sengar as part of the RajToolBox Network to offer free online translation, grammar, vocabulary, and text tools."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-12">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400"
        >
          <Link to="/" className="hover:text-[#0D9488]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#102A43] dark:text-white">About Us</span>
        </nav>

        <header className="space-y-4">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
            RajToolBox Network · Founded by Raj Singh Sengar
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#102A43] dark:text-white leading-tight">
            About RajLanguageBox
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed max-w-3xl">
            RajLanguageBox is an online language and text utilities platform, part of RajToolBox
            Network. It provides useful translation, grammar, vocabulary and language learning
            tools.
          </p>
        </header>

        <div className="rounded-3xl overflow-hidden border border-[#102A43]/10 dark:border-white/10 aspect-video bg-white dark:bg-[#102A38]">
          {!imgFailed ? (
            <img
              src={ABOUT_IMG}
              alt="Clean language researcher study desk with dictionaries, open notebook, and morning light"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#102A43] to-[#0D9488] text-white">
              <BookOpen className="w-14 h-14 opacity-85" />
            </div>
          )}
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 space-y-2.5">
            <Globe className="w-6 h-6 text-[#0D9488] dark:text-[#14B8A6]" />
            <h2 className="text-lg font-bold text-[#102A43] dark:text-white">Our Mission</h2>
            <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              Make everyday language work—whether English-to-Hindi translation, verb conjugation,
              vocabulary study, or readability checks—clear, fast, and accessible on any screen.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 space-y-2.5">
            <BookOpen className="w-6 h-6 text-[#0D9488] dark:text-[#14B8A6]" />
            <h2 className="text-lg font-bold text-[#102A43] dark:text-white">Honest Architecture</h2>
            <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              Tools built on local algorithms and curated linguistic datasets run right inside your
              browser, while server-assisted tools clearly identify when an external provider is
              required.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 space-y-2.5">
            <ShieldCheck className="w-6 h-6 text-[#0D9488] dark:text-[#14B8A6]" />
            <h2 className="text-lg font-bold text-[#102A43] dark:text-white">Founder &amp; Network</h2>
            <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              Founded by <strong className="text-[#102A43] dark:text-white">Raj Singh Sengar</strong>{' '}
              as a dedicated language member of the{' '}
              <strong className="text-[#102A43] dark:text-white">RajToolBox Network</strong>,
              hosted at <span className="font-mono text-xs">rajlanguagebox.online</span>.
            </p>
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#102A43] dark:text-white">
            External Providers &amp; Local Tools Breakdown
          </h2>
          <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
            For complete transparency:
          </p>
          <ul className="space-y-2.5 text-sm text-[#172B3A] dark:text-slate-200 list-disc pl-5">
            <li>
              <strong>100% Browser-Local Tools:</strong> Vocabulary Builder, English Vocabulary
              Quiz, Plural Converter, Verb Forms Finder, Sentence Counter, Text Case Converter,
              Reading Level Checker, and English Speaking Practice Planner.
            </li>
            <li>
              <strong>Dictionary &amp; Thesaurus Tools:</strong> Word Meaning Finder, Synonym
              Finder, and Antonym Finder query genuine public dictionary/Datamuse datasets backed by
              a curated built-in offline dataset.
            </li>
            <li>
              <strong>Server-Assisted Tools:</strong> Text Translator, English to Hindi Translator,
              Hindi to English Translator, Language Detector, English Grammar Checker, Sentence
              Rewriter, and Text Paraphraser connect to secure server-side routes when configured,
              and provide honest local fallbacks or clear configuration notices otherwise.
            </li>
          </ul>
          <div className="pt-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors"
            >
              <span>Explore All 18 Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
