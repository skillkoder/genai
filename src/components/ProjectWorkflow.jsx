import { Code2, Database, GitBranch, Rocket, ShieldCheck } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: Database,
    title: 'Problem & Data',
    desc: 'Start with a real business problem and messy PDFs, CSVs, or SQL tables — never toy copy-paste examples.',
    color: '#0ea5e9',
  },
  {
    num: '02',
    icon: GitBranch,
    title: 'Simple Blueprint',
    desc: 'Draw the clean flow first: data model, retrieval steps, tool calls, or dashboard KPIs before writing code.',
    color: '#2563eb',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Live Build & Debug',
    desc: 'Build step-by-step in live class with real-time error fixing and English, Telugu, or Hindi doubt support.',
    color: '#4f46e5',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Test & Improve',
    desc: 'Check real accuracy (metrics, citations, edge cases, guardrails) so the project works reliably under questions.',
    color: '#7c3aed',
  },
  {
    num: '05',
    icon: Rocket,
    title: 'Deploy & Demo',
    desc: 'Publish a clean GitHub repo, live endpoint/dashboard, and 2-min demo video ready for recruiter interviews.',
    color: '#059669',
  },
];

export default function ProjectWorkflow({ heading = 'How Every Project Is Built — 5-Step Project Workflow' }) {
  return (
    <div className="project-wf-wrap">
      <div className="project-wf-head">
        <span className="badge badge-blue">Project Workflow</span>
        <h3>{heading}</h3>
      </div>

      <div className="project-wf-grid">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className="project-wf-card">
              <div className="project-wf-top">
                <span
                  className="project-wf-icon"
                  style={{ background: `${step.color}18`, color: step.color }}
                >
                  <Icon size={18} />
                </span>
                <span className="project-wf-num" style={{ color: step.color }}>
                  STEP {step.num}
                </span>
              </div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
              {idx < steps.length - 1 && (
                <span className="project-wf-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
