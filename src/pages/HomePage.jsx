import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Code2,
  Globe2,
  Languages,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import LeadForm from '../components/LeadForm';
import MentorsSection from '../components/MentorsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import HyderabadLocation from '../components/HyderabadLocation';
import WorkflowVisual from '../components/WorkflowVisual';
import ProjectWorkflow from '../components/ProjectWorkflow';
import { workflowImages } from '../data/workflowVisuals';
import { courseList } from '../data/courses';
import { blogPosts } from '../data/blogPosts';
import { buildWhatsAppLink, siteConfig } from '../data/siteConfig';

const whyChooseUs = [
  {
    icon: Code2,
    title: 'Production GenAI, Not Toy Prompts',
    desc: 'Go past basic ChatGPT demos into Hybrid RAG, LangGraph, CrewAI, MCP tool servers, fine-tuning, and LLMOps cloud deployment.',
  },
  {
    icon: Users,
    title: 'Small Live Batches (Max 25)',
    desc: 'Every session is 100% live instructor-led with real-time screen debugging—plus same-day HD recordings with lifetime access.',
  },
  {
    icon: Languages,
    title: 'English, Telugu & Hindi Support',
    desc: 'Clear English classes with optional Telugu & Hindi doubt clarification during labs so non-CS learners never feel stuck.',
  },
  {
    icon: Briefcase,
    title: 'Placement & Portfolio Focus',
    desc: 'Build deployed GitHub projects, attend mock technical interviews, polish your resume & LinkedIn, and tap Hyderabad hiring networks.',
  },
  {
    icon: Globe2,
    title: 'Live Online (Hyderabad & Global)',
    desc: 'Join 100% live instructor-led cohorts from anywhere in Hyderabad, India, or worldwide—with physical classroom expansion planned in Hyderabad.',
  },
  {
    icon: Award,
    title: 'Transparent Fees & 0% EMI',
    desc: 'Honest pricing without ₹2L+ university markups. Monthly installment options and early-bird demo scholarships available.',
  },
];

export default function HomePage({ onOpenLeadModal }) {
  const [filter, setFilter] = useState('all');
  const filteredCourses = courseList.filter((course) => {
    if (filter === 'all') return true;
    if (filter === 'genai') return /genai|agentic|prompt|rag/i.test(course.id);
    if (filter === 'data') return /ds-|data-analytics|power-bi|python/i.test(course.id);
    if (filter === 'online') return course.slug.includes('online') || course.id === 'rag-llm-eng';
    return true;
  });

  return (
    <>
      <SeoHead
        title="Generative AI & Data Science Course in Hyderabad & Online | SkillKoder Academy"
        description="Build job-ready skills with SkillKoder Academy’s Generative AI course in Hyderabad, Data Science course in Hyderabad, and live online GenAI cohort. LLMs, RAG, Agentic AI, projects & honest career support."
        keywords="skillkoder, generative ai course in hyderabad, data science course in hyderabad, generative ai course online, data analytics hyderabad, prompt engineering course"
        canonicalPath="/"
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-dark">
              <Sparkles size={14} /> SkillKoder Academy · Hyderabad &amp; Live Online
            </span>
            <h1>
              Build a High-Growth Career in{' '}
              <span className="gradient-text">Generative AI &amp; Data Science</span>
            </h1>
            <p className="hero-subtitle">
              Live instructor-led cohorts from <strong>SkillKoder (Hyderabad)</strong> for working
              professionals, developers, and freshers. Master LLMs, RAG, Agentic AI, Data Science
              &amp; Data Analytics with honest, project-first mentorship.
            </p>

            <ul className="hero-highlights">
              <li>
                <CheckCircle2 size={17} /> 100% Live Coding + Deployed Projects
              </li>
              <li>
                <CheckCircle2 size={17} /> Honest Career Prep &amp; Mock Interviews
              </li>
              <li>
                <CheckCircle2 size={17} /> English, Telugu &amp; Hindi Doubt Support
              </li>
              <li>
                <CheckCircle2 size={17} /> 100% Live Online (Hyderabad &amp; Global)
              </li>
            </ul>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() =>
                  onOpenLeadModal({
                    title: 'Book Your Free Live Demo Class',
                    ctaLabel: 'Claim Free Demo Seat',
                  })
                }
              >
                Book Free Demo <ArrowRight size={17} />
              </button>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>

            <div className="hero-meta-strip">
              <span className="hero-meta-item">
                <Calendar size={15} /> Next Batch: {siteConfig.nextBatch.date}
              </span>
              <span className="hero-meta-item">
                <MapPin size={15} /> Amberpet, Hyderabad · Live Online
              </span>
            </div>
          </div>

          <LeadForm
            heading="Book Your Free Demo Class"
            subheading="Leave your details and a career expert will call you with fees and batch timings."
            formSource="home_hero_form"
          />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-strip" aria-label="Academy outcomes">
        <div className="container stats-grid">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated SEO Program Cards */}
      <section className="section section-soft" id="courses">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">Flagship Programs</span>
            <h2>Choose Your Generative AI or Data Science Track</h2>
            <p>
              Dedicated learning paths designed for freshers, software developers, analysts, and
              global remote learners.
            </p>
            <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>
              Also at SkillKoder:{' '}
              <strong>{siteConfig.additionalPrograms.join(' · ')}</strong>
            </p>
            <div className="chip-wrap" style={{ marginTop: '1.3rem' }}>
              {[
                { key: 'all', label: `All Programs (${courseList.length})` },
                { key: 'genai', label: 'Generative AI & Agents' },
                { key: 'data', label: 'Data Science & Analytics' },
                { key: 'online', label: 'Online Live Tracks' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={filter === tab.key ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2">
            {filteredCourses.map((course) => (
              <article key={course.id} className="card course-card">
                <div className="course-card-top">
                  <span className="badge badge-blue">{course.badge}</span>
                  <span className="badge badge-amber">{course.duration.split(' ')[0]} {course.duration.split(' ')[1]}</span>
                </div>
                <h3>{course.shortTitle}</h3>
                <p style={{ fontSize: '0.94rem' }}>{course.subtitle}</p>
                <ul className="course-meta-list">
                  <li>
                    <Clock size={15} /> {course.duration}
                  </li>
                  <li>
                    <MapPin size={15} /> {course.mode}
                  </li>
                  <li>
                    <Calendar size={15} /> Next Batch: {course.nextBatch}
                  </li>
                </ul>
                <div className="course-card-footer">
                  <div className="price-tag">
                    {course.feeDisplay}
                    <span className="price-sub">0% EMI Available</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Link to={course.slug} className="btn btn-primary btn-sm">
                      View Syllabus <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-green">Why SkillKoder Academy</span>
            <h2>Built to Beat Generic Video Courses &amp; Overcrowded Institutes</h2>
            <p>
              Practical architecture, small live batches, and real mentoring designed around how
              hiring managers test AI &amp; data candidates today.
            </p>
          </div>

          <div className="grid-3">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card">
                  <div className="icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.1rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.92rem', marginBottom: 0 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow Architecture Showcase */}
      <section className="section section-soft">
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="section-head">
            <span className="badge badge-blue">SkillKoder Learning Ecosystem</span>
            <h2>Explore All 10 Live Tracks at a Glance</h2>
            <p>
              Each course page includes its own dedicated technical workflow diagram, hands-on
              curriculum, projects, and always-open FAQs.
            </p>
          </div>
          <WorkflowVisual {...workflowImages.homeOverview} />
        </div>
      </section>

      {/* Tech Stack Strip */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">Modern 2027 Tech Stack</span>
            <h2>Tools &amp; Frameworks You Will Ship Projects With</h2>
          </div>
          <div className="chip-wrap">
            {[
              'Python',
              'SQL (PostgreSQL)',
              'Power BI',
              'Scikit-Learn',
              'XGBoost',
              'PyTorch',
              'OpenAI / Gemini / Claude',
              'Hugging Face',
              'LangChain',
              'LangGraph',
              'CrewAI',
              'MCP',
              'ChromaDB',
              'Pinecone',
              'RAGAS',
              'QLoRA / vLLM',
              'FastAPI',
              'Docker',
              'MLflow',
              'AWS / GCP',
            ].map((tool) => (
              <span key={tool} className="chip">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects & 5-Step Project Workflow */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-green">Hands-On Portfolio</span>
            <h2>Real Projects You Build &amp; Deploy at SkillKoder</h2>
            <p>
              No copy-paste notebooks. Build practical Generative AI, Agentic AI, Data Science,
              and BI projects ready to showcase in real interviews.
            </p>
          </div>
          <div className="grid-3">
            {[
              {
                tag: 'Hybrid RAG · Citations',
                course: 'Generative AI Track',
                title: 'Enterprise Policy & Contract RAG Copilot',
                desc: 'Parses PDFs with tables, combines BM25 + vector search, reranks results, cites exact pages, and checks accuracy with RAGAS.',
              },
              {
                tag: 'LangGraph · Tools',
                course: 'Agentic AI Track',
                title: 'Multi-Agent Lead Research Assistant',
                desc: 'Researches company details, scores fit, drafts outreach, enforces step limits, and pauses for human approval before sending.',
              },
              {
                tag: 'XGBoost · SHAP',
                course: 'Data Science Track',
                title: 'Loan Default & Credit Risk Scoring Engine',
                desc: 'Cleans messy financial data, handles imbalance, explains every prediction with SHAP, and serves scores via FastAPI.',
              },
              {
                tag: 'SQL · Power BI',
                course: 'Data Analytics Track',
                title: 'E-Commerce Retention & Revenue Cockpit',
                desc: 'Clean star-schema model tracking cohorts, margins, and regional KPIs with dynamic DAX and row-level security.',
              },
              {
                tag: 'QLoRA · FastAPI',
                course: 'RAG & LLM Track',
                title: 'Fine-Tuned Support Model Benchmark',
                desc: 'Tunes a compact open-weight model on free Colab GPUs and compares accuracy, speed, and cost against frontier APIs.',
              },
              {
                tag: 'No-Code · Prompts',
                course: 'Prompt Engineering',
                title: 'Personal AI Work Productivity Toolkit',
                desc: '30+ tested prompt templates and a document-grounded custom assistant for faster emails, SOPs, Excel, and research.',
              },
            ].map((proj, idx) => (
              <article key={proj.title} className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.6rem',
                  }}
                >
                  <span className="badge badge-blue">{proj.tag}</span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#94a3b8' }}>
                    0{idx + 1}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.08rem' }}>{proj.title}</h3>
                <p style={{ fontSize: '0.89rem', marginBottom: '0.5rem' }}>{proj.desc}</p>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#059669' }}>
                  {proj.course}
                </span>
              </article>
            ))}
          </div>
          <ProjectWorkflow heading="How Every SkillKoder Project Is Built (5-Step Workflow)" />
        </div>
      </section>

      <MentorsSection />
      <TestimonialsSection limit={3} />
      <HyderabadLocation />

      {/* SEO Blog Guides */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">Free Career Guides</span>
            <h2>Generative AI &amp; Data Science Resources</h2>
            <p>Actionable comparisons, roadmaps, and project guides to help you choose wisely.</p>
          </div>
          <div className="grid-3">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="card course-card">
                <span className="badge badge-blue" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                  {post.category}
                </span>
                <h3 style={{ fontSize: '1.08rem' }}>{post.title}</h3>
                <p style={{ fontSize: '0.9rem' }}>{post.excerpt}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                  <Link
                    to={`/blog/${post.slug}`}
                    style={{ color: '#2563eb', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    Read Guide <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-2">
            <Link to="/blog" className="btn btn-outline btn-sm">
              View All {blogPosts.length} Career &amp; Comparison Guides <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
