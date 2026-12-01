import { Pulse, UserFocus, Target, FlowArrow, Graph, ShieldCheck } from '@phosphor-icons/react';

/**
 * One Phosphor icon per product id, at one stroke weight across the site.
 */
const ICONS = {
  siem: Pulse,
  ueba: UserFocus,
  tip: Target,
  soar: FlowArrow,
  graph: Graph,
  aiguard: ShieldCheck,
};

export default function ProductIcon({ id, size = 20, className = '' }) {
  const Icon = ICONS[id] || Pulse;
  return <Icon size={size} weight="regular" className={className} aria-hidden="true" />;
}
