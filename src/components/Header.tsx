import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { useTheme } from '../hooks/useTheme';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Translation Tools', to: '/tools/category/translation' },
  { label: 'English Tools', to: '/tools/category/english-learning' },
  { label: 'Grammar Tools', to: '/tools/category/grammar' },
  { label: 'Vocabulary Tools', to: '/tools/category/vocabulary' },
  { label: 'Text Tools', to: '/tools/category/text-utilities' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#081B25]/95 backdrop-blur-md border-b border-[#102A43]/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="RajLanguageBox Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded-lg shrink-0"
          >
            <BrandLogo />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 text-[13px] font-semibold text-[#172B3A] dark:text-slate-200"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/' || item.to === '/tools'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0D9488] dark:hover:text-[#14B8A6] ${
                    isActive
                      ? 'text-[#0D9488] dark:text-[#14B8A6] underline underline-offset-8 decoration-2'
                      : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl border border-[#102A43]/12 dark:border-white/15 bg-[#F0FDFA] dark:bg-[#102A38] text-[#172B3A] dark:text-slate-200 hover:border-[#0D9488] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#0D9488] dark:text-[#14B8A6]" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-[#102A43]/12 dark:border-white/15 bg-white dark:bg-[#102A38] text-[#102A43] dark:text-amber-300 hover:border-[#0D9488] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden w-10 h-10 rounded-xl border border-[#102A43]/12 dark:border-white/15 bg-white dark:bg-[#102A38] text-[#102A43] dark:text-white flex items-center justify-center hover:border-[#0D9488] transition-colors shrink-0 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t border-[#102A43]/10 dark:border-white/10 bg-white dark:bg-[#081B25] px-4 py-4 shadow-lg">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/' || item.to === '/tools'}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F0FDFA] dark:bg-[#102A38] text-[#0D9488] dark:text-[#14B8A6]'
                        : 'text-[#172B3A] dark:text-slate-200 hover:bg-[#F0FDFA]/70 dark:hover:bg-[#102A38]/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
