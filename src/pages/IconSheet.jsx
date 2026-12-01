import { OBELUS_LOGOS } from '../components/common/ObelusIcons';

// Local check page for the OBELUS product logos (dev only, not linked).
export default function IconSheet() {
  return (
    <div style={{ padding: 32, background: '#f8f9f1', display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {OBELUS_LOGOS.map(({ key, name, Logo }) => (
        <figure key={key} style={{ margin: 0, textAlign: 'center', width: 160 }}>
          <svg viewBox="-60 -60 120 120" width="160" height="160">
            <Logo p={`sheet-${key}`} />
          </svg>
          <figcaption style={{ fontSize: 14, color: '#0e1726' }}>{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
