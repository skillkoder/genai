# SkillKoder Academy — React.js Lead-Gen & SEO Website

A fast, mobile-first React.js + Vite website built for **SkillKoder** (`skillkoder.com`) to capture leads and rank for:

- `/generative-ai-course-in-hyderabad`
- `/data-science-course-in-hyderabad`
- `/generative-ai-course-online`
- `/agentic-ai-course-in-hyderabad`
- `/free-demo`
- `/placements-and-reviews`
- `/blog` & `/blog/:slug`

## Quick Start

```bash
npm.cmd install
npm.cmd run dev
```

Build for production:

```bash
npm.cmd run build
npm.cmd run preview
```

## Customize Brand, Phone, Address & Leads

Edit **`src/data/siteConfig.js`**:
- `brandName`, `domain`, `phoneDisplay`, `whatsappNumber`, `email`, `address`
- `nextBatch` date and seat count
- `leadWebhookUrl` — paste your **Formspree**, **Google Apps Script (Google Sheets)**, or **CRM webhook URL** to receive real-time form submissions. (Until configured, submissions are stored safely in `localStorage` and prompt the user to continue via WhatsApp with a prefilled message.)

Update **`public/sitemap.xml`** and **`public/robots.txt`** with your live domain before deploying.

## Deployment Note for SEO

Because this is a React SPA, configure your host (Vercel / Netlify / Cloudflare Pages / Nginx) to rewrite all routes to `index.html` (so refreshing `/generative-ai-course-in-hyderabad` works). Each route dynamically sets `<title>`, `<meta name="description">`, canonical URL, Open Graph tags, and JSON-LD schema (`EducationalOrganization`, `Course`, `FAQPage`, `BreadcrumbList`).
"# genai" 
