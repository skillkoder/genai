import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Languages,
  MapPin,
  MessageCircle,
  Sparkles,
  Target,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import LeadForm from '../components/LeadForm';
import CurriculumAccordion from '../components/CurriculumAccordion';
import FaqAccordion from '../components/FaqAccordion';
import MentorsSection from '../components/MentorsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import HyderabadLocation from '../components/HyderabadLocation';
import WorkflowVisual from '../components/WorkflowVisual';
import CourseExtras from '../components/CourseExtras';
import ProjectWorkflow from '../components/ProjectWorkflow';
import { getCourseVisuals } from '../data/workflowVisuals';
import { simpleCourseExtras } from '../data/simpleSections';
import { courseList, courses } from '../data/courses';
import { courseDepth } from '../data/courseDepth';
import { buildWhatsAppLink, siteConfig } from '../data/siteConfig';

export default function CoursePage({ courseKey, onOpenLeadModal }) {
  const course = courses[courseKey];
  if (!course) return null;

  const isOnlinePage = course.slug.includes('online');
  const depth = courseDepth[courseKey] || null;
  const allFaqs = depth ? [...course.faqs, ...depth.extraFaqs] : course.faqs;
  const visuals = getCourseVisuals(courseKey);
  const currentIdx = courseList.findIndex((c) => c.slug === course.slug);
  const relatedCourses = [1, 2, 3].map(
    (offset) => courseList[(currentIdx + offset) % courseList.length]
  );

  const courseSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.h1,
      description: course.metaDescription,
      url: `${siteConfig.domain}${course.slug}`,
      inLanguage: 'en',
      provider: {
        '@type': 'EducationalOrganization',
        name: siteConfig.brandName,
        sameAs: siteConfig.domain,
      },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        courseWorkload: course.duration,
        startDate: '2027-01-02',
        instructor: {
          '@type': 'Organization',
          name: siteConfig.brandName,
        },
        offers: {
          '@type': 'Offer',
          category: 'Paid',
          price: course.priceNumeric,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${siteConfig.domain}${course.slug}`,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: allFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.domain },
        {
          '@type': 'ListItem',
          position: 2,
          name: course.shortTitle,
          item: `${siteConfig.domain}${course.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={course.metaTitle}
        description={course.metaDescription}
        keywords={course.metaKeywords}
        canonicalPath={course.slug}
        schema={courseSchema}
      />

      {/* Course Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span style={{ color: '#e2e8f0' }}>{course.navLabel}</span>
            </nav>

            <span className="badge badge-dark">
              <Sparkles size={14} /> {course.badge}
            </span>
            <h1>{course.h1}</h1>
            <p className="hero-subtitle">{course.subtitle}</p>

            <ul className="hero-highlights">
              {course.highlights.map((h) => (
                <li key={h}>
                  <CheckCircle2 size={17} /> {h}
                </li>
              ))}
            </ul>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() =>
                  onOpenLeadModal({
                    title: `Download ${course.navLabel} Syllabus`,
                    course: course.shortTitle,
                    ctaLabel: 'Send Syllabus PDF',
                  })
                }
              >
                <Download size={17} /> Download Syllabus
              </button>
              <a
                href={buildWhatsAppLink(`Hi! I am interested in the ${course.h1}. Please share batch timings, fees, and the free demo link.`)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={18} /> WhatsApp Advisor
              </a>
            </div>

            <div className="hero-meta-strip">
              <span className="hero-meta-item">
                <Clock size={15} /> {course.duration}
              </span>
              <span className="hero-meta-item">
                <Calendar size={15} /> {course.nextBatch}
              </span>
              <span className="hero-meta-item">
                <Languages size={15} /> {course.languages}
              </span>
            </div>
          </div>

          <LeadForm
            heading="Book Your Free Demo Class"
            subheading={`Next batch starts ${course.nextBatch}. A career expert will call with fees and timings.`}
            defaultCourse={course.shortTitle}
            defaultFormat="Online"
            formSource={`course_hero_${course.id}`}
          />
        </div>
      </section>

      {/* Quick Key Facts Strip */}
      <section className="stats-strip">
        <div className="container stats-grid">
          <div>
            <div className="stat-value" style={{ fontSize: '1.35rem' }}>{course.duration.split('(')[0].trim()}</div>
            <div className="stat-label">Program Duration</div>
          </div>
          <div>
            <div className="stat-value" style={{ fontSize: '1.35rem' }}>{course.feeDisplay}</div>
            <div className="stat-label">Course Fee (0% EMI)</div>
          </div>
          <div>
            <div className="stat-value" style={{ fontSize: '1.35rem' }}>{course.projects.length} Live</div>
            <div className="stat-label">Portfolio Projects</div>
          </div>
          <div>
            <div className="stat-value" style={{ fontSize: '1.35rem' }}>100% Live</div>
            <div className="stat-label">Instructor-Led Format</div>
          </div>
        </div>
      </section>

      {/* Deep Understanding Overview */}
      {depth && (
        <section className="section">
          <div className="container" style={{ maxWidth: 960 }}>
            <div className="section-head" style={{ maxWidth: 820 }}>
              <span className="badge badge-blue">Deep Understanding</span>
              <h2>{depth.overviewHeading}</h2>
            </div>
            <div className="article-body" style={{ marginBottom: '1.35rem' }}>
              {depth.overviewParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {visuals[0] && (
              <div style={{ marginBottom: '1.5rem' }}>
                <WorkflowVisual {...visuals[0]} eager />
              </div>
            )}

            <div className="grid-2">
              {depth.learningSteps.map((item) => (
                <div key={item.step} className="card">
                  <span className="acc-weeks">{item.step}</span>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.93rem', color: '#0f172a' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Who Is This For */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">Who Should Join</span>
            <h2>Designed For High-Intent Learners &amp; Career Builders</h2>
            <p>Level: <strong>{course.level}</strong> · Mode: <strong>{course.mode}</strong></p>
          </div>
          <div className="grid-2" style={{ maxWidth: 960, margin: '0 auto' }}>
            {course.idealFor.map((item) => (
              <div key={item} className="card" style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <div className="icon-box icon-box-emerald" style={{ marginBottom: 0, flexShrink: 0 }}>
                  <Target size={20} />
                </div>
                <p style={{ margin: 0, color: '#0f172a', fontWeight: 500 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Curriculum */}
      <section className="section section-soft" id="syllabus">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">Detailed Syllabus</span>
            <h2>Step-by-Step Practical Curriculum</h2>
            <p>Every module pairs concept breakdowns with live implementation labs and GitHub deliverables.</p>
          </div>
          <CurriculumAccordion modules={course.curriculum} />
          {visuals.length > 1 && (
            <div className={visuals.length > 2 ? 'grid-2 mt-2' : 'mt-2'} style={{ maxWidth: 1080, margin: '1.5rem auto 0' }}>
              {visuals.slice(1).map((img) => (
                <WorkflowVisual key={img.src} {...img} />
              ))}
            </div>
          )}
          <div className="text-center mt-3" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {course.syllabusPdf && (
              <a
                href={course.syllabusPdf}
                download
                className="btn btn-outline btn-lg"
              >
                <Download size={17} /> Download Official PDF
              </a>
            )}
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() =>
                onOpenLeadModal({
                  title: `Book Demo & Syllabus — ${course.navLabel}`,
                  course: course.shortTitle,
                  ctaLabel: 'Book My Free Demo',
                })
              }
            >
              Book Free Demo Class <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-green">Hands-On Stack</span>
            <h2>Tools, Models &amp; Cloud Frameworks Covered</h2>
          </div>
          <div className="chip-wrap">
            {course.tools.map((tool) => (
              <span key={tool} className="chip">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">GitHub Portfolio</span>
            <h2>Real-World Projects You Build &amp; Deploy</h2>
            <p>Stand out in interviews with deployed demos rather than toy notebook clones.</p>
          </div>
          <div className="grid-3">
            {course.projects.map((project, idx) => (
              <article key={project.title} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="badge badge-blue">{project.tag}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>
                    0{idx + 1}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.08rem' }}>{project.title}</h3>
                <p style={{ fontSize: '0.91rem', marginBottom: 0 }}>{project.desc}</p>
              </article>
            ))}
          </div>
          <ProjectWorkflow heading={`How Every ${course.navLabel} Project Is Built`} />
        </div>
      </section>

      {/* Career Outcomes & Target Roles */}
      {depth && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="badge badge-green">Career Outcomes</span>
              <h2>Roles You Prepare For After This Track</h2>
              <p>Built around real hiring expectations—practical demos, SQL/code clarity, and honest interview prep.</p>
            </div>
            <div className="grid-4">
              {depth.roles.map((role) => (
                <div key={role.title} className="card">
                  <h3 style={{ fontSize: '1.05rem', color: '#1e3a8a' }}>{role.title}</h3>
                  <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>{role.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fee & Scholarship Banner */}
      <section className="section">
        <div className="container">
          <div className="fee-banner">
            <div>
              <span className="badge badge-dark">Transparent Pricing</span>
              <h2 className="mt-2">Transparent ₹20,000 Fee — No Hidden Markups</h2>
              <p>
                {course.feeNote}. Attend the free live demo class first—no upfront commitment
                required. Compare our live hours, project depth, and mentorship against any institute.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() =>
                    onOpenLeadModal({
                      title: 'Unlock Scholarship & Free Demo',
                      course: course.shortTitle,
                      ctaLabel: 'Apply for Early-Bird Fee',
                    })
                  }
                >
                  Apply for Early-Bird Offer <ArrowRight size={17} />
                </button>
                <a
                  href={buildWhatsAppLink(`Hi! Can you share EMI and scholarship options for ${course.shortTitle}?`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost-dark btn-lg"
                >
                  <MapPin size={16} /> Ask Fee on WhatsApp
                </a>
              </div>
            </div>
            <div className="fee-box">
              <span style={{ fontSize: '0.84rem', color: '#93c5fd', fontWeight: 600 }}>
                Complete Program Fee
              </span>
              <div className="fee-amount">{course.feeDisplay}</div>
              <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.8rem' }}>
                Inclusive of live classes, HD recordings, cloud labs, certificate &amp; placement prep
              </p>
              <span className="badge badge-green">Next Batch: {course.nextBatch}</span>
            </div>
          </div>
        </div>
      </section>

      <MentorsSection />
      <CourseExtras course={course} extras={simpleCourseExtras[courseKey]} />
      <TestimonialsSection limit={3} />

      {/* FAQs */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">FAQs</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion faqs={allFaqs} />
        </div>
      </section>

      {/* Related Courses Internal Linking Hub */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="badge badge-blue">Explore More Tracks</span>
            <h2>Related SkillKoder Programs</h2>
            <p>Compare our other live instructor-led AI, Data Science, and Analytics cohorts.</p>
          </div>
          <div className="grid-3">
            {relatedCourses.map((item) => (
              <article key={item.id} className="card course-card">
                <span className="badge badge-blue" style={{ alignSelf: 'flex-start', marginBottom: '0.65rem' }}>
                  {item.duration}
                </span>
                <h3 style={{ fontSize: '1.08rem' }}>{item.shortTitle}</h3>
                <p style={{ fontSize: '0.9rem' }}>{item.subtitle}</p>
                <div className="course-card-footer">
                  <span className="price-tag" style={{ fontSize: '1.15rem' }}>{item.feeDisplay}</span>
                  <Link to={item.slug} className="btn btn-outline btn-sm">
                    View Course <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {!isOnlinePage && <HyderabadLocation />}
    </>
  );
}
