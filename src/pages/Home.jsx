import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Plus,
  BookOpen,
  Presentation,
  Buildings,
  ShieldCheck,
  SquaresFour,
  PlayCircle,
  Handshake,
  ChatCircle,
  CheckCircle,
} from '@phosphor-icons/react';
import Reveal from '../components/common/Reveal';
import CursorShift from '../components/common/CursorShift';
import HeroArt from '../components/common/HeroArt';
import AiGuardArt from '../components/common/AiGuardArt';
import ServiceStory from '../components/common/ServiceStory';
import ProductIcon from '../components/layout/ProductIcon';
import AppWindow from '../components/product/AppWindow';
import { SCREENS } from '../components/product/screens';
import { productPages, productOrder } from '../data/productPages';
import { industries } from '../data/products';
import {
  heroSlides,
  extraCards,
  quickLinks,
  tour,
  solutions,
  audiences,
  governance,
  trustFrameworks,
  homeFaq,
  valueBand,
  platformResources,
  perspectives,
  gettingStarted,
} from '../data/home';
import FinalCta from '../components/common/FinalCta';
import '../styles/product-detail.css';

/*
 * Home page. Design system and page pattern follow microsoft.com (owner
 * request): white page, Segoe UI, blue buttons, hero carousel, quick links,
 * product cards, wide feature panels, a coloured band of cards, light footer.
 * The tabbed "platform", "solutions by need" and "here for you" sections are
 * ideas taken from paloaltonetworks.com.
 */

const AUD_ICONS = {
  briefing: Presentation,
  building: Buildings,
  shield: ShieldCheck,
  book: BookOpen,
  grid: SquaresFour,
  play: PlayCircle,
  handshake: Handshake,
  chat: ChatCircle,
};

function Screen({ id, title }) {
  const Comp = SCREENS[id];
  return (
    <AppWindow title={title}>
      <Comp />
    </AppWindow>
  );
}

function SmartLink({ href, className, children, ...rest }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

function HeroCarousel() {
  const [i, setI] = useState(0);
  // Clicking a service tile on slide 1 opens its full screen story scene.
  const [story, setStory] = useState(null);
  // Autoplay always starts on (owner request 2026-11-19); the pause button
  // below lets anyone stop it.
  const [playing, setPlaying] = useState(true);
  const n = heroSlides.length;
  useEffect(() => {
    if (!playing || story) return undefined;
    const id = setTimeout(() => setI((v) => (v + 1) % n), 8000);
    return () => clearTimeout(id);
  }, [i, playing, n, story]);
  const s = heroSlides[i];

  // Drag (mouse) or swipe (touch) left/right on the hero to change slide
  // (owner request 2026-11-19). Presses that start on a link or button are
  // left alone so clicks still work.
  const dragX = useRef(null);
  const dragged = useRef(false);
  const pick = (id, origin) => {
    if (dragged.current) return; // that was a drag, not a click
    setStory({ id, origin });
  };
  const lastTurn = useRef(0);
  const turn = (dir) => {
    const now = Date.now();
    if (now - lastTurn.current < 900) return; // one slide per gesture
    lastTurn.current = now;
    // Gestures change the slide but do not pause autoplay; the 8 second
    // timer restarts from the new slide. Only the pause button stops it.
    setI((v) => (dir > 0 ? (v + 1) % n : (v - 1 + n) % n));
  };
  const onPointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    dragX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    dragged.current = Math.abs(dx) >= 10;
    if (Math.abs(dx) < 60) return;
    turn(dx < 0 ? 1 : -1);
  };

  // Two finger swipe left/right on a laptop trackpad. Attached natively (not
  // passive) so the browser's own back/forward swipe does not fire on the hero.
  const bandRef = useRef(null);
  const turnRef = useRef(turn);
  turnRef.current = turn;
  useEffect(() => {
    const el = bandRef.current;
    if (!el) return undefined;
    let acc = 0;
    let idle = 0;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      clearTimeout(idle);
      idle = setTimeout(() => {
        acc = 0;
      }, 250);
      acc += e.deltaX;
      if (Math.abs(acc) > 60) {
        turnRef.current(acc > 0 ? 1 : -1);
        acc = 0;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      clearTimeout(idle);
    };
  }, []);

  return (
    <section className="ms-hero" aria-roledescription="carousel" aria-label="Highlights">
      <div
        className="ms-hero-band ms-hero-swipe"
        style={{ background: s.band }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        ref={bandRef}
        onPointerCancel={() => {
          dragX.current = null;
        }}
      >
        <div className={`wrap ms-hero-grid${s.image || s.art ? ' ms-hero-grid--art' : ''}`} aria-live={playing ? 'off' : 'polite'}>
          <div className="ms-hero-copy" key={s.title}>
            {s.badge && <span className="ms-badge">{s.badge}</span>}
            {s.kicker && <p className="ms-hero-kicker">{s.kicker}</p>}
            <h1 className="hero-title">{s.title}</h1>
            <p className="hero-sub">{s.text}</p>
            <div className="ms-actions">
              <SmartLink href={s.href} className="btn btn-primary">
                {s.cta}
              </SmartLink>
              {s.cta2 && (
                <SmartLink href={s.href2} className="btn btn-secondary">
                  {s.cta2}
                </SmartLink>
              )}
            </div>
          </div>
          {s.art ? (
            // The hero artwork stays still (owner request 2026-11-19).
            <div className="ms-hero-media">
              {s.art === 'aiguard' ? (
                <AiGuardArt className="ms-hero-art" title={s.imageAlt} />
              ) : (
                <HeroArt className="ms-hero-art" title={s.imageAlt} onPick={pick} />
              )}
            </div>
          ) : (
          <CursorShift className="ms-hero-media">
            {s.image ? (
              <img className="ms-hero-art" src={s.image} alt={s.imageAlt} width="1200" height="1044" />
            ) : (
              <Screen id={s.screen} title={s.screenTitle} />
            )}
          </CursorShift>
          )}
        </div>
      </div>
      {story && <ServiceStory id={story.id} origin={story.origin} onClose={() => setStory(null)} />}
      <div className="wrap ms-hero-controls">
        <button type="button" className="ms-round" aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <div className="ms-dots">
          {heroSlides.map((sl, k) => (
            <button
              key={sl.title}
              type="button"
              className={k === i ? 'is-on' : ''}
              aria-label={`Slide ${k + 1} of ${n}: ${sl.title}`}
              aria-current={k === i}
              onClick={() => setI(k)}
            />
          ))}
          <button type="button" className="ms-pause" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={14} weight="fill" aria-hidden="true" /> : <Play size={14} weight="fill" aria-hidden="true" />}
          </button>
        </div>
        <button type="button" className="ms-round" aria-label="Next slide" onClick={() => setI((i + 1) % n)}>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

// Recommended card -> story scene id (components/common/ServiceStory.jsx).
const CARD_STORY = {
  siem: 'siem',
  ueba: 'ueba',
  'threat-intelligence': 'threat',
  soar: 'soar',
  'case-management': 'cases',
  'ai-guard': 'aiguard',
  assets: 'assets',
  reports: 'compliance',
};

export default function Home() {
  // Clicking any of the 8 Recommended cards opens that service's full screen
  // story scene, grown from the click point (owner request 2026-11-19).
  const [cardStory, setCardStory] = useState(null);
  const openCard = (key) => (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const origin = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    setCardStory({ id: CARD_STORY[key], origin });
  };
  const [tourTab, setTourTab] = useState(0);
  const [solTab, setSolTab] = useState(0);
  const [audTab, setAudTab] = useState(0);
  const t = tour[tourTab];
  const tp = productPages[t.slug];
  const sol = solutions[solTab];
  const aud = audiences[audTab];

  return (
    <>
      <HeroCarousel />

      {/* ---------- Quick links ---------- */}
      <nav className="ms-quick" aria-label="Quick links">
        <ul>
          {quickLinks.map((q) => (
            <li key={q.label}>
              <SmartLink href={q.href}>
                {q.icon === 'docs' ? <BookOpen size={28} aria-hidden="true" /> : <ProductIcon id={q.icon} size={28} />}
                <span>{q.label}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* ---------- Product cards ---------- */}
      <section className="ms-sec">
        <div className="wrap">
          <h2 className="sec-title">Recommended for you</h2>
          {cardStory && <ServiceStory id={cardStory.id} origin={cardStory.origin} onClose={() => setCardStory(null)} />}
          <div className="ms-cards ms-cards-4">
            {/* Case management (built-in ITSM) takes the graph card's place here
                (owner 2026-11-19); the graph keeps its tile on slide 1. */}
            {productOrder.map((s) => (s === 'graph-investigations' ? 'case-management' : s)).map((slug, k) => {
              const p = productPages[slug];
              return (
                <Reveal as="article" className="ms-card ms-card-story" key={slug} delay={(k % 3) * 60} onClick={openCard(slug)}>
                  <div className="ms-card-img">
                    <img src={p.people.photo} alt={p.people.photoAlt} loading="lazy" />
                  </div>
                  <div className="ms-card-body">
                    <h3>OBELUS {p.cardName || p.name}</h3>
                    <p>{p.card}</p>
                    <button type="button" className="btn btn-primary" aria-label={`Learn more about OBELUS ${p.cardName || p.name}`}>
                      Learn more
                    </button>
                  </div>
                </Reveal>
              );
            })}
            {extraCards.map((c, k) => (
              <Reveal as="article" className="ms-card ms-card-story" key={c.key} delay={(k % 3) * 60} onClick={openCard(c.key)}>
                <div className="ms-card-img">
                  <img src={c.photo} alt={c.alt} loading="lazy" />
                </div>
                <div className="ms-card-body">
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  <button type="button" className="btn btn-primary" aria-label={`Learn more about ${c.name}`}>
                    Learn more
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Value band (Palo Alto) ---------- */}
      <section className="ms-band ms-band-dark bg-sky">
        <div className="wrap ms-value">
          <h2 className="sec-title">{valueBand.title}</h2>
          <ul>
            {valueBand.figures.map(([n, txt]) => (
              <li key={n}>
                <strong>{n}</strong>
                <span>{txt}</span>
              </li>
            ))}
          </ul>
          <Link to={valueBand.link.href} className="btn btn-primary">
            {valueBand.link.label}
          </Link>
        </div>
      </section>

      {/* ---------- Platform tabs (Palo Alto idea) ---------- */}
      <section className="ms-sec" id="products">
        <div className="wrap">
          <h2 className="sec-title">Explore the platform</h2>
          <div className="ms-tabs" role="tablist" aria-label="Platform">
            {tour.map((item, k) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                id={`tour-tab-${k}`}
                aria-selected={tourTab === k}
                aria-controls="tour-panel"
                onClick={() => setTourTab(k)}
              >
                {productPages[item.slug].name}
              </button>
            ))}
          </div>
          {tp.glance && (
            <ul className="ms-facts">
              {tp.glance.slice(0, 3).map(([big, txt]) => (
                <li key={big}>
                  <strong>{big}</strong>
                  <span>{txt}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="ms-tabpanel" role="tabpanel" id="tour-panel" aria-labelledby={`tour-tab-${tourTab}`}>
            <div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <ul className="ticks">
                {t.points.map((pt) => (
                  <li key={pt}>
                    <CheckCircle size={20} aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link to={`/products/${t.slug}`} className="btn btn-primary">
                Explore {tp.name}
              </Link>
              {platformResources[t.slug] && (
                <div className="ms-res">
                  <p>Read more</p>
                  <ul>
                    {platformResources[t.slug].map(([label, href]) => (
                      <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <Screen id={t.screen} title={`OBELUS ${tp.name}`} />
          </div>
        </div>
      </section>

      {/* ---------- Wide panel: AI Guard ---------- */}
      <section className="ms-sec bg-ivory">
        <div className="wrap">
          <Reveal className="ms-panel">
            <div className="ms-panel-copy">
              <span className="ms-badge">New</span>
              <h2 className="sec-title">Secure enterprise AI at the point of use</h2>
              <p>
                Your people use AI chat apps and coding assistants, and your teams are building AI agents. AI Guard shows you all
                of it, stops sensitive data and attacks as they happen, and keeps the proof.
              </p>
              <ul className="ticks">
                {['Check: find every AI app, agent and model', 'Act: mask data, coach people, hold risky actions', 'Prove: audit packs for ISO 42001 and DPDP'].map((x) => (
                  <li key={x}>
                    <CheckCircle size={20} aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link to="/products/ai-guard" className="btn btn-primary">
                Explore AI Guard
              </Link>
            </div>
            <CursorShift className="ms-panel-media" range={16}>
              <Screen id="aig-map" title="OBELUS AI Guard · Live map" />
            </CursorShift>
          </Reveal>
        </div>
      </section>

      {/* ---------- Solutions by need (Palo Alto idea) ---------- */}
      <section className="ms-sec">
        <div className="wrap">
          <h2 className="sec-title">Solutions by need</h2>
          <div className="ms-sol">
            <div className="ms-sol-tabs" role="tablist" aria-label="Solutions by need" aria-orientation="vertical">
              {solutions.map((sl, k) => (
                <button
                  key={sl.tab}
                  type="button"
                  role="tab"
                  id={`sol-tab-${k}`}
                  aria-selected={solTab === k}
                  aria-controls="sol-panel"
                  onClick={() => setSolTab(k)}
                >
                  {sl.tab}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="ms-sol-panel" role="tabpanel" id="sol-panel" aria-labelledby={`sol-tab-${solTab}`}>
              <p className="ms-sol-intro">{sol.text}</p>
              <ul>
                {sol.links.map(([a, b, href]) => (
                  <li key={a}>
                    <SmartLink href={href}>
                      <strong>{a}</strong>
                      <span>{b}</span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Get started (Palo Alto "services") ---------- */}
      <section className="ms-sec bg-sky">
        <div className="wrap">
          <h2 className="sec-title">Get started with our team</h2>
          <ol className="ms-steps">
            {gettingStarted.map((st, k) => (
              <li key={st.title}>
                <span className="ms-step-num">{k + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Wide panel: governance ---------- */}
      <section className="ms-sec">
        <div className="wrap">
          <Reveal className="ms-panel ms-panel-flip">
            <div className="ms-panel-copy">
              <h2 className="sec-title">{governance.title}</h2>
              <p>{governance.intro}</p>
              <ul className="ticks">
                {governance.points.map(([a]) => (
                  <li key={a}>
                    <CheckCircle size={20} aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="ms-frameworks">{trustFrameworks.join(' · ')}</p>
            </div>
            <CursorShift className="ms-panel-media" range={16}>
              <Screen id="aig-compliance" title="OBELUS · Compliance" />
            </CursorShift>
          </Reveal>
        </div>
      </section>

      {/* ---------- Coloured band: industries ---------- */}
      <section className="ms-band bg-lavender" id="industries">
        <div className="wrap">
          <h2 className="sec-title">For regulated industries</h2>
          <div className="ms-cards ms-cards-4">
            {industries.map((ind, k) => (
              <Reveal as="article" className="ms-card" key={ind.title} delay={k * 60}>
                <div className="ms-card-img">
                  <img src={ind.photo} alt={ind.alt} loading="lazy" />
                </div>
                <div className="ms-card-body">
                  <h3>{ind.title}</h3>
                  <p>{ind.text}</p>
                  <Link to="/request-demo" className="btn btn-primary">
                    Talk to us
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Here for you (Palo Alto idea) ---------- */}
      <section className="ms-sec">
        <div className="wrap">
          <h2 className="sec-title">Here for you</h2>
          <div className="ms-tabs" role="tablist" aria-label="Who you are">
            {audiences.map((a, k) => (
              <button
                key={a.tab}
                type="button"
                role="tab"
                id={`aud-tab-${k}`}
                aria-selected={audTab === k}
                aria-controls="aud-panel"
                onClick={() => setAudTab(k)}
              >
                {a.tab}
              </button>
            ))}
          </div>
          <div className="ms-aud" role="tabpanel" id="aud-panel" aria-labelledby={`aud-tab-${audTab}`}>
            {aud.cards.map(([icon, title, text, href]) => {
              const Icon = AUD_ICONS[icon];
              return (
                <SmartLink href={href} className="ms-aud-card" key={title}>
                  <Icon size={32} aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{text}</span>
                </SmartLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Perspectives (Palo Alto) ---------- */}
      <section className="ms-sec">
        <div className="wrap">
          <div className="ms-head-row">
            <h2 className="sec-title">Perspectives</h2>
            <a href="https://learn.obelus.in/" target="_blank" rel="noopener noreferrer" className="text-link">
              View all <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="ms-persp">
            {perspectives.map((pp) => (
              <a key={pp.href} href={pp.href} target="_blank" rel="noopener noreferrer" className="ms-persp-card">
                <span className="ms-kind">{pp.kind}</span>
                <strong>{pp.title}</strong>
                <span>{pp.text}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="ms-sec" id="faq">
        <div className="wrap faq-wrap">
          <div>
            <h2 className="sec-title">Frequently asked questions</h2>
            <p className="sec-intro">
              More answers in the{' '}
              <a href="https://learn.obelus.in/" target="_blank" rel="noopener noreferrer">
                documentation
              </a>
              .
            </p>
          </div>
          <div className="faq">
            {homeFaq.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        title="See OBELUS on the kind of activity your team deals with"
        text="Book a walkthrough. We will show you the products that fit and answer the hard questions straight."
      />
    </>
  );
}
