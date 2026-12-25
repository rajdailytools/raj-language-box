import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  Dumbbell,
  FileUser,
  Gauge,
  Globe,
  GraduationCap,
  HeartHandshake,
  Languages,
  Leaf,
  Music,
  PawPrint,
  Plane,
  Printer,
  Share2,
  Shirt,
  Sun,
  TrendingUp,
  Truck,
  Users,
  Video,
  Youtube,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NetworkSite {
  id: number;
  name: string;
  description: string;
  url?: string;
  icon: LucideIcon;
  tone: 'burgundy' | 'mustard' | 'grey';
  isCurrent?: boolean;
}

const NETWORK_SITES: NetworkSite[] = [
  {
    id: 1,
    name: 'RajDevBox',
    description: 'Developer utilities and web coding resources.',
    url: 'https://www.rajdevbox.online/',
    icon: Code2,
    tone: 'burgundy',
  },
  {
    id: 2,
    name: 'RajResumeBox',
    description: 'Resume builders and career document utilities.',
    url: 'https://www.rajresumebox.online/',
    icon: FileUser,
    tone: 'mustard',
  },
  {
    id: 3,
    name: 'RajHRBox',
    description: 'Human resources tools and workplace templates.',
    url: 'https://www.rajhrbox.online/',
    icon: Users,
    tone: 'grey',
  },
  {
    id: 4,
    name: 'RajStudyBox',
    description: 'Study aids and academic planning resources.',
    url: 'https://www.rajstudybox.online/',
    icon: GraduationCap,
    tone: 'burgundy',
  },
  {
    id: 5,
    name: 'RajJobBox',
    description: 'Job search calculators and application guides.',
    url: 'https://www.rajjobbox.online/',
    icon: Briefcase,
    tone: 'mustard',
  },
  {
    id: 6,
    name: 'RajBusinessBox',
    description: 'Small business calculators and operational tools.',
    url: 'https://www.rajbusinessbox.online/',
    icon: Building2,
    tone: 'grey',
  },
  {
    id: 7,
    name: 'RajFitBox',
    description: 'Fitness, nutrition, and wellness utilities.',
    url: 'https://www.rajfitbox.online/',
    icon: Dumbbell,
    tone: 'burgundy',
  },
  {
    id: 8,
    name: 'RajSpeedBox',
    description: 'Speed, performance, and connectivity tools.',
    url: 'https://www.rajspeedbox.online/',
    icon: Gauge,
    tone: 'mustard',
  },
  {
    id: 9,
    name: 'RajShippingBox',
    description: 'Logistics, package, and shipping calculators.',
    url: 'https://www.rajshippingbox.online/',
    icon: Truck,
    tone: 'grey',
  },
  {
    id: 10,
    name: 'RajSocialBox',
    description: 'Social media formatting and creator utilities.',
    url: 'https://www.rajsocialbox.online/',
    icon: Share2,
    tone: 'burgundy',
  },
  {
    id: 11,
    name: 'RajVideoBox',
    description: 'Video planning, sizing, and creator helpers.',
    url: 'https://www.rajvideobox.online/',
    icon: Video,
    tone: 'mustard',
  },
  {
    id: 12,
    name: 'RajMusicBox',
    description: 'Music practice, tempo, and audio utilities.',
    url: 'https://www.rajmusicbox.online/',
    icon: Music,
    tone: 'grey',
  },
  {
    id: 13,
    name: 'RajYouTubeBox',
    description: 'Creator channel and YouTube workflow utilities.',
    icon: Youtube,
    tone: 'burgundy',
  },
  {
    id: 14,
    name: 'RajSolarBox',
    description: 'Solar panel sizing and energy estimation tools.',
    url: 'https://www.rajsolarbox.online/',
    icon: Sun,
    tone: 'mustard',
  },
  {
    id: 15,
    name: 'RajTravelBox',
    description: 'Travel budgeting and trip planning utilities.',
    url: 'https://www.rajtravelbox.online/',
    icon: Plane,
    tone: 'grey',
  },
  {
    id: 16,
    name: 'RajClimateBox',
    description: 'Weather, climate, and environmental calculators.',
    url: 'https://www.rajclimatebox.online/',
    icon: CloudSun,
    tone: 'burgundy',
  },
  {
    id: 17,
    name: 'RajAgriBox',
    description: 'Agriculture calculations and farming helpers.',
    url: 'http://rajagribox.online/',
    icon: Leaf,
    tone: 'mustard',
  },
  {
    id: 18,
    name: 'RajInvestBox',
    description: 'Investment, compounding, and finance utilities.',
    url: 'http://rajinvestbox.online/',
    icon: TrendingUp,
    tone: 'grey',
  },
  {
    id: 19,
    name: 'RajTechBox',
    description: 'General technology tools and digital converters.',
    url: 'https://www.rajtechbox.online/',
    icon: Cpu,
    tone: 'burgundy',
  },
  {
    id: 20,
    name: 'RajFashionBox',
    description: 'Sizing charts, fabric, and wardrobe utilities.',
    url: 'https://rajfashionbox.online/',
    icon: Shirt,
    tone: 'mustard',
  },
  {
    id: 21,
    name: 'RajPropertyBox',
    description: 'Real estate, area, and property calculators.',
    url: 'https://www.rajpropertybox.online/',
    icon: Building2,
    tone: 'grey',
  },
  {
    id: 22,
    name: 'RajPetBox',
    description: 'Pet care schedules and everyday pet calculators.',
    url: 'https://rajpetbox.online/',
    icon: PawPrint,
    tone: 'burgundy',
  },
  {
    id: 23,
    name: 'RajPrintBox',
    description: 'Print layout, DPI, and paper sizing utilities.',
    url: 'http://rajprintbox.online/',
    icon: Printer,
    tone: 'mustard',
  },
  {
    id: 24,
    name: 'RajLanguageBox',
    description: 'Translation, grammar, guides, and language tools.',
    url: 'https://www.rajlanguagebox.online/',
    icon: Languages,
    tone: 'burgundy',
    isCurrent: true,
  },
  {
    id: 25,
    name: 'RajMathBox',
    description: 'Mathematics solvers, formulas, and converters.',
    url: 'https://www.rajmathbox.online/',
    icon: Calculator,
    tone: 'mustard',
  },
  {
    id: 26,
    name: 'RajParentBox',
    description: 'Parenting checklists and family planning helpers.',
    url: 'https://rajparentbox.online/',
    icon: HeartHandshake,
    tone: 'grey',
  },
];

function orbClass(tone: NetworkSite['tone']) {
  if (tone === 'burgundy') return 'orb-burgundy';
  if (tone === 'mustard') return 'orb-mustard';
  return 'orb-grey';
}

interface RajToolBoxNetworkSectionProps {
  compact?: boolean;
}

export function RajToolBoxNetworkSection({ compact = false }: RajToolBoxNetworkSectionProps) {
  return (
    <section
      id="rajtoolbox-network"
      aria-labelledby="rajtoolbox-network-heading"
      className={compact ? 'space-y-5' : 'max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14'}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            <Globe className="w-4 h-4" />
            <span>RajToolBox Network · 26 Platforms</span>
          </div>
          <h2
            id="rajtoolbox-network-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]"
          >
            Explore the RajToolBox Network
          </h2>
          <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] max-w-2xl">
            Discover specialized utility platforms across technology, education, finance, media, language, and everyday life built under the RajToolBox Network.
          </p>
        </div>

        <a
          href="https://www.rajtoolbox.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-full bg-white dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/15 text-xs sm:text-sm font-extrabold text-[#800F35] dark:text-[#F2C14E] hover:border-[#E5A900] shadow-sm whitespace-nowrap shrink-0 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Visit RajToolBox.com</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 mt-5">
        {NETWORK_SITES.map((site) => {
          const Icon = site.icon;
          const baseClasses = `group card-cream-3d rounded-2xl p-4 flex items-start gap-3.5 transition-all ${
            site.isCurrent
              ? 'ring-2 ring-[#E5A900]/70 border-[#E5A900]'
              : site.url
              ? 'hover:-translate-y-0.5 hover:border-[#E5A900]'
              : 'opacity-90'
          }`;

          const content = (
            <>
              <span
                className={`w-10 h-10 rounded-full ${orbClass(site.tone)} flex items-center justify-center shrink-0 mt-0.5`}
              >
                <Icon className="w-[18px] h-[18px] text-white" />
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[14px] font-extrabold text-[#252832] dark:text-[#FFF7E8] group-hover:text-[#800F35] dark:group-hover:text-[#F2C14E] truncate">
                    {site.name}
                  </h3>
                  {site.url && (
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#800F35] dark:text-[#F2C14E] shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  )}
                </div>
                <p className="text-xs leading-relaxed text-[#69717D] dark:text-[#C8BBC0]">
                  {site.description}
                </p>
                {site.isCurrent ? (
                  <span className="inline-block pt-0.5 text-[11px] font-extrabold text-[#800F35] dark:text-[#F2C14E]">
                    You are here
                  </span>
                ) : !site.url ? (
                  <span className="inline-block pt-0.5 text-[11px] font-semibold italic text-[#69717D] dark:text-[#B5A5AC]">
                    URL pending verification
                  </span>
                ) : null}
              </div>
            </>
          );

          if (!site.url) {
            return (
              <div key={site.id} className={baseClasses} aria-disabled="true">
                {content}
              </div>
            );
          }

          if (site.isCurrent) {
            return (
              <a key={site.id} href={site.url} className={baseClasses}>
                {content}
              </a>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className={baseClasses}
            >
              {content}
            </a>
          );
        })}
      </div>
    </section>
  );
}
