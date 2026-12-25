import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TOOLS_CATALOG } from '../data/toolsCatalog';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#4B0B23] to-[#2B0614] text-white/85 border-t border-[#E5A900]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-28 sm:pb-32">
        <div className="mb-9 pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2.5 max-w-xl">
            <BrandLogo onDark compact />
            <p className="text-sm leading-relaxed text-[#E9DDE1]">
              Free online language learning guides and {TOOLS_CATALOG.length} practical translation, grammar, vocabulary, pronunciation, and text utilities from the RajToolBox Network.
            </p>
          </div>
          <div className="text-xs sm:text-sm text-[#E7C981] space-y-1">
            <p>
              Part of{' '}
              <a
                href="https://www.rajtoolbox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white hover:text-[#FCE79A] underline-offset-2 hover:underline"
              >
                RajToolBox Network
              </a>
            </p>
            <p>
              Founded by <strong className="text-white">Raj Singh Sengar</strong> · B.Sc. Physics
            </p>
          </div>
        </div>

        {/* 5 Official Footer Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* 1. Platform */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              Platform
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link to="/" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Saved Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* 2. Founder */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              Founder
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link to="/about" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/about-founder" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  About Founder
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Our Network */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              Our Network
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <a
                  href="https://www.rajtoolbox.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-[#FCE79A] transition-colors"
                >
                  RajToolBox Network
                </a>
              </li>
              <li>
                <Link
                  to="/#rajtoolbox-network"
                  className="text-white/80 hover:text-[#FCE79A] transition-colors"
                >
                  Explore All Websites
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Contact */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              Contact
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link to="/contact" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:rajdailytools@gmail.com"
                  className="text-white/80 hover:text-[#FCE79A] transition-colors break-all"
                >
                  rajdailytools@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* 5. Legal */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#F2C14E] mb-3">
              Legal
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link to="/privacy-policy" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-white/80 hover:text-[#FCE79A] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
          <p>© 2026 RajLanguageBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <p>www.rajlanguagebox.online</p>
        </div>
      </div>
    </footer>
  );
}
