import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { courseList } from '../data/courses';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              className="brand-footer-pill"
              aria-label="SkillKoder Home"
            >
              <img
                src="/images/skillkoder-logo.png"
                alt="SkillKoder"
                className="brand-logo"
                height="34"
              />
            </Link>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: '320px' }}>
              {siteConfig.tagline}. Practical live training in LLMs, RAG, Agentic AI &amp; Data
              Science with multilingual doubt support ({siteConfig.languages.join(', ')}).
            </p>
          </div>

          <div>
            <h4>Courses</h4>
            <ul className="footer-links">
              {courseList.map((c) => (
                <li key={c.id}>
                  <Link to={c.slug}>{c.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/free-demo">Book Free Demo Class</Link>
              </li>
              <li>
                <Link to="/placements-and-reviews">Placements &amp; Reviews</Link>
              </li>
              <li>
                <Link to="/blog">GenAI &amp; Data Science Blog</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Registered Office</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '0.5rem' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: 4, color: '#60a5fa' }} />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.area}, {siteConfig.address.city},{' '}
                  {siteConfig.address.state} - {siteConfig.address.pincode}
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Phone size={15} style={{ color: '#60a5fa' }} />
                <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phoneDisplay}</a>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={15} style={{ color: '#60a5fa' }} />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </span>
          <span>Serving Hyderabad (Amberpet, HITEC City, Gachibowli, Kukatpally, Ameerpet) · Live Online</span>
        </div>
      </div>
    </footer>
  );
}
