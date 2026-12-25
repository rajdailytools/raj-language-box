import { Link } from 'react-router-dom';
import { ToolCategory } from '../data/toolsCatalog';
import { ToolIcon } from './ToolIcon';

interface CircularCategoryOrbProps {
  category: ToolCategory;
  toolCount: number;
  size?: 'sm' | 'md' | 'lg';
  useShortName?: boolean;
}

const TONE_CLASS: Record<ToolCategory['tone'], string> = {
  burgundy: 'orb-burgundy',
  mustard: 'orb-mustard',
  grey: 'orb-grey',
};

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', { orb: string; icon: string; badge: string; label: string; count: string }> = {
  sm: {
    orb: 'w-28 h-28 sm:w-32 sm:h-32',
    icon: 'w-7 h-7',
    badge: 'w-11 h-11',
    label: 'text-[12px] leading-tight px-2',
    count: 'text-[10.5px]',
  },
  md: {
    orb: 'w-32 h-32 sm:w-36 sm:h-36',
    icon: 'w-8 h-8',
    badge: 'w-12 h-12',
    label: 'text-[13px] leading-tight px-3',
    count: 'text-[11px]',
  },
  lg: {
    orb: 'w-36 h-36 sm:w-40 sm:h-40',
    icon: 'w-8 h-8 sm:w-9 sm:h-9',
    badge: 'w-13 h-13',
    label: 'text-[13.5px] leading-tight px-3',
    count: 'text-[11.5px]',
  },
};

export function CircularCategoryOrb({
  category,
  toolCount,
  size = 'md',
  useShortName = true,
}: CircularCategoryOrbProps) {
  const s = SIZE_CLASSES[size];
  const toneClass = TONE_CLASS[category.tone] || 'orb-burgundy';
  const countText = `${toolCount} ${toolCount === 1 ? 'Tool' : 'Tools'}`;
  const displayName = useShortName ? category.shortName : category.name;

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative flex flex-col items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A900] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFDF9] dark:focus-visible:ring-offset-[#160D12] rounded-full"
      aria-label={`${category.name} (${countText})`}
    >
      <div
        className={`${s.orb} ${toneClass} rounded-full flex flex-col items-center justify-center text-center relative overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04] group-active:scale-[0.98]`}
      >
        {/* Top glossy specular arc */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[6%] left-[18%] right-[18%] h-[28%] rounded-full bg-gradient-to-b from-white/40 to-transparent blur-[1px]"
        />
        {/* Crisp white/icon emblem */}
        <div
          className={`${s.badge} rounded-2xl flex items-center justify-center mb-1.5 transition-transform duration-300 group-hover:scale-110`}
        >
          <ToolIcon
            name={category.iconName}
            className={`${s.icon} text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]`}
          />
        </div>
        {/* Category Title */}
        <span
          className={`${s.label} font-extrabold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] tracking-tight line-clamp-2`}
        >
          {displayName}
        </span>
        {/* Real Dynamic Tool Count */}
        <span
          className={`${s.count} mt-0.5 font-bold ${
            category.tone === 'mustard' ? 'text-[#44081E]' : 'text-[#FCE79A]'
          }`}
        >
          ({countText})
        </span>
      </div>
    </Link>
  );
}
