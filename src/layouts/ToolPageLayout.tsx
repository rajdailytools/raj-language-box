import { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Heart,
  Info,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import {
  ToolDefinition,
  getCategoryById,
  getRelatedTools,
} from '../data/toolsCatalog';
import { SeoHead } from '../components/SeoHead';
import { CircularToolCard } from '../components/CircularToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { useFavorites } from '../hooks/useFavorites';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  children: ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sharedCopied, setSharedCopied] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const saved = isFavorite(tool.slug);
  const category = getCategoryById(tool.category);
  const categoryName = category?.name ?? 'Language Tools';
  const categoryPath = category ? `/category/${category.slug}` : '/categories';
  const toneClass =
    category?.tone === 'mustard'
      ? 'orb-mustard'
      : category?.tone === 'grey'
      ? 'orb-grey'
      : 'orb-burgundy';
  const relatedTools = getRelatedTools(tool);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: categoryName, path: categoryPath },
    { name: tool.name, path: tool.path },
  ];

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${tool.path}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: tool.name, text: tool.shortDescription, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 1800);
  };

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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC] mb-6"
        >
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/tools" className="hover:text-[#800F35] dark:hover:text-[#F2C14E] transition-colors">
            Tools
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to={categoryPath} className="hover:text-[#800F35] dark:hover:text-[#F2C14E] transition-colors">
            {categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">{tool.name}</span>
        </nav>

        {/* Header with Circular 3D Icon, Save & Share */}
        <header className="mb-7">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full ${toneClass} text-white flex items-center justify-center shrink-0 relative`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[10%] left-[20%] right-[20%] h-[25%] rounded-full bg-gradient-to-b from-white/35 to-transparent"
                />
                <ToolIcon name={tool.iconName} className="w-8 h-8" />
              </div>
              <div className="min-w-0">
                <Link
                  to={categoryPath}
                  className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E] hover:underline"
                >
                  {categoryName}
                </Link>
                <h1 className="mt-0.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] leading-tight">
                  {tool.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0] max-w-2xl leading-relaxed">
                  {tool.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 sm:pt-1">
              <button
                type="button"
                onClick={() => toggleFavorite(tool.slug)}
                className={`inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  saved
                    ? 'bg-[#800F35] border-[#800F35] text-white shadow-[0_4px_12px_rgba(128,15,53,0.28)]'
                    : 'bg-white dark:bg-[#24131C] border-[#E7DDE0] dark:border-white/15 text-[#252832] dark:text-[#FFF7E8] hover:border-[#800F35]'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs sm:text-sm font-bold bg-[#FFF7E8] dark:bg-[#2E1823] border border-[#E5A900]/45 text-[#44081E] dark:text-[#F2C14E] hover:bg-[#F2C14E]/30 transition-colors cursor-pointer"
              >
                {sharedCopied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{sharedCopied ? 'Link Copied' : 'Share'}</span>
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#69717D] dark:text-[#C8BBC0] bg-[#FFF7E8]/85 dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/10 rounded-2xl px-4 py-3">
            <Info className="w-4 h-4 text-[#800F35] dark:text-[#F2C14E] shrink-0 mt-0.5" />
            <span>{tool.apiModeNote}</span>
          </div>
        </header>

        {/* Main Working Workspace */}
        <section
          aria-label={`${tool.name} Workspace`}
          className="rounded-3xl bg-white dark:bg-[#201119] border border-[#E7DDE0] dark:border-white/10 shadow-[0_14px_34px_-16px_rgba(87,13,40,0.16)] p-5 sm:p-7 mb-12"
        >
          {children}
        </section>

        {/* Instructions, Practical Example, Features & FAQs (+ optional XL desktop sidebar) */}
        <div className="flex flex-col xl:flex-row xl:items-start gap-8 mb-14">
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-12">
              <section className="lg:col-span-7 card-cream-3d rounded-3xl p-6 sm:p-8">
                <h2 className="text-xl font-extrabold text-[#252832] dark:text-[#FFF7E8] mb-5">
                  How to Use {tool.name}
                </h2>
                <ol className="space-y-4">
                  {tool.howToUse.map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5">
                      <span className="w-7 h-7 rounded-full orb-burgundy text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                        {index + 1}
                      </span>
                      <p className="text-sm sm:text-[15px] text-[#252832] dark:text-[#EAE1E4] leading-relaxed">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="lg:col-span-5 card-cream-3d rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-[#252832] dark:text-[#FFF7E8] mb-5">
                    Practical Example
                  </h2>
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/10 p-4">
                      <p className="text-xs font-bold text-[#69717D] dark:text-[#B5A5AC] mb-1">
                        {tool.practicalExample.inputLabel}
                      </p>
                      <p className="text-sm font-semibold text-[#252832] dark:text-[#FFF7E8] leading-relaxed">
                        {tool.practicalExample.inputSample}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-gradient-to-br from-[#570D28] to-[#800F35] text-white p-4">
                      <p className="text-xs font-bold text-[#FCE79A] mb-1">
                        {tool.practicalExample.outputLabel}
                      </p>
                      <p className="text-sm font-medium text-white leading-relaxed">
                        {tool.practicalExample.outputSample}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-xs sm:text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
                  {tool.practicalExample.explanation}
                </p>
              </section>
            </div>

            {/* Mobile-only 320x50 banner below lesson instructions */}
            <div className="-mx-4 sm:mx-0 mb-12 md:hidden">
              <AdsterraBanner unit="banner320x50" slotLabel="Mobile lesson banner" />
            </div>

            {/* Features & Supported Languages */}
            <section className="card-cream-3d rounded-3xl p-6 sm:p-8 mb-12 space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#252832] dark:text-[#FFF7E8] mb-5">
                  Features &amp; Supported Scope
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tool.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#E5A900]/25 text-[#800F35] dark:text-[#F2C14E] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span className="text-sm sm:text-[15px] text-[#252832] dark:text-[#EAE1E4] leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-[#E7DDE0] dark:border-white/10">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC] mb-2">
                  Languages Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {tool.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 rounded-full text-xs font-bold bg-[#FFF7E8] dark:bg-[#2E1823] text-[#800F35] dark:text-[#F2C14E] border border-[#E7DDE0] dark:border-white/10"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Native Banner between Features and FAQs */}
            <div className="mb-12">
              <AdsterraNativeBanner />
            </div>

            {/* FAQs */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8] mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {tool.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="card-cream-3d rounded-2xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#252832] dark:text-[#FFF7E8]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#800F35] dark:text-[#F2C14E] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed border-t border-[#E7DDE0] dark:border-white/10 pt-3.5">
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

          {/* Desktop XL Sidebar */}
          <div className="hidden xl:flex xl:flex-col xl:gap-8 xl:w-[160px] shrink-0 xl:sticky xl:top-32">
            <AdsterraBanner unit="banner160x300" slotLabel="Desktop sidebar advertisement" />
            <AdsterraBanner unit="banner160x600" slotLabel="Desktop tall sidebar advertisement" />
          </div>
        </div>

        {/* Related Tools (Circular 3D Cards) */}
        {relatedTools.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                Related Language Tools
              </h2>
              <Link
                to={categoryPath}
                className="text-sm font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline whitespace-nowrap"
              >
                More in {category?.shortName ?? 'Category'} →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedTools.map((rel) => (
                <CircularToolCard key={rel.id} tool={rel} compact />
              ))}
            </div>
          </section>
        )}

        {/* Privacy Notice */}
        <section
          aria-label="Privacy Notice"
          className="rounded-3xl bg-[#FFF7E8] dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/10 p-5 sm:p-6 flex items-start gap-3.5"
        >
          <ShieldCheck className="w-5 h-5 text-[#800F35] dark:text-[#F2C14E] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-extrabold text-[#252832] dark:text-[#FFF7E8] mb-1">
              Privacy Notice
            </h2>
            <p className="text-xs sm:text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              {tool.privacyNotice}{' '}
              <Link
                to="/privacy-policy"
                className="text-[#800F35] dark:text-[#F2C14E] font-bold hover:underline"
              >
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
