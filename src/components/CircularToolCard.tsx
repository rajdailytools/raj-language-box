import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { OrbTone, ToolDefinition, getCategoryById } from '../data/toolsCatalog';
import { ToolIcon } from './ToolIcon';
import { useFavorites } from '../hooks/useFavorites';

interface CircularToolCardProps {
  tool: ToolDefinition;
  toneOverride?: OrbTone;
  compact?: boolean;
}

const TONE_CLASS: Record<OrbTone, string> = {
  burgundy: 'orb-burgundy',
  mustard: 'orb-mustard',
  grey: 'orb-grey',
};

export function CircularToolCard({ tool, toneOverride, compact = false }: CircularToolCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);
  const category = getCategoryById(tool.category);
  const tone = toneOverride || category?.tone || 'burgundy';

  return (
    <article className="group relative flex flex-col items-center text-center h-full card-cream-3d rounded-3xl p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E5A900]/70 hover:shadow-[0_14px_30px_rgba(87,13,40,0.12)]">
      {/* Favourite toggle */}
      <button
        type="button"
        onClick={() => toggleFavorite(tool.slug)}
        aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
          saved
            ? 'bg-[#800F35] border-[#800F35] text-white shadow-[0_3px_10px_rgba(128,15,53,0.3)]'
            : 'bg-white/90 dark:bg-[#2E1823] border-[#E7DDE0] dark:border-white/10 text-[#69717D] dark:text-[#CFC3C7] hover:text-[#800F35] hover:border-[#800F35]/40'
        }`}
      >
        <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
      </button>

      {/* Circular 3D Icon Medallion */}
      <Link
        to={tool.path}
        className={`relative mt-1 ${
          compact ? 'w-16 h-16' : 'w-20 h-20'
        } ${TONE_CLASS[tone]} rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5 shrink-0`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[8%] left-[18%] right-[18%] h-[28%] rounded-full bg-gradient-to-b from-white/40 to-transparent"
        />
        <ToolIcon
          name={tool.iconName}
          className={`${compact ? 'w-7 h-7' : 'w-8 h-8'} text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]`}
        />
      </Link>

      {/* Tool Name */}
      <Link to={tool.path} className="mt-3.5 block focus:outline-none">
        <h3 className="text-[15px] font-extrabold text-[#252832] dark:text-[#FFF7E8] leading-snug group-hover:text-[#800F35] dark:group-hover:text-[#F2C14E] transition-colors line-clamp-2">
          {tool.name}
        </h3>
      </Link>

      {/* Short Description */}
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#69717D] dark:text-[#C8BBC0] line-clamp-2 flex-1">
        {tool.shortDescription}
      </p>

      {/* Open Tool CTA */}
      <Link
        to={tool.path}
        className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12px] font-bold bg-[#FFF7E8] dark:bg-[#2E1823] text-[#800F35] dark:text-[#F2C14E] border border-[#E7DDE0] dark:border-[#F2C14E]/30 hover:bg-[#800F35] hover:text-white hover:border-[#800F35] dark:hover:bg-[#E5A900] dark:hover:text-[#252832] transition-all"
      >
        <span>Open Tool</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
