import { Tile } from './HeroArt';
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
  GatewayLogo,
} from './ObelusIcons';

/**
 * Feature illustration (owner 2026-11-19: no product screenshots in the
 * feature sections). Same style as home slide 1: two overlapping frosted
 * three-colour glass tiles with one large 3D OBELUS icon for the feature.
 * Pick the icon with `art` (see LOGOS) and the colours with `tone` (0-5).
 */

export const LOGOS = {
  siem: SiemLogo,
  ueba: UebaLogo,
  aiguard: AiGuardLogo,
  compliance: ComplianceLogo,
  threat: ThreatLogo,
  soar: SoarLogo,
  graph: GraphLogo,
  assets: AssetsLogo,
  check: CheckLogo,
  act: ActLogo,
  prove: ProveLogo,
  data: DataLogo,
  agent: AgentLogo,
  gateway: GatewayLogo,
};

// three-colour pairs taken from the slide 1 tiles
const TONES = [
  [['#19c3ee', '#5a7cf5', '#c084fc'], ['#3b82f6', '#22d3ee', '#a78bfa']],
  [['#8b5cf6', '#f472b6', '#fcd34d'], ['#38bdf8', '#818cf8', '#f0abfc']],
  [['#3d7cf5', '#22d3ee', '#34d399'], ['#c84fe6', '#f472b6', '#818cf8']],
  [['#f45c4e', '#fb923c', '#f472b6'], ['#4ade80', '#2dd4bf', '#a3e635']],
  [['#c84fe6', '#f472b6', '#818cf8'], ['#19c3ee', '#5a7cf5', '#c084fc']],
  [['#4ade80', '#2dd4bf', '#a3e635'], ['#3d7cf5', '#22d3ee', '#34d399']],
];

export default function FeatureArt({ art = 'aiguard', tone = 0, title = '', id = 'fa' }) {
  const Logo = LOGOS[art] || AiGuardLogo;
  const [a, b] = TONES[tone % TONES.length];
  return (
    <svg className="feature-art" viewBox="0 0 520 400" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ha-sheen" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="ha-mist" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#000" floodOpacity="0.28" />
        </filter>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="260" cy="205" rx="210" ry="150" fill={`url(#${id}-glow)`} />
      <g filter={`url(#${id}-shadow)`}>
        <Tile id={`${id}-t1`} cx={215} cy={175} w={230} h={250} c1={a[0]} c2={a[1]} c3={a[2]} angle={[0, 1, 1, 0]} />
        <Tile id={`${id}-t2`} cx={315} cy={240} w={210} h={210} c1={b[0]} c2={b[1]} c3={b[2]} angle={[1, 0, 0, 1]} />
      </g>
      <g transform="translate(262 205) scale(1.85)">
        <Logo p={`${id}-logo`} />
      </g>
    </svg>
  );
}
