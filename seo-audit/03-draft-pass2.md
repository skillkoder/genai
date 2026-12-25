# 03 — Always-Open Curriculum Draft (Pass 2: Role Workflows, Comparisons, Checklists & Asset Specs)

**Target Page URL:** `https://skillkoder.com/generative-ai-course-in-hyderabad`  
**Section Role:** Mid-page authority, comparison, decision clarity, and technical readiness copy designed to convert high-intent Hyderabad & online readers into free demo registrations.  
**Note:** Salary bands, verified alumni job titles, and instructor headshots/names are marked `[MISSING_DATA]` — never invent figures before publishing.

---

## Role-Specific Workflows: How Different Learners Apply This GenAI Training

A single generic syllabus rarely serves everyone equally. Below is how four distinct learner profiles in Hyderabad and online apply the exact 12-week modules inside real jobs and interviews.

### 1. Software Developer → Generative AI Engineer

If you already write Python, Java, JavaScript, or backend APIs, your fastest leap comes from **shipping reliable LLM services**, not re-learning basic syntax.

- **Priority Modules:** Module 1 (async APIs + Pydantic contracts), Module 3 (hybrid RAG + RAGAS), Module 4 (LangGraph orchestration), Module 6 (FastAPI, Docker, LangSmith).
- **Daily Job Workflow You Master:** Ingesting changing internal docs → indexing hybrid vectors with metadata ACLs → serving streaming answers behind FastAPI → tracing latency and token cost per tenant → running regression evals before changing prompts or models.
- **Standout Interview Deliverable:** A containerized Policy/Contract RAG Copilot with inline page citations, abstention thresholds, and a reproducible evaluation suite comparing naive chunking vs hybrid retrieval + reranking.
- **Common Transition Mistake:** Treating LLM calls like deterministic pure functions without timeouts, fallbacks, or output schema validation.

### 2. Backend / Automation Builder → Agentic AI Developer

If you build integrations, webhooks, SQL scripts, or internal tooling, you can specialize in **safe multi-step automation** that connects LLMs to business systems.

- **Priority Modules:** Module 2 (strict tool docstrings & argument validation), Module 4 (LangGraph state reducers, CrewAI collaboration, MCP fundamentals, human-in-the-loop gates), Module 6 (observability & failure recovery).
- **Daily Job Workflow You Master:** Designing explicit state schemas → wiring read-only SQL/CRM/web tools → adding loop counters and cost circuit breakers → pausing outbound actions for human approval → logging every tool hop in LangSmith.
- **Standout Interview Deliverable:** A Multi-Agent Lead Research & Outreach Assistant that gracefully handles dead URLs, enforces step limits, and blocks external messages until approved. *(Want a shorter 6-week specialist deep-dive? Explore `/agentic-ai-course-in-hyderabad`.)*

### 3. Data Analyst / Data Scientist → Applied LLM & RAG Engineer

If you already think in SQL, Pandas, evaluation metrics, and statistics, **quantitative evaluation is your unfair advantage** in Generative AI interviews.

- **Priority Modules:** Module 1 (embeddings & token economics), Module 3 (BM25 + vector retrieval + RAGAS golden datasets), Module 5 (QLoRA fine-tuning & held-out validation splits).
- **Daily Job Workflow You Master:** Building labeled Q&A evaluation sets → preventing train/test leakage during fine-tuning → running latency vs accuracy benchmarks across model sizes → combining classic tabular models with Talk-to-SQL and document summarization copilots.
- **Standout Interview Deliverable:** A QLoRA fine-tuned domain small language model benchmarked honestly against a frontier API across accuracy, format compliance, latency, and estimated monthly serving cost. *(Need the classic Python, SQL, Power BI, and ML core first? Start with `/data-science-course-in-hyderabad`.)*

### 4. Non-CS / QA / Analytics Switcher → Guided GenAI Builder

If you come from QA testing, manual operations, business analysis, or non-CS academics, focus first on **structured comprehension and debugging discipline** rather than memorizing framework buzzwords.

- **Priority Modules:** Module 1 (Python ramp-up + structured JSON), Module 2 (prompt engineering + adversarial test matrices), Module 3 (guided RAG copilot), plus English/Telugu/Hindi doubt clarification during live labs.
- **Daily Job Workflow You Master:** Writing clear acceptance test cases for AI outputs → spotting hallucinations and schema mismatches → documenting prompt versions cleanly → collaborating with engineers using accurate RAG, embedding, and evaluation vocabulary.
- **Smart Alternative If Zero Coding:** If you want immediate non-coding workplace productivity instead of building Python apps, take `/prompt-engineering-course-online`; if you prefer starting from zero Python, take `/python-for-ai-and-data-science-hyderabad`.

---

## Decision & Comparison Tables

### Table 1 · Prompt Engineering vs. RAG vs. Fine-Tuning (LoRA / QLoRA)

One of the most frequent Hyderabad AI interview questions is: *"When would you prompt, use RAG, or fine-tune?"* This table reflects the exact decision framework taught across Modules 2, 3, and 5.

| Criterion | Prompt Engineering | Production RAG | Fine-Tuning (LoRA / QLoRA) |
| --- | --- | --- | --- |
| **Best Used For** | Formatting, reasoning templates, rapid prototyping, general tasks | Answering over private, frequently updated documents with citations | Strict output style, domain jargon, smaller/cheaper model specialization |
| **Handles Frequently Changing Facts?** | Only if pasted manually into context | **Yes — update index without retraining** | No — static weights go stale quickly |
| **Source Citations & Auditability** | Limited to prompt text provided | **Strong — inline doc/page links** | Weak — facts memorized in weights |
| **Data & Compute Needed** | Zero training data; API only | Clean document corpus + embeddings + vector DB | Curated labeled dataset + cloud GPU (e.g., Colab) |
| **Setup Speed** | Hours to days | Days to 2 weeks | Weeks (including data cleaning & eval) |
| **Hallucination Control** | Moderate (constraints + examples) | **High (grounding + abstention rules)** | Moderate (helps tone/format more than facts) |
| **Primary Maintenance Work** | Prompt versioning & test matrix | Chunking, parsing, index freshness, RAGAS eval | Dataset curation, retraining, regression eval |

### Table 2 · Model Selection Matrix (Vendor-Agnostic Engineering)

Real production teams avoid locking blindly into a single vendor. Module 1 teaches you how to compare models objectively across engineering constraints.

| Model Category | Typical Strengths | Trade-Offs to Watch | Ideal Course Lab Use |
| --- | --- | --- | --- |
| **Frontier Hosted APIs** *(OpenAI, Gemini, Claude)* | High reasoning quality, mature tool calling, fast iteration, zero GPU ops | Ongoing per-token cost, external data-residency policies, rate limits | Complex multi-step agents, baseline eval judge, multimodal extraction |
| **Fast / Economy Hosted Tiers** | Low latency, very low cost per million tokens | Slightly weaker on tricky edge-case reasoning | Query rewriting, classification, routing, high-volume summarization |
| **Open-Weight Models** *(Llama, Mistral, Qwen via Ollama / vLLM)* | Data privacy control, custom LoRA/QLoRA tuning, predictable self-hosted costs | Ops complexity, GPU sizing, quantization quality trade-offs | Module 5 fine-tuning lab & cost-reduction benchmarks |

*Exact API pricing changes frequently; live per-token figures should be checked directly on vendor pricing pages (`[MISSING_DATA]` for frozen table rates).*

### Table 3 · SkillKoder Academy vs. Hyderabad GenAI Alternatives

A fair, factual comparison based on publicly available positioning (no defamatory claims, no invented competitor pricing).

| Institute / Category | Delivery Format | Technical Scope | Fee Positioning | Doubt Languages | Career Support Positioning |
| --- | --- | --- | --- | --- | --- |
| **SkillKoder Academy** *(Amberpet, Hyderabad)* | 100% Live Online (classroom expansion planned) | LLMs, Prompting, Hybrid RAG, RAGAS, LangChain, LangGraph, CrewAI, QLoRA, FastAPI, Docker, LangSmith | **₹20,000 flat** | English · Telugu · Hindi | Honest resume, portfolio, mock interviews & strategy (no fake guarantees) |
| **Generative AI Masters** *(Kukatpally, Hyd)* | Online / Offline / Hybrid | LLMs, RAG, LangChain & Agentic AI | Request quote (`[MISSING_DATA]`) | English · Telugu · Hindi | Portfolio projects & placement assistance |
| **Learnbay / Innomatics / Brolly Academy** | Classroom / Hybrid / Live Online | GenAI, ML & broader IT upskilling tracks | Varies by track (`[MISSING_DATA]`) | Primarily English | Mentor support & capstone projects |
| **Quality Thought / Naresh i Technologies** | Large classroom & online hubs | Broad IT catalog + AI/Data add-ons | Varies by batch (`[MISSING_DATA]`) | English (regional varies) | Placement drives & training support |
| **IIIT Hyderabad / IIT / ISB Executive Tracks** | Cohort / Executive Education | Academic credentials & leadership AI strategy | Premium executive tier (`[MISSING_DATA]`) | English | Institute certificate & alumni network |

### Table 4 · Transparent ₹20,000 Fee Breakdown (What Is Included vs. Separate)

| Line Item | Included in ₹20,000? | Details |
| --- | :---: | --- |
| **12 Weeks of Live Instructor-Led Training** | **Yes** | Real-time coding, architecture explanations, Q&A & debugging |
| **Same-Day Session Recordings** | **Yes** | Revision access for missed classes due to office/college |
| **GitHub Project Repositories & Templates** | **Yes** | Code starters, Pydantic schemas, RAGAS notebook templates |
| **Telugu, Hindi & English Doubt Support** | **Yes** | Optional regional-language clarification during lab support |
| **Career Prep (Resume, LinkedIn, Mocks)** | **Yes** | Transparent feedback & mock technical rounds (no fake guarantee) |
| **Completion Certificate** | **Yes** | No separate exam or certificate add-on fee |
| **Paid LLM API Credits / Own Cloud Hosting** | Separate | Free/starter tiers suffice for learning; personal usage billed by providers directly |
| **Installment / Scholarship Options** | `[MISSING_DATA]` | Confirm directly via `+91 99515 99922` before publishing |

---

## Implementation, Production & Interview Readiness Checklists

### Production RAG Go-Live Checklist (Module 3 & 6)
- [ ] Source documents preserve tables, headers, page numbers, and version dates as metadata
- [ ] Hybrid retrieval (BM25 + dense vector search) benchmarked against dense-only baseline
- [ ] Cross-encoder reranking applied where precision lags on top-k results
- [ ] Inline citations render verifiable source snippets; unsupported questions abstain cleanly
- [ ] Golden dataset evaluation (RAGAS) run after every chunk-size, prompt, or model change
- [ ] Untrusted retrieved text treated strictly as data (never concatenated blindly into system instructions)

### Agentic AI Safety & Reliability Checklist (Module 4)
- [ ] Hard maximum step count and per-run token/cost cap configured
- [ ] External SQL tools use **read-only** database credentials and parameterized timeouts
- [ ] All tool arguments validated via strict JSON / Pydantic schemas with helpful error strings
- [ ] Irreversible actions (email send, CRM write, API delete) pause behind human approval
- [ ] Full reasoning & tool-call trace logged in LangSmith for post-mortem debugging

### GitHub Portfolio & Interview Readiness Checklist (Module 6)
- [ ] Top 3 repositories have clean READMEs: problem statement, architecture diagram, setup steps, trade-offs, and eval results
- [ ] Zero committed API keys, passwords, or `.env` files in Git history
- [ ] At least one project runs cleanly via `docker build` / FastAPI streaming endpoint
- [ ] 2-minute recorded demo video linked at the top of each flagship README
- [ ] Able to explain one failure mode you hit and one engineering trade-off you chose

---

## Visual & Image Asset Specification Table *(INTERNAL SPEC — DO NOT PUBLISH TABLE ON LIVE PAGE)*

*Current workspace audit found **0 `<img>` elements** on all 10 course pages and **no `og:image` / `twitter:image`**. Producing the 6 assets below fixes social previews, boosts visual dwell time, and reinforces technical credibility.*

| Slot / Placement | Subject | Diagram / UI Type | Aspect Ratio | Filename (`/public/images/`) | Alt Text | Caption | Compression Target |
| --- | --- | --- | :---: | --- | --- | --- | --- |
| **OG / Social Share** *(head meta + hero fallback)* | SkillKoder Generative AI Course in Hyderabad — 12 Weeks, ₹20,000, Live Online | Branded social card (clean navy/indigo gradient, stack badges) | `1200×630` (1.91:1) | `og-genai-hyderabad.png` | `SkillKoder Academy Generative AI Course in Hyderabad — 12 Weeks Live Online` | — *(meta only)* | WebP/PNG ≤ 150 KB |
| **Hero / Stage Overview** | 4-Stage Engineering Loop: Foundations → Hybrid RAG → Agents → LLMOps | Horizontal vector architecture diagram (SVG/WebP) | `16:9` | `genai-4-stage-workflow.webp` | `Four-stage Generative AI learning workflow from LLM APIs to production LLMOps` | How SkillKoder moves learners from typed APIs to deployed AI systems in 12 weeks. | ≤ 90 KB |
| **Module 3 Visual** | Production Hybrid RAG Pipeline (Docs → Chunking → BM25 + Vector DB → Reranker → Cited Answer + RAGAS) | Clean system architecture diagram | `16:9` | `hybrid-rag-architecture.webp` | `Hybrid RAG architecture showing BM25 search, vector database, reranking, citations and RAGAS evaluation` | Production RAG pipeline built and benchmarked during Module 3 (Weeks 5–7). | ≤ 110 KB |
| **Module 4 Visual** | LangGraph Stateful Multi-Agent Flow with Human-in-the-Loop Gate & Step Cap | State-machine flowchart diagram | `16:9` | `langgraph-agent-flow.webp` | `LangGraph multi-agent workflow with tool calls, loop limits and human approval gate` | Stateful agent orchestration pattern with failure recovery and human sign-off (Module 4). | ≤ 95 KB |
| **Module 5 Visual** | Prompting vs RAG vs Fine-Tuning Decision Matrix | Clean visual 3-column quadrant/card graphic | `16:9` | `prompt-vs-rag-vs-finetune.webp` | `Decision chart comparing Prompt Engineering, RAG, and LoRA fine-tuning trade-offs` | Choose the simplest reliable technique before committing to fine-tuning. | ≤ 85 KB |
| **Module 6 Visual** | Sample FastAPI + LangSmith Trace Screenshot (sanitized, no real keys/PII) | Annotated UI screenshot | `16:10` | `llmops-tracing-dashboard.webp` | `Sanitized LLM tracing dashboard showing latency, token usage and tool calls` | Observing real latency, token budgets, and errors before production rollout. | ≤ 120 KB |
