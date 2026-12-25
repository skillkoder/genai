# 04 — Always-Open Curriculum Draft (Pass 3: FAQs, JSON-LD & Final Reconciliation)

**Target Page URL:** `https://skillkoder.com/generative-ai-course-in-hyderabad`  
**Status:** Always-open FAQ section (12 answer-first Q&As) + matching JSON-LD schema + final word-count reconciliation & React UI implementation notes.

---

## Always-Open FAQ Section (All 12 FAQs Expanded by Default)

*Render every question and answer visibly in the DOM on initial page load (no collapsed `useState(0)` accordion hiding FAQs 2–12). Every Q&A below matches the `FAQPage` JSON-LD block word-for-word.*

### 1. What is included in SkillKoder’s Generative AI course in Hyderabad?
SkillKoder’s Generative AI course in Hyderabad is a 12-week live online instructor-led program priced at ₹20,000 flat. It covers Python APIs, Transformer foundations, Prompt Engineering, Embeddings, Vector Databases (ChromaDB, Pinecone, FAISS), Hybrid RAG with reranking and RAGAS evaluation, LangChain, LangGraph, CrewAI, LoRA/QLoRA fine-tuning, FastAPI, Docker, and LangSmith observability—paired with six hands-on portfolio projects and transparent career support.

### 2. What is the fee for the Generative AI course in Hyderabad, and are there hidden costs?
The standard SkillKoder live course fee is ₹20,000 flat, including live classes, same-day session recordings, project code repositories, Telugu/Hindi/English doubt clarification, completion certificate, and mock interview prep. There is no separate certificate or exam fee. Optional personal LLM API usage or private cloud hosting is billed directly by those third-party providers; free and starter tiers are sufficient for learning labs.

### 3. Is SkillKoder’s training in Hyderabad conducted online or in a physical classroom?
SkillKoder’s registered office is at 2-3-720/2/31/C, New Maruti Nagar, Amberpet, Hyderabad, Telangana 500013. Current cohorts are delivered 100% live online so learners across HITEC City, Gachibowli, Madhapur, Kukatpally, Ameerpet, Amberpet, and outside Hyderabad can attend interactively without commuting. Physical classroom options in Hyderabad are planned as we expand.

### 4. Do I need strong coding skills before enrolling?
No advanced deep-learning or research background is needed, though basic comfort with Python variables, loops, functions, dictionaries, and JSON helps you move faster. If you have zero coding experience, start with our 8-week Python for AI & Data Science foundation course (`/python-for-ai-and-data-science-hyderabad`). If you want non-coding workplace AI productivity without programming, pick our 6-week Prompt Engineering course (`/prompt-engineering-course-online`).

### 5. Are doubts clarified in Telugu and Hindi?
Yes. Technical instruction, architecture slides, and code repositories are delivered in clear English, and learners receive optional Telugu and Hindi doubt clarification during live labs so complex topics like hybrid retrieval, embeddings, and state graphs click quickly.

### 6. Will I receive recordings if I miss a live session?
Yes. Every live session is recorded and shared after class for revision, making it practical to balance the 12-week cohort alongside a full-time software job, analytics role, or college schedule.

### 7. Do I need an expensive GPU laptop to complete fine-tuning labs?
No. Any Windows, Mac, or Linux laptop with at least 8 GB RAM works for Python, FastAPI, Docker, RAG, and LangGraph labs. Fine-tuning modules (LoRA/QLoRA) run on accessible cloud notebooks such as Google Colab.

### 8. Which AI models, vector databases, and frameworks are taught?
Training stays intentionally vendor-agnostic so you can adapt to any employer’s stack. You work with OpenAI, Google Gemini, Anthropic Claude, and open-weight models (Llama, Mistral, Qwen), plus ChromaDB, Pinecone, FAISS, LangChain, LangGraph, CrewAI, AutoGen patterns, RAGAS, Unsloth/QLoRA, Ollama/vLLM, FastAPI, Docker, and LangSmith.

### 9. How is this different from a short ChatGPT prompt workshop or a recorded video course?
Short workshops focus on off-the-shelf productivity demos, and pre-recorded courses leave you stuck whenever a library updates or a RAG chain hallucinates. This 12-week live cohort teaches production software engineering—chunking benchmarks, hybrid BM25 + vector search, reranking, automated RAGAS evaluation, LangGraph loop caps, human-in-the-loop gates, and live debugging with an instructor.

### 10. What projects will I build for my GitHub portfolio?
You build six practical systems: (1) an Enterprise Policy & Contract RAG Copilot with inline citations and RAGAS evaluation, (2) a Multi-Agent Lead Research & Outreach Assistant in LangGraph, (3) a read-only Talk-to-SQL Analytics Chatbot, (4) a Domain Fine-Tuned Customer Support SLM, (5) a Voice-Enabled AI Appointment Booker, and (6) a Containerized LLMOps Monitoring Dashboard.

### 11. What placement and career support does SkillKoder provide?
SkillKoder avoids inflated or unverified "100% placement guarantee" claims. Instead, we provide transparent, practical career preparation: resume and LinkedIn reviews, GitHub portfolio feedback, structured mock technical interviews, interview strategy, and job-search guidance aligned to AI Engineer, Agentic AI Developer, and Applied LLM roles.

### 12. How do I attend a free demo class or check upcoming batch timings?
Register using the Book Free Demo form on this page or call/WhatsApp **+91 99515 99922** (or email `support@skillkoder.in`). You can preview the live teaching style, inspect project demos, and confirm the current weekday or weekend batch schedule before enrolling.

---

## Matching JSON-LD Schema Bundle (Zero Fake Ratings, Zero Unverified Dates)

*Copy directly into `<head>` only after verifying no `[MISSING_DATA]` placeholders exist. Do **not** add `AggregateRating` or `startDate` until verified.*

```json
[
  {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "name": "SkillKoder Academy",
    "alternateName": "SkillKoder",
    "url": "https://skillkoder.com",
    "telephone": "+919951599922",
    "email": "support@skillkoder.in",
    "priceRange": "₹20,000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2-3-720/2/31/C, New Maruti Nagar, Amberpet",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500013",
      "addressCountry": "IN"
    },
    "areaServed": [
      { "@type": "City", "name": "Hyderabad" },
      { "@type": "Country", "name": "India" }
    ],
    "openingHours": "Mo-Su 09:00-20:30",
    "availableLanguage": ["English", "Telugu", "Hindi"]
  },
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Generative AI Course in Hyderabad",
    "description": "Live Generative AI course in Hyderabad (12 weeks, ₹20,000). Build RAG, LangGraph & Agentic AI apps with Telugu/Hindi/English support. Book a free demo.",
    "url": "https://skillkoder.com/generative-ai-course-in-hyderabad",
    "inLanguage": "en",
    "educationalLevel": "Beginner to Production-Ready",
    "provider": {
      "@type": "EducationalOrganization",
      "name": "SkillKoder Academy",
      "sameAs": "https://skillkoder.com"
    },
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "online",
      "courseWorkload": "P12W",
      "instructor": {
        "@type": "Organization",
        "name": "SkillKoder Academy"
      },
      "offers": {
        "@type": "Offer",
        "category": "Paid",
        "price": 20000,
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": "https://skillkoder.com/generative-ai-course-in-hyderabad"
      }
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://skillkoder.com/" },
      { "@type": "ListItem", "position": 2, "name": "Generative AI Course in Hyderabad", "item": "https://skillkoder.com/generative-ai-course-in-hyderabad" }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is included in SkillKoder’s Generative AI course in Hyderabad?",
        "acceptedAnswer": { "@type": "Answer", "text": "SkillKoder’s Generative AI course in Hyderabad is a 12-week live online instructor-led program priced at ₹20,000 flat. It covers Python APIs, Transformer foundations, Prompt Engineering, Embeddings, Vector Databases (ChromaDB, Pinecone, FAISS), Hybrid RAG with reranking and RAGAS evaluation, LangChain, LangGraph, CrewAI, LoRA/QLoRA fine-tuning, FastAPI, Docker, and LangSmith observability—paired with six hands-on portfolio projects and transparent career support." }
      },
      {
        "@type": "Question",
        "name": "What is the fee for the Generative AI course in Hyderabad, and are there hidden costs?",
        "acceptedAnswer": { "@type": "Answer", "text": "The standard SkillKoder live course fee is ₹20,000 flat, including live classes, same-day session recordings, project code repositories, Telugu/Hindi/English doubt clarification, completion certificate, and mock interview prep. There is no separate certificate or exam fee. Optional personal LLM API usage or private cloud hosting is billed directly by those third-party providers; free and starter tiers are sufficient for learning labs." }
      },
      {
        "@type": "Question",
        "name": "Is SkillKoder’s training in Hyderabad conducted online or in a physical classroom?",
        "acceptedAnswer": { "@type": "Answer", "text": "SkillKoder’s registered office is at 2-3-720/2/31/C, New Maruti Nagar, Amberpet, Hyderabad, Telangana 500013. Current cohorts are delivered 100% live online so learners across HITEC City, Gachibowli, Madhapur, Kukatpally, Ameerpet, Amberpet, and outside Hyderabad can attend interactively without commuting. Physical classroom options in Hyderabad are planned as we expand." }
      },
      {
        "@type": "Question",
        "name": "Do I need strong coding skills before enrolling?",
        "acceptedAnswer": { "@type": "Answer", "text": "No advanced deep-learning or research background is needed, though basic comfort with Python variables, loops, functions, dictionaries, and JSON helps you move faster. If you have zero coding experience, start with our 8-week Python for AI & Data Science foundation course. If you want non-coding workplace AI productivity without programming, pick our 6-week Prompt Engineering course." }
      },
      {
        "@type": "Question",
        "name": "Are doubts clarified in Telugu and Hindi?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. Technical instruction, architecture slides, and code repositories are delivered in clear English, and learners receive optional Telugu and Hindi doubt clarification during live labs so complex topics like hybrid retrieval, embeddings, and state graphs click quickly." }
      },
      {
        "@type": "Question",
        "name": "Will I receive recordings if I miss a live session?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. Every live session is recorded and shared after class for revision, making it practical to balance the 12-week cohort alongside a full-time software job, analytics role, or college schedule." }
      },
      {
        "@type": "Question",
        "name": "Do I need an expensive GPU laptop to complete fine-tuning labs?",
        "acceptedAnswer": { "@type": "Answer", "text": "No. Any Windows, Mac, or Linux laptop with at least 8 GB RAM works for Python, FastAPI, Docker, RAG, and LangGraph labs. Fine-tuning modules (LoRA/QLoRA) run on accessible cloud notebooks such as Google Colab." }
      },
      {
        "@type": "Question",
        "name": "Which AI models, vector databases, and frameworks are taught?",
        "acceptedAnswer": { "@type": "Answer", "text": "Training stays intentionally vendor-agnostic so you can adapt to any employer’s stack. You work with OpenAI, Google Gemini, Anthropic Claude, and open-weight models (Llama, Mistral, Qwen), plus ChromaDB, Pinecone, FAISS, LangChain, LangGraph, CrewAI, AutoGen patterns, RAGAS, Unsloth/QLoRA, Ollama/vLLM, FastAPI, Docker, and LangSmith." }
      },
      {
        "@type": "Question",
        "name": "How is this different from a short ChatGPT prompt workshop or a recorded video course?",
        "acceptedAnswer": { "@type": "Answer", "text": "Short workshops focus on off-the-shelf productivity demos, and pre-recorded courses leave you stuck whenever a library updates or a RAG chain hallucinates. This 12-week live cohort teaches production software engineering—chunking benchmarks, hybrid BM25 + vector search, reranking, automated RAGAS evaluation, LangGraph loop caps, human-in-the-loop gates, and live debugging with an instructor." }
      },
      {
        "@type": "Question",
        "name": "What projects will I build for my GitHub portfolio?",
        "acceptedAnswer": { "@type": "Answer", "text": "You build six practical systems: (1) an Enterprise Policy & Contract RAG Copilot with inline citations and RAGAS evaluation, (2) a Multi-Agent Lead Research & Outreach Assistant in LangGraph, (3) a read-only Talk-to-SQL Analytics Chatbot, (4) a Domain Fine-Tuned Customer Support SLM, (5) a Voice-Enabled AI Appointment Booker, and (6) a Containerized LLMOps Monitoring Dashboard." }
      },
      {
        "@type": "Question",
        "name": "What placement and career support does SkillKoder provide?",
        "acceptedAnswer": { "@type": "Answer", "text": "SkillKoder avoids inflated or unverified 100% placement guarantee claims. Instead, we provide transparent, practical career preparation: resume and LinkedIn reviews, GitHub portfolio feedback, structured mock technical interviews, interview strategy, and job-search guidance aligned to AI Engineer, Agentic AI Developer, and Applied LLM roles." }
      },
      {
        "@type": "Question",
        "name": "How do I attend a free demo class or check upcoming batch timings?",
        "acceptedAnswer": { "@type": "Answer", "text": "Register using the Book Free Demo form on this page or call/WhatsApp +91 99515 99922 (or email support@skillkoder.in). You can preview the live teaching style, inspect project demos, and confirm the current weekday or weekend batch schedule before enrolling." }
      }
    ]
  }
]
```

---

## Final Word-Count Reconciliation & React UI Implementation Notes

- **Draft Suite Totals:**
  - `02-draft-pass1.md`: Hero, answer-first summary, prerequisites, workflow & Modules 1–6 (all expanded by default) — **2,170 words**
  - `03-draft-pass2.md`: Role workflows, 4 comparison tables, 3 checklists & internal 6-asset image spec table — **2,206 words**
  - `04-draft-pass3.md`: 12 always-open FAQs, JSON-LD bundle & reconciliation notes — measured automatically below
- **Always-Open UI Changes Required Before Publishing:**
  1. Convert `src/components/CurriculumAccordion.jsx` from `useState(0)` to rendering all modules open by default (or `new Set(modules.map((_, i) => i))` so users can optionally collapse).
  2. Convert `src/components/FaqAccordion.jsx` from `useState(0)` to rendering all FAQ answers expanded on load.
  3. Exclude internal tables (Asset Spec Table, `[MISSING_DATA]` placeholders, keyword matrix) from public React rendering and `dist/` HTML.
