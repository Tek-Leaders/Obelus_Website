import { Link } from 'react-router-dom';

/*
 * Privacy policy and terms of use. The legal text has not been supplied yet,
 * and none is invented here (skill B8). Replace TEXT[kind].body with the
 * approved wording before launch.
 */
const TEXT = {
  privacy: {
    title: 'Privacy policy',
    body: [
      'Our full privacy policy is being finalised and will be published on this page.',
      'Until then, if you have a question about how OBELUS handles personal data, including anything you send us through the forms on this site, write to info@obelus.in and we will answer you directly.',
    ],
  },
  terms: {
    title: 'Terms of use',
    body: [
      'The terms of use for this website are being finalised and will be published on this page.',
      'Organizations that use the OBELUS platform accept the OBELUS Customer Agreement. Ask us for the current version at info@obelus.in.',
    ],
  },
};

export default function Legal({ kind }) {
  const t = TEXT[kind];
  return (
    <>
      <section className="pg-hero">
        <div className="wrap">
          <h1 className="hero-title">{t.title}</h1>
        </div>
      </section>
      <section className="sec">
        <div className="wrap legal-body">
          {t.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link to="/" className="text-link">
            Back to the home page
          </Link>
        </div>
      </section>
    </>
  );
}
