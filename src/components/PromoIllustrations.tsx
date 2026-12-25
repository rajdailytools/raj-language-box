export function LearnBooksVisual() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-32 sm:w-40 h-auto shrink-0 drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="promoGlobe" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF6D8" />
          <stop offset="60%" stopColor="#D6AF61" />
          <stop offset="100%" stopColor="#6D501D" />
        </radialGradient>
      </defs>
      {/* Mini globe behind books */}
      <circle cx="132" cy="54" r="32" fill="url(#promoGlobe)" stroke="#8B6314" strokeWidth="1.5" />
      <path d="M116 40 C124 34, 138 36, 142 46 C146 56, 134 62, 128 58 C122 54, 114 48, 116 40 Z" fill="#46505C" opacity="0.65" />
      <path d="M132 68 C142 64, 152 72, 146 80 C138 84, 128 76, 132 68 Z" fill="#46505C" opacity="0.6" />
      <rect x="129" y="85" width="6" height="14" rx="2" fill="#C9921A" />
      <ellipse cx="132" cy="100" rx="18" ry="5" fill="#9A6D0C" />
      {/* Stacked books */}
      <g transform="translate(10, 38) rotate(-5)">
        <rect width="102" height="20" rx="4" fill="#8C153B" />
        <rect x="88" y="3" width="11" height="14" rx="1.5" fill="#FFF7E8" />
        <text x="44" y="14" textAnchor="middle" fill="#FCE79A" fontWeight="800" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
          A-Z
        </text>
      </g>
      <g transform="translate(16, 56) rotate(2)">
        <rect width="106" height="20" rx="4" fill="#E5A900" />
        <rect x="92" y="3" width="11" height="14" rx="1.5" fill="#FFF7E8" />
      </g>
      <g transform="translate(8, 76) rotate(-1)">
        <rect width="112" height="21" rx="4" fill="#3D434D" />
        <rect x="96" y="3" width="12" height="15" rx="1.5" fill="#F2F0EE" />
      </g>
      {/* Open book foreground */}
      <g transform="translate(52, 82)">
        <path d="M0 16 Q26 2 52 14 L52 34 Q26 24 0 36 Z" fill="#FFFDF9" stroke="#D9CFD2" strokeWidth="1.2" />
        <path d="M104 16 Q78 2 52 14 L52 34 Q78 24 104 36 Z" fill="#FFF7E8" stroke="#D9CFD2" strokeWidth="1.2" />
        <line x1="12" y1="18" x2="40" y2="14" stroke="#B7A9AE" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="24" x2="36" y2="21" stroke="#B7A9AE" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="64" y1="14" x2="92" y2="18" stroke="#B7A9AE" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="68" y1="21" x2="92" y2="24" stroke="#B7A9AE" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function TranslateLaptopVisual() {
  return (
    <svg
      viewBox="0 0 185 120"
      className="w-32 sm:w-40 h-auto shrink-0 drop-shadow-[0_10px_18px_rgba(0,0,0,0.2)]"
      aria-hidden="true"
    >
      {/* Mini coffee cup */}
      <g transform="translate(136, 44)">
        <rect x="2" y="14" width="24" height="24" rx="5" fill="#FFFDF9" stroke="#D9CFD2" strokeWidth="1.2" />
        <path d="M26 19 C33 19, 33 32, 26 32" fill="none" stroke="#FFFDF9" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="14" cy="14" rx="11" ry="3.5" fill="#7D4E24" />
        <path d="M10 7 C8 2, 14 2, 12 -3" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 8 C16 3, 22 3, 20 -2" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Laptop body */}
      <g transform="translate(12, 18)">
        <rect x="14" y="0" width="118" height="72" rx="7" fill="#252832" stroke="#575D68" strokeWidth="1.5" />
        <rect x="21" y="7" width="104" height="58" rx="4" fill="#FFFDF9" />
        {/* A -> 文 icon inside screen */}
        <rect x="29" y="16" width="38" height="40" rx="6" fill="#800F35" />
        <text x="48" y="43" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="22" fontFamily="Plus Jakarta Sans, sans-serif">
          A
        </text>
        <path d="M70 30 H78 L75 26 M78 30 L75 34" fill="none" stroke="#E5A900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M78 42 H70 L73 38 M70 42 L73 46" fill="none" stroke="#800F35" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="81" y="16" width="36" height="40" rx="6" fill="#E8ECEF" stroke="#CFD4DC" strokeWidth="1" />
        <text x="99" y="43" textAnchor="middle" fill="#252832" fontWeight="900" fontSize="21" fontFamily="Plus Jakarta Sans, sans-serif">
          文
        </text>
        {/* Base */}
        <path d="M0 72 H146 L136 86 H10 Z" fill="#C9CFD6" stroke="#9AA1AA" strokeWidth="1" />
        <rect x="56" y="75" width="34" height="4" rx="2" fill="#8D95A0" />
      </g>
    </svg>
  );
}
