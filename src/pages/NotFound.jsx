import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';

export default function NotFound() {
  return (
    <section className="pg-hero" style={{ borderBottom: 0, paddingBottom: 'var(--s-900)' }}>
      <div className="wrap">
        <h1 className="hero-title">Page not found</h1>
        <p className="hero-sub">The link may be old or the page may have moved. Start again from the home page, or see every product.</p>
        <Link to="/" className="btn btn-primary btn-lg">
          Back to the home page
        </Link>
        <p style={{ marginTop: 'var(--s-300)' }}>
          <Link to="/products" className="text-link">
            See all products <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
