import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ToolDefinition, getCategoryById, getCategoryName } from '../data/toolsCatalog';
import { ToolIcon } from './ToolIcon';
import { useFavorites } from '../hooks/useFavorites';

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);
  const category = getCategoryById(tool.category);
  const toneClass =
    category?.tone === 'mustard'
      ? 'orb-mustard'
      : category?.tone === 'grey'
      ? 'orb-grey'
      : 'orb-burgundy';

  return (
    <article className="group relative card-cream-3d rounded-3xl p-5 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:border-[#E5A900]/70">
      <button
        type="button"
        onClick={() => toggleFavorite(tool.slug)}
        aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
        className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
          saved
            ? 'bg-[#800F35] border-[#800F35] text-white'
            : 'bg-white dark:bg-[#2E1823] border-[#E7DDE0] dark:border-white/10 text-[#69717D] hover:text-[#800F35]'
        }`}
      >
        <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
      </button>

      <div className="flex items-center gap-3.5 pr-9">
        <div className={`w-12 h-12 rounded-full ${toneClass} flex items-center justify-center shrink-0`}>
          <ToolIcon name={tool.iconName} className="w-5 h-5 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E] truncate">
            {getCategoryName(tool.category)}
          </p>
          <h3 className="text-[15.5px] font-extrabold text-[#252832] dark:text-[#FFF7E8] leading-snug line-clamp-1">
            {tool.name}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-[#69717D] dark:text-[#C8BBC0] line-clamp-2 flex-1">
        {tool.shortDescription}
      </p>

      <div className="mt-4 pt-3 border-t border-[#EFE5E8] dark:border-white/10 flex items-center justify-between">
        <Link
          to={tool.path}
          className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:underline"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
