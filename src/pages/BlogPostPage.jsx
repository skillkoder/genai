import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import LeadForm from '../components/LeadForm';
import WorkflowVisual from '../components/WorkflowVisual';
import { getBlogVisual } from '../data/workflowVisuals';
import { blogPosts } from '../data/blogPosts';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const visual = getBlogVisual(slug);

  if (!post) {
    return (
      <section className="section">
        <div className="container text-center">
          <h1>Article Not Found</h1>
          <p>The guide you are looking for may have moved.</p>
          <Link to="/blog" className="btn btn-primary">
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <SeoHead
        title={`${post.title} | SkillKoder Academy`}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
      />

      <section className="section">
        <div className="container article-shell">
          <Link
            to="/blog"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#2563eb', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1.25rem' }}
          >
            <ArrowLeft size={16} /> Back to All Guides
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '0.9rem' }}>
            <span className="badge badge-blue">{post.category}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.84rem', color: '#64748b' }}>
              <Clock size={14} /> {post.readTime} · Updated {post.publishedAt}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.55rem)', marginBottom: '1.4rem' }}>
            {post.title}
          </h1>

          {visual && (
            <div style={{ marginBottom: '1.5rem' }}>
              <WorkflowVisual {...visual} eager />
            </div>
          )}

          <div className="article-body">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            {post.sections &&
              post.sections.map((section) => (
                <section key={section.heading} style={{ marginTop: '1.35rem' }}>
                  <h2 style={{ fontSize: '1.38rem', marginBottom: '0.5rem' }}>{section.heading}</h2>
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                  {section.bullets && (
                    <ul
                      style={{
                        margin: '0.75rem 0 1.25rem 1.25rem',
                        listStyle: 'disc',
                        display: 'grid',
                        gap: '0.5rem',
                        color: '#334155',
                        lineHeight: 1.65,
                      }}
                    >
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
          </div>

          <div style={{ margin: '1.35rem 0' }}>
            <Link to={post.relatedCourse} className="btn btn-primary btn-lg">
              Explore Related Course Syllabus <ArrowRight size={17} />
            </Link>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <LeadForm
              heading="Have Questions? Speak With a Mentor"
              subheading="Get syllabus PDF, fee breakdown, and personalized track guidance."
              formSource={`blog_${post.slug}`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
