import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { TOOLS_CATALOG } from '../data/toolsCatalog';

interface LegalPageProps {
  type: 'privacy' | 'disclaimer' | 'terms';
}

const getContent = (count: number) => ({
  privacy: {
    title: 'Privacy Policy – RajLanguageBox',
    heading: 'Privacy Policy',
    path: '/privacy-policy',
    description: `Read how RajLanguageBox handles local browser storage, saved tools, translation requests, and user privacy across all ${count} language tools.`,
    sections: [
      {
        heading: '1. Local-First Tool Processing',
        body: 'Many RajLanguageBox utilities—including Vocabulary Builder, Quizzes, Spelling & Punctuation Checkers, Plural Converter, Verb Forms Finder, Counters, Planners, Speaking Prompts, Word Finder, and Script Comparator—process your text exclusively inside your browser without uploading it to our servers.',
      },
      {
        heading: '2. Browser Local Storage',
        body: 'Your theme preference (Light/Dark mode), saved favourite tools, vocabulary lists, learning plans, and speaking practice streaks are stored locally in your device’s browser localStorage. You can clear this data at any time via your browser settings.',
      },
      {
        heading: '3. Server-Assisted Translation, Grammar & Dictionary Requests',
        body: 'When you submit text to server-assisted tools or query public dictionary datasets, only the submitted text is transmitted to return your immediate result. RajLanguageBox does not maintain user accounts or sell submitted text.',
      },
      {
        heading: '4. No Sensitive Personal Information Required',
        body: 'You do not need an account or personal identity information to use RajLanguageBox. Please avoid pasting confidential passwords, financial records, or private identification numbers into online text tools.',
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer – RajLanguageBox',
    heading: 'Disclaimer',
    path: '/disclaimer',
    description: 'Important accuracy, educational scope, and API availability disclosures for RajLanguageBox tools.',
    sections: [
      {
        heading: '1. Educational & General Utility Purpose',
        body: 'All tools, definitions, translations, readability formulas, and grammar suggestions on RajLanguageBox (https://rajlanguagebox.online) are provided for general educational, writing, and informational purposes.',
      },
      {
        heading: '2. Translation & Grammar Accuracy',
        body: 'Automated translations, rule-based grammar checks, and paraphrasing suggestions may miss regional idioms or legal/medical nuances. Always review official documents with a qualified human linguist.',
      },
      {
        heading: '3. Readability Formulas & Language Scope',
        body: 'Readability scores such as Flesch Reading Ease and Flesch-Kincaid Grade Level are calibrated strictly for English prose and should not be treated as valid measurements for Hindi or other non-English scripts.',
      },
      {
        heading: '4. Browser Speech Capabilities',
        body: 'Text-to-speech, pronunciation playback, and speech-to-text depend on your browser and operating system’s built-in Web Speech API support and installed voices.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions – RajLanguageBox',
    heading: 'Terms & Conditions',
    path: '/terms',
    description: 'Review the terms of use governing access to RajLanguageBox and the RajToolBox Network.',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing or using RajLanguageBox (https://rajlanguagebox.online), operated by Raj Singh Sengar under the RajToolBox Network, you agree to use the website lawfully and responsibly.',
      },
      {
        heading: '2. Fair & Responsible Use',
        body: 'You may use our language, grammar, vocabulary, writing, and text tools for personal learning, academic work, and everyday productivity. Automated scraping or abusive request flooding is prohibited.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'You retain full ownership of any text you enter into RajLanguageBox tools. The RajLanguageBox name, brand emblem, design system, and original tool interfaces belong to RajLanguageBox and the RajToolBox Network.',
      },
      {
        heading: '4. Service Availability',
        body: 'External translation or dictionary providers may experience occasional downtime or rate limits. Tools are provided "as is" without warranties of uninterrupted availability.',
      },
    ],
  },
});

export function LegalPage({ type }: LegalPageProps) {
  const page = getContent(TOOLS_CATALOG.length)[type];

  return (
    <>
      <SeoHead
        title={page.title}
        description={page.description}
        path={page.path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: page.heading, path: page.path },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-14 space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]"
        >
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">{page.heading}</span>
        </nav>

        <header className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            RajLanguageBox · RajToolBox Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
            {page.heading}
          </h1>
          <p className="text-xs text-[#69717D] dark:text-[#B5A5AC]">
            Last updated: 2026 · Applies to https://rajlanguagebox.online
          </p>
        </header>

        <article className="card-cream-3d rounded-3xl p-6 sm:p-9 space-y-7">
          {page.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
