import { CheckCircle } from '@phosphor-icons/react';
import RDForm from '../components/requestDemo/RDForm';

const EXPECT = [
  ['A conversation first', 'We start with what you run, what you need to protect and who you report to.'],
  ['Only the products that fit', 'SIEM, UEBA, threat intelligence, SOAR, investigation or AI Guard, depending on your needs.'],
  ['Realistic activity', 'Alerts, cases, AI prompts and agent actions on sample data that looks like a working day.'],
  ['Straight answers', 'What is built today, what is planned, and how licensing and data residency work.'],
];

export default function RequestDemo() {
  return (
    <>
      <section className="pg-hero">
        <div className="wrap">
          <h1 className="hero-title">
            <span style={{ display: 'block' }}>See OBELUS working</span>
            <span style={{ display: 'block' }}>on your kind of day</span>
          </h1>
          <p className="hero-sub">
            Tell us a little about your organization and we will set up a walkthrough with someone who knows security
            operations.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap form-grid">
          <div className="form-side">
            <h2>What to expect</h2>
            <ul>
              {EXPECT.map(([a, b]) => (
                <li key={a}>
                  <CheckCircle size={20} aria-hidden="true" />
                  <div>
                    {a}
                    <span>{b}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="sec-intro">
              Prefer to read first? The full documentation is public at{' '}
              <a href="https://learn.obelus.in/" target="_blank" rel="noopener noreferrer">
                learn.obelus.in
              </a>
              .
            </p>
          </div>
          <RDForm />
        </div>
      </section>
    </>
  );
}
