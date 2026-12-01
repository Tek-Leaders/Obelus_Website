import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle } from '@phosphor-icons/react';
import AiGuardArt from './AiGuardArt';
import FeatureArt from './FeatureArt';
import HeroArt, { AIGUARD_SET } from './HeroArt';

// Artwork a page can show beside its intro (storyIntroArt), owner 2026-11-19.
const AiGuardSuiteArt = (props) => <HeroArt items={AIGUARD_SET} center="aiguard" dark idp="ags" {...props} />;
const INTRO_ART = { aiguard: AiGuardArt, suite: AiGuardSuiteArt };

/**
 * Everything below the animated story hero (owner request 2026-11-19: "all
 * the detail of /products/siem on the home page when I click the tile", laid
 * out like unlocked.microsoft.com). Same order as that page:
 *   dark   intro (facts left, heading + text right)
 *   dark   two-up media with captions (big product screen + team photo)
 *   dark   "who uses it" carousel
 *   light  centred heading + step cards
 *   light  image beside text, one per feature
 *   light  scenarios, straight answers, standards, FAQ
 *   light  centred closing call to action
 * All copy comes from data/productPages/<slug>.js, nothing new is claimed.
 */


const initials = (s) =>
  s
    .split(/[\s·/]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

export default function StoryDetail({ page, story, onClose, inPage = false }) {
  const railRef = useRef(null);
  const slide = (dir) => {
    const el = railRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  const close = () => onClose && onClose();

  if (!page) {
    // Asset management and reports have no product page yet: closing CTA only.
    return (
      <section className="sd-light sd-close" data-stage="2">
        <div className="wrap">
          <h2>{story.title}</h2>
          <p>{story.text}</p>
          <div className="sd-close-actions">
            <a href={story.href} target="_blank" rel="noopener noreferrer" className="sd-link">
              {story.cta} <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link to="/request-demo" className="btn btn-primary" onClick={close}>
              Book a demo
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const [first, ...others] = page.features.items;
  // when the two-up block is hidden, its feature moves into the feature list
  const rest = page.storyHideTwoUp ? page.features.items : others;
  const checks = page.problem.list === 'check';

  return (
    <>
      {/* ---------- dark: intro ---------- */}
      <section className="sd-dark sd-intro">
        {/* A page can hide the facts column with storyHideGlance (AI Guard,
            owner 2026-11-19); the heading and text then use the full width. */}
        <div className={`wrap sd-intro-grid${page.storyHideGlance ? (page.storyIntroArt || page.storyIntroPhoto ? ' has-art' : ' is-single') : ''}`}>
          {!page.storyHideGlance && (
          <div className="sd-meta">
            <p className="sd-meta-name">OBELUS {page.name}</p>
            {page.glance && (
              <ul className="sd-glance">
                {page.glance.map(([big, text]) => (
                  <li key={big}>
                    <strong>{big}</strong> {text}
                  </li>
                ))}
              </ul>
            )}
          </div>
          )}
          <div>
            <h2 className="sd-h2">{page.problem.title}</h2>
            {page.problem.intro && <p className="sd-lead">{page.problem.intro}</p>}
            {checks ? (
              // short one-line points (checkmarks removed, owner 2026-11-19)
              <ul className="sd-checks">
                {page.problem.items.map((it) => (
                  <li key={it.title}>
                    <span>
                      <strong>{it.title}.</strong> {it.text}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="sd-problems">
                {page.problem.items.map((it) => (
                  <p key={it.title}>
                    <strong>{it.title}.</strong> {it.text}
                  </p>
                ))}
              </div>
            )}
          </div>
          {page.storyIntroPhoto && (
            <div className="sd-intro-art">
              <figure className="sd-intro-photo">
                <img src={page.storyIntroPhoto} alt={page.storyIntroArtAlt || ''} loading="lazy" />
              </figure>
            </div>
          )}
          {!page.storyIntroPhoto && page.storyIntroArt && INTRO_ART[page.storyIntroArt] && (
            <div className="sd-intro-art">
              {(() => {
                const Art = INTRO_ART[page.storyIntroArt];
                return <Art className="sd-intro-art-svg" title={page.storyIntroArtAlt || ''} />;
              })()}
            </div>
          )}
        </div>
      </section>

      {/* ---------- dark: two-up media (a page can hide it: storyHideTwoUp) ---------- */}
      {!page.storyHideTwoUp && (
      <section className="sd-dark sd-two">
        <div className="wrap sd-two-grid">
          <figure className="sd-fig sd-fig-big">
            <div className="sd-media">
              <FeatureArt art={first.art} tone={first.tone} title={first.title} id={`fa-${page.slug}-first`} />
            </div>
            <figcaption>
              <h3>{first.title}</h3>
              <p>{first.text}</p>
              {first.points && (
                <ul className="sd-points">
                  {first.points.map((p) => (
                    <li key={p}>
                      <CheckCircle size={18} aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
              )}
            </figcaption>
          </figure>
          <figure className="sd-fig">
            <div className="sd-media sd-photo">
              <img src={page.people.photo} alt={page.people.photoAlt} loading="lazy" />
            </div>
            <figcaption>
              <h3>{page.people.title}</h3>
              <p>{page.people.items.map((p) => p[0]).join(', ')}.</p>
            </figcaption>
          </figure>
        </div>
      </section>
      )}

      {/* ---------- dark: who uses it carousel (hide with storyHidePeople) ---------- */}
      {!page.storyHidePeople && (
      <section className="sd-dark sd-people">
        <div className="wrap">
          <h2 className="sd-h3">Who uses OBELUS {page.name}</h2>
          <div className="sd-rail" ref={railRef}>
            {page.people.items.map(([who, text], i) => (
              <article className="sd-person" key={who}>
                <div className={`sd-person-art sd-art-${i % 4}`} aria-hidden="true">
                  <span>{initials(who)}</span>
                </div>
                <p className="sd-quote">“{text}”</p>
                <p className="sd-who">{who}</p>
              </article>
            ))}
          </div>
          <div className="sd-rail-nav">
            <button type="button" aria-label="Previous" onClick={() => slide(-1)}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next" onClick={() => slide(1)}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
      )}

      {/* ---------- second colour: how it works ---------- */}
      <section className="sd-light" data-stage="1">
        <div className="wrap">
          <div className="sd-center">
            <h2 className="sd-h2">{page.how.title}</h2>
            {page.how.intro && <p className="sd-lead">{page.how.intro}</p>}
          </div>
          <ol className={`sd-steps sd-steps-${Math.min(page.how.steps.length, 4)}`}>
            {page.how.steps.map((s, i) => (
              <li key={s.title}>
                <span className="sd-step-num">{s.mark || i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- light: features, image beside text ---------- */}
      {rest.length > 0 && (
      <section className="sd-light sd-features">
        <div className="wrap">
          <div className="sd-center">
            <h2 className="sd-h2">{page.features.title}</h2>
          </div>
          {rest.map((f, i) => (
            <div className={`sd-feature${i % 2 ? ' is-flip' : ''}`} key={f.title}>
              <figure className="sd-fig">
                <div className="sd-media">
                  <FeatureArt art={f.art} tone={f.tone} title={f.title} id={`fa-${page.slug}-${i}`} />
                </div>
              </figure>
              <div>
                {f.who && <p className="sd-kicker">{f.who}</p>}
                <h3 className="sd-h3">{f.title}</h3>
                <p>{f.text}</p>
                {f.points && (
                  <ul className="sd-points">
                    {f.points.map((p) => (
                      <li key={p}>
                        <CheckCircle size={18} aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* ---------- light: scenarios ---------- */}
      {page.scenarios && (
        <section className="sd-light" data-stage="2">
          <div className="wrap">
            <div className="sd-center">
              <h2 className="sd-h2">{page.scenarios.title}</h2>
            </div>
            <div className="sd-cards">
              {page.scenarios.items.map((s) => (
                <article key={s.title}>
                  <h3>{s.title}</h3>
                  <p>
                    <strong>Situation.</strong> {s.situation}
                  </p>
                  <p>
                    <strong>What OBELUS does.</strong> {s.action}
                  </p>
                  <p>
                    <strong>Result.</strong> {s.result}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- light: matrix, straight answers, standards ---------- */}
      {page.matrix && (
        <section className="sd-light">
          <div className="wrap">
            <div className="sd-center">
              <h2 className="sd-h2">{page.matrix.title}</h2>
              {page.matrix.intro && <p className="sd-lead">{page.matrix.intro}</p>}
            </div>
            <div className="sd-table-scroll">
              <table className="sd-table">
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
                      {r.slice(1).map((c, i) => (
                        <td key={i}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      {page.candid && (
        <section className="sd-light">
          <div className="wrap">
            <div className="sd-center">
              <h2 className="sd-h2">{page.candid.title}</h2>
            </div>
            <div className="sd-candid">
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
              <div>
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
      {page.standards && (
        <section className="sd-light">
          <div className="wrap sd-center">
            <h2 className="sd-h2">{page.standards.title}</h2>
            {page.standards.intro && <p className="sd-lead">{page.standards.intro}</p>}
            <ul className="sd-chips">
              {page.standards.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
              {page.standards.more && <li className="sd-chip-more">+ {page.standards.more}</li>}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- light: FAQ ---------- */}
      {page.faq && (
        <section className="sd-light" data-stage="2">
          <div className="wrap sd-faq">
            <h2 className="sd-h2">Questions people ask</h2>
            {page.faq.map((q) => (
              <details key={q.q}>
                <summary>{q.q}</summary>
                <p>{q.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* ---------- light: closing ---------- */}
      <section className="sd-light sd-close">
        <div className="wrap">
          <h2>See OBELUS {page.name} on your own data</h2>
          <p>{page.card}</p>
          <div className="sd-close-actions">
            <Link to="/request-demo" className="btn btn-primary" onClick={close}>
              Book a demo
            </Link>
            {inPage ? (
              <Link to="/products" className="sd-link">
                See all products <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <Link to={`/products/${page.slug}`} className="sd-link" onClick={close}>
                Open the full {page.name} page <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
