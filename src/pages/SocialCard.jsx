import { useSearchParams } from 'react-router-dom';
import HeroArt, { AIGUARD_SET } from '../components/common/HeroArt';

/**
 * Dev-only page used to render social media images (owner 2026-11-19:
 * LinkedIn post image for AI Guard in the home page artwork style).
 * /social-card?size=square (1200x1200) or ?size=wide (1200x627).
 * Screenshot it at 2x for a sharp PNG. Not routed in production builds.
 */
export default function SocialCard() {
  const [q] = useSearchParams();
  const wide = q.get('size') === 'wide';
  return (
    <div className={`social-card ${wide ? 'is-wide' : 'is-square'}`}>
      <div className="social-copy">
        <img className="social-logo" src="/assets/img/obelus/obelus-on-light.png" alt="OBELUS" />
        <p className="social-kicker">OBELUS AI Guard</p>
        <h1 className="social-title">
          AI is everywhere.
          <br />
          Is it under your control?
        </h1>
        <p className="social-cap">
          <span>Check.</span> <span>Act.</span> <span>Prove.</span>
        </p>
        {!wide && <p className="social-sub">Discover every AI asset. Enforce policy in real time. Prove compliance with audit-ready evidence.</p>}
        <p className="social-url">obelus.in</p>
      </div>
      <div className="social-art">
        <HeroArt items={AIGUARD_SET} center="aiguard" idp="soc" title="OBELUS AI Guard capabilities around the AI Guard shield" />
      </div>
    </div>
  );
}
