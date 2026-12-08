import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

interface LegalPageProps {
  type: 'privacy' | 'disclaimer' | 'terms';
}

const CONTENT = {
  privacy: {
    title: 'Privacy Policy – RajLanguageBox',
    heading: 'Privacy Policy',
    path: '/privacy-policy',
    description:
      'Read how RajLanguageBox handles local browser storage, translation requests, and user privacy across all 18 language tools.',
    sections: [
      {
        heading: '1. Local-First Tool Processing',
        body: 'Many RajLanguageBox utilities—including Vocabulary Builder, English Vocabulary Quiz, Plural Converter, Verb Forms Finder, Sentence Counter, Text Case Converter, Reading Level Checker, and English Speaking Practice Planner—process your text exclusively inside your browser without uploading it to our servers.',
      },
      {
        heading: '2. Browser Local Storage',
        body: 'Your theme preference (Light/Dark mode), saved vocabulary lists, and speaking practice topics and streaks are stored locally in your device’s browser localStorage. You can clear this data at any time via your browser settings.',
      },
      {
        heading: '3. Server-Assisted Translation, Grammar & Dictionary Requests',
        body: 'When you actively submit text to server-assisted tools (such as Text Translator, English to Hindi Translator, Hindi to English Translator, or server-enabled Grammar Checking and Rewriting) or query external dictionary datasets, only the text you submit is transmitted to return your immediate result. RajLanguageBox does not maintain user accounts or sell submitted text.',
      },
      {
        heading: '4. No Sensitive Personal Information Required',
        body: 'You do not need to create an account or submit personal identity information to use RajLanguageBox. Please avoid pasting confidential passwords, financial records, or private identification numbers into online text tools.',
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer – RajLanguageBox',
    heading: 'Disclaimer',
    path: '/disclaimer',
    description:
      'Important accuracy, educational scope, and API availability disclosures for RajLanguageBox tools.',
    sections: [
      {
        heading: '1. Educational & General Utility Purpose',
        body: 'All tools, definitions, translations, readability formulas, and grammar suggestions on RajLanguageBox (https://rajlanguagebox.online) are provided for general educational, writing, and informational purposes.',
      },
      {
        heading: '2. Translation & Grammar Accuracy',
        body: 'Automated translations, rule-based grammar checks, and paraphrasing suggestions may miss regional idioms, legal nuances, or specialized medical/technical context. Always have critical legal, medical, or official documents reviewed by a qualified human linguist.',
      },
      {
        heading: '3. Readability Formulas & Language Scope',
        body: 'Readability scores such as Flesch Reading Ease and Flesch-Kincaid Grade Level are calibrated strictly for English prose and should not be treated as valid measurements for Hindi or other non-English scripts.',
      },
      {
        heading: '4. Speaking Practice Planner Scope',
        body: 'The English Speaking Practice Planner is a self-directed habit, topic, timer, and streak tracker. It does not record your microphone or evaluate spoken pronunciation.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions – RajLanguageBox',
    heading: 'Terms & Conditions',
    path: '/terms',
    description:
      'Review the terms of use governing access to RajLanguageBox and the RajToolBox Network.',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing or using RajLanguageBox (https://rajlanguagebox.online), operated by Raj Singh Sengar under the RajToolBox Network, you agree to use the website lawfully and responsibly.',
      },
      {
        heading: '2. Fair & Responsible Use',
        body: 'You may use our language, grammar, vocabulary, and text tools for personal learning, academic writing, and everyday productivity. Automated scraping, abusive high-volume API flooding, or attempts to disrupt service availability are prohibited.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'You retain full ownership of any text you enter into RajLanguageBox tools. The RajLanguageBox name, brand logo, site architecture, and original educational guides belong to RajLanguageBox and the RajToolBox Network.',
      },
      {
        heading: '4. Service Availability',
        body: 'While we strive to keep every tool fast and dependable, external translation or dictionary providers may experience occasional downtime or rate limits. Tools are provided "as is" without warranties of uninterrupted availability.',
      },
    ],
  },
};

export function LegalPage({ type }: LegalPageProps) {
  const page = CONTENT[type];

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400"
        >
          <Link to="/" className="hover:text-[#0D9488]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#102A43] dark:text-white">{page.heading}</span>
        </nav>

        <header className="space-y-2">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
            RajLanguageBox · RajToolBox Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
            {page.heading}
          </h1>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Last updated: 2026 · Applies to https://rajlanguagebox.online
          </p>
        </header>

        <article className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 sm:p-9 space-y-7">
          {page.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="text-lg font-bold text-[#102A43] dark:text-white">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#64748B] dark:text-slate-300 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
