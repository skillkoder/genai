# 05 — Publish Log & Pre-Publish Gate Report

**Timestamp:** 2026-12-25T11:02:00+05:30  
**Target Page URL:** `https://skillkoder.com/generative-ai-course-in-hyderabad`  
**Platform:** Local React.js + Vite repository (live host deploy target: `[MISSING_DATA]`)  
**Result:** **BLOCKED — NOT PUBLISHED** (no live or public source files overwritten)

---

## Pre-Publish Gate Checklist

| # | Gate Check | Result | Evidence / Blocker |
| :---: | --- | :---: | --- |
| 1 | `keywords.txt` and `page-snapshot` available in `./inputs/` | **FAIL** | `./inputs/` directory does not exist (`gsc.csv`, `keywords.txt`, `page-snapshot.html/.md`, `competitors.md` are all `[MISSING_DATA]`). |
| 2 | Setup fields (`Page URL`, `Platform`, `Access`) supplied & live deploy access connected | **FAIL** | Setup template was left unfilled (`[URL]`, `[WordPress / ...]`, `[connected tool ...]`); no live CMS/hosting deploy credentials or tool connected. |
| 3 | No `[MISSING_DATA]` or placeholder text in public copy or JSON-LD | **FAIL** | Drafts intentionally contain `[MISSING_DATA]` for unverified live batch date, exact weekly live-hour count, installment/scholarship terms, real instructor names/bios, and competitor exact pricing; live `src/data/blogPosts.js` also contains sample testimonials. |
| 4 | JSON-LD parses cleanly and matches visible text (12 FAQs) | **PASS** *(draft)* | Validated programmatically via Node: 4 valid JSON-LD objects (`EducationalOrganization+LocalBusiness`, `Course`, `BreadcrumbList`, `FAQPage` with `faqs=12`). |
| 5 | One H1; modules and FAQ visible on load (always-open) | **FAIL** *(current `src/`)* | Current `src/components/CurriculumAccordion.jsx` and `src/components/FaqAccordion.jsx` still default to `useState(0)` (collapsed Modules 2–N & FAQs 2–N). |
| 6 | URL, canonical, and indexing settings unchanged | **PASS** | Target canonical remains `https://skillkoder.com/generative-ai-course-in-hyderabad` with `index, follow` and existing Google verification meta tag preserved. |
| 7 | Current live page backed up to `./seo-audit/backup/` | **PARTIAL** | **Local** build snapshot backed up to `./seo-audit/backup/local-generative-ai-course-in-hyderabad.index.html`. **Remote live** `skillkoder.com` page snapshot not fetched (`[MISSING_DATA]`). |
| 8 | Internal notes, keyword tables, and image specs excluded from public page | **PASS** *(draft spec)* | Marked as internal-only in `01-deep-research-audit.md` and `03-draft-pass2.md`. |

---

## Deliverable Suite Word Counts

| Deliverable | File Path | Word Count |
| --- | --- | ---: |
| Step 1 — Deep-Research Audit | `./seo-audit/01-deep-research-audit.md` | 2,330 |
| Step 2 — Draft Pass 1 (Hero, Summary, Workflow, Modules 1–6) | `./seo-audit/02-draft-pass1.md` | 2,170 |
| Step 3 — Draft Pass 2 (Roles, Comparisons, Checklists, Asset Specs) | `./seo-audit/03-draft-pass2.md` | 2,206 |
| Step 4 — Draft Pass 3 (12 Always-Open FAQs, Validated JSON-LD, Notes) | `./seo-audit/04-draft-pass3.md` | 1,943 |
| **Total Draft Suite (Passes 1–3)** | — | **6,319** |

---

## Exact Actions Required to Unblock Step 5 Publishing

1. Supply `./inputs/keywords.txt` and `./inputs/page-snapshot.html` (plus `./inputs/gsc.csv` if available).
2. Confirm the missing factual fields currently marked `[MISSING_DATA]`:
   - Verified next batch date & weekday/weekend schedule
   - Exact live session hours + weekly self-study hours per module
   - Real instructor name(s), title(s), bio, headshot, and LinkedIn URL
   - Verified student testimonials (to replace sample placeholders)
   - Installment/scholarship terms (yes/no and exact details)
3. Connect/confirm the live deployment target (e.g., push to Git repo auto-deployed by Vercel/Netlify, or apply changes locally in `src/` first) so post-publish live verification can re-read `https://skillkoder.com/generative-ai-course-in-hyderabad`.
4. Confirm converting `CurriculumAccordion.jsx` and `FaqAccordion.jsx` to **always-open by default** when applying the content update locally.

---

**Live Verification Status:** Skipped (nothing published).  
**Rollback Status:** Not needed — live page and `src/` remain untouched.
