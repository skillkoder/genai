import { CheckCircle2, Code2, Cpu, Database } from 'lucide-react';

const tracks = [
  {
    icon: Cpu,
    title: 'Generative AI & Agentic Systems Track',
    desc: 'Led by practicing AI engineers covering LLMs, Prompt Engineering, Hybrid RAG, LangGraph, CrewAI, fine-tuning, and production deployment.',
    skills: ['LLMs', 'RAG', 'LangGraph', 'LLMOps'],
    accent: '#2563eb',
  },
  {
    icon: Database,
    title: 'Data Science, Analytics & AI Track',
    desc: 'Hands-on mentoring across Python, SQL, Power BI, Statistics, Machine Learning, Deep Learning, and Generative AI workflows.',
    skills: ['Python', 'SQL', 'XGBoost', 'Power BI'],
    accent: '#4f46e5',
  },
  {
    icon: Code2,
    title: 'SkillKoder AI Solutions Expertise',
    desc: 'Unlike pure lecture academies, SkillKoder also builds real business AI assistants, workflow automation, and reporting software—so training stays practical.',
    skills: ['AI Assistants', 'Automation', 'FastAPI', 'Cloud'],
    accent: '#059669',
  },
];

export default function MentorsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="badge badge-blue">SkillKoder Academy + AI Studio</span>
          <h2>Learn Practical AI From Builders, Not Just Slide-Readers</h2>
          <p>
            Every program combines structured curriculum with hands-on implementation, code reviews,
            and transparent career mentorship.
          </p>
        </div>

        <div className="grid-3">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <div key={track.title} className="card">
                <div
                  className="icon-box"
                  style={{ background: `${track.accent}18`, color: track.accent }}
                >
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: '1.1rem' }}>{track.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{track.desc}</p>
                <div className="chip-wrap" style={{ justifyContent: 'flex-start' }}>
                  {track.skills.map((skill) => (
                    <span key={skill} className="badge badge-blue">
                      <CheckCircle2 size={12} /> {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
