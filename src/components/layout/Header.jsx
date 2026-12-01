import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CaretDown, ArrowRight } from '@phosphor-icons/react';
import { promo } from '../../data/home';
import { productPages } from '../../data/productPages';
import { productGroups } from '../../data/products';
import ProductIcon from './ProductIcon';


/**
 * Floating navigation bar (skill B7): compact, centred, translucent over a
 * blur. Products open a mega menu; on small screens everything moves into a
 * full height panel whose links rise in one after another.
 */
export default function Header() {
  const [open, setOpen] = useState(false); // mega menu
  const [mobile, setMobile] = useState(false);
  const navRef = useRef(null);
  const { pathname } = useLocation();
  const onProducts = pathname.startsWith('/products');
  const [showPromo, setShowPromo] = useState(() => {
    try {
      return window.sessionStorage.getItem('obelus-promo-dismissed') !== '1';
    } catch {
      return true;
    }
  });
  const dismissPromo = () => {
    setShowPromo(false);
    try {
      window.sessionStorage.setItem('obelus-promo-dismissed', '1');
    } catch {
      /* storage blocked: hidden for this page view only */
    }
  };

  useEffect(() => {
    setOpen(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => navRef.current && !navRef.current.contains(e.target) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMobile(false);
    if (mobile) document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [mobile]);

  // Items in the mobile panel, in reading order, for the staggered entrance.
  let order = 0;
  const rise = () => {
    const i = order++;
    return { className: 'rise', style: { transitionDelay: mobile ? `${Math.min(i * 60, 400)}ms` : '0ms' } };
  };

  return (
    <>
      <header className="nav">
        {showPromo && (
          <div className="promo">
            <div className="promo-in">
              <img src="/assets/img/photos/aiguard-laptop.webp" alt="" width="48" height="48" />
              <div className="promo-copy">
                <strong>{promo.title}</strong>
                <span>{promo.text}</span>
              </div>
              <button type="button" className="promo-dismiss" onClick={dismissPromo}>
                No, thanks
              </button>
              <Link to={promo.href} className="btn btn-primary btn-sm">
                {promo.cta}
              </Link>
            </div>
          </div>
        )}
        <div className="nav-bar">
          <Link to="/" className="nav-logo" aria-label="OBELUS home">
            <img src="/assets/img/obelus/obelus-on-light.png" alt="OBELUS Realtime Security" width="98" height="32" />
          </Link>

          <ul className="nav-links" ref={navRef}>
            <li onMouseLeave={() => setOpen(false)}>
              <button
                type="button"
                className={`nav-link${onProducts ? ' is-current' : ''}`}
                aria-expanded={open}
                aria-controls="mega-products"
                onClick={() => setOpen((v) => !v)}
                onMouseEnter={() => setOpen(true)}
              >
                Products <CaretDown size={14} aria-hidden="true" />
              </button>
              <div className="mega" id="mega-products" hidden={!open}>
                {productGroups.map((g) => (
                  <div className="mega-group" key={g.title}>
                    <h3>{g.title}</h3>
                    <ul>
                      {g.slugs.map((slug) => {
                        const p = productPages[slug];
                        return (
                          <li key={slug}>
                            <NavLink to={`/products/${slug}`}>
                              <span className="mega-icon">
                                <ProductIcon id={p.icon} size={18} />
                              </span>
                              <span>
                                <strong>{p.name}</strong>
                                <small>{p.card}</small>
                              </span>
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
                <div className="mega-foot">
                  <span>Each product works on its own, or with the others on one sign in.</span>
                  <Link to="/products" className="text-link btn-sm">
                    All products <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </li>
            <li>
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav-link">
                Contact
              </NavLink>
            </li>
          </ul>

          <Link to="/request-demo" className="btn btn-primary btn-sm">
            Book a demo
          </Link>
          <button
            type="button"
            className="nav-burger"
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            onClick={() => setMobile((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav className={`mnav${mobile ? ' is-open' : ''}`} id="mobile-nav" aria-label="Main" aria-hidden={!mobile}>
        {productGroups.map((g) => (
          <div key={g.title}>
            <h3 {...rise()}>{g.title}</h3>
            <ul>
              {g.slugs.map((slug) => (
                <li key={slug} {...rise()}>
                  <NavLink to={`/products/${slug}`} tabIndex={mobile ? 0 : -1}>
                    {productPages[slug].name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <h3 {...rise()}>Company</h3>
        <ul>
          {[
            ['/products', 'All products'],
            ['/about', 'About'],
            ['/contact', 'Contact'],
          ].map(([to, label]) => (
            <li key={to} {...rise()}>
              <NavLink to={to} end tabIndex={mobile ? 0 : -1}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/request-demo" className="btn btn-primary btn-lg rise" style={rise().style} tabIndex={mobile ? 0 : -1}>
          Book a demo
        </Link>
      </nav>
    </>
  );
}
