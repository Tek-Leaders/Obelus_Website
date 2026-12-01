import { AiGuardLogo } from './ObelusIcons';

/**
 * "Launching soon" artwork for the AI Guard hero slide (owner request
 * 2026-11-19): a glossy 3D rocket lifting off, the AI Guard wave shield in
 * its window, flame and launch smoke, soft frosted tiles behind. Same light
 * 3D style as the service logos. Drawn in SVG, 600 x 520 box.
 */
export default function LaunchArt({ className = '', title }) {
  return (
    <svg className={className} style={{ overflow: 'visible' }} viewBox="0 0 600 520" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="la-tile-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a58cf5" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#c9b8fa" stopOpacity="0.6" />
          <stop offset="1" stopColor="#efe9fd" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="la-tile-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f9cf6" stopOpacity="0.8" />
          <stop offset="0.55" stopColor="#a9c8fb" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e4eefd" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="la-sheen" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id="la-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#eeeafd" />
          <stop offset="1" stopColor="#b9aef0" />
        </linearGradient>
        <linearGradient id="la-nose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7d9bff" />
          <stop offset="1" stopColor="#3a3fc8" />
        </linearGradient>
        <linearGradient id="la-fin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f74f6" />
          <stop offset="1" stopColor="#4b22c8" />
        </linearGradient>
        <linearGradient id="la-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fa8ff" />
          <stop offset="1" stopColor="#2f3fb8" />
        </linearGradient>
        <radialGradient id="la-glass" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9e6ff" />
        </radialGradient>
        <linearGradient id="la-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6c2" />
          <stop offset="0.35" stopColor="#ffc53d" />
          <stop offset="0.75" stopColor="#ff7a2e" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="la-smoke" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ddd5f6" />
        </radialGradient>
        <filter id="la-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#2a1a7a" floodOpacity="0.22" />
        </filter>
        <filter id="la-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id="la-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#4a3a9a" floodOpacity="0.18" />
        </filter>
        <clipPath id="la-window">
          <circle cx="0" cy="-48" r="27" />
        </clipPath>
      </defs>

      {/* soft frosted tiles behind, like the first slide */}
      <g transform="skewX(-11)">
        <rect x="150" y="40" width="230" height="290" rx="40" fill="url(#la-tile-a)" />
        <rect x="150" y="40" width="230" height="290" rx="40" fill="url(#la-sheen)" />
        <rect x="370" y="190" width="190" height="240" rx="40" fill="url(#la-tile-b)" style={{ mixBlendMode: 'multiply' }} />
      </g>

      {/* sparkles */}
      <g fill="#ffffff" opacity="0.95">
        <path d="M120 120 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" />
        <path d="M500 90 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" />
        <path d="M470 330 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" />
      </g>
      <g fill="#8f74f6" opacity="0.5">
        <circle cx="90" cy="250" r="4" />
        <circle cx="530" cy="200" r="3" />
        <circle cx="200" cy="40" r="3" />
      </g>

      {/* the rocket, tilted up and to the right */}
      <g transform="translate(300 250) rotate(28)">
        {/* flame */}
        <path d="M-24 92 C-30 140 -12 190 0 236 C12 190 30 140 24 92 Z" fill="#ffb21e" filter="url(#la-glow)" opacity="0.8" />
        <path d="M-21 92 C-26 136 -10 180 0 222 C10 180 26 136 21 92 Z" fill="url(#la-flame)" />
        <path d="M-10 92 C-12 116 -4 140 0 162 C4 140 12 116 10 92 Z" fill="#fffbe6" />

        <g filter="url(#la-shadow)">
          {/* side fins (back) */}
          <path d="M-46 30 C-78 46 -90 80 -86 112 L-44 86 Z" fill="#3a1a9e" transform="translate(0 4)" />
          <path d="M-46 30 C-78 46 -90 80 -86 112 L-44 86 Z" fill="url(#la-fin)" />
          <path d="M46 30 C78 46 90 80 86 112 L44 86 Z" fill="#3a1a9e" transform="translate(0 4)" />
          <path d="M46 30 C78 46 90 80 86 112 L44 86 Z" fill="url(#la-fin)" />

          {/* body */}
          <path d="M0 -168 C46 -128 58 -50 52 60 L48 92 H-48 L-52 60 C-58 -50 -46 -128 0 -168 Z" fill="url(#la-body)" />
          {/* nose cone */}
          <path d="M0 -168 C26 -146 40 -116 46 -92 C16 -100 -16 -100 -46 -92 C-40 -116 -26 -146 0 -168 Z" fill="url(#la-nose)" />
          <path d="M-14 -150 C-20 -136 -26 -120 -28 -108" stroke="#fff" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* body highlight */}
          <path d="M-30 -80 C-36 -30 -36 20 -32 70" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.7" />
          {/* band */}
          <path d="M-52 40 C-20 48 20 48 52 40 L50 62 C20 70 -20 70 -50 62 Z" fill="url(#la-nose)" />

          {/* window with the AI Guard shield */}
          <circle cx="0" cy="-48" r="35" fill="url(#la-ring)" />
          <circle cx="0" cy="-48" r="27" fill="url(#la-glass)" />
          <g clipPath="url(#la-window)">
            <g transform="translate(0 -47) scale(0.36)">
              <AiGuardLogo p="launch-aig" />
            </g>
          </g>
          <ellipse cx="-10" cy="-62" rx="9" ry="5" fill="#fff" opacity="0.75" />

          {/* centre fin */}
          <path d="M-7 50 H7 L9 118 C4 124 -4 124 -9 118 Z" fill="url(#la-fin)" />
          {/* nozzle */}
          <path d="M-30 92 H30 L24 106 H-24 Z" fill="#2f2a7a" />
        </g>
      </g>

      {/* launch smoke */}
      <g filter="url(#la-soft)">
        <circle cx="130" cy="478" r="40" fill="url(#la-smoke)" />
        <circle cx="185" cy="462" r="48" fill="url(#la-smoke)" />
        <circle cx="245" cy="484" r="36" fill="url(#la-smoke)" />
        <circle cx="85" cy="498" r="28" fill="url(#la-smoke)" />
        <circle cx="290" cy="500" r="24" fill="url(#la-smoke)" />
        <circle cx="160" cy="506" r="32" fill="url(#la-smoke)" />
      </g>
    </svg>
  );
}
