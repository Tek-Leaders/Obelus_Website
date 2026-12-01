import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, EnvelopeSimple } from '@phosphor-icons/react';
import Reveal from '../components/common/Reveal';
import FinalCta from '../components/common/FinalCta';
import ProductIcon from '../components/layout/ProductIcon';
import { productPages, productOrder } from '../data/productPages';
import { offices } from '../data/contact';

const BELIEFS = [
  {
    title: 'One clear picture beats more tools',
    text: 'Most teams already own plenty of security products. What they lack is one place where it all adds up. That is what we build.',
  },
  {
    title: 'Every decision should explain itself',
    text: 'A risk score lists its reasons, a behaviour alert shows what is normal and an AI decision records why. If people cannot follow it, they cannot trust it.',
  },
  {
    title: 'Your data stays yours',
    text: 'Each organization’s data is kept apart, long term logs live in storage you own and partners work only with access you approve.',
  },
  {
    title: 'Say plainly what it does and what it does not',
    text: 'Our product pages say what is built and what is not. Our documentation is public. You should never have to guess.',
  },
];

export default function About() {
  return (
    <>
      <section className="pg-hero">
        <div className="wrap">
          <h1 className="hero-title">
            <span style={{ display: 'block' }}>Security for teams</span>
            <span style={{ display: 'block' }}>that must prove it</span>
          </h1>
          <p className="hero-sub">
            OBELUS is a security platform. It brings security monitoring, behaviour analytics, threat
            intelligence, automated response, investigation and AI security together on one sign in, for organizations
            that answer to regulators and boards as well as attackers.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <img src="/assets/img/photos/siem-analyst.webp" alt="A security analyst reviewing events on two monitors" loading="lazy" />
          </Reveal>
          <Reveal delay={80}>
            <h2 className="sec-title">Security teams were drowning in consoles</h2>
            <p>
              The teams we worked with had one tool for logs, another for response, another for threat intelligence and
              spreadsheets for the auditors. Each described the same event differently. Attacks moved across all of
              them, and the team had to stitch them together by hand.
            </p>
            <p>
              We built OBELUS so that every event lands in one common format, related alerts become one case, response
              steps run with the right approvals and the evidence is kept as you go. When organizations started adopting
              AI, we brought the same idea to it with AI Guard.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">Four principles behind every product</h2>
          </Reveal>
          <div className="beliefs">
            {BELIEFS.map((b, i) => (
              <Reveal as="article" className="belief" key={b.title} delay={(i % 2) * 80}>
                <span className="badge-num">{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">What we build</h2>
          </Reveal>
          <ul className="pd-related">
            {productOrder.map((slug) => {
              const p = productPages[slug];
              return (
                <li key={slug}>
                  <Link to={`/products/${slug}`}>
                    <span className="pd-related-icon">
                      <ProductIcon id={p.icon} size={18} />
                    </span>
                    <span>
                      <strong>{p.name}</strong>
                      <small>{p.card}</small>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p style={{ marginTop: 'var(--s-300)' }}>
            <Link to="/products" className="text-link">
              See all products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">Offices in India, the USA and Canada</h2>
          </Reveal>
          <div className="offices">
            {offices.map((o) => (
              <div className="office" key={o.country}>
                <h3>{o.country}</h3>
                <p>
                  {o.address.map((line) => (
                    <span key={line} style={{ display: 'block' }}>
                      {line}
                    </span>
                  ))}
                </p>
                <a href={`mailto:${o.email}`}>
                  <EnvelopeSimple size={16} aria-hidden="true" />
                  {o.email}
                </a>
                {o.mapQuery && (
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`} target="_blank" rel="noopener noreferrer">
                    <MapPin size={16} aria-hidden="true" />
                    View on map
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        title="Let us talk about what you need to protect"
        text="Book a walkthrough and we will show you the products that fit, on realistic sample data."
      />
    </>
  );
}
