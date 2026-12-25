import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const NOTEPAD_TOOLS = [
  { name: 'Text Translator', path: '/tools/text-translator' },
  { name: 'Grammar Checker', path: '/tools/english-grammar-checker' },
  { name: 'Vocabulary Builder', path: '/tools/vocabulary-builder' },
  { name: 'Sentence Generator', path: '/tools/sentence-generator' },
  { name: 'Pronunciation Tools', path: '/tools/pronunciation-practice-tool' },
];

export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto min-h-[300px] sm:min-h-[340px] select-none flex items-end justify-center pt-6">
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-2 h-44 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,169,0,0.28),rgba(128,15,53,0.08)_55%,transparent_78%)]"
      />

      {/* Floor soft shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-0 h-5 rounded-full bg-[#570D28]/15 blur-md"
      />

      {/* Floating Multilingual Speech Bubbles */}
      <div className="absolute top-3 left-[4%] sm:left-[7%] z-20 animate-rlb-float">
        <div className="relative px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#A01D47] to-[#6B0B2C] text-white font-extrabold text-xs sm:text-sm shadow-[0_8px_18px_rgba(87,13,40,0.3)] border border-white/20">
          Hello!
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 right-4 w-3 h-3 bg-[#6B0B2C] rotate-45 rounded-[2px]"
          />
        </div>
      </div>

      <div className="absolute top-1 left-[30%] sm:left-[33%] z-20 animate-rlb-float-delay">
        <div className="relative px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#FFD24C] to-[#D99B00] text-[#44081E] font-extrabold text-xs sm:text-sm shadow-[0_8px_18px_rgba(165,112,0,0.28)] border border-white/40">
          नमस्ते!
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-4 w-3 h-3 bg-[#D99B00] rotate-45 rounded-[2px]"
          />
        </div>
      </div>

      <div className="absolute top-16 left-[1%] sm:left-[3%] z-20 animate-rlb-float-slow">
        <div className="relative px-3 py-1 rounded-full bg-gradient-to-b from-[#8A929D] to-[#565D68] text-white font-bold text-[11px] sm:text-xs shadow-[0_8px_16px_rgba(37,40,50,0.24)] border border-white/20">
          Bonjour!
          <span
            aria-hidden="true"
            className="absolute -bottom-1 right-4 w-2.5 h-2.5 bg-[#565D68] rotate-45 rounded-[2px]"
          />
        </div>
      </div>

      <div className="absolute top-[74px] left-[28%] sm:left-[31%] z-20 animate-rlb-float">
        <div className="relative px-3 py-1 rounded-full bg-gradient-to-b from-[#8B133A] to-[#570D28] text-[#FCE79A] font-extrabold text-[11px] sm:text-xs shadow-[0_8px_16px_rgba(87,13,40,0.28)] border border-white/15">
          ¡Hola!
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-4 w-2.5 h-2.5 bg-[#570D28] rotate-45 rounded-[2px]"
          />
        </div>
      </div>

      {/* Main 3D SVG Desk Scene (Globe + Stacked Books + Pencil Cup + Headphones + A文 Tile) */}
      <svg
        viewBox="0 0 420 265"
        className="w-[82%] max-w-[390px] h-auto relative z-10 -ml-14 sm:-ml-20 drop-shadow-[0_14px_24px_rgba(87,13,40,0.16)]"
        role="img"
        aria-label="Illustration of a world globe, stacked language books labeled English, Hindi, French, and Spanish, headphones, and translation tile"
      >
        <defs>
          <radialGradient id="globeGrad" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFF7DF" />
            <stop offset="45%" stopColor="#E9C77B" />
            <stop offset="85%" stopColor="#8F6A2B" />
            <stop offset="100%" stopColor="#5D4216" />
          </radialGradient>
          <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8DC8A" />
            <stop offset="50%" stopColor="#C9921A" />
            <stop offset="100%" stopColor="#7C5407" />
          </linearGradient>
          <linearGradient id="bookEng" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B82150" />
            <stop offset="100%" stopColor="#6D0A2B" />
          </linearGradient>
          <linearGradient id="bookHin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD25A" />
            <stop offset="100%" stopColor="#C98D00" />
          </linearGradient>
          <linearGradient id="bookFr" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8E95A0" />
            <stop offset="100%" stopColor="#4F5560" />
          </linearGradient>
          <linearGradient id="bookEs" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8C153B" />
            <stop offset="100%" stopColor="#4A071E" />
          </linearGradient>
          <radialGradient id="hpCup" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#B82353" />
            <stop offset="70%" stopColor="#6B0A2B" />
            <stop offset="100%" stopColor="#3B0417" />
          </radialGradient>
        </defs>

        {/* Brass Globe Stand & Sphere */}
        <g transform="translate(215, 22)">
          {/* Globe Stand Arc */}
          <path
            d="M78 14 A74 74 0 1 1 56 154"
            fill="none"
            stroke="url(#brassGrad)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="64" y="156" width="12" height="32" rx="3" fill="url(#brassGrad)" />
          <ellipse cx="70" cy="196" rx="44" ry="12" fill="url(#brassGrad)" />
          <ellipse cx="70" cy="193" rx="38" ry="8" fill="#E9C77B" />
          {/* Sphere */}
          <circle cx="62" cy="84" r="64" fill="url(#globeGrad)" stroke="#7C5407" strokeWidth="1.5" />
          {/* Stylized Continents */}
          <path
            d="M35 55 C45 45, 65 44, 72 56 C78 65, 67 74, 58 78 C50 81, 46 92, 54 98 C61 104, 52 122, 42 117 C33 112, 29 95, 34 80 C28 70, 29 60, 35 55 Z"
            fill="#4F5864"
            opacity="0.72"
          />
          <path
            d="M84 48 C96 46, 112 58, 114 75 C115 88, 102 92, 95 84 C88 76, 86 64, 78 58 Z"
            fill="#4F5864"
            opacity="0.68"
          />
          <path
            d="M77 95 C90 92, 106 101, 102 116 C97 128, 82 129, 77 118 Z"
            fill="#4F5864"
            opacity="0.62"
          />
          {/* Latitude & Longitude lines */}
          <ellipse cx="62" cy="84" rx="64" ry="20" fill="none" stroke="#570D28" strokeOpacity="0.22" strokeWidth="1" />
          <ellipse cx="62" cy="84" rx="28" ry="64" fill="none" stroke="#570D28" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="62" y1="20" x2="62" y2="148" stroke="#570D28" strokeOpacity="0.2" strokeWidth="1" />
          {/* Specular globe highlight */}
          <ellipse cx="42" cy="56" rx="18" ry="11" fill="#FFFFFF" opacity="0.32" transform="rotate(-24 42 56)" />
        </g>

        {/* Potted Plant & Pencil Holder (left) */}
        <g transform="translate(8, 132)">
          {/* Green leaves */}
          <path d="M26 52 C14 36, 10 20, 22 14 C32 22, 34 38, 26 52 Z" fill="#3D8A3B" />
          <path d="M28 52 C28 32, 38 14, 52 12 C50 28, 42 42, 28 52 Z" fill="#58A84C" />
          <path d="M25 54 C12 48, 4 38, 6 28 C18 32, 24 42, 25 54 Z" fill="#2F722D" />
          <path d="M30 54 C42 44, 56 38, 60 30 C48 30, 38 40, 30 54 Z" fill="#469641" />
          {/* White ceramic pot */}
          <path d="M10 52 H48 L43 108 H15 Z" fill="#F8F5F0" stroke="#DDD4D6" strokeWidth="1.5" />
          <rect x="8" y="48" width="42" height="8" rx="4" fill="#FFFFFF" stroke="#DDD4D6" strokeWidth="1.2" />
          {/* Pencils beside pot */}
          <g transform="translate(46, 36)">
            <rect x="8" y="8" width="6" height="44" rx="1" fill="#E5A900" transform="rotate(-14 8 8)" />
            <rect x="18" y="2" width="6" height="50" rx="1" fill="#800F35" transform="rotate(8 18 2)" />
            <rect x="26" y="12" width="5" height="40" rx="1" fill="#5A616C" transform="rotate(18 26 12)" />
            <path d="M2 40 H36 L32 76 H6 Z" fill="#ECE6DE" stroke="#D5C8C0" strokeWidth="1.3" />
          </g>
        </g>

        {/* Stacked 3D Books: English / Hindi / French / Spanish */}
        <g transform="translate(74, 132)">
          {/* Book 1: English */}
          <g transform="translate(14, 0) rotate(-3)">
            <rect width="166" height="28" rx="5" fill="url(#bookEng)" />
            <rect x="148" y="4" width="14" height="20" rx="2" fill="#FFF7E8" />
            <rect x="6" y="3" width="128" height="3" rx="1.5" fill="#FFFFFF" opacity="0.28" />
            <text x="72" y="19" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="13.5" fontFamily="Plus Jakarta Sans, sans-serif">
              English
            </text>
          </g>
          {/* Book 2: Hindi */}
          <g transform="translate(4, 28) rotate(1.5)">
            <rect width="178" height="29" rx="5" fill="url(#bookHin)" />
            <rect x="158" y="4" width="16" height="21" rx="2" fill="#FFF7E8" />
            <rect x="6" y="3" width="138" height="3" rx="1.5" fill="#FFFFFF" opacity="0.38" />
            <text x="78" y="19.5" textAnchor="middle" fill="#3F081D" fontWeight="800" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif">
              Hindi
            </text>
          </g>
          {/* Book 3: French */}
          <g transform="translate(10, 56) rotate(-1)">
            <rect width="174" height="29" rx="5" fill="url(#bookFr)" />
            <rect x="154" y="4" width="15" height="21" rx="2" fill="#F6F2EE" />
            <rect x="6" y="3" width="134" height="3" rx="1.5" fill="#FFFFFF" opacity="0.25" />
            <text x="76" y="19.5" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="13.5" fontFamily="Plus Jakarta Sans, sans-serif">
              French
            </text>
          </g>
          {/* Book 4: Spanish */}
          <g transform="translate(0, 84) rotate(0.5)">
            <rect width="192" height="31" rx="5" fill="url(#bookEs)" />
            <rect x="170" y="4" width="17" height="23" rx="2" fill="#FFF7E8" />
            <rect x="6" y="3" width="148" height="3" rx="1.5" fill="#FFFFFF" opacity="0.2" />
            <text x="84" y="21" textAnchor="middle" fill="#FCE79A" fontWeight="800" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif">
              Spanish
            </text>
          </g>
        </g>

        {/* Burgundy 3D Headphones resting on bottom right */}
        <g transform="translate(215, 165)">
          <path
            d="M22 48 C18 8, 92 2, 102 44"
            fill="none"
            stroke="#570D28"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M26 44 C24 14, 88 10, 96 42"
            fill="none"
            stroke="#800F35"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <ellipse cx="26" cy="58" rx="18" ry="26" transform="rotate(-12 26 58)" fill="url(#hpCup)" stroke="#3B0417" strokeWidth="2" />
          <ellipse cx="96" cy="55" rx="18" ry="26" transform="rotate(14 96 55)" fill="url(#hpCup)" stroke="#3B0417" strokeWidth="2" />
          <ellipse cx="22" cy="52" rx="6" ry="12" transform="rotate(-12 22 52)" fill="#FFFFFF" opacity="0.16" />
          <ellipse cx="92" cy="49" rx="6" ry="12" transform="rotate(14 92 49)" fill="#FFFFFF" opacity="0.16" />
        </g>

        {/* Floating A文 Translation Tile */}
        <g transform="translate(46, 212) rotate(-7)">
          <rect width="58" height="36" rx="7" fill="url(#bookEng)" stroke="#FCE79A" strokeOpacity="0.6" strokeWidth="1.5" />
          <text x="29" y="25" textAnchor="middle" fill="#FCE79A" fontWeight="900" fontSize="19" fontFamily="Plus Jakarta Sans, sans-serif">
            A文
          </text>
        </g>
      </svg>

      {/* Tilted Spiral Notepad Checklist Card (Right side, clickable tool links!) */}
      <div className="absolute right-0 sm:-right-1 bottom-4 sm:bottom-6 z-20 w-[166px] sm:w-[190px] rotate-[-4deg] hover:rotate-0 transition-transform duration-300">
        {/* Spiral rings */}
        <div className="flex justify-around px-3 -mb-2 relative z-10" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className="w-2.5 h-5 rounded-full bg-gradient-to-b from-[#FCE79A] via-[#D89A00] to-[#7A4E04] border border-black/15 shadow-sm"
            />
          ))}
        </div>
        <div className="rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#24131C] border border-[#E2D2D7] dark:border-white/15 shadow-[0_18px_36px_rgba(87,13,40,0.22)]">
          <div className="bg-gradient-to-r from-[#800F35] to-[#570D28] px-3.5 py-2.5 text-center">
            <p className="text-[12.5px] sm:text-[13.5px] font-extrabold text-white tracking-tight">
              Language Tools
            </p>
          </div>
          <ul className="p-2.5 sm:p-3 space-y-1.5 sm:space-y-2">
            {NOTEPAD_TOOLS.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="flex items-center gap-2 text-[11px] sm:text-[12px] font-bold text-[#252832] dark:text-[#FFF7E8] hover:text-[#800F35] dark:hover:text-[#F2C14E] transition-colors"
                >
                  <span className="w-4 h-4 rounded-[5px] bg-gradient-to-b from-[#F2C14E] to-[#C88D00] text-[#44081E] flex items-center justify-center shrink-0 shadow-sm">
                    <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                  </span>
                  <span className="truncate">{item.name}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/tools"
                className="flex items-center gap-2 text-[11px] sm:text-[12px] font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline"
              >
                <span className="w-4 h-4 rounded-[5px] bg-gradient-to-b from-[#800F35] to-[#570D28] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                </span>
                <span>And More...</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
