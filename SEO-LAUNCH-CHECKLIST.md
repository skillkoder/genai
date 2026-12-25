# SkillKoder #1 Ranking SEO Launch Checklist

Code alone maximizes technical SEO (prerendered HTML, schema, internal linking, speed, mobile UX). Ranking **#1** in Google for competitive keywords like `generative ai course in hyderabad`, `data science course in hyderabad`, and `generative ai course online` requires pairing this codebase with the off-page execution below.

## 1. Deploy & Index (Day 1)
- Deploy the built `dist/` folder to **Vercel / Netlify / Cloudflare Pages** (each route now has its own prerendered `index.html`, so Googlebot, Bingbot, WhatsApp, and LinkedIn previews see unique `<title>`, meta description, canonical, JSON-LD, and `<h1>` immediately).
- Verify `https://skillkoder.com` in **Google Search Console** and **Bing Webmaster Tools**.
- Submit `https://skillkoder.com/sitemap.xml`.
- Use **URL Inspection → Request Indexing** on your top 5 money pages first:
  1. `/generative-ai-course-in-hyderabad`
  2. `/data-science-course-in-hyderabad`
  3. `/generative-ai-course-online`
  4. `/data-analytics-course-in-hyderabad`
  5. `/agentic-ai-course-in-hyderabad`

## 2. Google Business Profile (Biggest Driver for Hyderabad Leads)
- Verify your **Amberpet, Hyderabad** office listing on Google Business Profile with exact Name, Address, Phone (`+91 99515 99922`) matching the website footer.
- Primary category: **Software Training Institute** (secondary: *Training Centre*, *Educational Institution*).
- Add **Services / Courses** matching every URL above, upload real batch/demo screenshots weekly, and post weekly batch announcements.
- Ask every happy learner for a **genuine Google review** mentioning the specific course they took (e.g., *"generative ai course"*, *"data science"*, *"live online"*, *"Hyderabad"*). Do not buy fake reviews.

## 3. Consistent Local Citations (Weeks 1–2)
Create/update profiles using the **exact same Name, Address, and Phone (NAP)** linking back to `https://skillkoder.com`:
- Justdial (Hyderabad)
- Sulekha (Hyderabad)
- Shiksha / Collegedunia
- UrbanPro / TeacherOn
- LinkedIn Company Page & YouTube channel description

## 4. Content & Topical Authority (Ongoing — 2 Posts/Week)
Publish practical posts linking internally to your course pages using natural anchor text:
- *"Generative AI Course Fees in Hyderabad: Complete Breakdown"* → `/generative-ai-course-in-hyderabad`
- *"Data Science vs Data Analytics vs Generative AI — Which Fits Freshers?"* → `/data-science-course-in-hyderabad`
- *"How to Build a Hybrid RAG App with Citations (Step-by-Step)"* → `/rag-and-llm-engineering-course`
- *"Top 25 SQL & Power BI Interview Questions (Hyderabad GCCs)"* → `/data-analytics-course-in-hyderabad`
- *"Free YouTube demo tutorials"* embedded directly inside your blog and course pages (boosts dwell time + video search rankings).

## 5. High-Trust Backlinks & Brand Signals
- Publish free open-source starter notebooks/templates on **GitHub** linking back to `skillkoder.com` course pages.
- Run short **LinkedIn carousels / YouTube Shorts** showing real student projects (people search `"SkillKoder reviews"` and `"SkillKoder generative ai"` — branded search boosts domain authority).
- Partner with Hyderabad engineering colleges / tech communities for free guest workshops on GenAI & Data Science.

## 6. Replace Placeholder Content Before Scaling Ads
- Swap the sample testimonials in `src/data/blogPosts.js` with **verified real learner reviews** and remove the `"Sample Layout"` badge in `src/components/TestimonialsSection.jsx`.
- Add your real trainer profile photos, names, and LinkedIn URLs inside `src/components/MentorsSection.jsx` (huge E-E-A-T trust boost).
- Paste your live Formspree / Google Sheets / CRM webhook URL into `leadWebhookUrl` inside `src/data/siteConfig.js`.
