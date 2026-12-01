import {
  SiemLogo,
  UebaLogo,
  AiGuardLogo,
  ComplianceLogo,
  ThreatLogo,
  SoarLogo,
  GraphLogo,
  AssetsLogo,
  CheckLogo,
  ActLogo,
  ProveLogo,
  DataLogo,
  AgentLogo,
} from './ObelusIcons';

/**
 * OBELUS hero artwork, drawn in SVG so it stays sharp at every size.
 * Composition follows the microsoft.com hero (owner request 2026-11-18/19):
 * four pairs of overlapping frosted glass tiles, one service logo on each
 * tile, and the OBELUS mark in the middle. The eight logos are the OBELUS
 * services (components/common/ObelusIcons.jsx). Coordinates: 730 x 625 box.
 */

const SKEW = -11;

// A frosted tile: a slightly slanted rounded rectangle, like Microsoft's.
function tilePath(cx, cy, w, h) {
  const k = Math.tan((-SKEW * Math.PI) / 180) * (h / 2);
  const pts = [
    [cx - w / 2 + k, cy - h / 2],
    [cx + w / 2 + k, cy - h / 2],
    [cx + w / 2 - k, cy + h / 2],
    [cx - w / 2 - k, cy + h / 2],
  ];
  const radii = [34, 40, 34, 40];
  let d = '';
  for (let i = 0; i < 4; i += 1) {
    const [px, py] = pts[i];
    const [ax, ay] = pts[(i + 3) % 4];
    const [bx, by] = pts[(i + 1) % 4];
    const la = Math.hypot(ax - px, ay - py);
    const lb = Math.hypot(bx - px, by - py);
    const r = Math.min(radii[i], la / 2.05, lb / 2.05);
    const s1 = [px + ((ax - px) / la) * r, py + ((ay - py) / la) * r];
    const s2 = [px + ((bx - px) / lb) * r, py + ((by - py) / lb) * r];
    d += `${i === 0 ? 'M' : 'L'}${s1[0].toFixed(1)} ${s1[1].toFixed(1)} Q${px.toFixed(1)} ${py.toFixed(1)} ${s2[0].toFixed(1)} ${s2[1].toFixed(1)} `;
  }
  return `${d}Z`;
}

// Frosted glass tile: three colours (owner 2026-11-19) blending across the glass, with soft misty
// light inside, like Microsoft's tiles. The second tile of each pair
// multiplies over the first, so the overlap turns deeper where they cross.
export function Tile({ cx, cy, w, h, id, c1, c2, c3, angle = [0, 1, 1, 0], over = false }) {
  const d = tilePath(cx, cy, w, h);
  const [x1, y1, x2, y2] = angle;
  return (
    <g style={over ? { mixBlendMode: 'multiply' } : undefined}>
      <defs>
        <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0" stopColor={c1} stopOpacity="0.95" />
          <stop offset="0.5" stopColor={c2} stopOpacity="0.85" />
          <stop offset="1" stopColor={c3} stopOpacity="0.75" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={`url(#${id})`} />
      <g clipPath={`url(#${id}-clip)`} filter="url(#ha-mist)">
        <ellipse cx={cx - w * 0.12} cy={cy - h * 0.12} rx={w * 0.38} ry={h * 0.16} fill="#fff" opacity="0.22" />
        <ellipse cx={cx + w * 0.22} cy={cy + h * 0.24} rx={w * 0.3} ry={h * 0.12} fill="#fff" opacity="0.15" />
      </g>
      <path d={d} fill="url(#ha-sheen)" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
    </g>
  );
}

// Short service name under each logo.
function Label({ x, y, children }) {
  const w = children.length * 7 + 22;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-12" width={w} height="24" rx="12" fill="#fff" opacity="0.88" />
      <text
        x="0"
        y="4.5"
        textAnchor="middle"
        fontFamily="'Segoe UI',Selawik,'Helvetica Neue',Arial,sans-serif"
        fontSize="13"
        fontWeight="600"
        fill="#0e1726"
      >
        {children}
      </text>
    </g>
  );
}

// Place one 100 x 100 logo, centred, at the given size.
function At({ x, y, s = 1, children }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
}

// One clickable service: a clear hit area over the tile, the logo and its
// name. Clicking (or Enter/Space) opens that service's story scene
// (owner request 2026-11-19).
function Pick({ id, name, x, y, w = 130, h = 150, onPick, children }) {
  if (!onPick) return children;
  const open = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    onPick(id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <g
      className="ha-pick"
      data-tile={id}
      role="button"
      tabIndex={0}
      aria-label={`Open ${name}`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(e);
        }
      }}
    >
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="30" fill="transparent" />
      {children}
    </g>
  );
}

// Logo + name per tile, at the same eight spots (ax/ay logo, lx/ly name).
const SPOTS = [
  { x: 172, y: 205, ax: 172, ay: 190, s: 0.92, lx: 168, ly: 250 },
  { x: 290, y: 95, ax: 296, ay: 78, s: 0.88, lx: 290, ly: 134 },
  { x: 512, y: 165, ax: 512, ay: 146, s: 0.92, lx: 512, ly: 206 },
  { x: 608, y: 250, ax: 612, ay: 232, s: 0.82, lx: 608, ly: 286 },
  { x: 96, y: 385, ax: 96, ay: 366, s: 0.92, lx: 96, ly: 428 },
  { x: 180, y: 495, ax: 186, ay: 478, s: 0.88, lx: 176, ly: 538 },
  { x: 472, y: 525, ax: 474, ay: 506, s: 1, lx: 470, ly: 566 },
  { x: 636, y: 430, ax: 640, ay: 412, s: 0.92, lx: 634, ly: 470 },
];

// The eight OBELUS services (home slide 1).
const OBELUS_SET = [
  { id: 'siem', name: 'SIEM', label: 'SIEM', Logo: SiemLogo },
  { id: 'ueba', name: 'UEBA', label: 'UEBA', Logo: UebaLogo },
  { id: 'aiguard', name: 'AI Guard', label: 'AI Guard', Logo: AiGuardLogo },
  { id: 'compliance', name: 'Compliance', label: 'Compliance', Logo: ComplianceLogo },
  { id: 'threat', name: 'Threat intelligence', label: 'Threat intel', Logo: ThreatLogo },
  { id: 'soar', name: 'SOAR', label: 'SOAR', Logo: SoarLogo },
  { id: 'graph', name: 'Graph investigation', label: 'Graph investigation', Logo: GraphLogo },
  { id: 'assets', name: 'Asset management', label: 'Asset management', Logo: AssetsLogo },
];

// AI Guard's eight capabilities, same layout, AI Guard shield in the middle
// (owner 2026-11-19: "create same like this for AI guard").
export const AIGUARD_SET = [
  { id: 'discover', name: 'Discovery', label: 'Discovery', Logo: CheckLogo },
  { id: 'agents', name: 'Agent control', label: 'Agent control', Logo: AgentLogo },
  { id: 'data', name: 'Data protection', label: 'Data protection', Logo: DataLogo },
  { id: 'compliance', name: 'Compliance', label: 'Compliance', Logo: ComplianceLogo },
  { id: 'threats', name: 'Threat detection', label: 'Threat detection', Logo: ThreatLogo },
  { id: 'guardrails', name: 'Guardrails', label: 'Guardrails', Logo: ActLogo },
  { id: 'connections', name: 'Connections', label: 'Connections', Logo: GraphLogo },
  { id: 'evidence', name: 'Audit evidence', label: 'Audit evidence', Logo: ProveLogo },
];

export default function HeroArt({ className = '', title, onPick, items = OBELUS_SET, center = 'obelus', dark = false, idp = 'ha' }) {
  return (
    <svg
      className={className}
      style={{ overflow: 'visible' }}
      viewBox="0 0 730 625"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ha-sheen" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="ha-mist" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="ha-tile-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#1d3b7a" floodOpacity="0.08" />
        </filter>
        <filter id="ha-mark-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#1f7a33" floodOpacity="0.32" />
        </filter>
        <mask id="ha-mark-mask" maskUnits="userSpaceOnUse" x="329" y="262" width="86" height="112" style={{ maskType: 'alpha' }}>
          <image href="/assets/img/obelus/obelus-mark-large.webp" x="329" y="262" width="86" height="112" />
        </mask>
        <filter id="ha-mark-depth">
          <feColorMatrix type="matrix" values="0.55 0 0 0 0  0 0.55 0 0 0  0 0 0.55 0 0  0 0 0 1 0" />
        </filter>
        <linearGradient id="ha-mark-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* tiles: four overlapping pairs, each tile two colours fading to clear glass */}
      <g filter="url(#ha-tile-shadow)">
        <Tile id="ha-t-b" cx={276} cy={79} w={114} h={148} c1="#3b82f6" c2="#22d3ee" c3="#a78bfa" angle={[0, 0, 0.3, 1]} />
        <Tile id="ha-t-a" cx={172} cy={176} w={135} h={173} c1="#19c3ee" c2="#5a7cf5" c3="#c084fc" angle={[0, 1, 1, 0]} over={!dark} />

        <Tile id="ha-t-c" cx={531} cy={147} w={125} h={145} c1="#38bdf8" c2="#818cf8" c3="#f0abfc" angle={[1, 0, 0, 1]} />
        <Tile id="ha-t-d" cx={603} cy={242} w={130} h={115} c1="#8b5cf6" c2="#f472b6" c3="#fcd34d" angle={[1, 1, 0, 0]} over={!dark} />

        <Tile id="ha-t-e" cx={93} cy={385} w={140} h={175} c1="#f45c4e" c2="#fb923c" c3="#f472b6" angle={[0, 0, 0.4, 1]} />
        <Tile id="ha-t-f" cx={175} cy={486} w={133} h={138} c1="#4ade80" c2="#2dd4bf" c3="#a3e635" angle={[1, 0, 0, 1]} over={!dark} />

        <Tile id="ha-t-h" cx={631} cy={430} w={146} h={186} c1="#3d7cf5" c2="#22d3ee" c3="#34d399" angle={[0, 0, 1, 1]} />
        <Tile id="ha-t-g" cx={480} cy={523} w={155} h={193} c1="#c84fe6" c2="#f472b6" c3="#818cf8" angle={[1, 0, 0, 1]} over={!dark} />
      </g>

      {/* eight logos with names, placed like the icons on microsoft.com */}
      {items.map((it, i) => {
        const sp = SPOTS[i];
        const { Logo } = it;
        return (
          <Pick key={it.id} id={it.id} name={it.name} x={sp.x} y={sp.y} onPick={onPick}>
            <At x={sp.ax} y={sp.ay} s={sp.s}>
              <Logo p={`${idp}-${it.id}`} />
            </At>
            <Label x={sp.lx} y={sp.ly}>{it.label}</Label>
          </Pick>
        );
      })}

      {center === 'aiguard' ? (
        // the AI Guard wave shield, larger, in the middle
        <g transform="translate(372 318) scale(1.6)">
          <AiGuardLogo p={`${idp}-center`} />
        </g>
      ) : (
        /* the original OBELUS mark (real logo file, real colour) with a slight 3D
           depth: a darker copy underneath for thickness and a soft top sheen */
        <g filter="url(#ha-mark-shadow)">
          <image href="/assets/img/obelus/obelus-mark-large.webp" x="329" y="267" width="86" height="112" filter="url(#ha-mark-depth)" />
          <image href="/assets/img/obelus/obelus-mark-large.webp" x="329" y="262" width="86" height="112" />
          <rect x="329" y="262" width="86" height="112" fill="url(#ha-mark-sheen)" mask="url(#ha-mark-mask)" />
        </g>
      )}
    </svg>
  );
}
