import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import WorkflowVisual from '../components/WorkflowVisual';
import { workflowImages } from '../data/workflowVisuals';
import { blogPosts } from '../data/blogPosts';

export default function BlogPage() {
  const categories = ['All', ...new Set(blogPosts.map((p) => p.category))];
  const [selected, setSelected] = useState('All');

  const visiblePosts =
    selected === 'All' ? blogPosts : blogPosts.filter((post) => post.category === selected);

  return (
    <>
      <SeoHead
        title="Generative AI & Data Science Blog | Guides, Comparisons & Interview Prep | SkillKoder"
        description="Explore 10 practical guides on Generative AI courses in Hyderabad, Data Science roadmaps, SQL & Power BI interview questions, RAG architecture, Agentic AI, and Python for beginners."
        keywords="generative ai blog india, genai course fees hyderabad, sql power bi interview questions, hybrid rag guide, agentic ai vs rag, python roadmap data science"
        canonicalPath="/blog"
      />

      <section className="hero" style={{ padding: '2.2rem 0' }}>
        <div className="container text-center">
          <span className="badge badge-dark">Guides &amp; Insights · {blogPosts.length} Articles</span>
          <h1 style={{ marginTop: '0.85rem' }}>Generative AI &amp; Data Science Blog</h1>
          <p className="hero-subtitle" style={{ margin: '0 auto' }}>
            Transparent fee guides, Hyderabad comparisons, interview prep, RAG architecture
            blueprints, and career roadmaps built for real AI &amp; data roles.
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div style={{ maxWidth: 960, margin: '0 auto 1.5rem' }}>
            <WorkflowVisual {...workflowImages.blogHub} />
          </div>
          <div className="chip-wrap" style={{ marginBottom: '1.35rem' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={selected === cat ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
              >
                {cat === 'All' ? `All (${blogPosts.length})` : cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visiblePosts.map((post) => (
              <article key={post.slug} className="card course-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span className="badge badge-blue">{post.category}</span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.78rem',
                      color: '#64748b',
                    }}
                  >
                    <Clock size={13} /> {post.readTime}
                  </span>
                </div>
                <h2 style={{ fontSize: '1.18rem' }}>{post.title}</h2>
                <p style={{ fontSize: '0.92rem' }}>{post.excerpt}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid #e2e8f0' }}>
                  <Link
                    to={`/blog/${post.slug}`}
                    style={{
                      color: '#2563eb',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    Read Full Guide <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
