import { Link } from 'react-router-dom';
import { webinarPromo } from '../../data/webinar';
import Reveal from '../common/Reveal';
import '../../styles/webinar-promo.css';

/**
 * Promo for the AI Guard live demonstration webinar, shown right after
 * AiGuardIntroHero. The flyer image is the whole pitch; the card around it
 * only adds the register button and gives the section its own background so
 * it reads as a distinct, clickable unit rather than more hero copy.
 */
export default function WebinarPromoSection() {
  return (
    <section className="wp-section" aria-labelledby="wp_title">
      <div className="wp-container">
        <Reveal className="wp-card">
          <img
            className="wp-flyer"
            src={webinarPromo.image}
            alt={webinarPromo.imageAlt}
            loading="lazy"
            decoding="async"
          />
          <div className="wp-copy">
            <p className="wp-eyebrow">{webinarPromo.eyebrow}</p>
            <h2 className="wp-title" id="wp_title">
              {webinarPromo.title}
            </h2>
            <p className="wp-body">{webinarPromo.body}</p>
            <Link
              to="/register-ai-guard-demo"
              className="wp-cta"
              data-analytics="obelus:home:webinar:register"
            >
              {webinarPromo.cta}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
