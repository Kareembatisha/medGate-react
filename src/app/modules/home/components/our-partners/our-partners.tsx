import { useState } from 'react';
import './our-partners.scoped.scss';

const PARTNERS = ['Abba Private Hospital', 'KAFD', 'Princess Nourah University', 'Partner 4', 'Partner 5'].map((name, i) => ({
  name,
  image: `assets/partener-${i + 1}.png`,
}));

/** Ported as is; the Angular home page keeps it commented out. */
export function OurPartners() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="partners-container">
      <div className="partners-marquee" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="marquee-track" style={{ animationDuration: '30s', animationPlayState: paused ? 'paused' : 'running' }}>
          {/* The list is duplicated for a seamless loop. */}
          {[...PARTNERS, ...PARTNERS].map((partner, i) => (
            <div className="partner-logo" key={i}>
              <img src={partner.image} alt={partner.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
