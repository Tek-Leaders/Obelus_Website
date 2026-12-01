import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Pause, Play, X, CaretDown } from '@phosphor-icons/react';
import { productPages } from '../../data/productPages';
import { extraCards } from '../../data/home';
import { THEMES, sceneAlign } from './storyScenes';
import StoryDetail from './StoryDetail';
// Story titles use Source Serif 4 (OFL), bundled locally (owner 2026-11-19).
import '@fontsource-variable/source-serif-4/opsz.css';

/**
 * Full screen "story" scene that opens when a visitor clicks one of the eight
 * service tiles on the first hero slide or one of the 8 Recommended cards (owner request 2026-11-19, modelled on
 * the unlocked.microsoft.com hero): a dark, slowly moving backdrop of light
 * strands and floating particles, an underlined kicker, a large serif title and
 * the service text, with a round pause button top left. The scene grows out of
 * the tile that was clicked. Copy comes from the product pages (no new claims).
 */

const fromPage = (slug) => {
  const p = productPages[slug];
  return { title: p.hero.title.join(' '), text: p.hero.lead, href: `/products/${slug}`, cta: `Explore ${p.name}`, slug };
};
const card = (key) => extraCards.find((c) => c.key === key);

// Colours and animation per service live in storyScenes.js.
export const STORIES = {
  siem: { kicker: 'SIEM', ...fromPage('siem') },
  ueba: { kicker: 'UEBA', ...fromPage('ueba') },
  aiguard: { kicker: 'AI Guard', ...fromPage('ai-guard') },
  compliance: {
    kicker: 'Audit-ready reports',
    title: 'Proof your auditors can check',
    text: card('reports').text,
    href: card('reports').href,
    cta: 'Read about reports',
  },
  threat: { kicker: 'Threat intelligence', ...fromPage('threat-intelligence') },
  soar: { kicker: 'SOAR', ...fromPage('soar') },
  graph: { kicker: 'Graph investigation', ...fromPage('graph-investigations') },
  cases: { kicker: 'Case management', ...fromPage('case-management') },
  assets: {
    kicker: 'Asset management',
    title: 'Every machine, one list',
    text: card('assets').text,
    href: card('assets').href,
    cta: 'Read about assets',
  },
};

// Real cinematic footage behind each story (owner 2026-11-19: "realistic,
// like Microsoft's"). Free Pexels clips, see public/assets/video/story/
// CREDITS.txt. A colour tint brings each clip into the service's palette and
// a shade on the text side keeps the words readable. People who prefer
// reduced motion get the still poster frame.
// How strongly each clip is re-coloured toward the service colour.
const TINT = { siem: 0.25, ueba: 0.55, aiguard: 0.2, threat: 0.1, soar: 0.45, graph: 0.35, cases: 0.08, assets: 0.3, compliance: 0.15 };

function Backdrop({ id, playing }) {
  const ref = useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing, reduce]);
  const th = THEMES[id] || THEMES.siem;
  return (
    <div className="story-media" aria-hidden="true">
      <video
        ref={ref}
        className="story-video"
        src={`/assets/video/story/${id}.mp4`}
        poster={`/assets/video/story/${id}.webp`}
        muted
        loop
        playsInline
        autoPlay={!reduce}
        preload="auto"
      />
      <div className="story-tint" style={{ background: th.glow, opacity: TINT[id] ?? 0.3 }} />
      <div className={`story-shade shade-${sceneAlign(id)}`} />
    </div>
  );
}

// Which background colour is showing (0 dark, 1 medium, 2 light): changes
// as each marked section reaches mid screen, and back when scrolling up.
// Works inside the pop-up (scroll container) or on a page (window).
function useStage(scrollRef) {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const el = scrollRef ? scrollRef.current : null;
    const target = el || window;
    const onScroll = () => {
      const top0 = el ? el.getBoundingClientRect().top : 0;
      const h = el ? el.clientHeight : window.innerHeight;
      const root = el || document;
      let st = 0;
      root.querySelectorAll('[data-stage]').forEach((sec) => {
        if (sec.getBoundingClientRect().top - top0 < h * 0.55) st = Math.max(st, Number(sec.dataset.stage));
      });
      setStage(st);
    };
    target.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => target.removeEventListener('scroll', onScroll);
  }, [scrollRef]);
  return stage;
}

const themeVars = (id) => {
  const th = THEMES[id] || THEMES.siem;
  return { '--sd-dark': th.top, '--sd-dark2': th.bottom, '--sd-accent': th.strand, '--sd-mid': th.mid, '--sd-light': th.light };
};

// The hero: video, pause button, kicker, serif title, text, scroll prompt.
function StoryHero({ id, s, onDown, page = false }) {
  const [playing, setPlaying] = useState(true);
  const Title = page ? 'h1' : 'h2';
  return (
    <section className={`story-hero${page ? ' story-hero--page' : ''}`}>
      <Backdrop id={id} playing={playing} />
      <button type="button" className="story-round story-pause" aria-label={playing ? 'Pause animation' : 'Play animation'} onClick={() => setPlaying((p) => !p)}>
        {playing ? <Pause size={20} weight="fill" aria-hidden="true" /> : <Play size={20} weight="fill" aria-hidden="true" />}
      </button>
      <div className={`story-copy align-${sceneAlign(id)}`}>
        <p className="story-kicker">{s.kicker}</p>
        <Title className="story-title">{s.title}</Title>
        <p className="story-text">{s.text}</p>
        <button type="button" className="story-cta" onClick={onDown}>
          Read the full story <CaretDown size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

// Product slug -> story id. Every /products/<slug> page uses the story
// design too (owner 2026-11-19: "update everywhere with new pages").
export const SLUG_STORY = {
  siem: 'siem',
  ueba: 'ueba',
  'threat-intelligence': 'threat',
  soar: 'soar',
  'graph-investigations': 'graph',
  'ai-guard': 'aiguard',
  'case-management': 'cases',
};

/** The story as a normal page (used by /products/:slug). */
export function StoryPage({ id }) {
  const s = STORIES[id];
  const stage = useStage(null);
  const [hdr, setHdr] = useState(0);
  useEffect(() => {
    const h = document.querySelector('header.nav');
    setHdr(h ? h.getBoundingClientRect().height : 0);
  }, []);
  if (!s) return null;
  const page = s.slug ? productPages[s.slug] : null;
  const down = () => window.scrollTo({ top: window.innerHeight - hdr, behavior: 'smooth' });
  return (
    <div className="story-page" style={{ ...themeVars(id), '--hdr': `${hdr}px` }}>
      <StoryHero id={id} s={s} onDown={down} page />
      <div className={`story-body stage-${stage}`}>
        <StoryDetail page={page} story={s} inPage />
      </div>
    </div>
  );
}

/** The story as a full screen pop-up over the home page. */
export default function ServiceStory({ id, origin, onClose }) {
  const s = STORIES[id];
  const [closing, setClosing] = useState(false);
  const closeRef = useRef(null);
  const scrollRef = useRef(null);
  const stage = useStage(scrollRef);

  // Opening a story adds a browser history entry, so the browser's Back
  // button closes the story and returns to the home page where the visitor
  // was (owner 2026-11-19). X and Esc go back through history too, so the
  // entry never lingers.
  const finish = () => {
    setClosing(true);
    setTimeout(onClose, 450);
  };
  const close = () => {
    if (window.history.state && window.history.state.obelusStory === id) window.history.back();
    else finish();
  };
  useEffect(() => {
    if (!(window.history.state && window.history.state.obelusStory === id)) {
      window.history.pushState({ ...(window.history.state || {}), obelusStory: id }, '', `#${id}`);
    }
    const onPop = () => finish();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!s) return null;
  // The scene opens below the site header, which stays visible on top.
  const top = Math.max(0, document.querySelector('header.nav')?.getBoundingClientRect().bottom || 0);
  const ox = origin ? `${origin.x}px` : '50%';
  const oy = origin ? `${origin.y - top}px` : '50%';
  const page = s.slug ? productPages[s.slug] : null;
  const down = () => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.clientHeight, behavior: 'smooth' });
  };

  return createPortal(
    <div
      className={`story${closing ? ' is-closing' : ''}`}
      style={{ '--ox': ox, '--oy': oy, top, ...themeVars(id) }}
      role="dialog"
      aria-modal="true"
      aria-label={`${s.kicker}: ${s.title}`}
    >
      <div className="story-scroll" ref={scrollRef}>
        <StoryHero id={id} s={s} onDown={down} />
        <div className={`story-body stage-${stage}`}>
          <StoryDetail page={page} story={s} onClose={onClose} />
        </div>
      </div>
      <button type="button" ref={closeRef} className="story-round story-close" aria-label="Close" onClick={close}>
        <X size={20} aria-hidden="true" />
      </button>
    </div>,
    document.body
  );
}
