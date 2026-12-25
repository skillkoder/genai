import { ArrowRight, Briefcase, FileCheck, MessageSquare, Users } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import TestimonialsSection from '../components/TestimonialsSection';
import WorkflowVisual from '../components/WorkflowVisual';
import { workflowImages } from '../data/workflowVisuals';
import { siteConfig } from '../data/siteConfig';

const steps = [
  {
    icon: FileCheck,
    title: '1. ATS Resume & GitHub Makeover',
    desc: 'We rewrite your resume around deployed AI/data projects, quantified impact, and recruiter search keywords.',
  },
  {
    icon: Users,
    title: '2. 3–4 Live Mock Interviews',
    desc: 'Practice SQL, Python, ML fundamentals, RAG architecture trade-offs, and Agentic AI system design with mentors.',
  },
  {
    icon: MessageSquare,
    title: '3. Portfolio Pitch & Demo Videos',
    desc: 'Record concise 2-minute demos of your top 3 projects so hiring managers immediately see you can ship.',
  },
  {
    icon: Briefcase,
    title: '4. Curated Referrals & Interview Alerts',
    desc: 'Weekly job leads targeting Hyderabad GCCs (HITEC City, Gachibowli), product startups, and remote AI roles.',
  },
];

export default function PlacementsPage({ onOpenLeadModal }) {
  return (
    <>
      <SeoHead
        title="Placements & Career Support | SkillKoder Academy Hyderabad"
        description="Explore SkillKoder Academy’s transparent career support process—resume/LinkedIn reviews, portfolio guidance, mock interviews & technical prep—for Generative AI and Data Science courses."
        keywords="skillkoder reviews, generative ai placement hyderabad, data science placement support hyderabad"
        canonicalPath="/placements-and-reviews"
      />

      <section className="hero" style={{ padding: '2.4rem 0' }}>
        <div className="container text-center">
          <span className="badge badge-dark">Verified Learner Outcomes</span>
          <h1 style={{ maxWidth: 820, margin: '1rem auto' }}>
            Placements, Career Transitions &amp; Student Reviews
          </h1>
          <p className="hero-subtitle" style={{ margin: '0 auto 1.6rem' }}>
            Practical projects + mentor feedback + disciplined interview prep. Here is how our
            learners transition into AI Engineer, Data Scientist, and Analyst roles.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() =>
              onOpenLeadModal({
                title: 'Talk to a Career Counselor',
                ctaLabel: 'Request Free Callback',
              })
            }
          >
            Book Career Counseling Call <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">Career Launch Framework</span>
            <h2>How Our Placement Support Works</h2>
            <p>Honest preparation—no fake “100% guarantee” gimmicks, just skills and relentless coaching.</p>
          </div>
          <div className="grid-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="card">
                  <div className="icon-box">
                    <Icon size={21} />
                  </div>
                  <h3 style={{ fontSize: '1.02rem' }}>{step.title}</h3>
                  <p style={{ fontSize: '0.89rem', marginBottom: 0 }}>{step.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ maxWidth: 980, margin: '1.5rem auto 0' }}>
            <WorkflowVisual {...workflowImages.careerPrep} />
          </div>
        </div>
      </section>

      <TestimonialsSection limit={6} />
    </>
  );
}
