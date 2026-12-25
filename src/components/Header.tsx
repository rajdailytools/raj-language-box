import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Heart,
  Home,
  Info,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { ToolIcon } from './ToolIcon';
import { TOOL_CATEGORIES } from '../data/toolsCatalog';
import { useTheme } from '../hooks/useTheme';
import { useFavorites } from '../hooks/useFavorites';

const QUICK_CATEGORY_CHIPS = [
  { label: 'Language Tools', to: '/tools', icon: 'Languages' },
  { label: 'Translation Tools', to: '/category/translation-tools', icon: 'ArrowLeftRight' },
  { label: 'Grammar Tools', to: '/category/grammar-tools', icon: 'BookOpen' },
  { label: 'Vocabulary Tools', to: '/category/vocabulary-tools', icon: 'BookMarked' },
  { label: 'Writing Tools', to: '/category/writing-tools', icon: 'PenLine' },
  { label: 'Pronunciation', to: '/category/pronunciation-tools', icon: 'Mic' },
  { label: 'Speaking Tools', to: '/category/speaking-conversation-tools', icon: 'MessageCircle' },
  { label: 'Language Guides', to: '/guides', icon: 'BookOpen' },
  { label: 'More Tools', to: '/categories', icon: 'LayoutGrid' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { count: favCount } = useFavorites();
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 dark:bg-[#1A0E14]/95 backdrop-blur-md border-b border-[#E7DDE0] dark:border-white/10 shadow-[0_4px_20px_rgba(87,13,40,0.06)]">
        {/* Top Row: Sweeping Left Accent + Hamburger + Centered Logo + Action Buttons */}
        <div className="relative overflow-hidden">
          {/* Decorative sweeping top-left burgundy & mustard accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 90"
            preserveAspectRatio="none"
            className="pointer-events-none hidden sm:block absolute left-0 top-0 h-full w-40 md:w-52 opacity-95"
          >
            <path d="M0 0 H155 Q110 55 0 90 Z" fill="#800F35" />
            <path d="M155 0 H188 Q135 62 0 90 Q112 52 155 0 Z" fill="#E5A900" />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
            {/* Left: 3D Deep Burgundy Hamburger */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full btn-burgundy-3d flex items-center justify-center cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Center: Brand Logo */}
            <div className="flex-1 flex items-center justify-center min-w-0 px-1">
              <BrandLogo centered />
            </div>

            {/* Right: Search + Favourite + Theme Toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search tools (Ctrl+K)"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full btn-burgundy-3d flex items-center justify-center cursor-pointer"
              >
                <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>

              <Link
                to="/saved"
                aria-label={`Saved tools (${favCount})`}
                className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full btn-burgundy-3d flex items-center justify-center"
              >
                <Heart className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${favCount > 0 ? 'fill-[#FCE79A] text-[#FCE79A]' : ''}`} />
                {favCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F2C14E] text-[#44081E] text-[10px] font-black flex items-center justify-center shadow">
                    {favCount > 99 ? '99+' : favCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFF7E8] dark:bg-[#2E1823] border border-[#E5A900]/50 dark:border-[#F2C14E]/35 text-[#E5A900] dark:text-[#F2C14E] shadow-[0_4px_12px_rgba(229,169,0,0.2)] hover:scale-105 transition-transform flex items-center justify-center cursor-pointer"
              >
                {theme === 'dark' ? <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> : <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Quick Category Navigation Strip */}
        <div className="bg-[#FFF7E8]/80 dark:bg-[#22121A] border-t border-[#EFE5E8] dark:border-white/5">
          <nav
            aria-label="Quick language tool categories"
            className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
          >
            {QUICK_CATEGORY_CHIPS.map((chip) => {
              const isActive =
                pathname === chip.to ||
                (chip.to !== '/tools' && chip.to !== '/categories' && pathname.startsWith(chip.to));
              return (
                <Link
                  key={chip.to}
                  to={chip.to}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] sm:text-[12.5px] font-bold whitespace-nowrap shrink-0 border transition-all ${
                    isActive
                      ? 'bg-[#800F35] text-white border-[#800F35] shadow-[0_3px_10px_rgba(128,15,53,0.25)]'
                      : 'bg-white dark:bg-[#2C1822] text-[#252832] dark:text-[#FFF7E8] border-[#E7DDE0] dark:border-white/10 shadow-[0_2px_6px_rgba(87,13,40,0.06)] hover:border-[#E5A900] hover:text-[#800F35] dark:hover:text-[#F2C14E]'
                  }`}
                >
                  <ToolIcon
                    name={chip.icon}
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-[#FCE79A]' : 'text-[#800F35] dark:text-[#F2C14E]'
                    }`}
                  />
                  <span>{chip.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div
            className="fixed inset-0 bg-[#1A0810]/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-[300px] max-w-[85vw] h-full bg-[#FFFDF9] dark:bg-[#1E1017] shadow-2xl flex flex-col border-r border-[#E7DDE0] dark:border-white/10 overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b border-[#E7DDE0] dark:border-white/10 bg-[#FFF7E8] dark:bg-[#2A1520]">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/10 text-[#800F35] dark:text-[#F2C14E] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <div className="space-y-1">
                <p className="px-2 pb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                  Main Navigation
                </p>
                {[
                  { to: '/', label: 'Home', icon: Home },
                  { to: '/tools', label: 'Tools', icon: Wrench },
                  { to: '/categories', label: 'Categories', icon: LayoutGrid },
                  { to: '/guides', label: 'Guides', icon: BookOpen },
                  { to: '/about', label: 'About', icon: Info },
                  { to: '/saved', label: `Saved Tools (${favCount})`, icon: Bookmark },
                ].map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-bold transition-colors ${
                      pathname === to
                        ? 'bg-[#800F35] text-white'
                        : 'text-[#252832] dark:text-[#FFF7E8] hover:bg-[#FFF7E8] dark:hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </Link>
                ))}
              </div>

              <div className="space-y-1">
                <p className="px-2 pb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#69717D] dark:text-[#B5A5AC]">
                  Tool Categories
                </p>
                {TOOL_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-semibold text-[#252832] dark:text-[#EAE1E4] hover:bg-[#FFF7E8] dark:hover:bg-white/5"
                  >
                    <span className="w-7 h-7 rounded-full orb-burgundy flex items-center justify-center shrink-0">
                      <ToolIcon name={cat.iconName} className="w-3.5 h-3.5 text-white" />
                    </span>
                    <span className="truncate">{cat.name}</span>
                  </Link>
                ))}
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E7DDE0] dark:border-white/10">
                {[
                  { to: '/about', label: 'About RajLanguageBox' },
                  { to: '/about-founder', label: 'About Founder' },
                  { to: '/contact', label: 'Contact' },
                  { to: '/privacy-policy', label: 'Privacy Policy' },
                  { to: '/terms', label: 'Terms and Conditions' },
                  { to: '/disclaimer', label: 'Disclaimer' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block px-3 py-1.5 text-xs font-semibold text-[#69717D] dark:text-[#B5A5AC] hover:text-[#800F35] dark:hover:text-[#F2C14E]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
