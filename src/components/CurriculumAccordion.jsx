import { CheckCircle2, Lightbulb, Target } from 'lucide-react';
import { moduleDetails } from '../data/moduleDetails';

export default function CurriculumAccordion({ modules }) {
  return (
    <div className="accordion">
      {modules.map((item) => {
        const detail = moduleDetails[item.module];
        return (
          <article key={item.module} className="acc-item open">
            <div className="acc-trigger" style={{ cursor: 'default' }}>
              <div className="acc-title-wrap">
                <span className="acc-weeks">{item.weeks}</span>
                <h3 className="acc-title" style={{ margin: 0 }}>
                  {item.module}
                </h3>
              </div>
            </div>

            <div className="acc-body">
              <p className="acc-summary">{item.summary}</p>

              {detail && (
                <>
                  <div className="mod-definition">
                    <Lightbulb size={17} style={{ color: '#2563eb', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong>In Simple Words: </strong>
                      <span>{detail.definition}</span>
                    </div>
                  </div>

                  <div className="mod-workflow" aria-label={`${item.module} workflow`}>
                    <span className="mod-workflow-label">Module Workflow</span>
                    <div className="mod-workflow-steps">
                      {detail.workflow.map((step, i) => (
                        <div key={step} className="mod-wf-step-wrap">
                          <span className="mod-wf-pill">
                            <b>{i + 1}</b> {step}
                          </span>
                          {i < detail.workflow.length - 1 && (
                            <span className="mod-wf-arrow" aria-hidden="true">
                              →
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <ul className="check-list">
                {item.topics.map((topic) => (
                  <li key={topic}>
                    <CheckCircle2 size={16} />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              {detail && (
                <div className="mod-outcome">
                  <Target size={16} style={{ color: '#059669', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>After This Module: </strong>
                    <span>{detail.outcome}</span>
                  </div>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
