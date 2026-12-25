import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../src/data/siteConfig.js';
import { courseList } from '../src/data/courses.js';
import { courseDepth } from '../src/data/courseDepth.js';
import { simpleCourseExtras } from '../src/data/simpleSections.js';
import { moduleDetails } from '../src/data/moduleDetails.js';
import { getCourseVisuals, getBlogVisual, workflowImages } from '../src/data/workflowVisuals.js';
import { blogPosts } from '../src/data/blogPosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run "vite build" before generating SEO pages.');
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');
const today = new Date().toISOString().slice(0, 10);

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  name: siteConfig.brandName,
  alternateName: siteConfig.shortName,
  url: siteConfig.domain,
  logo: `${siteConfig.domain}/images/skillkoder-logo.png`,
  telephone: siteConfig.phoneHref,
  email: siteConfig.email,
  priceRange: '₹20,000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.area}`,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.pincode,
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'Country', name: 'India' },
  ],
  openingHours: 'Mo-Su 09:00-20:30',
  availableLanguage: siteConfig.languages,
};

function buildCourseSchemas(course) {
  const depth = courseDepth[course.slug.slice(1)];
  const allFaqs = depth ? [...course.faqs, ...depth.extraFaqs] : course.faqs;
  return [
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
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
        { '@type': 'ListItem', position: 2, name: course.shortTitle, item: `${siteConfig.domain}${course.slug}` },
      ],
    },
  ];
}

function renderFallbackLinks() {
  return courseList
    .map((c) => `<li><a href="${escapeHtml(c.slug)}">${escapeHtml(c.h1)} — ${escapeHtml(c.feeDisplay)}</a></li>`)
    .join('');
}

function injectSeo(route) {
  const canonicalUrl = `${siteConfig.domain}${route.path}`;
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );

  const schemaScripts = [orgSchema, ...(route.schema || [])]
    .map((s) => `    <script type="application/ld+json" data-seo-schema="true">${escapeJsonLd(s)}</script>`)
    .join('\n');

  html = html.replace(/<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>\s*/i, '');
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>\s*/i, '');
  const ogImage = route.ogImage || `${siteConfig.domain}${workflowImages.homeOverview.src}`;
  const extraHead = [
    route.keywords ? `    <meta name="keywords" content="${escapeHtml(route.keywords)}" />` : '',
    `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `    <meta name="geo.region" content="IN-TG" />`,
    `    <meta name="geo.placename" content="Hyderabad" />`,
    schemaScripts,
  ]
    .filter(Boolean)
    .join('\n');

  html = html.replace('</head>', `${extraHead}\n  </head>`);

  // Semantic static HTML inside #root so non-JS crawlers & AI bots see real page content immediately.
  // React createRoot replaces this cleanly on mount.
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${route.fallbackHtml}</div>`
  );

  return html;
}

const routes = [
  {
    path: '/',
    ogImage: `${siteConfig.domain}${workflowImages.homeOverview.src}`,
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Generative AI & Data Science Course in Hyderabad & Online | SkillKoder Academy',
    description:
      'Build job-ready skills with SkillKoder Academy’s live Generative AI course in Hyderabad, Data Science course in Hyderabad, and live online GenAI cohort. LLMs, RAG, Agentic AI & projects for ₹20,000.',
    keywords:
      'skillkoder, generative ai course in hyderabad, data science course in hyderabad, generative ai course online, data analytics course hyderabad, prompt engineering course',
    schema: [],
    fallbackHtml: `<main><h1>Generative AI &amp; Data Science Courses in Hyderabad &amp; Online</h1><p>SkillKoder Academy offers live instructor-led training in Generative AI, Data Science, Data Analytics, Power BI, Prompt Engineering, Python, and Agentic AI from Amberpet, Hyderabad and online across India. Standard fee: ₹20,000.</p><ul>${renderFallbackLinks()}</ul></main>`,
  },
  ...courseList.map((course) => {
    const key = course.slug.slice(1);
    const depth = courseDepth[key];
    const extras = simpleCourseExtras[key];
    const extrasHtml = extras
      ? `<section><h2>${escapeHtml(extras.simpleTitle)}</h2><p>${escapeHtml(extras.simpleIntro)}</p><ul>${extras.simplePoints
          .map((pt) => `<li><strong>${escapeHtml(pt.label)}:</strong> ${escapeHtml(pt.text)}</li>`)
          .join('')}</ul>${extras.multimodalNote ? `<p>${escapeHtml(extras.multimodalNote)}</p>` : ''}<h2>Prerequisites &amp; Support</h2><ul>${extras.prerequisites
          .map((pr) => `<li>${escapeHtml(pr)}</li>`)
          .join('')}</ul><h2>Curated Interview Topics</h2><ul>${extras.interviewTopics
          .map((t) => `<li>${escapeHtml(t)}</li>`)
          .join('')}</ul><h2>Course Completion Certificate</h2><p>Receive a SkillKoder Academy completion certificate upon finishing the live cohort and capstone project.</p></section>`
      : '';
    const visuals = getCourseVisuals(key);
    const leadVisual = visuals[0];
    const allFaqs = depth ? [...course.faqs, ...depth.extraFaqs] : course.faqs;
    const overviewHtml = depth
      ? `<section><h2>${escapeHtml(depth.overviewHeading)}</h2>${depth.overviewParagraphs
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('')}<ul>${depth.learningSteps
          .map((s) => `<li><strong>${escapeHtml(s.step)}:</strong> ${escapeHtml(s.detail)}</li>`)
          .join('')}</ul></section>`
      : '';
    const rolesHtml = depth
      ? `<section><h2>Roles You Prepare For</h2><ul>${depth.roles
          .map((r) => `<li><strong>${escapeHtml(r.title)}:</strong> ${escapeHtml(r.focus)}</li>`)
          .join('')}</ul></section>`
      : '';

    return {
      path: course.slug,
      priority: ['/generative-ai-course-in-hyderabad', '/data-science-course-in-hyderabad', '/generative-ai-course-online'].includes(course.slug)
        ? '0.95'
        : '0.9',
      changefreq: 'weekly',
      title: course.metaTitle,
      description: course.metaDescription,
      keywords: course.metaKeywords,
      schema: buildCourseSchemas(course),
      ogImage: leadVisual ? `${siteConfig.domain}${leadVisual.src}` : undefined,
      fallbackHtml: `<main><article><h1>${escapeHtml(course.h1)}</h1><p>${escapeHtml(course.subtitle)}</p>${leadVisual ? `<figure><img src="${escapeHtml(leadVisual.src)}" alt="${escapeHtml(leadVisual.alt)}" width="1280" height="720" /><figcaption>${escapeHtml(leadVisual.caption)}</figcaption></figure>` : ''}<p><strong>Fee:</strong> ${escapeHtml(course.feeDisplay)} | <strong>Duration:</strong> ${escapeHtml(course.duration)} | <strong>Mode:</strong> ${escapeHtml(course.mode)}</p><ul>${course.highlights
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join('')}</ul>${overviewHtml}<section><h2>Who Should Join</h2><ul>${course.idealFor
        .map((w) => `<li>${escapeHtml(w)}</li>`)
        .join('')}</ul></section><section><h2>Detailed Syllabus</h2>${course.curriculum
        .map(
          (m) => {
            const md = moduleDetails[m.module];
            const detailHtml = md
              ? `<p><strong>In Simple Words:</strong> ${escapeHtml(md.definition)}</p><p><strong>Workflow:</strong> ${md.workflow.map(escapeHtml).join(' → ')}</p>`
              : '';
            const outHtml = md
              ? `<p><strong>After This Module:</strong> ${escapeHtml(md.outcome)}</p>`
              : '';
            return `<h3>${escapeHtml(m.module)} (${escapeHtml(m.weeks)})</h3><p>${escapeHtml(m.summary)}</p>${detailHtml}<ul>${m.topics
              .map((t) => `<li>${escapeHtml(t)}</li>`)
              .join('')}</ul>${outHtml}`;
          }
        )
        .join('')}</section><section><h2>Tools Covered</h2><p>${escapeHtml(course.tools.join(', '))}</p></section><section><h2>Real-World Projects</h2><ul>${course.projects
        .map((p) => `<li><strong>${escapeHtml(p.title)} (${escapeHtml(p.tag)}):</strong> ${escapeHtml(p.desc)}</li>`)
        .join('')}</ul><h3>5-Step Project Workflow</h3><ol><li><strong>Problem &amp; Data:</strong> Real business use case and messy sample files.</li><li><strong>Simple Blueprint:</strong> Clean architecture, schema, or dashboard KPI plan.</li><li><strong>Live Build &amp; Debug:</strong> Coded live in class with English, Telugu, and Hindi doubt support.</li><li><strong>Test &amp; Improve:</strong> Verify accuracy, citations, edge cases, and guardrails.</li><li><strong>Deploy &amp; Demo:</strong> Push to GitHub with README and 2-minute interview demo.</li></ol></section>${extrasHtml}${rolesHtml}<section><h2>Frequently Asked Questions</h2>${allFaqs
        .map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`)
        .join('')}</section><p>Contact SkillKoder Academy: ${escapeHtml(siteConfig.phoneDisplay)} | ${escapeHtml(siteConfig.email)} | ${escapeHtml(siteConfig.address.line1)}, ${escapeHtml(siteConfig.address.area)}, ${escapeHtml(siteConfig.address.city)} - ${escapeHtml(siteConfig.address.pincode)}</p></article></main>`,
    };
  }),
  {
    path: '/free-demo',
    ogImage: `${siteConfig.domain}${workflowImages.freeDemo.src}`,
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Book Free Live Generative AI & Data Science Demo Class | SkillKoder Academy',
    description:
      'Attend a free 60-minute live demo session on Generative AI, RAG, Agentic AI & Data Science with SkillKoder Academy.',
    keywords: 'free generative ai demo class hyderabad, data science demo class online',
    schema: [],
    fallbackHtml: `<main><h1>Book a Free Live Generative AI &amp; Data Science Demo Class</h1><p>Experience SkillKoder Academy live online. Call or WhatsApp ${escapeHtml(siteConfig.phoneDisplay)}.</p></main>`,
  },
  {
    path: '/placements-and-reviews',
    ogImage: `${siteConfig.domain}${workflowImages.careerPrep.src}`,
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Placements & Career Support | SkillKoder Academy Hyderabad',
    description:
      'Explore SkillKoder Academy’s transparent career support process—resume/LinkedIn reviews, portfolio guidance, mock interviews & technical prep.',
    keywords: 'skillkoder reviews, generative ai placement support hyderabad, data science career support',
    schema: [],
    fallbackHtml: `<main><h1>Placements &amp; Honest Career Support — SkillKoder Academy</h1><p>Resume/LinkedIn reviews, portfolio guidance, mock interviews, and technical preparation with zero fake guarantees.</p></main>`,
  },
  {
    path: '/blog',
    ogImage: `${siteConfig.domain}${workflowImages.blogHub.src}`,
    priority: '0.8',
    changefreq: 'weekly',
    title: 'Generative AI & Data Science Blog | Fees, Roadmaps & Projects | SkillKoder',
    description:
      'In-depth guides on Generative AI course fees in Hyderabad, Data Science vs GenAI career roadmaps, and RAG & Agentic AI portfolio projects.',
    keywords: 'generative ai blog india, genai course fees hyderabad, rag projects for resume',
    schema: [],
    fallbackHtml: `<main><h1>SkillKoder Generative AI &amp; Data Science Blog</h1><ul>${blogPosts
      .map((p) => `<li><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.excerpt)}</li>`)
      .join('')}</ul></main>`,
  },
  ...blogPosts.map((post) => {
    const pv = getBlogVisual(post.slug);
    return {
    path: `/blog/${post.slug}`,
    ogImage: pv ? `${siteConfig.domain}${pv.src}` : undefined,
    priority: '0.8',
    changefreq: 'monthly',
    title: `${post.title} | SkillKoder Academy`,
    description: post.excerpt,
    keywords: post.category,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        dateModified: today,
        author: { '@type': 'Organization', name: siteConfig.brandName },
        publisher: { '@type': 'Organization', name: siteConfig.brandName, url: siteConfig.domain },
        mainEntityOfPage: `${siteConfig.domain}/blog/${post.slug}`,
      },
    ],
    fallbackHtml: `<main><article><h1>${escapeHtml(post.title)}</h1>${pv ? `<figure><img src="${escapeHtml(pv.src)}" alt="${escapeHtml(pv.alt)}" width="1280" height="720" /><figcaption>${escapeHtml(pv.caption)}</figcaption></figure>` : ''}${post.content
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join('')}${(post.sections || [])
      .map(
        (sec) =>
          `<section><h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs
            .map((p) => `<p>${escapeHtml(p)}</p>`)
            .join('')}${
            sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''
          }</section>`
      )
      .join('')}<p><a href="${escapeHtml(post.relatedCourse)}">Explore Related Course</a></p></article></main>`,
    };
  }),
];

// Write static HTML for each route
for (const route of routes) {
  const html = injectSeo(route);
  const targetDir = route.path === '/' ? distDir : path.join(distDir, route.path.slice(1));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

// Auto-generate up-to-date sitemap.xml inside dist/ and public/
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${siteConfig.domain}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Generated ${routes.length} prerendered SEO HTML pages and updated sitemap.xml`);
