import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TOOL_CATEGORIES, TOOLS_CATALOG } from '../data/toolsCatalog';
import { COUNTRIES } from '../data/countriesData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#4B0B23] to-[#2B0614] text-white/85 border-t border-[#E5A900]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-28 sm:pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo onDark compact />
            <p className="text-sm leading-relaxed text-[#E9DDE1] max-w-sm">
              A free tools-only platform with {TOOLS_CATALOG.length} practical language learning, translation, grammar, vocabulary, pronunciation, and text utilities for students, writers, and global learners.
            </p>
            <div className="pt-1 space-y-1 text-xs text-[#E7C981]">
              <p>
                Part of the <strong className="text-white">RajToolBox Network</strong>
              </p>
              <p>
                Founded by <strong className="text-white">Raj Singh Sengar</strong> · rajlanguagebox.online
              </p>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              Categories
            </h3>
            <ul className="space-y-2 text-[13px]">
              {TOOL_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-white/80 hover:text-[#FCE79A] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/categories" className="text-[#F2C14E] font-bold hover:underline">
                  View all {TOOL_CATEGORIES.length} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              By Country
            </h3>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-[13px]">
              {COUNTRIES.map((country) => (
                <li key={country.slug}>
                  <Link
                    to={country.path}
                    className="text-white/80 hover:text-[#FCE79A] transition-colors"
                  >
                    {country.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Legal */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              Platform
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link to="/tools" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  All {TOOLS_CATALOG.length} Tools
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Saved Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/65">
          <p>© {year} RajLanguageBox · RajToolBox Network. All rights reserved.</p>
          <p>Clean, tools-only language platform · No blog or filler articles.</p>
        </div>
      </div>
    </footer>
  );
}
