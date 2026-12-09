import { webinarRegisterHero } from '../../data/webinar';
import Reveal from '../common/Reveal';

export default function WebinarHero() {
  return (
    <div className="rd-hero-copy">
      <Reveal>
        <p className="rd-eyebrow">
          <img src="/assets/img/obelus/obelus-icon.png" alt="" className="rd-eyebrow-icon" />
          {webinarRegisterHero.eyebrow}
        </p>
        <h1 className="rd-title">{webinarRegisterHero.title}</h1>
        <p className="rd-body">{webinarRegisterHero.body}</p>
      </Reveal>

      <Reveal delay={120} as="ul" className="wr-details">
        {webinarRegisterHero.details.map((detail) => (
          <li key={detail.label}>
            <span className="wr-details-label">{detail.label}</span>
            <span className="wr-details-value">{detail.value}</span>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
