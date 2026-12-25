import { Clock, ExternalLink, Languages, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, siteConfig } from '../data/siteConfig';

export default function HyderabadLocation() {
  return (
    <section className="section">
      <div className="container location-grid">
        <div>
          <span className="badge badge-blue">SkillKoder · Hyderabad Base</span>
          <h2 className="mt-2" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)' }}>
            Based in Hyderabad — Live Instructor-Led Training Everywhere
          </h2>
          <p>
            Join our interactive live online cohorts built for learners across HITEC City,
            Gachibowli, Madhapur, Kukatpally, Ameerpet, and Amberpet—plus remote learners across
            India and worldwide. Physical classroom options in Hyderabad are planned as we expand.
          </p>

          <ul className="location-list">
            <li>
              <MapPin size={19} />
              <span>
                <strong>Registered Office:</strong> {siteConfig.address.line1},{' '}
                {siteConfig.address.area}, {siteConfig.address.city}, {siteConfig.address.state} -{' '}
                {siteConfig.address.pincode}
              </span>
            </li>
            <li>
              <Clock size={19} />
              <span>
                <strong>Counseling Hours:</strong> {siteConfig.hours}
              </span>
            </li>
            <li>
              <Languages size={19} />
              <span>
                <strong>Doubt Clarification:</strong> {siteConfig.languages.join(' · ')}
              </span>
            </li>
            <li>
              <Phone size={19} />
              <span>
                <strong>Phone / WhatsApp:</strong>{' '}
                <a href={`tel:${siteConfig.phoneHref}`} style={{ color: '#2563eb', fontWeight: 600 }}>
                  {siteConfig.phoneDisplay}
                </a>
              </span>
            </li>
          </ul>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href={buildWhatsAppLink('Hi SkillKoder! I am from Hyderabad and would like counseling on your Generative AI & Data Science batches.')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>
            <a
              href={siteConfig.address.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              View Office on Maps <ExternalLink size={15} />
            </a>
          </div>
        </div>

        <div className="map-card">
          <div className="icon-box" style={{ margin: '0 auto 1rem', width: 56, height: 56 }}>
            <MapPin size={26} />
          </div>
          <h3>{siteConfig.address.area}, Hyderabad - {siteConfig.address.pincode}</h3>
          <p style={{ maxWidth: 380, margin: '0 auto 1.25rem' }}>
            {siteConfig.address.landmark}. Attend live sessions online with HD recordings, direct
            mentor Q&amp;A, and dedicated portfolio reviews.
          </p>
          <div className="chip-wrap">
            <span className="chip">Amberpet</span>
            <span className="chip">HITEC City</span>
            <span className="chip">Gachibowli</span>
            <span className="chip">Madhapur</span>
            <span className="chip">Kukatpally</span>
            <span className="chip">Live Online</span>
          </div>
        </div>
      </div>
    </section>
  );
}
