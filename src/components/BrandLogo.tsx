import { Link } from 'react-router-dom';

interface BrandLogoProps {
  compact?: boolean;
  onDark?: boolean;
  linkToHome?: boolean;
  centered?: boolean;
}

export function BrandLogo({
  compact = false,
  onDark = false,
  linkToHome = true,
  centered = false,
}: BrandLogoProps) {
  const inner = (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 min-w-0 ${centered ? 'justify-center' : ''}`}>
      {/* 3D Open-Book Brand Mark */}
      <svg
        viewBox="0 0 64 48"
        className={`${compact ? 'w-9 h-7' : 'w-11 h-8 sm:w-12 sm:h-9'} shrink-0 drop-shadow-[0_3px_6px_rgba(87,13,40,0.22)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rlbCoverLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9D1C47" />
            <stop offset="100%" stopColor="#570D28" />
          </linearGradient>
          <linearGradient id="rlbCoverRight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD14D" />
            <stop offset="100%" stopColor="#C98D00" />
          </linearGradient>
        </defs>
        {/* Outer burgundy left cover & mustard right cover */}
        <path
          d="M4 10 Q18 4 32 13 L32 42 Q18 35 4 40 Z"
          fill="url(#rlbCoverLeft)"
        />
        <path
          d="M60 10 Q46 4 32 13 L32 42 Q46 35 60 40 Z"
          fill="url(#rlbCoverRight)"
        />
        {/* Crisp cream pages */}
        <path
          d="M8 7 Q20 2 32 11 L32 37 Q20 30 8 35 Z"
          fill="#FFFDF9"
          stroke="#E7DDE0"
          strokeWidth="0.9"
        />
        <path
          d="M56 7 Q44 2 32 11 L32 37 Q44 30 56 35 Z"
          fill="#FFF7E8"
          stroke="#E7DDE0"
          strokeWidth="0.9"
        />
        {/* Page text accent lines */}
        <line x1="13" y1="15" x2="26" y2="17" stroke="#800F35" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="13" y1="21" x2="26" y2="23" stroke="#800F35" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="13" y1="27" x2="22" y2="28" stroke="#800F35" strokeOpacity="0.25" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="38" y1="17" x2="51" y2="15" stroke="#C98D00" strokeOpacity="0.6" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="38" y1="23" x2="51" y2="21" stroke="#C98D00" strokeOpacity="0.42" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="42" y1="28" x2="51" y2="27" stroke="#C98D00" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" />
        {/* Center spine accent */}
        <path d="M32 11 V42" stroke="#570D28" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      </svg>

      {/* Wordmark + Subtitle */}
      <span className="flex flex-col leading-none min-w-0">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-[17px]' : 'text-[18px] sm:text-[23px] md:text-[26px]'
          } truncate`}
        >
          <span className={onDark ? 'text-[#FFF7E8]' : 'text-[#570D28] dark:text-[#FFF7E8]'}>
            Raj
          </span>
          <span className={onDark ? 'text-[#FFFDF9]' : 'text-[#800F35] dark:text-[#F8DCE4]'}>
            Language
          </span>
          <span className="text-[#E5A900] dark:text-[#F2C14E]">Box</span>
        </span>
        {!compact && (
          <span
            className={`hidden sm:flex items-center gap-1.5 mt-1 text-[8.5px] md:text-[9.5px] font-extrabold tracking-[0.08em] uppercase ${
              onDark ? 'text-[#FCE79A]/85' : 'text-[#570D28]/80 dark:text-[#FCE79A]/80'
            }`}
          >
            <span className="w-4 h-[1.5px] bg-[#E5A900] rounded-full" aria-hidden="true" />
            <span>All-in-One Language Learning &amp; Tools Platform</span>
            <span className="w-4 h-[1.5px] bg-[#E5A900] rounded-full" aria-hidden="true" />
          </span>
        )}
      </span>
    </span>
  );

  if (!linkToHome) return inner;
  return (
    <Link
      to="/"
      className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A900] rounded-xl min-w-0"
      aria-label="RajLanguageBox Home"
    >
      {inner}
    </Link>
  );
}
