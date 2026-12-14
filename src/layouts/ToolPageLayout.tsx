import { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight, Info, ShieldCheck } from 'lucide-react';
import {
  ToolDefinition,
  getCategoryName,
  getRelatedTools,
} from '../data/toolsCatalog';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  children: ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const categoryName = getCategoryName(tool.category);
  const relatedTools = getRelatedTools(tool);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'All Tools', path: '/tools' },
    { name: categoryName, path: `/tools/category/${tool.category}` },
    { name: tool.name, path: tool.path },
  ];

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={tool.path}
        breadcrumbs={breadcrumbs}
        isToolPage
        toolName={tool.name}
        faqs={tool.faqs}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        {/* 1. Breadcrumb navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mb-6"
        >
          <Link to="/" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/tools" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
            All Tools
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link
            to={`/tools/category/${tool.category}`}
            className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
          >
            {categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="font-semibold text-[#102A43] dark:text-white">{tool.name}</span>
        </nav>

        {/* 2 & 3. Tool Title & Unique Description */}
        <header className="mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#102A43] text-white flex items-center justify-center shrink-0 shadow-sm">
              <ToolIcon name={tool.iconName} className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] mb-1">
                {categoryName} · RajLanguageBox
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white leading-tight">
                {tool.name}
              </h1>
              <p className="mt-2.5 text-base text-[#64748B] dark:text-slate-300 max-w-3xl leading-relaxed">
                {tool.shortDescription}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-300 bg-white/80 dark:bg-[#102A38]/80 border border-[#102A43]/10 dark:border-white/10 rounded-xl px-4 py-3">
            <Info className="w-4 h-4 text-[#0D9488] dark:text-[#14B8A6] shrink-0 mt-0.5" />
            <span>{tool.apiModeNote}</span>
          </div>
        </header>

        {/* 4 & 5. Main Working Interface & Result Section */}
        <section
          aria-label={`${tool.name} Workspace`}
          className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 shadow-[0_10px_30px_-15px_rgba(16,42,67,0.12)] p-5 sm:p-7 mb-14"
        >
          {children}
        </section>

        {/* Informational lesson & FAQ sections with optional desktop XL sidebar */}
        <div className="flex flex-col xl:flex-row xl:items-start gap-8 mb-14">
          <div className="flex-1 min-w-0">
            {/* 6 & 7. How to Use + Practical Example */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#102A43] dark:text-white mb-5">
                  How to Use {tool.name}
                </h2>
                <ol className="space-y-4">
                  {tool.howToUse.map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5">
                      <span className="w-7 h-7 rounded-lg bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/25 text-[#0D9488] dark:text-[#14B8A6] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                        {index + 1}
                      </span>
                      <p className="text-sm sm:text-[15px] text-[#172B3A] dark:text-slate-200 leading-relaxed">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#102A43] dark:text-white mb-5">
                    Practical Example
                  </h2>
                  <div className="space-y-4">
                    <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/15 p-4">
                      <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
                        {tool.practicalExample.inputLabel}
                      </p>
                      <p className="text-sm font-medium text-[#102A43] dark:text-white leading-relaxed">
                        {tool.practicalExample.inputSample}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#102A43] dark:bg-[#06151E] text-white p-4">
                      <p className="text-xs font-semibold text-[#14B8A6] mb-1">
                        {tool.practicalExample.outputLabel}
                      </p>
                      <p className="text-sm font-medium text-white leading-relaxed">
                        {tool.practicalExample.outputSample}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                  {tool.practicalExample.explanation}
                </p>
              </section>
            </div>

            {/* Mobile-only 320x50 banner below lesson instructions */}
            <div className="-mx-4 sm:mx-0 mb-12 md:hidden">
              <AdsterraBanner unit="banner320x50" slotLabel="Mobile lesson banner" />
            </div>

            {/* 8. Features and Benefits */}
            <section className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 sm:p-8 mb-12">
              <h2 className="text-xl font-bold text-[#102A43] dark:text-white mb-5">
                Features &amp; Benefits
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tool.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-md bg-[#0D9488]/12 dark:bg-[#14B8A6]/20 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm sm:text-[15px] text-[#172B3A] dark:text-slate-200 leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Native Banner between Features and FAQs */}
            <div className="mb-12">
              <AdsterraNativeBanner />
            </div>

            {/* 9. Frequently Asked Questions */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-[#102A43] dark:text-white mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {tool.faqs.map((faq, idx) => {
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
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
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
                        <div className="px-6 pb-5 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed border-t border-[#102A43]/6 dark:border-white/8 pt-3.5">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 300x250 Banner after meaningful lesson & FAQ content */}
            <div className="pt-2">
              <AdsterraBanner unit="banner300x250" slotLabel="Content footer banner" />
            </div>
          </div>

          {/* Optional Desktop XL Sidebar (160x300 enabled; 160x600 disabled initially via config) */}
          <div className="hidden xl:flex xl:flex-col xl:gap-8 xl:w-[160px] shrink-0 xl:sticky xl:top-24">
            <AdsterraBanner unit="banner160x300" slotLabel="Desktop sidebar advertisement" />
            <AdsterraBanner unit="banner160x600" slotLabel="Desktop tall sidebar advertisement" />
          </div>
        </div>

        {/* 10. Related Tools */}
        {relatedTools.length > 0 && (
          <section className="mb-14">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#102A43] dark:text-white">
                Related Language Tools
              </h2>
              <Link
                to="/tools"
                className="text-sm font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline whitespace-nowrap"
              >
                View All Tools
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.id} tool={rel} />
              ))}
            </div>
          </section>
        )}

        {/* 11. Privacy Notice */}
        <section
          aria-label="Privacy Notice"
          className="rounded-2xl bg-[#F0FDFA] dark:bg-[#102A38]/70 border border-[#0D9488]/20 dark:border-white/10 p-5 sm:p-6 flex items-start gap-3.5"
        >
          <ShieldCheck className="w-5 h-5 text-[#0D9488] dark:text-[#14B8A6] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#102A43] dark:text-white mb-1">
              Privacy Notice
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              {tool.privacyNotice}{' '}
              <Link to="/privacy-policy" className="text-[#0D9488] dark:text-[#14B8A6] font-semibold hover:underline">
                Read our Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
