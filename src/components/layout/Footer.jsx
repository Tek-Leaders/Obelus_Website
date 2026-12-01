import { Link } from 'react-router-dom';
import { LinkedinLogo, EnvelopeSimple } from '@phosphor-icons/react';
import { productPages, productOrder } from '../../data/productPages';

const LEARN_URL = 'https://learn.obelus.in/';
const LINKEDIN_URL = 'https://www.linkedin.com/company/obelussiem/';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
    <div className="follow">
      <p>Follow OBELUS</p>
      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="OBELUS on LinkedIn">
        <LinkedinLogo size={22} weight="fill" aria-hidden="true" />
      </a>
    </div>
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <img src="/assets/img/obelus/obelus-on-light.png" alt="OBELUS Realtime Security" width="98" height="32" />
            <p>Security operations and AI security on one platform. See what is happening, respond with the right checks and keep the evidence.</p>
            <div className="ftr-social">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="OBELUS on LinkedIn">
                <LinkedinLogo size={18} aria-hidden="true" />
              </a>
              <a href="mailto:info@obelus.in" aria-label="Email info@obelus.in">
                <EnvelopeSimple size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3>Products</h3>
            <ul>
              {productOrder.map((slug) => (
                <li key={slug}>
                  <Link to={`/products/${slug}`}>{productPages[slug].name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Platform</h3>
            <ul>
              <li>
                <Link to="/products">All products</Link>
              </li>
              <li>
                <Link to="/#how">How it works</Link>
              </li>
              <li>
                <Link to="/#integrations">Integrations</Link>
              </li>
              <li>
                <Link to="/#industries">Industries</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Resources</h3>
            <ul>
              <li>
                <a href={LEARN_URL} target="_blank" rel="noopener noreferrer">
                  Documentation
                </a>
              </li>
              <li>
                <Link to="/#faq">FAQ</Link>
              </li>
              <li>
                <Link to="/request-demo">Book a demo</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link to="/about">About OBELUS</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <a href="mailto:info@obelus.in">info@obelus.in</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ftr-bottom">
          <span>© {year} OBELUS. All rights reserved.</span>
          <span className="ftr-legal">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
          </span>
        </div>
      </div>
    </footer>
    </>
  );
}
