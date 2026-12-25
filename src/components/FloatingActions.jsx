import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, siteConfig } from '../data/siteConfig';

export default function FloatingActions({ onOpenLeadModal }) {
  return (
    <>
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={19} /> WhatsApp Us
      </a>

      <div className="mobile-bottom-bar" role="region" aria-label="Quick contact actions">
        <a href={`tel:${siteConfig.phoneHref}`}>
          <Phone size={16} /> Call
        </a>
        <a href={buildWhatsAppLink()} target="_blank" rel="noreferrer" className="m-wa">
          <MessageCircle size={16} /> WhatsApp
        </a>
        <button
          type="button"
          className="m-demo"
          onClick={() =>
            onOpenLeadModal({
              title: 'Book Free Demo Class',
              ctaLabel: 'Book Free Seat',
            })
          }
        >
          <CalendarCheck size={16} /> Free Demo
        </button>
      </div>
    </>
  );
}
