import { Award, CheckCircle2, HelpCircle, Lightbulb, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function CourseExtras({ course, extras }) {
  if (!extras) return null;

  return (
    <>
      {/* 1. Simple Plain-English Understanding */}
      <section className="section section-soft">
        <div className="container" style={{ maxWidth: 980 }}>
          <div className="section-head" style={{ maxWidth: 780 }}>
            <span className="badge badge-green">
              <Lightbulb size={13} /> Simple Explanation
            </span>
            <h2>{extras.simpleTitle}</h2>
            <p>{extras.simpleIntro}</p>
          </div>

          <div className="grid-4">
            {extras.simplePoints.map((pt) => (
              <div key={pt.label} className="card">
                <h3 style={{ fontSize: '1.02rem', color: '#2563eb', marginBottom: '0.35rem' }}>
                  {pt.label}
                </h3>
                <p style={{ fontSize: '0.89rem', marginBottom: 0 }}>{pt.text}</p>
              </div>
            ))}
          </div>

          {extras.multimodalNote && (
            <div
              className="card mt-2"
              style={{
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
                background: '#eff6ff',
                borderColor: '#bfdbfe',
              }}
            >
              <Sparkles size={20} style={{ color: '#2563eb', flexShrink: 0, marginTop: 2 }} />
              <p style={{ margin: 0, fontSize: '0.92rem', color: '#1e3a8a' }}>
                {extras.multimodalNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 2. Prerequisites & Backup Support + Interview Prep */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="card">
              <span className="badge badge-blue" style={{ marginBottom: '0.65rem' }}>
                Prerequisites &amp; Support
              </span>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
                Easy to Start — Full Backup Support
              </h2>
              <ul className="check-list">
                {extras.prerequisites.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
                <li>
                  <CheckCircle2 size={16} />
                  <span>Missed a live class? Session recordings provided for revision</span>
                </li>
              </ul>
            </div>

            <div className="card">
              <span className="badge badge-amber" style={{ marginBottom: '0.65rem' }}>
                <HelpCircle size={12} /> Interview Prep
              </span>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
                Curated Interview Topics We Practice
              </h2>
              <ul className="check-list">
                {extras.interviewTopics.map((topic) => (
                  <li key={topic}>
                    <CheckCircle2 size={16} />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Course Completion Certificate Visual */}
      <section className="section section-soft">
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="cert-showcase">
            <div>
              <span className="badge badge-blue">
                <Award size={13} /> Completion Certificate
              </span>
              <h2 className="mt-1" style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)' }}>
                Earn a SkillKoder Academy Completion Certificate
              </h2>
              <p>
                After finishing the live cohort and submitting your practical capstone project, you
                receive a course completion certificate from <strong>{siteConfig.brandName}</strong>{' '}
                that you can share on LinkedIn and your resume alongside your real GitHub demos.
              </p>
              <ul className="check-list">
                <li>
                  <CheckCircle2 size={16} /> No separate exam or hidden certificate fee
                </li>
                <li>
                  <CheckCircle2 size={16} /> Paired with deployed portfolio proof recruiters can inspect
                </li>
              </ul>
            </div>

            <div className="cert-mock" aria-label="Sample SkillKoder completion certificate preview">
              <div className="cert-mock-inner">
                <div className="cert-brand">
                  <img
                    src="/images/skillkoder-logo.png"
                    alt="SkillKoder"
                    style={{ height: 32, width: 'auto', display: 'block' }}
                  />
                </div>
                <span className="cert-label">Certificate of Completion</span>
                <p className="cert-line">This certifies successful completion of</p>
                <div className="cert-course">{course.shortTitle}</div>
                <div className="cert-meta">
                  <span>{course.duration.split('·')[0].trim()}</span>
                  <span>·</span>
                  <span>Hyderabad · Live Online</span>
                </div>
                <div className="cert-footer">
                  <span>Sample Preview</span>
                  <span>skillkoder.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
