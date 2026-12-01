import { Link } from 'react-router-dom';

/**
 * Closing call to action, identical on every page (skill A2: final CTA
 * matches the top one). The three reassurance lines under the button were
 * removed at the owner's request (2026-11-19).
 */
export default function FinalCta({ title, text }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div className="cta-box">
          <h2>{title}</h2>
          <p>{text}</p>
          <Link to="/request-demo" className="btn btn-primary btn-lg">
            Book a demo
          </Link>
        </div>
      </div>
    </section>
  );
}

