import { MapPin, EnvelopeSimple, Phone } from '@phosphor-icons/react';
import ContactForm from '../components/contact/ContactForm';
import { offices } from '../data/contact';

export default function Contact() {
  return (
    <>
      <section className="pg-hero">
        <div className="wrap">
          <h1 className="hero-title">Talk to our team</h1>
          <p className="hero-sub">Tell us what you need and the right person will get back to you. You can also reach any of our offices directly.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap form-grid">
          <div className="form-side">
            <h2>Our offices</h2>
            <div className="offices stack">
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
                  <a href={`tel:${o.phone.replace(/\s/g, '')}`}>
                    <Phone size={16} aria-hidden="true" />
                    {o.phone}
                  </a>
                  <a href={`mailto:${o.email}`}>
                    <EnvelopeSimple size={16} aria-hidden="true" />
                    {o.email}
                  </a>
                  {o.mapQuery && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin size={16} aria-hidden="true" />
                      View on map
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
