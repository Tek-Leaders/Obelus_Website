import { AiGuardLogo, CheckLogo, ActLogo, ProveLogo } from './ObelusIcons';

/**
 * AI Guard hero artwork (owner request 2026-11-19): the blue wave shield from
 * the first slide in the middle, and AI Guard's three core features in a
 * circle around it, drawn in the same icon style as the first slide:
 *   Check (discover and inspect) at the top,
 *   Act (enforce and contain) lower left,
 *   Prove (audit and comply) lower right,
 * with blue curved arrows from Check down to Act, then Act across to Prove,
 * so the bottom reads left to right (owner 2026-11-19).
 * Frosted tiles behind in the same style as the first slide. SVG, 600 x 520.
 */

const CX = 300;
const CY = 262;
const R = 200;
const at = (deg) => [CX + R * Math.cos((deg * Math.PI) / 180), CY + R * Math.sin((deg * Math.PI) / 180)];
// sweep 0 = anticlockwise on screen
const arc = (from, to, sweep = 1) => {
  const [x1, y1] = at(from);
  const [x2, y2] = at(to);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

// Short name under each icon, same as the first slide.
function Label({ x, y, children }) {
  const w = children.length * 8 + 26;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-13" width={w} height="26" rx="13" fill="#fff" opacity="0.9" />
      <text
        x="0"
        y="5"
        textAnchor="middle"
        fontFamily="'Segoe UI',Selawik,'Helvetica Neue',Arial,sans-serif"
        fontSize="14"
        fontWeight="600"
        fill="#0e1726"
      >
        {children}
      </text>
    </g>
  );
}

export default function AiGuardArt({ className = '', title }) {
  const [chx, chy] = at(270);
  const [acx, acy] = at(150);
  const [prx, pry] = at(30);
  return (
    <svg className={className} style={{ overflow: 'visible' }} viewBox="0 0 600 520" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ag-tile-a" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#63c7f7" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#9ed8fb" stopOpacity="0.7" />
          <stop offset="1" stopColor="#eef8fd" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="ag-tile-b" x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#9c86f4" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#c7a6f6" stopOpacity="0.7" />
          <stop offset="1" stopColor="#efe9fc" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="ag-sheen" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id="ag-arrow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1f5fe0" />
        </linearGradient>
        <filter id="ag-tile-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#1d3b7a" floodOpacity="0.1" />
        </filter>
        <marker id="ag-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="#2563eb" />
        </marker>
      </defs>

      {/* frosted tile pair behind the shield, like the first slide */}
      <g filter="url(#ag-tile-shadow)">
        <g transform="skewX(-11)">
          <rect x="230" y="120" width="190" height="220" rx="40" fill="url(#ag-tile-a)" />
          <rect x="230" y="120" width="190" height="220" rx="40" fill="url(#ag-sheen)" />
          <rect x="230" y="120" width="190" height="220" rx="40" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
        </g>
        <g transform="skewX(-11)" style={{ mixBlendMode: 'multiply' }}>
          <rect x="350" y="210" width="170" height="200" rx="40" fill="url(#ag-tile-b)" />
          <rect x="350" y="210" width="170" height="200" rx="40" fill="url(#ag-sheen)" />
        </g>
      </g>

      {/* curved arrows: Check to Act, Act to Prove */}
      <g fill="none" stroke="url(#ag-arrow)" strokeWidth="5" strokeLinecap="round" markerEnd="url(#ag-head)">
        <path d={arc(252, 172, 0)} />
        <path d={arc(130, 50, 0)} />
      </g>

      {/* the AI Guard wave shield */}
      <g transform={`translate(${CX} ${CY}) scale(1.9)`}>
        <AiGuardLogo p="ag-hero" />
      </g>

      {/* the three core features, same icon style as the first slide */}
      <g transform={`translate(${chx} ${chy}) scale(0.92)`}>
        <CheckLogo p="ag-check" />
      </g>
      <Label x={chx + 78} y={chy + 4}>Check</Label>

      <g transform={`translate(${acx} ${acy}) scale(0.92)`}>
        <ActLogo p="ag-act" />
      </g>
      <Label x={acx - 66} y={acy + 4}>Act</Label>

      <g transform={`translate(${prx} ${pry}) scale(0.92)`}>
        <ProveLogo p="ag-prove" />
      </g>
      <Label x={prx + 74} y={pry + 4}>Prove</Label>
    </svg>
  );
}
