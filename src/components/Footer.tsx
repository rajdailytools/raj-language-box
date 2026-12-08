import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TOOL_CATEGORIES, TOOLS_CATALOG } from '../data/toolsCatalog';

export function Footer() {
  const popularTools = TOOLS_CATALOG.filter((t) => t.popular).slice(0, 6);

  return (
    <footer className="bg-[#102A43] dark:bg-[#051219] text-slate-200 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" aria-label="RajLanguageBox Home" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              RajLanguageBox is an online language learning, translation, grammar, and text utility
              platform from the RajToolBox Network, founded by Raj Singh Sengar.
            </p>
            <p className="text-xs text-slate-400">
              Domain: rajlanguagebox.online
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white mb-4">Popular Tools</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {popularTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="hover:text-[#14B8A6] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white mb-4">Categories</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/tools/category/${cat.slug}`}
                    className="hover:text-[#14B8A6] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white mb-4">RajLanguageBox</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/tools" className="hover:text-[#14B8A6] transition-colors">
                  All 18 Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#14B8A6] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#14B8A6] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#14B8A6] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#14B8A6] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#14B8A6] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} RajLanguageBox · Part of RajToolBox Network · Founded by Raj Singh Sengar.
          </p>
          <p>Built for clear communication across languages.</p>
        </div>
      </div>
    </footer>
  );
}
