import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Lightbulb,
} from 'lucide-react';
import {
  getGuideBySlug,
  getGuideCategoryById,
  getRelatedGuides,
} from '../data/guides';
import { TOOLS_CATALOG } from '../data/toolsCatalog';
import { CircularToolCard } from '../components/CircularToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { SeoHead } from '../components/SeoHead';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!guide) {
    return (
      <>
        <SeoHead
          title="Guide Not Found | RajLanguageBox"
          description="The requested language guide could not be found. Browse all language guides on RajLanguageBox."
          path={`/guides/${slug ?? ''}`}
          robots="noindex, follow"
        />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
          <h1 className="text-3xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
            Language Guide Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0]">
            We could not find a guide matching that address. Explore all our original guides organized across 10 learning categories.
          </p>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full btn-mustard-3d text-sm font-extrabold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Guides</span>
          </Link>
        </div>
      </>
    );
  }

  const category = getGuideCategoryById(guide.category);
  const relatedTools = guide.relatedToolSlugs
    .map((s) => TOOLS_CATALOG.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .slice(0, 4);
  const relatedGuides = getRelatedGuides(guide, 4);

  const orbClass =
    category?.tone === 'mustard'
      ? 'orb-mustard'
      : category?.tone === 'grey'
      ? 'orb-grey'
      : 'orb-burgundy';

  return (
    <>
      <SeoHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        path={`/guides/${guide.slug}`}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Language Guides', path: '/guides' },
          ...(category
            ? [{ name: category.shortName, path: `/guides?category=${category.id}` }]
            : []),
          { name: guide.title, path: `/guides/${guide.slug}` },
        ]}
        article={{
          headline: guide.title,
          description: guide.seoDescription,
          section: category?.name ?? 'Language Guides',
          authorName: 'Raj Singh Sengar',
        }}
        faqs={guide.faqs}
      />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]"
        >
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/guides" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Guides
          </Link>
          {category && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              <Link
                to={`/guides?category=${category.id}`}
                className="hover:text-[#800F35] dark:hover:text-[#F2C14E]"
              >
                {category.shortName}
              </Link>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8] truncate max-w-[260px] sm:max-w-none">
            {guide.title}
          </span>
        </nav>

        {/* Hero / Title Block */}
        <header className="card-cream-3d rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {category && (
              <Link
                to={`/guides?category=${category.id}`}
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E] hover:underline"
              >
                <span
                  className={`w-7 h-7 rounded-full ${orbClass} flex items-center justify-center shrink-0`}
                >
                  <ToolIcon name={category.iconName} className="w-3.5 h-3.5 text-white" />
                </span>
                <span>
                  Category {category.code} · {category.name}
                </span>
              </Link>
            )}
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#69717D] dark:text-[#B5A5AC]">
              <Clock className="w-3.5 h-3.5" />
              {guide.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] leading-tight">
            {guide.title}
          </h1>

          <p className="text-base sm:text-[17px] text-[#464B56] dark:text-[#E5DADF] leading-relaxed">
            {guide.intro}
          </p>
        </header>

        {/* Structured Content Sections */}
        <div className="space-y-6">
          {guide.sections.map((section) => (
            <section
              key={section.heading}
              className="card-cream-3d rounded-3xl p-6 sm:p-8 space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8] tracking-tight">
                {section.heading}
              </h2>
              {section.subheading && (
                <h3 className="text-base font-bold text-[#800F35] dark:text-[#F2C14E]">
                  {section.subheading}
                </h3>
              )}
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-[15.5px] text-[#464B56] dark:text-[#D5C9CD] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#252832] dark:text-[#EAE1E4]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#800F35] dark:text-[#F2C14E] shrink-0 mt-1" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.examples && section.examples.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  {section.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/10 p-4 space-y-1.5"
                    >
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
                        {ex.label}
                      </p>
                      <p
                        dir={ex.dir || 'ltr'}
                        className={`text-[15px] font-bold text-[#252832] dark:text-[#FFF7E8] leading-relaxed ${
                          ex.dir === 'rtl' ? 'text-right text-lg' : 'text-left'
                        }`}
                      >
                        {ex.text}
                      </p>
                      {ex.note && (
                        <p className="text-xs text-[#69717D] dark:text-[#B5A5AC] leading-relaxed">
                          {ex.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Practical Tips */}
        {guide.tips.length > 0 && (
          <section className="rounded-3xl bg-gradient-to-br from-[#FFF7E8] to-[#FCEFD5] dark:from-[#26141D] dark:to-[#1C0F16] border border-[#E5A900]/45 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full orb-mustard flex items-center justify-center shrink-0">
                <Lightbulb className="w-4 h-4 text-white" />
              </span>
              <h2 className="text-xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                Practical Tips
              </h2>
            </div>
            <ul className="space-y-2.5">
              {guide.tips.map((tip, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#252832] dark:text-[#EAE1E4]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#800F35] text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Related Language Tools */}
        {relatedTools.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                Related Tools to Practice With
              </h2>
              <Link
                to="/tools"
                className="text-xs sm:text-sm font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline whitespace-nowrap"
              >
                All Tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedTools.map((tool, i) => (
                <CircularToolCard
                  key={tool.id}
                  tool={tool}
                  toneOverride={i % 3 === 0 ? 'burgundy' : i % 3 === 1 ? 'mustard' : 'grey'}
                />
              ))}
            </div>
          </section>
        )}

        {/* Frequently Asked Questions */}
        {guide.faqs.length > 0 && (
          <section className="card-cream-3d rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#EFE5E8] dark:divide-white/10">
              {guide.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                    >
                      <span className="text-sm sm:text-[15px] font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#800F35] dark:text-[#F2C14E] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#800F35] dark:text-[#F2C14E]" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                  More Guides in {category?.shortName ?? 'This Section'}
                </h2>
              </div>
              <Link
                to="/guides"
                className="text-xs sm:text-sm font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline whitespace-nowrap"
              >
                All Guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/guides/${rel.slug}`}
                  className="group card-cream-3d rounded-2xl p-5 space-y-2 hover:-translate-y-0.5 hover:border-[#E5A900] transition-all"
                >
                  <h3 className="text-[15px] font-extrabold text-[#252832] dark:text-[#FFF7E8] group-hover:text-[#800F35] dark:group-hover:text-[#F2C14E]">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#69717D] dark:text-[#C8BBC0] leading-relaxed line-clamp-2">
                    {rel.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#800F35] dark:text-[#F2C14E]">
                    Read guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all language guides</span>
          </Link>
        </div>
      </article>
    </>
  );
}
