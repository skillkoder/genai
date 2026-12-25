import { useState } from 'react';
import { CheckCircle2, Lock, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppLink } from '../data/siteConfig';
import { courseList } from '../data/courses';
import { submitLead } from '../utils/leadSubmit';

export default function LeadForm({
  heading = 'Book Your Free Demo Class',
  subheading = 'Leave your details and a career expert will call you to answer questions, share fees and batch timings, and book your free demo class.',
  defaultCourse = 'Generative AI Course (Hyderabad)',
  defaultFormat = 'Online',
  ctaLabel = 'Book My Free Demo',
  onCancel,
  formSource = 'hero_form',
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: defaultCourse,
    format: defaultFormat,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Enter a valid 10-digit Phone / WhatsApp number';
    if (!form.course) next.course = 'Please select a course';
    if (!form.format) next.format = 'Please select a preferred format';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await submitLead({ ...form, mode: form.format, formSource });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please message us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const waText = `Hi SkillKoder! I just requested a free demo class for ${form.course} (${form.format}). Name: ${form.name}, Email: ${form.email}, Phone: ${form.phone}. Please share fees and batch timings.`;
    return (
      <div className="lead-card">
        <div className="lead-success">
          <div className="lead-success-icon">
            <CheckCircle2 size={28} />
          </div>
          <h3>Request Received, {form.name.split(' ')[0]}!</h3>
          <p>
            A career expert will call you shortly regarding <strong>{form.course}</strong> (
            {form.format}) to share fees, batch timings, and your free demo link.
          </p>
          <div className="lead-success-actions">
            <a
              href={buildWhatsAppLink(waText)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-block"
            >
              <MessageCircle size={18} /> Get Details on WhatsApp Now
            </a>
            <button
              type="button"
              className="btn btn-outline btn-sm btn-block"
              onClick={() => {
                setSubmitted(false);
                setForm({ ...form, name: '', email: '', phone: '' });
              }}
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lead-card">
      <div
        className="lead-card-header"
        style={onCancel ? { paddingRight: '2rem' } : undefined}
      >
        <h3>{heading}</h3>
        <p>{subheading}</p>
      </div>

      <form className="form-grid" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor={`${formSource}-name`}>Full Name *</label>
          <input
            id={`${formSource}-name`}
            type="text"
            className="form-control"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor={`${formSource}-email`}>Email *</label>
            <input
              id={`${formSource}-email`}
              type="email"
              className="form-control"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor={`${formSource}-phone`}>Phone / WhatsApp *</label>
            <input
              id={`${formSource}-phone`}
              type="tel"
              className="form-control"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            {errors.phone && <div className="form-error">{errors.phone}</div>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor={`${formSource}-course`}>Course *</label>
          <select
            id={`${formSource}-course`}
            className="form-control"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
          >
            {courseList.map((c) => (
              <option key={c.id} value={c.shortTitle}>
                {c.shortTitle}
              </option>
            ))}
          </select>
          {errors.course && <div className="form-error">{errors.course}</div>}
        </div>

        <div className="form-group">
          <label htmlFor={`${formSource}-format`}>Preferred format *</label>
          <select
            id={`${formSource}-format`}
            className="form-control"
            value={form.format}
            onChange={(e) => setForm({ ...form, format: e.target.value })}
          >
            <option value="Online">Online</option>
            <option value="Hyderabad Classroom (Interest Only)">
              Hyderabad Classroom (Register Interest)
            </option>
          </select>
          <p
            style={{
              fontSize: '0.78rem',
              color: '#475569',
              margin: '0.4rem 0 0',
              lineHeight: 1.45,
            }}
          >
            Current batches are online. Hyderabad classroom delivery is planned; choosing this
            option registers interest, not a booking.
          </p>
          {errors.format && <div className="form-error">{errors.format}</div>}
        </div>

        {submitError && <div className="form-error">{submitError}</div>}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: onCancel ? 'auto 1fr' : '1fr',
            gap: '0.65rem',
            marginTop: '0.25rem',
          }}
        >
          {onCancel && (
            <button type="button" className="btn btn-outline btn-lg" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={submitting}>
            <Send size={17} /> {submitting ? 'Booking...' : ctaLabel}
          </button>
        </div>

        <p className="form-note">
          <Lock size={13} /> Zero spam. A career expert will call with fees &amp; batch timings.
        </p>
      </form>
    </div>
  );
}
