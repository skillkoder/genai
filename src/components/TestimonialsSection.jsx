import { Star } from 'lucide-react';
import { testimonials } from '../data/blogPosts';

export default function TestimonialsSection({ limit = 3 }) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;

  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-head">
          <span className="badge badge-green">Learner Feedback (Sample Layout — Replace With Verified Reviews)</span>
          <h2>Built Around Real Skills &amp; Honest Career Support</h2>
          <p>Update src/data/blogPosts.js with your verified Google &amp; LinkedIn student reviews before launch.</p>
        </div>

        <div className="grid-3">
          {items.map((item) => (
            <article key={item.name} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="stars" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="quote">“{item.quote}”</p>
              <div className="testimonial-author" style={{ marginTop: 'auto' }}>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
                <span style={{ color: '#2563eb', fontWeight: 500, marginTop: '0.15rem' }}>
                  {item.prev} · {item.course}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
