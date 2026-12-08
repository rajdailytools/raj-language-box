interface BrandLogoProps {
  size?: 'sm' | 'md';
  inverted?: boolean;
}

export function BrandLogo({ size = 'md', inverted = false }: BrandLogoProps) {
  const iconDim = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textClass = size === 'sm' ? 'text-lg' : 'text-[19px]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rlbGrad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#102A43" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="40" height="40" rx="11" fill="url(#rlbGrad)" />
        {/* Speech bubble silhouette */}
        <path
          d="M10 15.5C10 12.7386 12.2386 10.5 15 10.5H29C31.7614 10.5 34 12.7386 34 15.5V25.5C34 28.2614 31.7614 30.5 29 30.5H20.5L13.5 35V30.5H15C12.2386 30.5 10 28.2614 10 25.5V15.5Z"
          fill="#FFFFFF"
          fillOpacity="0.14"
          stroke="#F0FDFA"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Globe meridian & language line */}
        <circle cx="22" cy="20.5" r="6.25" stroke="#F0FDFA" strokeWidth="1.6" />
        <ellipse cx="22" cy="20.5" rx="2.8" ry="6.25" stroke="#14B8A6" strokeWidth="1.4" />
        <line x1="15.8" y1="20.5" x2="28.2" y2="20.5" stroke="#F0FDFA" strokeWidth="1.4" />
        {/* Coral focal accent node */}
        <circle cx="33.5" cy="11.5" r="3.5" fill="#FF7A70" stroke="#102A43" strokeWidth="1.2" />
      </svg>

      <span
        className={`${textClass} font-extrabold tracking-tight leading-none ${
          inverted ? 'text-white' : 'text-[#102A43] dark:text-white'
        }`}
      >
        Raj<span className="text-[#0D9488] dark:text-[#14B8A6]">Language</span>Box
      </span>
    </span>
  );
}
