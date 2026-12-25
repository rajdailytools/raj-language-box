import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';

const NAV_ITEMS = [
  { key: 'home', label: 'Home', to: '/', icon: Home },
  { key: 'tools', label: 'Tools', to: '/tools', icon: Wrench },
  { key: 'categories', label: 'Categories', to: '/categories', icon: LayoutGrid },
  { key: 'countries', label: 'Countries', to: '/countries', icon: Globe },
  { key: 'saved', label: 'Saved', to: '/saved', icon: Bookmark },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  const { count } = useFavorites();

  const getIsActive = (key: string) => {
    if (key === 'home') return pathname === '/';
    if (key === 'tools') return pathname === '/tools' || pathname === '/all-tools' || pathname.startsWith('/tools/');
    if (key === 'categories') return pathname === '/categories' || pathname.startsWith('/category/');
    if (key === 'countries') return pathname === '/countries' || pathname.startsWith('/country/');
    if (key === 'saved') return pathname === '/saved';
    return false;
  };

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 pointer-events-none px-2 sm:px-4"
      style={{ paddingBottom: 'max(0.6rem, env(safe-area-inset-bottom))' }}
    >
      <nav
        aria-label="Primary bottom navigation"
        className="pointer-events-auto max-w-4xl mx-auto bottom-nav-shell rounded-full p-1 sm:p-1.5 grid grid-cols-5 items-center gap-0.5 sm:gap-1"
      >
        {NAV_ITEMS.map(({ key, label, to, icon: Icon }) => {
          const active = getIsActive(key);
          return (
            <Link
              key={key}
              to={to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center rounded-full py-2 sm:py-2.5 px-1 transition-all duration-200 ${
                active
                  ? 'bottom-nav-active'
                  : 'text-white/95 hover:text-[#FCE79A] hover:bg-white/10'
              }`}
            >
              <span className="relative">
                <Icon className="w-[19px] h-[19px] sm:w-5 sm:h-5 stroke-[2.2]" />
                {key === 'saved' && count > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full text-[9.5px] font-black flex items-center justify-center ${
                      active
                        ? 'bg-[#800F35] text-white'
                        : 'bg-[#F2C14E] text-[#44081E]'
                    }`}
                  >
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </span>
              <span className="mt-0.5 text-[10.5px] sm:text-[12px] font-extrabold leading-none tracking-tight truncate max-w-full">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
