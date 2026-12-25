import { useEffect } from 'react';
import { X } from 'lucide-react';
import LeadForm from './LeadForm';

export default function LeadModal({ open, onClose, title, course, ctaLabel }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Book Your Free Demo Class'}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close popup" onClick={onClose}>
          <X size={18} />
        </button>
        <LeadForm
          heading={title || 'Book Your Free Demo Class'}
          subheading="Leave your details and a career expert will call you to answer questions, share fees and batch timings, and book your free demo class."
          defaultCourse={course}
          defaultFormat="Online"
          ctaLabel={ctaLabel || 'Book My Free Demo'}
          onCancel={onClose}
          formSource="modal_form"
        />
      </div>
    </div>
  );
}
