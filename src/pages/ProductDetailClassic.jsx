// Previous product page layout (before 2026-11-19), kept for reference; not routed.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CaretRight, CheckCircle, XCircle, Plus } from '@phosphor-icons/react';
import { productPages, productOrder } from '../data/productPages';
import ProductIcon from '../components/layout/ProductIcon';
import Reveal from '../components/common/Reveal';
import CursorShift from '../components/common/CursorShift';
import FinalCta from '../components/common/FinalCta';
import AppWindow from '../components/product/AppWindow';
import { SCREENS } from '../components/product/screens';
import NotFound from './NotFound';
import '../styles/product-detail.css';

/*
 * One page per product (/products/:slug), same order on every page:
 *   hero        outcome headline (two lines, no period), one CTA, product screen
 *   glance      four plain facts (no invented statistics)
 *   problem     what goes wrong without it, numbered
 *   people      who uses it, next to a photo
 *   how         the steps it takes
 *   features    one tab per capability, each with its own screen
 *   scenarios   situation, what OBELUS does, the result
 *   matrix      (optional) risk by risk
 *   candid      what it does and does not do
 *   standards   (optional) frameworks
 *   faq, related products, final CTA
 * Content: data/productPages/<slug>.js. A real screenshot can replace any
 * drawn screen with `image: '/assets/img/screens/<file>.webp'`.
 */
export default function ProductDetailClassic() {
  const { slug } = useParams();
  const page = productPages[slug];
  if (!page) return <NotFound />;
  return <ProductPage page={page} key={slug} />;
}

function Screen({ id, image, title }) {
  if (image) {
    return (
      <AppWindow title={title}>
        <img src={image} alt={title} className="aw-img" loading="lazy" />
      </AppWindow>
    );
  }
  const Comp = SCREENS[id];
  if (!Comp) return null;
  return (
    <AppWindow title={title}>
      <Comp />
    </AppWindow>
  );
}

function ProductPage({ page }) {
  const [tab, setTab] = useState(0);
  const feature = page.features.items[tab];
  const others = productOrder.filter((s) => s !== page.slug).map((s) => productPages[s]);
  const titleLines = Array.isArray(page.hero.title) ? page.hero.title : [page.hero.title];

  return (
    <div className="pd-page">
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <nav className="pd-crumb" aria-label="Breadcrumb">
              <Link to="/products">Products</Link>
              <CaretRight size={12} aria-hidden="true" />
              <span aria-current="page">
                <ProductIcon id={page.icon} size={16} />
                {page.name}
              </span>
            </nav>
            <h1 className="hero-title">
              {titleLines.map((l) => (
                <span key={l} style={{ display: 'block' }}>
                  {l}
                </span>
              ))}
            </h1>
            <p className="hero-sub">{page.hero.lead}</p>
            <Link to="/request-demo" className="btn btn-primary btn-lg">
              Book a demo
            </Link>
            {page.hero.pillars && (
              <ul className="pd-pillars">
                {page.hero.pillars.map((p) => (
                  <li key={p.label}>
                    <strong>{p.label}</strong>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <CursorShift>
              <Screen id={page.hero.screen} image={page.hero.image} title={page.hero.screenTitle} />
            </CursorShift>
            {!page.hero.image && <p className="screen-note">Product screen with sample data</p>}
          </div>
        </div>
      </section>

      {/* ---------- At a glance ---------- */}
      {page.glance && (
        <section className="pd-glance" aria-label={`${page.name} at a glance`}>
          <div className="wrap">
            <ul>
              {page.glance.map(([big, text]) => (
                <li key={big}>
                  <strong>{big}</strong>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Problem ---------- */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">{page.problem.title}</h2>
            {page.problem.intro && <p className="sec-intro">{page.problem.intro}</p>}
          </Reveal>
          <div className="pd-problems">
            {page.problem.items.map((item, i) => (
              <Reveal className="pd-problem" key={item.title} delay={(i % 3) * 70}>
                <p className="pd-problem-num">
                  Problem {String(i + 1).padStart(2, '0')}
                  {item.tag && <span>{item.tag}</span>}
                </p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- People ---------- */}
      {page.people && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap pd-people">
            <Reveal>
              <img src={page.people.photo} alt={page.people.photoAlt} loading="lazy" />
            </Reveal>
            <Reveal delay={80}>
              <h2 className="sec-title">{page.people.title}</h2>
              <dl>
                {page.people.items.map(([role, text]) => (
                  <div key={role}>
                    <dt>{role}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>
      )}

      {/* ---------- How it works ---------- */}
      <section className="sec sec-alt" id="how">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">{page.how.title}</h2>
            {page.how.intro && <p className="sec-intro">{page.how.intro}</p>}
          </Reveal>
          <ol className={`pd-steps pd-steps-${page.how.steps.length}`}>
            {page.how.steps.map((s, i) => (
              <Reveal as="li" className="pd-step" key={s.title} delay={i * 70}>
                <span className="badge-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.points && (
                  <ul>
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Capabilities ---------- */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">{page.features.title}</h2>
          </Reveal>
          <div className="pd-tabs">
            <div className="pd-tablist" role="tablist" aria-label={`${page.name} capabilities`}>
              {page.features.items.map((f, i) => (
                <button
                  type="button"
                  role="tab"
                  key={f.title}
                  id={`pd-tab-${i}`}
                  aria-selected={tab === i}
                  aria-controls="pd-tabpanel"
                  onClick={() => setTab(i)}
                >
                  <span className="pd-tab-title">{f.title}</span>
                  <span className="pd-tab-short">{f.short}</span>
                </button>
              ))}
            </div>
            <div className="pd-tabpanel" role="tabpanel" id="pd-tabpanel" aria-labelledby={`pd-tab-${tab}`}>
              <div className="pd-tabpanel-copy">
                {feature.who && <p className="pd-who">For {feature.who}</p>}
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                {feature.points && (
                  <ul className="pd-ticks">
                    {feature.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle size={20} aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {feature.screen && <Screen id={feature.screen} image={feature.image} title={feature.screenTitle} />}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Scenarios ---------- */}
      <section className="sec sec-alt">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="sec-title">{page.scenarios.title}</h2>
          </Reveal>
          <div className="pd-scenarios">
            {page.scenarios.items.map((s, i) => (
              <Reveal className="pd-scenario" key={s.title} delay={(i % 4) * 60}>
                <h3>{s.title}</h3>
                <dl>
                  <dt>What happens</dt>
                  <dd>{s.situation}</dd>
                  <dt>What OBELUS does</dt>
                  <dd>{s.action}</dd>
                  <dt className="is-result">The result</dt>
                  <dd>{s.result}</dd>
                </dl>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Matrix ---------- */}
      {page.matrix && (
        <section className="sec">
          <div className="wrap">
            <Reveal className="sec-head">
              <h2 className="sec-title">{page.matrix.title}</h2>
              {page.matrix.intro && <p className="sec-intro">{page.matrix.intro}</p>}
            </Reveal>
            <div className="pd-matrix-scroll">
              <table className="pd-matrix">
                <thead>
                  <tr>
                    {page.matrix.columns.map((c) => (
                      <th scope="col" key={c}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.matrix.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      {r.slice(1).map((cell, i) => (
                        <td key={i}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Straight answers ---------- */}
      {page.candid && (
        <section className={`sec${page.matrix ? '' : ''}`} style={page.matrix ? { paddingTop: 0 } : undefined}>
          <div className="wrap">
            <Reveal className="sec-head">
              <h2 className="sec-title">{page.candid.title}</h2>
            </Reveal>
            <div className="pd-candid">
              <div>
                <h3>
                  <CheckCircle size={20} aria-hidden="true" /> What it does
                </h3>
                <ul>
                  {page.candid.does.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="is-not">
                <h3>
                  <XCircle size={20} aria-hidden="true" /> What it does not do
                </h3>
                <ul>
                  {page.candid.doesnt.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Standards ---------- */}
      {page.standards && (
        <section className="sec sec-alt">
          <div className="wrap">
            <Reveal className="sec-head">
              <h2 className="sec-title">{page.standards.title}</h2>
              {page.standards.intro && <p className="sec-intro">{page.standards.intro}</p>}
            </Reveal>
            <ul className="pd-chips">
              {page.standards.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      <section className="sec">
        <div className="wrap faq-wrap">
          <div>
            <h2 className="sec-title">Questions about {page.name}</h2>
            <p className="sec-intro">
              Full guides are in the{' '}
              <a href="https://learn.obelus.in/" target="_blank" rel="noopener noreferrer">
                documentation
              </a>
              .
            </p>
          </div>
          <div className="faq">
            {page.faq.map((q) => (
              <details key={q.q}>
                <summary>
                  {q.q}
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <p>{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Related ---------- */}
      <section className="sec sec-alt">
        <div className="wrap">
          <h2 className="sec-title-sm" style={{ marginBottom: 'var(--s-300)' }}>
            Works with the rest of OBELUS
          </h2>
          <ul className="pd-related">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/products/${o.slug}`}>
                  <span className="pd-related-icon">
                    <ProductIcon id={o.icon} size={18} />
                  </span>
                  <span>
                    <strong>{o.name}</strong>
                    <small>{o.card}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta
        title={page.cta?.title || `See ${page.name} on realistic data`}
        text={page.cta?.text || 'Book a walkthrough and we will show you the product working on the kind of activity your team deals with.'}
      />
    </div>
  );
}
