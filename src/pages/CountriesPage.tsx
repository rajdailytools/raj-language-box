import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { COUNTRIES } from '../data/countriesData';
import { CountryFlag } from '../components/CountryFlag';
import { SeoHead } from '../components/SeoHead';

export function CountriesPage() {
  return (
    <>
      <SeoHead
        title="Explore Language Tools by Country | RajLanguageBox"
        description="Discover curated language learning, translation, and writing tools tailored for India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan."
        path="/countries"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-14 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]">
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">Countries</span>
        </nav>

        <header className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            {COUNTRIES.length} Global Country Hubs
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
            Explore Language Tools by Country
          </h1>
          <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0]">
            Choose your country manually to discover regional language recommendations, translation workflows, and study utilities.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={country.path}
              className="group card-cream-3d rounded-3xl p-5 flex flex-col gap-3.5 hover:-translate-y-1 hover:border-[#E5A900] transition-all"
            >
              <div className="flex items-center gap-3.5">
                <CountryFlag code={country.code} className="w-14 h-9 rounded-lg" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
                    {country.region}
                  </p>
                  <h2 className="text-lg font-extrabold text-[#252832] dark:text-[#FFF7E8] group-hover:text-[#800F35] dark:group-hover:text-[#F2C14E]">
                    {country.name}
                  </h2>
                </div>
              </div>

              <p className="text-[13px] text-[#69717D] dark:text-[#C8BBC0] leading-relaxed line-clamp-2 flex-1">
                {country.learningFocus}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {country.primaryLanguages.slice(0, 4).map((lang) => (
                  <span
                    key={lang}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF7E8] dark:bg-[#2E1823] text-[#570D28] dark:text-[#FCE79A] border border-[#E7DDE0] dark:border-white/10"
                  >
                    {lang}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#800F35] dark:text-[#F2C14E]">
                <span>Explore {country.name} Tools</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
