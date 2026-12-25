import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Globe } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countriesData';
import { TOOLS_CATALOG } from '../data/toolsCatalog';
import { CountryFlag } from '../components/CountryFlag';
import { CircularToolCard } from '../components/CircularToolCard';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function CountryDetailPage() {
  const { countrySlug } = useParams<{ countrySlug: string }>();
  const navigate = useNavigate();
  const country = countrySlug ? getCountryBySlug(countrySlug) : undefined;

  if (!country) {
    return <NotFoundPage />;
  }

  const recommendedTools = TOOLS_CATALOG.filter(
    (t) => country.recommendedSlugs.includes(t.slug) || t.countries.includes(country.slug)
  );

  // Order recommended slugs first
  const sortedTools = [...recommendedTools].sort((a, b) => {
    const ai = country.recommendedSlugs.indexOf(a.slug);
    const bi = country.recommendedSlugs.indexOf(b.slug);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return 0;
  });

  return (
    <>
      <SeoHead
        title={`Language Tools for ${country.name} | RajLanguageBox`}
        description={country.description}
        path={country.path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
          { name: country.name, path: country.path },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]">
            <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/countries" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
              Countries
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">{country.name}</span>
          </nav>

          {/* Manual country selector (never auto-redirects) */}
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#69717D] dark:text-[#C8BBC0]">
            <Globe className="w-4 h-4 text-[#800F35] dark:text-[#F2C14E]" />
            <span>Switch Country:</span>
            <select
              value={country.slug}
              onChange={(e) => navigate(`/country/${e.target.value}`)}
              className="h-9 px-3 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-xs font-extrabold text-[#252832] dark:text-[#FFF7E8]"
            >
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <header className="card-cream-3d rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <CountryFlag code={country.code} className="w-20 h-14 rounded-xl shadow-md shrink-0" />
          <div className="space-y-2.5 flex-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
              {country.region} · {sortedTools.length} Relevant Tools
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
              Language Tools for {country.name}
            </h1>
            <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0] max-w-3xl leading-relaxed">
              {country.description} {country.learningFocus}
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
              {country.primaryLanguages.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-[#FFF7E8] dark:bg-[#2E1823] text-[#800F35] dark:text-[#F2C14E] border border-[#E7DDE0] dark:border-white/10"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </header>

        <section>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8] mb-5">
            Recommended Language Tools in {country.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sortedTools.map((tool, i) => (
              <CircularToolCard
                key={tool.id}
                tool={tool}
                toneOverride={i % 3 === 0 ? 'burgundy' : i % 3 === 1 ? 'mustard' : 'grey'}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
