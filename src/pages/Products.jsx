import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { productsIntro, productGroups, platformFlow, industries } from '../data/products';
import { productPages } from '../data/productPages';
import ProductIcon from '../components/layout/ProductIcon';
import Reveal from '../components/common/Reveal';
import FinalCta from '../components/common/FinalCta';
import AppWindow from '../components/product/AppWindow';
import { SCREENS } from '../components/product/screens';
import '../styles/product-detail.css';

/*
 * Products overview (/products): every product in one line, grouped by job,
 * how they fit together, and who they are for.
 */
export default function Products() {
  const HeroScreen = SCREENS['siem-case'];
  return (
    <div className="pd-page">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1 className="hero-title">
              {productsIntro.title.map((l) => (
                <span key={l} style={{ display: 'block' }}>
                  {l}
                </span>
              ))}
            </h1>
            <p className="hero-sub">{productsIntro.body}</p>
            <Link to="/request-demo" className="btn btn-primary btn-lg">
              Book a demo
            </Link>
          </div>
          <div>
            <AppWindow title="OBELUS · Cases">
              <HeroScreen />
            </AppWindow>
            <p className="screen-note">Product screen with sample data</p>
          </div>
        </div>
      </section>

      <section className="sec" id="all-products">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">Pick what you need. They work better together.</h2>
          </Reveal>
          {productGroups.map((group) => (
            <div className="po-group" key={group.title}>
              <div>
                <h3>{group.title}</h3>
                <p>{group.text}</p>
              </div>
              <div className="po-cards">
                {group.slugs.map((slug, i) => {
                  const p = productPages[slug];
                  return (
                    <Reveal key={slug} delay={i * 60}>
                      <Link to={`/products/${slug}`} className="po-card">
                        <span className="pd-related-icon">
                          <ProductIcon id={p.icon} size={18} />
                        </span>
                        <strong>{p.name}</strong>
                        <span className="po-card-text">{p.card}</span>
                        <span className="po-card-link">
                          Explore {p.name} <ArrowRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">How they fit together</h2>
            <p className="sec-intro">
              Every product reads from and writes to the same platform: one sign in, one set of users and roles, shared
              dashboards and reports. Each product keeps its own data and can be licensed on its own.
            </p>
          </Reveal>
          <ol className="flow">
            {platformFlow.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70}>
                <span className="badge-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">For teams that answer to regulators</h2>
          </Reveal>
          <div className="ind">
            {industries.map((ind, i) => (
              <Reveal className="ind-card" key={ind.title} delay={(i % 2) * 80}>
                <img src={ind.photo} alt={ind.alt} loading="lazy" />
                <div>
                  <h3>{ind.title}</h3>
                  <p>{ind.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        title="Not sure where to start?"
        text="Tell us what you are trying to protect. We will show you the products that fit, working on realistic data."
      />
    </div>
  );
}
