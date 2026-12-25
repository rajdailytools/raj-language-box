interface CountryFlagProps {
  code: string;
  className?: string;
}

export function CountryFlag({ code, className = 'w-11 h-7 rounded-md' }: CountryFlagProps) {
  const base = `overflow-hidden shadow-sm border border-black/10 shrink-0 ${className}`;
  switch (code.toUpperCase()) {
    case 'IN':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="2.7" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="18" cy="12" r="0.7" fill="#000080" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 3.7, 7.4, 11.1, 14.8, 18.5, 22.2].map((y, i) => (
            <rect key={i} y={y} width="36" height="1.85" fill="#B22234" />
          ))}
          <rect width="15" height="12.95" fill="#3C3B6E" />
          {[2.2, 5.2, 8.2, 11.2].map((x) =>
            [2.4, 6.4, 10.4].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );
    case 'UK':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0 L36 24 M36 0 L0 24" stroke="#FFFFFF" strokeWidth="4.8" />
          <path d="M0 0 L36 24 M36 0 L0 24" stroke="#C8102E" strokeWidth="2.2" />
          <path d="M18 0 V24 M0 12 H36" stroke="#FFFFFF" strokeWidth="6.4" />
          <path d="M18 0 V24 M0 12 H36" stroke="#C8102E" strokeWidth="3.6" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="9" height="24" fill="#D80621" />
          <rect x="9" width="18" height="24" fill="#FFFFFF" />
          <rect x="27" width="9" height="24" fill="#D80621" />
          <path
            d="M18 5.2 L19.2 8.2 L21.4 7.7 L20.4 10.4 L22.8 11 L21.2 13 L21.8 14.3 L18.6 14 L18.6 18.2 H17.4 V14 L14.2 14.3 L14.8 13 L13.2 11 L15.6 10.4 L14.6 7.7 L16.8 8.2 Z"
            fill="#D80621"
          />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <rect width="18" height="12" fill="#012169" />
          <path d="M0 0 L18 12 M18 0 L0 12" stroke="#FFFFFF" strokeWidth="2.6" />
          <path d="M0 0 L18 12 M18 0 L0 12" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M9 0 V12 M0 6 H18" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M9 0 V12 M0 6 H18" stroke="#C8102E" strokeWidth="2" />
          <circle cx="9" cy="18" r="2.2" fill="#FFFFFF" />
          <circle cx="27" cy="6" r="1.2" fill="#FFFFFF" />
          <circle cx="31" cy="10" r="1.1" fill="#FFFFFF" />
          <circle cx="23" cy="11" r="1.1" fill="#FFFFFF" />
          <circle cx="27" cy="18" r="1.3" fill="#FFFFFF" />
          <circle cx="29.5" cy="14" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="8" fill="#18181B" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="12" height="24" fill="#002395" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#ED2939" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect x="9" width="27" height="8" fill="#00732F" />
          <rect x="9" y="8" width="27" height="8" fill="#FFFFFF" />
          <rect x="9" y="16" width="27" height="8" fill="#111111" />
          <rect width="9" height="24" fill="#FF0000" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="12" fill="#EF3340" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <circle cx="9.2" cy="6" r="4" fill="#FFFFFF" />
          <circle cx="10.8" cy="6" r="3.6" fill="#EF3340" />
          <circle cx="11.2" cy="4" r="0.7" fill="#FFFFFF" />
          <circle cx="13" cy="5.5" r="0.7" fill="#FFFFFF" />
          <circle cx="12.2" cy="7.8" r="0.7" fill="#FFFFFF" />
          <circle cx="10" cy="7.8" r="0.7" fill="#FFFFFF" />
          <circle cx="9.4" cy="5.5" r="0.7" fill="#FFFFFF" />
        </svg>
      );
    case 'JP':
    default:
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6" fill="#BC002D" />
        </svg>
      );
  }
}
