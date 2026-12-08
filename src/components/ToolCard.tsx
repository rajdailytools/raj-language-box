import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ToolDefinition, getCategoryName } from '../data/toolsCatalog';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      to={tool.path}
      className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D9488]/50 dark:hover:border-[#14B8A6]/50 hover:shadow-[0_12px_30px_-12px_rgba(13,148,136,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/20 dark:border-[#14B8A6]/25 flex items-center justify-center text-[#0D9488] dark:text-[#14B8A6] transition-colors duration-200 group-hover:bg-[#0D9488] group-hover:text-white group-hover:border-[#0D9488]">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400">
            {getCategoryName(tool.category)}
          </span>
        </div>

        <h3 className="text-[17px] font-bold text-[#102A43] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#14B8A6] transition-colors leading-snug mb-2">
          {tool.name}
        </h3>

        <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#102A43]/8 dark:border-white/8 flex items-center justify-between text-sm font-semibold text-[#0D9488] dark:text-[#14B8A6]">
        <span>Open Tool</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
