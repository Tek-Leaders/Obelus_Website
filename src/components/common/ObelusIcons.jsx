/**
 * OBELUS service logos (owner request 2026-11-19). Each logo is drawn from
 * what the service does, not from any other vendor's icon set, and all
 * share one light 3D style: a darker edge underneath for thickness, a
 * light to deep gradient on the face, a top highlight and a soft shadow.
 * Each logo draws in a 100 x 100 box centred on 0,0; gradient ids are
 * prefixed per instance (prop p) so a logo can appear more than once.
 */

function G({ id, a, b, x1 = 0, y1 = 0, x2 = 0, y2 = 1 }) {
  return (
    <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  );
}

function Shadow({ p, color }) {
  return (
    <filter id={`${p}-sh`} x="-40%" y="-40%" width="180%" height="190%">
      <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor={color} floodOpacity="0.32" />
    </filter>
  );
}

/* ---------- SIEM: log database with a magnifying glass ---------- */
export function SiemLogo({ p = 'siem' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#0b2a7a" />
        <G id={`${p}-body`} a="#4f9df7" b="#1d4fd0" x2="1" y2="0" />
        <G id={`${p}-top`} a="#c4ecff" b="#6cbaf8" />
        <G id={`${p}-lens`} a="#ffffff" b="#d6ecff" />
      </defs>
      {/* cylinder */}
      <path d="M-36 -30 V26 A36 12 0 0 0 36 26 V-30 Z" fill="#163c9e" transform="translate(0 4)" />
      <path d="M-36 -30 V26 A36 12 0 0 0 36 26 V-30 Z" fill={`url(#${p}-body)`} />
      <g fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2.5">
        <path d="M-36 -10 A36 12 0 0 0 36 -10" />
        <path d="M-36 8 A36 12 0 0 0 36 8" />
      </g>
      <ellipse cx="0" cy="-30" rx="36" ry="12" fill={`url(#${p}-top)`} />
      <ellipse cx="-8" cy="-32" rx="16" ry="4" fill="#fff" opacity="0.6" />
      {/* magnifier */}
      <line x1="34" y1="32" x2="48" y2="46" stroke="#0f2a78" strokeWidth="11" strokeLinecap="round" />
      <circle cx="22" cy="18" r="19" fill={`url(#${p}-lens)`} fillOpacity="0.75" stroke="#173fae" strokeWidth="6" />
      <path d="M10 12 A13 13 0 0 1 20 5" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

/* ---------- UEBA: a user inside scan brackets ---------- */
export function UebaLogo({ p = 'ueba' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#0a5a6e" />
        <G id={`${p}-u`} a="#7fe3f6" b="#1590c8" x2="1" />
        <G id={`${p}-br`} a="#22c7e8" b="#0f6fb0" x2="1" />
        <filter id={`${p}-glow`} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      <g fill="none" stroke={`url(#${p}-br)`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-44 -24 V-44 H-24" />
        <path d="M24 -44 H44 V-24" />
        <path d="M44 24 V44 H24" />
        <path d="M-24 44 H-44 V24" />
      </g>
      <circle cx="0" cy="-12" r="15" fill="#0e6a9c" transform="translate(0 3)" />
      <circle cx="0" cy="-12" r="15" fill={`url(#${p}-u)`} />
      <path d="M-27 34 C-27 14 -14 6 0 6 C14 6 27 14 27 34 Z" fill="#0e6a9c" transform="translate(0 3)" />
      <path d="M-27 34 C-27 14 -14 6 0 6 C14 6 27 14 27 34 Z" fill={`url(#${p}-u)`} />
      <ellipse cx="-5" cy="-18" rx="6" ry="3.5" fill="#fff" opacity="0.6" />
      <line x1="-38" y1="2" x2="38" y2="2" stroke="#7ff6ff" strokeWidth="5" filter={`url(#${p}-glow)`} />
      <line x1="-38" y1="2" x2="38" y2="2" stroke="#fff" strokeWidth="2" />
    </g>
  );
}

/* ---------- AI Guard: the wave shield ---------- */
const SHIELD =
  'M0 -108 C30 -96 62 -88 96 -86 C103 -86 108 -81 108 -74 V2 C108 58 64 96 6 118 C2 119 -2 119 -6 118 C-64 96 -108 58 -108 2 V-74 C-108 -81 -103 -86 -96 -86 C-62 -88 -30 -96 0 -108 Z';
const WAVE_MID = 'M8 -130 C78 -40 -46 40 -2 140 L140 140 L140 -130 Z';
const WAVE_DEEP = 'M58 -130 C128 -40 44 50 30 140 L140 140 L140 -130 Z';

export function AiGuardLogo({ p = 'aig' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#13206e" />
        <clipPath id={`${p}-clip`}>
          <path d={SHIELD} />
        </clipPath>
        <G id={`${p}-l`} a="#a6e6f4" b="#5fc6e8" x2="1" />
        <G id={`${p}-m`} a="#5f9ff4" b="#3a6fe3" />
        <G id={`${p}-dd`} a="#3a4fcf" b="#1f2a92" />
        <filter id={`${p}-edge`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g transform="translate(0 2) scale(0.42)">
        <path d={SHIELD} fill="#1b2a7a" transform="translate(0 10)" />
        <g clipPath={`url(#${p}-clip)`}>
          <rect x="-140" y="-130" width="280" height="270" fill={`url(#${p}-l)`} />
          <path d={WAVE_MID} fill="#16306e" opacity="0.28" transform="translate(-7 0)" filter={`url(#${p}-edge)`} />
          <path d={WAVE_MID} fill={`url(#${p}-m)`} />
          <path d={WAVE_DEEP} fill="#0f1a5c" opacity="0.3" transform="translate(-7 0)" filter={`url(#${p}-edge)`} />
          <path d={WAVE_DEEP} fill={`url(#${p}-dd)`} />
        </g>
      </g>
    </g>
  );
}

/* ---------- Compliance and audit reports: certification seal ---------- */
const sealBumps = Array.from({ length: 14 }, (_, i) => (i * 2 * Math.PI) / 14);
export function ComplianceLogo({ p = 'comp' }) {
  const seal = (fill, dy = 0) => (
    <g fill={fill} transform={`translate(0 ${dy})`}>
      <circle cx="0" cy="-8" r="31" />
      {sealBumps.map((a) => (
        <circle key={a} cx={Math.cos(a) * 31} cy={-8 + Math.sin(a) * 31} r="8" />
      ))}
    </g>
  );
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#3a1696" />
        <G id={`${p}-s`} a="#b597ff" b="#5a2fd6" x2="1" />
        <G id={`${p}-in`} a="#8c63f4" b="#4b22c8" />
        <G id={`${p}-rb`} a="#7a52ee" b="#3c1aa6" />
      </defs>
      <path d="M-20 14 L-28 50 L-16 43 L-8 52 L-2 18 Z" fill={`url(#${p}-rb)`} />
      <path d="M20 14 L28 50 L16 43 L8 52 L2 18 Z" fill={`url(#${p}-rb)`} />
      {seal('#3a1a9e', 4)}
      {seal(`url(#${p}-s)`)}
      <circle cx="0" cy="-8" r="24" fill={`url(#${p}-in)`} />
      <circle cx="0" cy="-8" r="24" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
      <polyline points="-11,-8 -3,1 13,-16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="-14" cy="-32" rx="10" ry="4" fill="#fff" opacity="0.45" />
    </g>
  );
}

/* ---------- Threat intelligence: radar with a sweep and a blip ---------- */
export function ThreatLogo({ p = 'threat' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#8a2208" />
        <G id={`${p}-d`} a="#ff9a5c" b="#d63b14" x2="1" />
        <radialGradient id={`${p}-sw`} cx="0" cy="1" r="1.1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd9b8" stopOpacity="0.15" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" r="44" fill="#9e2a0a" transform="translate(0 5)" />
      <circle cx="0" cy="0" r="44" fill={`url(#${p}-d)`} />
      <g fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2.5">
        <circle r="30" />
        <circle r="16" />
        <line x1="-44" y1="0" x2="44" y2="0" />
        <line x1="0" y1="-44" x2="0" y2="44" />
      </g>
      <path d="M0 0 L0 -44 A44 44 0 0 1 38 -22 Z" fill={`url(#${p}-sw)`} />
      <circle cx="22" cy="18" r="9" fill="#fff" opacity="0.35" />
      <circle cx="22" cy="18" r="5" fill="#fff" />
      <circle cx="0" cy="0" r="4" fill="#fff" />
      <ellipse cx="-16" cy="-30" rx="12" ry="4.5" fill="#fff" opacity="0.4" />
    </g>
  );
}

/* ---------- SOAR: gears with a lightning bolt (automated response) ---------- */
function Gear({ r, teeth, tw, th, fill }) {
  const step = 360 / teeth;
  return (
    <g fill={fill}>
      {Array.from({ length: teeth }, (_, i) => (
        <rect key={i} x={-tw / 2} y={-r - th + 3} width={tw} height={th} rx="3" transform={`rotate(${i * step})`} />
      ))}
      <circle r={r} />
    </g>
  );
}

export function SoarLogo({ p = 'soar' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#0c4a1e" />
        <G id={`${p}-g`} a="#8fe58d" b="#22913e" x2="1" />
        <G id={`${p}-s`} a="#c9f5b9" b="#5fc95a" x2="1" />
        <G id={`${p}-in`} a="#2fae4a" b="#0f5c24" />
      </defs>
      <g transform="translate(30 30)">
        <g transform="translate(0 4)">
          <Gear r={13} teeth={6} tw={9} th={9} fill="#2a7a35" />
        </g>
        <Gear r={13} teeth={6} tw={9} th={9} fill={`url(#${p}-s)`} />
        <circle r="5" fill="#2a7a35" />
      </g>
      <g transform="translate(-8 -8)">
        <g transform="translate(0 5)">
          <Gear r={30} teeth={8} tw={15} th={14} fill="#135e27" />
        </g>
        <Gear r={30} teeth={8} tw={15} th={14} fill={`url(#${p}-g)`} />
        <circle r="20" fill={`url(#${p}-in)`} />
        <path d="M3 -15 L-10 3 H-1 L-5 16 L9 -3 H0 Z" fill="#fff" />
        <ellipse cx="-12" cy="-26" rx="10" ry="4" fill="#fff" opacity="0.45" />
      </g>
    </g>
  );
}

/* ---------- Graph investigation: the node tree (first version), in 3D ---------- */
const treeNodes = [
  [0, -78],
  [-62, -2],
  [62, -2],
  [-112, 72],
  [-28, 72],
  [112, 72],
];
export function GraphLogo({ p = 'graph' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#3a1590" />
        <radialGradient id={`${p}-pearl`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#d9ccfb" />
          <stop offset="1" stopColor="#9a7ff0" />
        </radialGradient>
      </defs>
      <g transform="scale(0.36)">
        <g stroke="#4b22c8" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 -78 V-48 H-34 Q-62 -48 -62 -22" />
          <path d="M0 -48 H34 Q62 -48 62 -22" />
          <path d="M-62 -2 L-112 72" />
          <path d="M-62 -2 L-28 72" />
          <path d="M62 -2 L112 72" />
        </g>
        {treeNodes.map(([nx, ny]) => (
          <g key={`${nx}${ny}`}>
            <circle cx={nx} cy={ny + 7} r="29" fill="#2e1290" />
            <circle cx={nx} cy={ny} r="29" fill="#4b22c8" />
            <circle cx={nx} cy={ny} r="21" fill={`url(#${p}-pearl)`} />
            <ellipse cx={nx - 6} cy={ny - 8} rx="8" ry="4.5" fill="#fff" opacity="0.85" />
          </g>
        ))}
      </g>
    </g>
  );
}

/* ---------- Asset management: server stack with status lights ---------- */
export function AssetsLogo({ p = 'assets' }) {
  const slabs = [-40, -12, 16];
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#141c6e" />
        <G id={`${p}-f`} a="#8fa8ff" b="#3a4fd0" />
      </defs>
      {slabs
        .slice()
        .reverse()
        .map((y) => (
          <g key={y}>
            <rect x="-40" y={y + 5} width="80" height="24" rx="8" fill="#1c2584" />
            <rect x="-40" y={y} width="80" height="24" rx="8" fill={`url(#${p}-f)`} />
            <rect x="-34" y={y + 3} width="60" height="4" rx="2" fill="#fff" opacity="0.35" />
            <rect x="-30" y={y + 12} width="26" height="4" rx="2" fill="#fff" opacity="0.5" />
            <circle cx="22" cy={y + 13} r="4" fill="#5af08a" />
            <circle cx="32" cy={y + 13} r="4" fill="#fff" opacity="0.9" />
          </g>
        ))}
    </g>
  );
}


/* ---------- AI Guard core features: Check, Act, Prove ---------- */

// Check: a magnifying glass with an eye in the lens (discover and inspect)
export function CheckLogo({ p = 'check' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#0b2a7a" />
        <G id={`${p}-ring`} a="#7cc8ff" b="#1f5fe0" x2="1" />
        <radialGradient id={`${p}-lens`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cfe6ff" />
        </radialGradient>
        <G id={`${p}-iris`} a="#5aa9ff" b="#1747c8" x2="1" />
      </defs>
      <line x1="22" y1="22" x2="44" y2="44" stroke="#0f2a78" strokeWidth="15" strokeLinecap="round" transform="translate(0 4)" />
      <line x1="22" y1="22" x2="44" y2="44" stroke="#173fae" strokeWidth="15" strokeLinecap="round" />
      <line x1="26" y1="26" x2="40" y2="40" stroke="#5f8ff0" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <circle cx="-6" cy="-6" r="36" fill="#163c9e" transform="translate(0 4)" />
      <circle cx="-6" cy="-6" r="36" fill={`url(#${p}-ring)`} />
      <circle cx="-6" cy="-6" r="26" fill={`url(#${p}-lens)`} />
      <path d="M-26 -6 C-18 -18 6 -18 14 -6 C6 6 -18 6 -26 -6 Z" fill="#fff" stroke="#1f5fe0" strokeWidth="3" />
      <circle cx="-6" cy="-6" r="7.5" fill={`url(#${p}-iris)`} />
      <circle cx="-8.5" cy="-8.5" r="2.5" fill="#fff" />
      <path d="M-24 -20 A24 24 0 0 1 -12 -30" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

// Act: an enforcement octagon with a lightning bolt (enforce and contain)
const OCT = 'M-17 -42 H17 L42 -17 V17 L17 42 H-17 L-42 17 V-17 Z';
export function ActLogo({ p = 'act' }) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#8a2208" />
        <G id={`${p}-o`} a="#ffa36b" b="#d63b14" x2="1" />
        <G id={`${p}-in`} a="#ff7a3d" b="#b8300c" />
      </defs>
      <path d={OCT} fill="#9e2a0a" transform="translate(0 5)" />
      <path d={OCT} fill={`url(#${p}-o)`} />
      <path d={OCT} fill={`url(#${p}-in)`} transform="scale(0.74)" />
      <path d={OCT} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" transform="scale(0.74)" />
      <path d="M5 -24 L-14 4 H-1 L-6 26 L14 -4 H1 Z" fill="#fff" />
      <path d="M-16 -36 H14" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
    </g>
  );
}

// Prove: an audit page with a check seal (audit and comply)
const proveBumps = Array.from({ length: 12 }, (_, i) => (i * 2 * Math.PI) / 12);
export function ProveLogo({ p = 'prove' }) {
  const seal = (fill, dy = 0) => (
    <g fill={fill} transform={`translate(22 22) translate(0 ${dy})`}>
      <circle r="17" />
      {proveBumps.map((a) => (
        <circle key={a} cx={Math.cos(a) * 17} cy={Math.sin(a) * 17} r="5" />
      ))}
    </g>
  );
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#0c4a1e" />
        <G id={`${p}-page`} a="#ffffff" b="#dff3e0" />
        <G id={`${p}-s`} a="#7fdc7c" b="#1f8a3a" x2="1" />
      </defs>
      <path d="M-30 -44 H14 L32 -26 V38 Q32 44 26 44 H-30 Q-36 44 -36 38 V-38 Q-36 -44 -30 -44 Z" fill="#b9d9bd" transform="translate(0 4)" />
      <path d="M-30 -44 H14 L32 -26 V38 Q32 44 26 44 H-30 Q-36 44 -36 38 V-38 Q-36 -44 -30 -44 Z" fill={`url(#${p}-page)`} />
      <path d="M14 -44 V-30 Q14 -26 18 -26 H32 Z" fill="#a6dca9" />
      <g stroke="#9ccf9f" strokeWidth="4.5" strokeLinecap="round">
        <line x1="-24" y1="-24" x2="4" y2="-24" />
        <line x1="-24" y1="-11" x2="20" y2="-11" />
        <line x1="-24" y1="2" x2="14" y2="2" />
        <line x1="-24" y1="15" x2="0" y2="15" />
      </g>
      {seal('#146b2c', 4)}
      {seal(`url(#${p}-s)`)}
      <polyline points="14,22 20,28 31,16" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* ---------- AI Guard data protection: padlock over masked characters ---------- */
export function DataLogo({ p = 'data' }) {
  const body = 'M-30 -6 Q-30 -12 -24 -12 H24 Q30 -12 30 -6 V34 Q30 40 24 40 H-24 Q-30 40 -30 34 Z';
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#5a3a0c" />
        <G id={`${p}-body`} a="#ffd36b" b="#e8930c" x2="1" />
        <G id={`${p}-shackle`} a="#eef2f8" b="#9aa6b8" />
      </defs>
      {/* shackle */}
      <path d="M-18 -12 V-24 Q-18 -42 0 -42 Q18 -42 18 -24 V-12" fill="none" stroke="#7d8798" strokeWidth="11" transform="translate(0 3)" />
      <path d="M-18 -12 V-24 Q-18 -42 0 -42 Q18 -42 18 -24 V-12" fill="none" stroke={`url(#${p}-shackle)`} strokeWidth="9" />
      {/* body */}
      <path d={body} fill="#b56a06" transform="translate(0 4)" />
      <path d={body} fill={`url(#${p}-body)`} />
      <path d="M-24 -10 H24 Q28 -10 28 -6 V2 H-28 V-6 Q-28 -10 -24 -10 Z" fill="#fff" opacity="0.28" />
      {/* masked characters * * * */}
      <g fill="#fff">
        {[-15, 0, 15].map((x) => (
          <g key={x} transform={`translate(${x} 16)`}>
            <rect x="-1.6" y="-7" width="3.2" height="14" rx="1.6" />
            <rect x="-1.6" y="-7" width="3.2" height="14" rx="1.6" transform="rotate(60)" />
            <rect x="-1.6" y="-7" width="3.2" height="14" rx="1.6" transform="rotate(-60)" />
          </g>
        ))}
      </g>
    </g>
  );
}

/* ---------- AI Guard agent control: an AI agent (robot head) ---------- */
export function AgentLogo({ p = 'agent' }) {
  const head = 'M-30 -16 Q-30 -26 -20 -26 H20 Q30 -26 30 -16 V20 Q30 30 20 30 H-20 Q-30 30 -30 20 Z';
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#0b2a6b" />
        <G id={`${p}-head`} a="#7fdcff" b="#3d6fe0" x2="1" />
        <G id={`${p}-face`} a="#0e2a5c" b="#16397a" />
      </defs>
      {/* antenna */}
      <line x1="0" y1="-26" x2="0" y2="-38" stroke="#3d6fe0" strokeWidth="4" strokeLinecap="round" />
      <circle cx="0" cy="-41" r="5" fill="#ffb547" />
      {/* ears */}
      <rect x="-38" y="-6" width="9" height="18" rx="4" fill="#2d58c4" />
      <rect x="29" y="-6" width="9" height="18" rx="4" fill="#2d58c4" />
      {/* head */}
      <path d={head} fill="#1f45a8" transform="translate(0 4)" />
      <path d={head} fill={`url(#${p}-head)`} />
      <path d="M-20 -24 H20 Q28 -24 28 -16 V-8 H-28 V-16 Q-28 -24 -20 -24 Z" fill="#fff" opacity="0.25" />
      {/* visor with eyes */}
      <rect x="-22" y="-10" width="44" height="26" rx="10" fill={`url(#${p}-face)`} />
      <circle cx="-9" cy="3" r="5" fill="#7fe3ff" />
      <circle cx="9" cy="3" r="5" fill="#7fe3ff" />
      <path d="M-8 22 H8" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/* ---------- AI Guard central gateway: every AI path flows into one governed AI chip ---------- */
export function GatewayLogo({ p = 'gw' }) {
  const chip = 'M-14 -30 H26 Q34 -30 34 -22 V18 Q34 26 26 26 H-14 Q-22 26 -22 18 V-22 Q-22 -30 -14 -30 Z';
  const pins = [-18, -6, 6, 18].map((d) => d - 2);
  return (
    <g filter={`url(#${p}-sh)`}>
      <defs>
        <Shadow p={p} color="#1b2470" />
        <G id={`${p}-chip`} a="#8fb6fa" b="#5b3fd6" x2="1" />
        <G id={`${p}-flow`} a="#7fe3ff" b="#c7a6f6" x1="0" y1="0" x2="1" y2="0" />
        <G id={`${p}-badge`} a="#7fdc7c" b="#1f8a3a" />
      </defs>
      {/* three AI streams flowing in and merging */}
      <g fill="none" stroke={`url(#${p}-flow)`} strokeWidth="5" strokeLinecap="round">
        <path d="M-50 -24 Q-36 -24 -30 -10 Q-27 -4 -22 -4" />
        <path d="M-50 -4 H-22" />
        <path d="M-50 16 Q-36 16 -30 2 Q-27 -4 -22 -4" />
      </g>
      <circle cx="-50" cy="-24" r="4.5" fill="#7fe3ff" />
      <circle cx="-50" cy="-4" r="4.5" fill="#a5c8ff" />
      <circle cx="-50" cy="16" r="4.5" fill="#c7a6f6" />
      {/* chip pins */}
      <g fill="#b9c6f5">
        {pins.map((x) => (
          <g key={`t${x}`}>
            <rect x={x + 4 - 2.5} y="-38" width="5" height="9" rx="2" />
            <rect x={x + 4 - 2.5} y="25" width="5" height="9" rx="2" />
          </g>
        ))}
        {pins.map((y) => (
          <rect key={`r${y}`} x="33" y={y - 2.5} width="9" height="5" rx="2" />
        ))}
      </g>
      {/* chip body with depth and highlight */}
      <path d={chip} fill="#2d2585" transform="translate(0 4)" />
      <path d={chip} fill={`url(#${p}-chip)`} />
      <path d="M-14 -28 H26 Q32 -28 32 -22 V-14 H-20 V-22 Q-20 -28 -14 -28 Z" fill="#fff" opacity="0.28" />
      <rect x="-14" y="-22" width="40" height="40" rx="7" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" />
      <text x="6" y="7" textAnchor="middle" fontFamily="'Segoe UI',Selawik,Arial,sans-serif" fontWeight="800" fontSize="22" fill="#fff">AI</text>
      {/* governed: shield badge with a check */}
      <g transform="translate(30 22)">
        <path d="M0 -15 L13 -10 V0 Q13 11 0 16 Q-13 11 -13 0 V-10 Z" fill="#146b2c" transform="translate(0 2.5)" />
        <path d="M0 -15 L13 -10 V0 Q13 11 0 16 Q-13 11 -13 0 V-10 Z" fill={`url(#${p}-badge)`} />
        <polyline points="-6,0 -1,5 7,-5" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

export const OBELUS_LOGOS = [
  { key: 'siem', name: 'SIEM', Logo: SiemLogo },
  { key: 'ueba', name: 'UEBA', Logo: UebaLogo },
  { key: 'aiguard', name: 'AI Guard', Logo: AiGuardLogo },
  { key: 'compliance', name: 'Compliance & audit reports', Logo: ComplianceLogo },
  { key: 'threat', name: 'Threat intelligence', Logo: ThreatLogo },
  { key: 'soar', name: 'SOAR', Logo: SoarLogo },
  { key: 'graph', name: 'Graph investigation', Logo: GraphLogo },
  { key: 'assets', name: 'Asset management', Logo: AssetsLogo },
  { key: 'data', name: 'AI Guard · Data protection', Logo: DataLogo },
  { key: 'agent', name: 'AI Guard · Agent control', Logo: AgentLogo },
  { key: 'gateway', name: 'AI Guard · Central AI gateway', Logo: GatewayLogo },
  { key: 'check', name: 'Check (AI Guard)', Logo: CheckLogo },
  { key: 'act', name: 'Act (AI Guard)', Logo: ActLogo },
  { key: 'prove', name: 'Prove (AI Guard)', Logo: ProveLogo },
];
