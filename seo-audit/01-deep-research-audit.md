# 01 — Deep-Research SEO & Curriculum Audit (SkillKoder Academy)

**Audit Date:** 2026-12-25  
**Target Domain:** `https://skillkoder.com`  
**Primary Flagship Page Audited for Blueprint:** `/generative-ai-course-in-hyderabad` (with site-wide checks across all 10 course pages)  
**Mode:** Non-blocking, file-backed audit grounded strictly in workspace files.

---

## 0. Input Availability Inventory

| Required Input | Expected Path | Status | Notes |
| --- | --- | --- | --- |
| Search Console export | `./inputs/gsc.csv` | `[MISSING_DATA]` | Directory `./inputs/` does not exist in workspace. No Query/Clicks/Impressions/CTR/Position metrics invented. |
| External page snapshot | `./inputs/page-snapshot.html` or `.md` | `[MISSING_DATA]` | Substituted with **actual workspace build output** at `./dist/<slug>/index.html` and source files in `./src/`. |
| Keyword research export | `./inputs/keywords.txt` | `[MISSING_DATA]` | Substituted with existing `metaKeywords` in `./src/data/courses.js` and user-stated targets (`data science course in hyderabad`, `generative ai course in hyderabad`, `generative ai course online`). |
| Competitor headings/angles | `./inputs/competitors.md` | `[MISSING_DATA]` | Substituted with existing factual comparison data in `./src/data/competitors.js`. |
| Live SERP positions / crawl state | External | `[MISSING_DATA]` | Not measured or invented. Googlebot indexing/rich-result eligibility requires live Google Search Console verification. |

---

## 1. Ranking & Section Diagnosis

### 1.1 Query Buckets (Strictly Grounded)

Because `./inputs/gsc.csv` is absent, **all live Search Console position/CTR/click buckets are marked `[MISSING_DATA]`**:

| Bucket | Target / Action Rule | Current Workspace Queries | Clicks / Impr. / CTR / Pos |
| --- | --- | --- | --- |
| **Pos 1–3** (CTR & snippet defense) | Tighten Meta Title ≤60 chars, Meta Desc ≤155 chars, protect H1, maintain rich FAQ/Course snippets | `[MISSING_DATA]` | `[MISSING_DATA]` |
| **Pos 4–10** (Page-1 expansion) | Deepen always-open modules, labs, role workflows, comparison tables, visual assets, internal links | `[MISSING_DATA]` | `[MISSING_DATA]` |
| **Pos 11+** (Supporting clusters) | Expand topical depth, add supporting cluster guides, strengthen internal anchor links | `[MISSING_DATA]` | `[MISSING_DATA]` |
| **Off-intent / Cannibalized Watchlist** *(Structural audit from workspace slugs & `metaKeywords`)* | Differentiate intent sharply so pages do not compete against each other | See cannibalization matrix below | `[MISSING_DATA]` |

### 1.2 Structural Cannibalization Watchlist (Observed in Workspace Files)

| Competing URLs | Overlapping Terms Observed in `src/data/courses.js` | Risk Level | Recommended Differentiation |
| --- | --- | --- | --- |
| `/generative-ai-course-in-hyderabad` vs `/generative-ai-course-online` | `generative ai`, `llm`, `rag`, `agentic ai`, `langchain` | **High** | Lock Hyderabad page to **local intent** (Amberpet base, Hyderabad GCCs/startups, HITEC City/Gachibowli/Kukatpally/Ameerpet learners, Telugu/Hindi/English support); lock Online page to **pan-India/global live remote cohort** (IST/Gulf/APAC time zones, remote mentorship). |
| `/generative-ai-course-in-hyderabad` vs `/agentic-ai-course-in-hyderabad` | `agentic ai`, `langgraph`, `crewai`, `hyderabad` | **Medium** | Keep flagship GenAI page as **12-week end-to-end generalist → production**; keep Agentic AI page strictly **6-week intermediate multi-agent & MCP specialist**. |
| `/generative-ai-course-in-hyderabad` vs `/rag-and-llm-engineering-course` | `rag`, `langchain`, `llm`, `fine tuning`, `llmops` | **Medium** | Position RAG page explicitly for **experienced backend/AI devs** focused on chunking, BM25+vector hybrid search, reranking, RAGAS, and vLLM serving. |
| `/data-science-course-in-hyderabad` vs `/data-science-course-online` | `data science`, `python`, `ml`, `genai` | **High** | Same 16-week track & ₹20,000 fee — differentiate H1, overview, projects context, and FAQs sharply (Hyderabad GCC/fresher context vs remote pan-India working professionals). |
| `/data-analytics-course-in-hyderabad` vs `/power-bi-course-in-hyderabad` | `power bi`, `sql`, `hyderabad`, `dashboards` | **Low–Medium** | Keep Data Analytics broad (Excel + SQL + Power BI + Tableau + Python, 12 wks); keep Power BI narrow & deep (Power Query M + star schema + DAX + RLS, 8 wks). |

### 1.3 Existing Section Support vs. Gaps Causing Potential Missed Clicks & Conversions

**Sections currently supporting ranking/trust (verified in `src/pages/CoursePage.jsx` & `dist/`):**
- Clean semantic `<article>`, single `<h1>`, breadcrumb navigation, hero with `₹20,000` transparent pricing and free demo CTA.
- Deep Understanding overview (`src/data/courseDepth.js`) + 4-stage learning progression + 4 target career roles.
- Rotating 3-card **Related Courses** internal linking hub + factual **SkillKoder vs Competitors** table.
- Static prerendered HTML fallback in `./dist/<slug>/index.html` (936–1,447 words across the 10 course pages) plus `Course`, `FAQPage`, `BreadcrumbList`, and `EducationalOrganization`+`LocalBusiness` JSON-LD.

**Critical gaps observed in workspace files:**
1. **Collapsed React Accordions (`CurriculumAccordion.jsx` & `FaqAccordion.jsx`):** Both use `useState(0)` — only Module 1 and FAQ 1 render in the active DOM when JS hydrates! Modules 2–6 and FAQs 2–7 are **unmounted/hidden** until clicked, hurting scannability, jump-links, find-in-page (`Ctrl+F`), and user comprehension.
2. **Meta Title Truncation Risk (6 of 10 pages > 65–70 chars)** and **Meta Description Truncation (10 of 10 pages > 160 chars)**.
3. **Zero Image / Diagram Assets (`<img>` count = 0 on all 10 course pages)** and **missing `og:image` / `twitter:image`** despite `twitter:card="summary_large_image"`.
4. **Placeholder E-E-A-T Elements:** `TestimonialsSection.jsx` still displays a `"Sample Layout"` notice (placeholder reviews in `src/data/blogPosts.js`), and `MentorsSection.jsx` lists track cards without real instructor names, credentials, headshots, or LinkedIn URLs.
5. **Thin Supporting Blog Articles:** The 5 blog posts are 404–652 words (stronger than initial 148–192w, but still short for competitive Hyderabad comparison & roadmap queries).
6. **Missing Hands-On Curriculum Metadata:** Existing modules list bullet topics but lack explicit **weekly lab deliverable**, **estimated study hours**, **prerequisites check**, **grading rubric / acceptance criteria**, and **answer-first quick summary**.
7. **Missing `courseCode` / `educationalLevel` / verified `startDate` / `GeoCoordinates` schema properties** and unverified live Search Console rich-result status (`[MISSING_DATA]`).

---

## 2. On-Page & Schema Audit (All 10 Course Pages in `dist/`)

Verified programmatically from `./dist/<slug>/index.html`:

| Course Slug | Title (Raw Len) | Title Status | Meta Desc Len | Desc Status | Canonical Match | H1 Count | Visible vs Schema FAQs | `<img>` Count |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/generative-ai-course-in-hyderabad` | 54 | Pass | 195 | **Truncate (>160)** | Pass | 1 | 7 / 7 (Pass) | **0** |
| `/data-science-course-in-hyderabad` | 64 | Borderline | 203 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/generative-ai-course-online` | 62 | Borderline | 205 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/agentic-ai-course-in-hyderabad` | 64* | Borderline | 198 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/data-analytics-course-in-hyderabad` | 83* | **Too Long** | 180 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/power-bi-course-in-hyderabad` | 77* | **Too Long** | 183 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/prompt-engineering-course-online` | 72 | **Too Long** | 176 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/data-science-course-online` | 78* | **Too Long** | 162 | Borderline | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/python-for-ai-and-data-science-hyderabad` | 78* | **Too Long** | 169 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |
| `/rag-and-llm-engineering-course` | 76* | **Too Long** | 179 | **Truncate (>160)** | Pass | 1 | 6 / 6 (Pass) | **0** |

*\*Note: Raw length includes HTML-escaped `&amp;` (5 chars vs 1 rendered char `&`); rendered titles are still 60–79 chars and should be tightened to ≤60 chars.*

### Schema Validation Summary (From Workspace Build)

- **`EducationalOrganization` + `LocalBusiness`:** Present on all 10 pages with consistent Name (`SkillKoder Academy`), Amberpet Hyderabad address (`500013`), phone (`+919951599922`), email (`support@skillkoder.in`), `priceRange: ₹20,000`, `availableLanguage: ["English","Telugu","Hindi"]`. Missing: `logo`, `image`, `geo` coordinates, and `sameAs` social URLs.
- **`Course` + `CourseInstance`:** Present on all 10 pages with `courseMode: "online"`, `courseWorkload`, and `Offer` (`20000` `INR`, `InStock`). Missing: `educationalLevel`, `teaches`, `syllabusSections`, and verified `startDate` (currently `[MISSING_DATA]` until confirmed).
- **`FAQPage`:** Present on all 10 pages; **100% count match** with visible FAQs (7/7 on flagship GenAI Hyderabad, 6/6 on other 9). **Important fix required:** Ensure React renders **all** FAQ answers open in DOM (always-open mode) rather than hiding FAQs 2–N behind `useState(0)`.
- **`BreadcrumbList`:** Present and valid 2-level (`Home` → Course) on all 10 pages.
- **Google Search Console verification tag:** Verified in `index.html` and propagated into all prerendered `dist/*/index.html` files.
- **Open Graph / Twitter Card bug:** `twitter:card="summary_large_image"` is declared without `og:image` or `twitter:image`.

### Recommended Snippet Tightening (For Flagship `/generative-ai-course-in-hyderabad`)
- **Meta Title (58 chars):** `Generative AI Course in Hyderabad — ₹20,000 | SkillKoder`
- **Meta Description (154 chars):** `Live Generative AI course in Hyderabad (12 weeks, ₹20,000). Build RAG, LangGraph & Agentic AI apps with Telugu/Hindi/English support. Book a free demo.`

---

## 3. Keyword-to-Section Matrix (Flagship: `/generative-ai-course-in-hyderabad`)

Primary + Secondary keywords sourced from workspace `src/data/courses.js` and user request (live search volume / KD / GSC clicks = `[MISSING_DATA]`).

| Keyword | Type | Volume / KD / GSC | Target Slot (H1 / H2 / H3) | Action | Rationale |
| --- | --- | :---: | --- | :---: | --- |
| `generative ai course in hyderabad` | Primary | `[MISSING_DATA]` | H1 + Answer-First Summary + H2 Fee/Enrollment + FAQ #1 | **Keep & Expand** | Exact match already present; reinforce in first 100 words, curriculum context, and always-open FAQ. |
| `genai training in hyderabad` | Secondary | `[MISSING_DATA]` | H2: *Why Live GenAI Training in Hyderabad Works* | **Expand** | Natural semantic synonym currently only in `metaKeywords`; weave into overview & Hyderabad context. |
| `llm course hyderabad` | Secondary | `[MISSING_DATA]` | H2: *Always-Open 12-Week Curriculum* → H3: *Module 1: LLM Foundations & APIs* | **Expand** | Map explicitly to LLM architecture, tokens, embeddings, and vendor comparison lab. |
| `rag langchain course hyderabad` | Secondary | `[MISSING_DATA]` | H3: *Module 3: Production RAG, Vector DBs & LangChain* | **Expand** | Pair with architecture diagram asset, chunking benchmarks, and RAGAS rubric. |
| `agentic ai training hyderabad` | Secondary | `[MISSING_DATA]` | H3: *Module 4: LangGraph, CrewAI & Agentic AI Workflows* + Internal Link | **Keep & Link** | Teach core concepts here, then **internally link** to `/agentic-ai-course-in-hyderabad` to avoid cannibalization. |
| `generative ai course fees in hyderabad` | Secondary (High-Intent) | `[MISSING_DATA]` | H2: *Transparent ₹20,000 Fee Breakdown & What Is Included* + FAQ | **Expand** | Add explicit inclusion/exclusion table (no hidden GPU/exam costs) + link to fee guide blog. |
| `generative ai course with placement hyderabad` | Secondary (High-Intent) | `[MISSING_DATA]` | H2: *Career Outcomes & Honest Placement Preparation* | **Expand (Honest)** | Cover mock interviews, GitHub portfolio & referrals while explicitly rejecting fake guarantees (SkillKoder differentiator). |
| `prompt engineering course hyderabad` | Secondary | `[MISSING_DATA]` | H3: *Module 2: Prompt Engineering & Multimodal AI* + Internal Link | **Merge / Link** | Keep Module 2 technical (structured JSON, tool use, injection defense); route non-coders to `/prompt-engineering-course-online`. |
| `fine tuning llm lora qlora` | Secondary (Technical) | `[MISSING_DATA]` | H3: *Module 5: Fine-Tuning Open-Source LLMs (LoRA / QLoRA)* | **Expand** | Add explicit Prompt vs RAG vs Fine-Tuning decision table. |
| `llmops fastapi docker deployment` | Secondary (Technical) | `[MISSING_DATA]` | H3: *Module 6: LLMOps, Evaluation & Cloud Deployment* | **Expand** | Detail tracing, caching, fallback routing, and deployment checklist. |
| `data science course in hyderabad` | Cross-Cluster | `[MISSING_DATA]` | Related Tracks Card + Comparison Table Anchor | **Route (No H1)** | Do NOT target on GenAI page; own exclusively on `/data-science-course-in-hyderabad`. |
| `generative ai course online` | Cross-Cluster | `[MISSING_DATA]` | Mode / Remote Learners Callout + Internal Link | **Route (No H1)** | Route pan-India/global remote intent cleanly to `/generative-ai-course-online`. |
| `azure data engineering` / `microsoft fabric` | Excluded | `[MISSING_DATA]` | None | **Drop** | Explicitly excluded per user instruction (`"don't take azure rrelated"`). |

---

## 4. Always-Open Curriculum & FAQ Blueprint (~5,000 Words Total Across 3 Files)

Target page for the 5,000-word master content specification: **`/generative-ai-course-in-hyderabad`** (reusable template pattern for the other 9 course pages). Every module and FAQ is designed **expanded by default (always-open)** in both HTML and React for instant readability, `Ctrl+F`, internal anchoring, and crawler clarity.

| Pass | Deliverable File | Target Word Count | Exact Contents to Produce |
| --- | --- | :---: | --- |
| **Pass 1** | `./seo-audit/02-draft-pass1.md` | **~1,800 words** | Hero copy (tightened Meta Title/Desc, H1, answer-first summary box, quick facts, prerequisites gate) + Core Learning Workflow (4-stage progression) + **Always-Open Course Modules 1–6** (expanded by default: learning objectives, exact weekly topics, hands-on lab brief, graded deliverable, acceptance rubric, estimated effort hours, common failure modes). |
| **Pass 2** | `./seo-audit/03-draft-pass2.md` | **~1,800 words** | Role-Specific Application Workflows (AI Engineer, Agent Developer, Applied NLP/LLM, Non-CS Switcher) + Detailed Comparison Tables (Prompt vs RAG vs Fine-Tuning; Model Selection Matrix; SkillKoder vs Hyderabad Alternatives; ₹20,000 Fee Inclusion/Exclusion) + Production & Interview Readiness Checklists + **Visual/Image Asset Spec Table** (slot, subject, diagram/UI type, aspect ratio, filename, alt text, caption, compression target — fixing the current 0-image gap + missing `og:image`). |
| **Pass 3** | `./seo-audit/04-draft-pass3.md` | **~1,400 words** | **Always-Open FAQ Section** (12 answer-first FAQs expanded by default covering fees, coding prerequisites, online vs classroom in Amberpet/Hyderabad, Telugu/Hindi/English support, recordings, GPU/API cost, evaluation/RAG depth, career prep, certificate, batch timing) + matching **Course / FAQPage / BreadcrumbList / LocalBusiness JSON-LD** (strictly aligned to visible text, zero fake ratings/dates) + **Final Word-Count Reconciliation Notes** + implementation notes for converting `CurriculumAccordion.jsx` and `FaqAccordion.jsx` to always-open default. |
| **Total** | **3 draft files** | **~5,000 words** | Ready to wire into `src/` + `scripts/generate-seo-pages.mjs` after Pass 3 approval. |

---

## 5. Immediate Technical Backlog Flagged (To Execute After Content Passes)

1. Convert `CurriculumAccordion.jsx` and `FaqAccordion.jsx` to **always-open by default** (with optional user collapse toggle or pure semantic open sections).
2. Tighten Meta Titles (≤60 chars) on 6 pages and Meta Descriptions (≤155 chars) on all 10 course pages.
3. Generate and wire real visual assets (`og:image`, `twitter:image`, hero/architecture/RAG/agent diagrams) per the Pass 2 Asset Spec Table.
4. Replace sample testimonials (`src/data/blogPosts.js`) and add real named instructor bios/photos (`src/components/MentorsSection.jsx`).
5. Upload `./inputs/gsc.csv` once live Search Console impressions accrue to populate real Pos 1–3 / 4–10 / 11+ buckets.
