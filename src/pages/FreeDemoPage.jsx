import { Calendar, CheckCircle2, Clock, Sparkles, Video } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import LeadForm from '../components/LeadForm';
import WorkflowVisual from '../components/WorkflowVisual';
import { workflowImages } from '../data/workflowVisuals';
import { siteConfig } from '../data/siteConfig';

export default function FreeDemoPage() {
  return (
    <>
      <SeoHead
        title="Book Free Live Generative AI & Data Science Demo Class | SkillKoder Academy"
        description="Attend a free 60-minute live demo session on Generative AI, RAG, Agentic AI & Data Science. Build a working LLM app live and get the full syllabus & career roadmap."
        keywords="free generative ai demo class hyderabad, data science demo class online, live llm workshop india"
        canonicalPath="/free-demo"
      />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-dark">
              <Sparkles size={14} /> Free 60-Minute Live Session
            </span>
            <h1>Attend Our Free Generative AI &amp; Data Science Demo Class</h1>
            <p className="hero-subtitle">
              Don’t just read a syllabus—experience our teaching style live. Watch a mentor build a
              working RAG AI app from scratch, explore real hiring expectations, and get your
              questions answered live.
            </p>

            <ul className="hero-highlights">
              <li>
                <CheckCircle2 size={17} /> Live build: PDF-to-RAG Q&amp;A assistant
              </li>
              <li>
                <CheckCircle2 size={17} /> 2027 career roadmap (Fresher vs Experienced)
              </li>
              <li>
                <CheckCircle2 size={17} /> Fee breakdown &amp; early-bird scholarship code
              </li>
              <li>
                <CheckCircle2 size={17} /> Live Q&amp;A in English, Telugu &amp; Hindi
              </li>
            </ul>

            <div className="hero-meta-strip">
              <span className="hero-meta-item">
                <Calendar size={15} /> {siteConfig.nextBatch.date}
              </span>
              <span className="hero-meta-item">
                <Clock size={15} /> 60 Minutes · Live Q&amp;A
              </span>
              <span className="hero-meta-item">
                <Video size={15} /> 100% Live Online (Zoom)
              </span>
            </div>
          </div>

          <LeadForm
            heading="Reserve Your Free Demo Seat"
            subheading="Instant live demo joining link + syllabus PDF sent to your WhatsApp."
            ctaLabel="Confirm Free Demo Seat"
            formSource="free_demo_page"
          />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container" style={{ maxWidth: 980 }}>
          <WorkflowVisual {...workflowImages.freeDemo} />
        </div>
      </section>
    </>
  );
}
