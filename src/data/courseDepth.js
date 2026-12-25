// Deep, course-specific editorial blocks, career roles, learning progression & additional FAQs.
// Merged cleanly in CoursePage.jsx and scripts/generate-seo-pages.mjs so React UI, static HTML,
// and FAQPage JSON-LD schema stay 100% synchronized.

export const courseDepth = {
  'generative-ai-course-in-hyderabad': {
    overviewHeading: 'Deep Understanding: How Production Generative AI Systems Actually Work',
    overviewParagraphs: [
      'Most beginners stop at typing prompts into ChatGPT or wrapping a single API call inside a quick demo notebook. Companies hiring in Hyderabad’s GCCs, SaaS startups, and product engineering teams expect far deeper architecture clarity. In a real enterprise application, a Large Language Model (LLM) is only one component inside a deterministic software system that handles document ingestion, chunking strategy, hybrid retrieval, citation grounding, tool execution, latency budgets, evaluation pipelines, and security guardrails.',
      'This 4-month (16-week) Generative AI course in Hyderabad bridges that exact gap from first principles. You start by understanding how tokenization, embeddings, self-attention, and context windows shape model behavior and cost. From there, you build production Retrieval-Augmented Generation (RAG) engines combining BM25 lexical search with dense vector databases, cross-encoder reranking, and automated RAGAS evaluation so you can prove mathematically when accuracy improves or regresses.',
      'In the second half of the program, you move into stateful Agentic AI workflows using LangGraph and CrewAI—adding structured tool calling, persistent memory, human-in-the-loop approval steps, and strict retry/loop controls. Finally, you fine-tune open-source models with LoRA/QLoRA, containerize your API backend with FastAPI and Docker, and add tracing with LangSmith so your GitHub portfolio reflects production-minded engineering rather than toy demos.',
    ],
    roles: [
      { title: 'Generative AI Engineer', focus: 'RAG architectures, LLM APIs, evals, FastAPI backends & latency/cost tuning.' },
      { title: 'AI / Agentic Workflow Developer', focus: 'LangGraph, CrewAI, tool calling, MCP integrations & human approval loops.' },
      { title: 'Applied NLP / LLM Engineer', focus: 'Embeddings, reranking, LoRA/QLoRA fine-tuning & open-weight model serving.' },
      { title: 'AI Solutions Consultant', focus: 'Translating messy business problems into safe, measurable GenAI workflows.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Foundations (Weeks 1–2)', detail: 'Write typed Python API integrations, understand Transformer mechanics, and budget tokens accurately.' },
      { step: 'Stage 2 · Grounded RAG (Weeks 3–7)', detail: 'Build hybrid search pipelines with citations and evaluate faithfulness using automated golden datasets.' },
      { step: 'Stage 3 · Agentic Systems (Weeks 8–9)', detail: 'Orchestrate multi-step tool-using agents with state persistence, guardrails, and failure recovery.' },
      { step: 'Stage 4 · Fine-Tune & Ship (Weeks 10–12)', detail: 'Optimize cost with QLoRA/quantization, deploy behind Docker/FastAPI, and complete mock interviews.' },
    ],
    extraFaqs: [
      {
        q: 'Do I get to compare OpenAI, Gemini, Claude, and open-source models?',
        a: 'Yes. We intentionally keep you vendor-agnostic—comparing cost, latency, context window, structured-output reliability, and privacy trade-offs across frontier APIs and open-weight models like Llama, Mistral, and Qwen.',
      },
      {
        q: 'What is the fee for the Generative AI course in Hyderabad?',
        a: 'SkillKoder’s standard live course fee is ₹20,000, covering live instructor-led training, HD recordings, guided projects, Telugu/Hindi/English doubt support, and transparent career prep.',
      },
    ],
  },

  'data-science-course-in-hyderabad': {
    overviewHeading: 'Deep Understanding: From Raw Data to Predictive ML & Generative AI Systems',
    overviewParagraphs: [
      'Data Science is far more than importing a library and calling model.fit(). In real Hyderabad hiring loops—whether at fintech banks, retail giants, healthcare GCCs, or SaaS companies—interviewers test whether you can frame an ambiguous business question in numbers, extract clean cohorts with SQL, validate assumptions statistically, engineer leakage-free features, explain predictions to non-technical stakeholders, and ship the result reliably.',
      'Over 16 structured weeks, SkillKoder’s Data Science course in Hyderabad builds those habits layer by layer. You start by mastering Python, Pandas, NumPy, and advanced SQL (CTEs, window functions, indexing), then connect statistics and A/B hypothesis testing directly to Power BI executive storytelling. That strong foundation ensures freshers and non-IT switchers never feel lost when moving into supervised and unsupervised machine learning.',
      'Where many traditional courses stop at classic tabular models, this curriculum extends into PyTorch neural networks, NLP embeddings, MLOps experiment tracking with MLflow, Dockerized FastAPI serving, and a dedicated Generative AI & RAG module. That blend reflects how modern data teams operate—pairing quantitative rigor with LLM-powered copilots and automated insight generation.',
    ],
    roles: [
      { title: 'Junior Data Scientist', focus: 'SQL, EDA, feature engineering, XGBoost/Scikit-Learn, SHAP explainability & business impact.' },
      { title: 'Data / Business Analyst', focus: 'Advanced SQL, Power BI dashboards, KPI modeling, A/B tests & stakeholder storytelling.' },
      { title: 'Applied ML Engineer (Entry)', focus: 'Training pipelines, PyTorch basics, MLflow tracking, FastAPI & Docker deployment.' },
      { title: 'AI-Enabled Analytics Specialist', focus: 'Combining classic forecasting/churn models with Talk-to-SQL and RAG copilots.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Data Fluency (Weeks 1–4)', detail: 'Master Python, Pandas, NumPy, Git, and interview-ready SQL joins, CTEs, and window functions.' },
      { step: 'Stage 2 · Stats & BI (Weeks 5–7)', detail: 'Apply probability, hypothesis testing, A/B design, and interactive Power BI dashboards.' },
      { step: 'Stage 3 · Machine Learning (Weeks 8–12)', detail: 'Build regression, classification, churn, forecasting, and explainable XGBoost pipelines.' },
      { step: 'Stage 4 · Deep Learning, GenAI & MLOps (Weeks 13–16)', detail: 'Add PyTorch/NLP, RAG workflows, MLflow tracking, FastAPI serving, and mock interviews.' },
    ],
    extraFaqs: [
      {
        q: 'Will I learn both classic Machine Learning and modern Generative AI?',
        a: 'Yes. The 16-week program builds a deep core in SQL, statistics, Power BI, and ML first, then adds Deep Learning, NLP, MLOps, and practical Generative AI/RAG so you stay competitive across both analyst and scientist roles.',
      },
      {
        q: 'What kind of mock interviews are included?',
        a: 'You receive structured mock rounds covering SQL problem solving, Python/Pandas coding, statistics & ML trade-offs, dashboard case studies, and project walkthrough pitching.',
      },
    ],
  },

  'generative-ai-course-online': {
    overviewHeading: 'Deep Understanding: Why a Live Online Cohort Beats Passive Video Courses',
    overviewParagraphs: [
      'Most working professionals who buy pre-recorded Generative AI courses never finish past week two—not because they lack motivation, but because GenAI tooling evolves every month and silent bugs in chunking, vector stores, streaming APIs, or async agent loops quickly stall solo progress. Reading docs alone rarely teaches you how to debug a hallucinating RAG chain or cap unpredictable agent loops before they burn API credits.',
      'SkillKoder’s 4-month (16-week) live online Generative AI cohort is engineered for builders who want structured momentum and direct engineering feedback. Every week pairs clear architecture diagrams with live coding from scratch: parsing messy real-world PDFs, tuning hybrid retrieval with rerankers, writing automated RAGAS evaluation harnesses, designing stateful LangGraph workflows, and deploying FastAPI services in Docker.',
      'Because classes run in convenient IST evening and weekend slots with same-day HD recordings and optional Telugu/Hindi Q&A breakouts, engineers across Bengaluru, Pune, Mumbai, Chennai, Hyderabad, the Gulf, and global hubs can upskill alongside full-time jobs—graduating with deployed, publicly shareable demos and honest interview coaching.',
    ],
    roles: [
      { title: 'AI Application Developer', focus: 'Full-stack LLM API integration, streaming UX, structured JSON outputs & caching.' },
      { title: 'GenAI / RAG Engineer', focus: 'Enterprise retrieval, hybrid search, vector indexing, citation UX & evaluation.' },
      { title: 'Automation / Agent Engineer', focus: 'Multi-agent business workflows connecting LLMs to CRMs, Slack, SQL & web tools.' },
      { title: 'Technical Founder / PM (Hands-On)', focus: 'Scoping feasible AI features, estimating token economics & building MVPs rapidly.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · API Architecture (Weeks 1–2)', detail: 'Understand tokens, embeddings, function calling, Pydantic schemas, and multi-provider routing.' },
      { step: 'Stage 2 · Production RAG (Weeks 3–5)', detail: 'Ship evaluated retrieval systems over complex multi-column documents with inline citations.' },
      { step: 'Stage 3 · Multi-Agent Flows (Weeks 6–8)', detail: 'Build LangGraph & CrewAI automations with persistent memory and human approval gates.' },
      { step: 'Stage 4 · Serve & Showcase (Weeks 9–12)', detail: 'Fine-tune SLMs, add LangSmith tracing, dockerize, and present your live capstone demo.' },
    ],
    extraFaqs: [
      {
        q: 'What is the fee for the live online Generative AI cohort?',
        a: 'The complete 4-month (16-week) live online program is ₹20,000 flat, including live sessions, HD recordings, guided capstone reviews, and transparent career support.',
      },
      {
        q: 'Can I join from outside Hyderabad or outside India?',
        a: 'Yes! All sessions are 100% live online over Zoom. Our advisor will share the exact live batch timings on call or WhatsApp (+91 99515 99922) to match your schedule.',
      },
    ],
  },

  'agentic-ai-course-in-hyderabad': {
    overviewHeading: 'Deep Understanding: Engineering Reliable AI Agents Beyond Simple Chatbots',
    overviewParagraphs: [
      'A chatbot waits for a question and returns text. An AI agent plans steps, decides which external tools to call, inspects real outputs, recovers from errors, remembers context across turns, and knows exactly when to pause for human approval. That jump from single-prompt calls to autonomous multi-step execution is where most real-world AI projects break—through infinite loops, malformed tool arguments, stale memory, or runaway API costs.',
      'This focused 6-week Agentic AI intensive goes deep on engineering discipline rather than flashy hype demos. You learn how to build typed Model Context Protocol (MCP) servers that safely expose internal databases and APIs, construct deterministic branching workflows and state reducers with LangGraph, and coordinate specialized planner/reviewer/executor roles in CrewAI.',
      'Crucially, you practice production hardening from day one: setting hard step and token budgets, adding structured tracing with LangSmith so every reasoning hop is inspectable, validating high-impact actions with human-in-the-loop checkpoints, and shipping asynchronous FastAPI + Docker agent services ready for real users or technical interviews.',
    ],
    roles: [
      { title: 'Agentic AI Engineer', focus: 'LangGraph state machines, CrewAI teams, MCP servers & tool-use reliability.' },
      { title: 'AI Automation Architect', focus: 'End-to-end CRM, SDR, support & internal ops workflows with human approval.' },
      { title: 'Backend Engineer (AI Systems)', focus: 'Async queues, sandboxing, rate limits, observability & cost governance.' },
      { title: 'Independent AI Consultant', focus: 'Scoping, building, and maintaining high-ROI agent automations for clients.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Tooling & MCP (Weeks 1–2)', detail: 'Build resilient tool schemas, retry policies, and secure custom MCP servers.' },
      { step: 'Stage 2 · Graph Orchestration (Weeks 3–4)', detail: 'Implement supervisor routing, parallel execution, checkpoint memory & approval gates.' },
      { step: 'Stage 3 · Production Hardening (Weeks 5–6)', detail: 'Add LangSmith tracing, loop caps, adversarial tests, Docker & FastAPI deployment.' },
      { step: 'Stage 4 · Capstone Demo (Week 6)', detail: 'Ship and defend 3 autonomous agent projects in your GitHub portfolio.' },
    ],
    extraFaqs: [
      {
        q: 'How is Agentic AI different from basic RAG or Prompt Engineering?',
        a: 'Prompt Engineering improves a single call; RAG grounds answers in retrieved documents. Agentic AI orchestrates multiple calls, tools, databases, APIs, branching logic, and memory to complete multi-step tasks end-to-end.',
      },
      {
        q: 'What tools and frameworks are covered deeply?',
        a: 'You build directly with Python, LangGraph, CrewAI, Model Context Protocol (MCP), OpenAI/Gemini APIs, FastAPI, Postgres/Redis state concepts, LangSmith, and Docker.',
      },
      {
        q: 'What is the fee and duration for the Agentic AI track?',
        a: 'The intensive track runs 6 weeks with live labs and costs ₹20,000 flat (SkillKoder’s standard live course fee).',
      },
      {
        q: 'Will I receive recordings and code repositories?',
        a: 'Yes, every session is recorded in HD and paired with complete, structured GitHub repositories you can adapt for work or interviews.',
      },
    ],
  },

  'data-analytics-course-in-hyderabad': {
    overviewHeading: 'Deep Understanding: Becoming a Decision-Driving Data Analyst',
    overviewParagraphs: [
      'Data Analysts are often the fastest entry point into Hyderabad’s thriving tech, fintech, retail, pharma, and consulting corridors—yet most beginners struggle in interviews because they only learn how to drag charts around in Power BI without understanding the business questions or SQL logic underneath. Hiring managers want analysts who can take a raw, inconsistent export, audit data quality, write accurate SQL aggregations, model clean star schemas, and surface one crisp recommendation executives can act on.',
      'SkillKoder’s 12-week Data Analytics course in Hyderabad teaches the complete modern workflow step by step. You begin with Advanced Excel and Power Query ETL to appreciate tabular logic, then spend focused weeks mastering PostgreSQL/MySQL joins, CTEs, subqueries, and window functions—the exact patterns tested in technical screens. Next, you design interactive Power BI (DAX + RLS) and Tableau dashboards before finishing with Python, Pandas EDA, and AI-assisted productivity workflows.',
      'By the end of the program, you hold five realistic business case studies covering e-commerce cohorts, banking SLA funnels, retail inventory, and SaaS growth KPIs—plus live SQL mock interviews and honest resume/LinkedIn feedback tailored to analyst roles.',
    ],
    roles: [
      { title: 'Data Analyst', focus: 'SQL querying, EDA, Power BI/Tableau reporting, KPI definition & business storytelling.' },
      { title: 'Business Analyst / MIS Lead', focus: 'Advanced Excel, Power Query automation, funnel tracking & stakeholder comms.' },
      { title: 'BI / Reporting Analyst', focus: 'Star-schema modeling, DAX time intelligence, RLS & scheduled dashboard refresh.' },
      { title: 'Product / Marketing Analyst', focus: 'Cohort retention, CAC/LTV analysis, funnel drop-off & Python notebooks.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Excel & ETL (Weeks 1–2)', detail: 'Automate data cleaning with Power Query, lookups, pivots, and KPI trackers.' },
      { step: 'Stage 2 · SQL Mastery (Weeks 3–5)', detail: 'Solve realistic multi-table JOINs, CTEs, and window-function interview problems.' },
      { step: 'Stage 3 · BI Storytelling (Weeks 6–8)', detail: 'Build boardroom-ready Power BI (DAX) and Tableau executive dashboards.' },
      { step: 'Stage 4 · Python & Portfolio (Weeks 9–12)', detail: 'Run Pandas EDA, speed up work with AI prompts, and complete mock SQL interviews.' },
    ],
    extraFaqs: [
      {
        q: 'Can non-IT graduates (B.Com, BBA, B.Sc, MBA) succeed in Data Analytics?',
        a: 'Yes! Data Analytics is one of the most accessible career transitions for non-IT graduates because business intuition, Excel, SQL, and clear visual storytelling matter just as much as technical syntax.',
      },
      {
        q: 'Does this course cover both Power BI and Tableau?',
        a: 'Yes—you learn deep data modeling and DAX in Power BI alongside interactive storytelling dashboards in Tableau so you can apply confidently to any analyst job description.',
      },
      {
        q: 'How are doubts resolved during live online batches?',
        a: 'You can ask live during class and get dedicated doubt clarification in English, Telugu, and Hindi so concepts click clearly.',
      },
      {
        q: 'Are recordings provided if I miss a session due to office or college?',
        a: 'Yes, every live session is recorded and shared after class for easy revision.',
      },
    ],
  },

  'power-bi-course-in-hyderabad': {
    overviewHeading: 'Deep Understanding: Data Modeling & DAX — Not Just Pretty Charts',
    overviewParagraphs: [
      'Anyone can drop bar charts onto a Power BI canvas in ten minutes. What separates a junior chart-maker from a hired BI developer is understanding what happens under the hood: properly normalized star schemas, one-to-many filter propagation, clean Power Query (M) transformations that refresh reliably without breaking, and accurate DAX measures that handle filter context, row context, and time intelligence without slowing down large semantic models.',
      'In this focused 8-week live Power BI course, you move systematically from raw SQL/CSV/Excel extraction through reusable ETL pipelines, robust data modeling, and production DAX patterns like CALCULATE modifiers, SUMX iterators, rolling 12-month comparisons, dynamic titles, and KPI variance logic. You then practice visual hierarchy, drill-through UX, bookmarks, and Row-Level Security (RLS) inside Power BI Service.',
      'Every participant ships multiple portfolio-ready executive cockpits across finance, HR attrition, and supply-chain SLAs, backed by scenario-based DAX interview coaching and AI/Copilot visual productivity techniques.',
    ],
    roles: [
      { title: 'Power BI Developer', focus: 'Star schemas, Power Query M, complex DAX, performance tuning & RLS.' },
      { title: 'BI / Reporting Specialist', focus: 'Automated scheduled refreshes, workspace governance & executive UX.' },
      { title: 'MIS / Operations Analyst', focus: 'Replacing slow manual Excel packs with live interactive Power BI suites.' },
      { title: 'Finance / HR Analytics Associate', focus: 'Budget vs actuals, headcount, attrition & variance reporting.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · ETL & Star Schema (Weeks 1–2)', detail: 'Shape clean fact and dimension tables using Power Query M and SQL sources.' },
      { step: 'Stage 2 · DAX Deep Dive (Weeks 3–5)', detail: 'Master filter context, CALCULATE, iterators, ranking & time-intelligence KPIs.' },
      { step: 'Stage 3 · UX & Service (Weeks 6–7)', detail: 'Design crisp executive dashboards with drill-through, RLS & scheduled refresh.' },
      { step: 'Stage 4 · AI Visuals & Interviews (Week 8)', detail: 'Explore AI visuals, optimize slow measures, and practice DAX interview questions.' },
    ],
    extraFaqs: [
      {
        q: 'What is the fee for the Power BI course?',
        a: 'SkillKoder’s standard live course fee is ₹20,000 for the complete 8-week program including live labs, recordings, and portfolio review.',
      },
      {
        q: 'Do I need a paid Power BI Pro license to learn?',
        a: 'No! Power BI Desktop is completely free on Windows for building models, writing DAX, and creating portfolio dashboards. We also guide you through free trial options for Power BI Service publishing.',
      },
      {
        q: 'Can I attend from outside Hyderabad?',
        a: 'Yes, the batch is 100% live online with evening and weekend options available for working professionals across India and globally.',
      },
      {
        q: 'Are doubts clarified in Telugu and Hindi?',
        a: 'Yes—instruction is in clear English with optional Telugu and Hindi doubt clarification during live labs.',
      },
    ],
  },

  'prompt-engineering-course-online': {
    overviewHeading: 'Deep Understanding: Turning AI Tools Into Reliable Everyday Leverage',
    overviewParagraphs: [
      'Typing casual one-line requests into ChatGPT or Gemini produces generic, inconsistent answers that still require heavy manual rewriting. Effective Prompt Engineering is the practical skill of structuring role, context, constraints, examples, verification criteria, and output formats so modern models act like dependable junior analysts, researchers, editors, and assistants inside your daily workflow.',
      'This 6-week live no-code course teaches repeatable frameworks across ChatGPT, Gemini, Claude, Perplexity, and NotebookLM tailored specifically for working professionals. You practice drafting SOPs, executive summaries, Excel/Sheets formulas, SEO briefs, sales emails, and research memos—plus learning when to chain multi-step prompts (draft → critique → verify → format) so quality jumps dramatically.',
      'Equally important, you learn responsible AI hygiene: spotting subtle hallucinations, cross-checking sources, stripping sensitive client or company data before pasting into public tools, and packaging reusable custom GPTs/Gems that save hours every single week.',
    ],
    roles: [
      { title: 'AI-Enabled Marketer / Content Lead', focus: 'Research briefs, campaign drafts, SEO workflows & brand-voice systems.' },
      { title: 'Sales / Ops / HR Professional', focus: 'Personalized outreach, SOP generation, meeting synthesis & reporting packs.' },
      { title: 'Founder / Freelance Consultant', focus: 'Delivering faster client audits, proposals, documentation & research.' },
      { title: 'Team AI Enablement Champion', focus: 'Building shared prompt libraries and safe-usage guidelines for colleagues.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Prompt Structure (Weeks 1–2)', detail: 'Replace vague prompts with typed, context-rich, few-shot and CoT frameworks.' },
      { step: 'Stage 2 · Work Playbooks (Weeks 3–4)', detail: 'Automate emails, Excel formulas, presentations, research & marketing tasks.' },
      { step: 'Stage 3 · Custom Assistants (Week 5)', detail: 'Build document-grounded custom GPTs/Gems tailored to your domain.' },
      { step: 'Stage 4 · Safety & Toolkit (Week 6)', detail: 'Verify facts, protect private data, and ship a 30+ template personal playbook.' },
    ],
    extraFaqs: [
      {
        q: 'Which AI models are covered in the Prompt Engineering course?',
        a: 'You practice side by side with ChatGPT, Google Gemini, Anthropic Claude, Perplexity, and NotebookLM—learning which tool shines for writing, analysis, spreadsheets, and deep research.',
      },
      {
        q: 'What is the fee for the online Prompt Engineering course?',
        a: 'The complete 6-week live online program is ₹20,000 (SkillKoder’s standard fee), with recordings and downloadable prompt playbooks included.',
      },
      {
        q: 'Will this help me get promoted or work faster without becoming a coder?',
        a: 'Yes. The entire syllabus is built around real non-coding workplace outputs—saving 5–10 hours a week on drafting, summarizing, research, and spreadsheet work.',
      },
      {
        q: 'Are batches suitable for working professionals?',
        a: 'Yes, weekend live batches fit smoothly around full-time jobs, with recordings shared immediately afterward.',
      },
    ],
  },

  'data-science-course-online': {
    overviewHeading: 'Deep Understanding: Mastering Full-Stack Data Science From Anywhere',
    overviewParagraphs: [
      'Online learners rarely fail for lack of information—they fail from lack of structure, feedback, and accountability. Stitching together ten random YouTube playlists leaves glaring blind spots in SQL window functions, leakage-free cross-validation, class-imbalance metrics, business storytelling, and production deployment.',
      'SkillKoder’s 16-week live online Data Science cohort gives you a single cohesive path from core coding to deployed ML and Generative AI. Every class is taught live with real-time debugging, shared notebooks, structured homework, and direct Q&A so you understand not just how to run Scikit-Learn, XGBoost, or PyTorch—but why each design choice matters when metrics or data distributions shift.',
      'Whether you are studying from Bengaluru, Chennai, Pune, Mumbai, Delhi-NCR, Hyderabad, or overseas, you graduate with deployed portfolio projects, clean GitHub documentation, and honest interview preparation covering SQL, Python, ML concepts, and case studies.',
    ],
    roles: [
      { title: 'Data Scientist (Junior / Mid)', focus: 'Python, SQL, statistics, XGBoost, SHAP explainability & experimentation.' },
      { title: 'Data / Product Analyst', focus: 'SQL analytics, Power BI storytelling, cohort/funnel diagnostics & A/B tests.' },
      { title: 'ML / NLP Developer', focus: 'PyTorch, embeddings, text classification, FastAPI serving & evaluation.' },
      { title: 'Applied AI Data Specialist', focus: 'Blending classic predictive models with RAG and LLM summarization APIs.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Core Stack (Weeks 1–4)', detail: 'Solidify Python, Pandas, NumPy, EDA workflows, and interview-grade SQL.' },
      { step: 'Stage 2 · Stats & BI (Weeks 5–8)', detail: 'Apply probability, hypothesis testing, A/B experiments & Power BI dashboards.' },
      { step: 'Stage 3 · Machine Learning (Weeks 9–13)', detail: 'Build, tune, evaluate & explain regression, churn, and forecasting models.' },
      { step: 'Stage 4 · DL, GenAI & Prep (Weeks 14–16)', detail: 'Add PyTorch/NLP, RAG basics, FastAPI APIs, capstone review & mock interviews.' },
    ],
    extraFaqs: [
      {
        q: 'What time zones do the online Data Science batches support?',
        a: 'Evening (IST) and weekend morning (IST) slots work comfortably across India, UAE/Gulf, APAC, and parts of Europe. Every class is recorded for revision.',
      },
      {
        q: 'Do I need a powerful GPU laptop for this course?',
        a: 'No. Standard 8 GB+ laptops handle Python, SQL, Power BI, and classic ML smoothly, and Google Colab free GPUs handle neural network and GenAI labs.',
      },
      {
        q: 'What career support comes with the online cohort?',
        a: 'You receive resume and LinkedIn reviews, GitHub portfolio guidance, mock technical interviews, and honest job-search strategy without fake placement-rate promises.',
      },
      {
        q: 'Can non-CS professionals join the online batch?',
        a: 'Yes! We begin with Python and SQL fundamentals and include structured doubt clarification in English, Telugu, and Hindi.',
      },
    ],
  },

  'python-for-ai-and-data-science-hyderabad': {
    overviewHeading: 'Deep Understanding: Learning Python Specifically for AI & Data Careers',
    overviewParagraphs: [
      'Most beginner Python courses waste weeks on unrelated desktop GUIs, gaming tutorials, or obscure textbook puzzles—leaving learners unprepared the moment they open a Pandas dataframe, call an OpenAI or Gemini API, or read a FastAPI backend. When your goal is Data Science, Analytics, or Generative AI, Python should be learned directly through the lens of data structures, tabular manipulation, typed JSON schemas, and clean API code.',
      'This 8-week Python for AI & Data Science foundation course is designed for absolute beginners and non-CS professionals who want real fluency without overwhelm. You learn core syntax, functions, collections, file handling, debugging habits, OOP essentials, and Git workflows by solving practical business and data exercises live in class.',
      'In the second half, you transition directly into NumPy vectorization, Pandas wrangling, Seaborn EDA charts, Pydantic validation, REST/LLM API calls, and building a clean FastAPI microservice—giving you everything needed to step confidently into SkillKoder’s Data Science or Generative AI cohorts.',
    ],
    roles: [
      { title: 'Python Automation / Junior Analyst', focus: 'CSV/Excel automation, Pandas cleaning, scheduled scripts & reporting.' },
      { title: 'Data Science / GenAI Learner', focus: 'Strong coding foundation to excel in ML, RAG, LangChain & FastAPI labs.' },
      { title: 'QA / Non-IT Career Switcher', focus: 'Transitioning from manual workflows into modern Python-based AI roles.' },
      { title: 'Entry-Level Backend / API Assistant', focus: 'Typed REST endpoints, JSON parsing, error handling & Git hygiene.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Core Fluency (Weeks 1–3)', detail: 'Master logic, functions, lists/dicts, files, exceptions, OOP basics & Git.' },
      { step: 'Stage 2 · Data Libraries (Weeks 4–6)', detail: 'Clean, group, merge, and visualize real datasets using NumPy, Pandas & Seaborn.' },
      { step: 'Stage 3 · APIs & FastAPI (Weeks 7–8)', detail: 'Call live LLM/REST APIs with Pydantic validation and ship a typed FastAPI endpoint.' },
      { step: 'Stage 4 · Next-Track Readiness', detail: 'Review your GitHub portfolio and pick your Data Science or GenAI specialization.' },
    ],
    extraFaqs: [
      {
        q: 'What is the fee for Python for AI & Data Science?',
        a: 'The complete 8-week live online program is ₹20,000 flat, matching SkillKoder’s transparent standard course fee.',
      },
      {
        q: 'What laptop specs do I need?',
        a: 'Any Windows, Mac, or Linux laptop with 8 GB RAM works smoothly with VS Code, Python 3, and Jupyter.',
      },
      {
        q: 'Are Telugu and Hindi explanations available when I get stuck?',
        a: 'Yes! Instruction is in clear English with optional Telugu and Hindi doubt clarification during labs.',
      },
      {
        q: 'Does this course cover calling Generative AI APIs?',
        a: 'Yes—weeks 7–8 walk through calling modern LLM APIs safely with structured JSON/Pydantic outputs and wrapping them in a simple FastAPI backend.',
      },
    ],
  },

  'rag-and-llm-engineering-course': {
    overviewHeading: 'Deep Understanding: Why Enterprise RAG Needs Real Retrieval Engineering',
    overviewParagraphs: [
      'A naive "split PDF every 1,000 characters, embed, stuff top 3 chunks into a prompt" prototype fails catastrophically on real company documents containing tables, footnotes, version numbers, policy exceptions, and domain jargon. When teams move from demo day to production, retrieval quality—not model hype—determines whether users trust the product or abandon it after three hallucinated answers.',
      'SkillKoder’s 8-week RAG & LLM Engineering cohort treats retrieval and evaluation as rigorous software engineering. You benchmark semantic vs structure-aware chunking, preserve PDF tables and metadata filters, combine BM25 lexical matching with dense embeddings via hybrid search, apply cross-encoder reranking, and enforce inline source citations with safe "I don’t know" abstention thresholds.',
      'Instead of guessing whether a prompt tweak helped, you build automated golden-dataset regression suites using RAGAS (faithfulness, answer relevance, context precision, context recall), compare RAG vs QLoRA fine-tuning honestly on latency and cost, and deploy containerized FastAPI services with LangSmith observability, semantic caching, and fallback routing.',
    ],
    roles: [
      { title: 'LLM / RAG Engineer', focus: 'Hybrid search, chunking, reranking, evaluation suites & citation grounding.' },
      { title: 'Senior AI Backend Engineer', focus: 'FastAPI, vLLM/Ollama serving, caching, latency SLAs & observability.' },
      { title: 'Enterprise Search Engineer', focus: 'Vector DBs, metadata ACL filtering, multi-tenant indexing & relevance tuning.' },
      { title: 'Applied ML / Fine-Tuning Engineer', focus: 'Instruction dataset curation, QLoRA/Unsloth tuning & cost benchmarks.' },
    ],
    learningSteps: [
      { step: 'Stage 1 · Retrieval Mastery (Weeks 1–3)', detail: 'Master parsing, metadata, chunking benchmarks, BM25+vector hybrid search & reranking.' },
      { step: 'Stage 2 · Evaluation & Safety (Weeks 4–5)', detail: 'Build golden datasets, score regressions with RAGAS, and add injection/PII guardrails.' },
      { step: 'Stage 3 · Fine-Tune & Serve (Weeks 6–7)', detail: 'Run QLoRA fine-tuning labs and benchmark quantized models via Ollama/vLLM.' },
      { step: 'Stage 4 · Production LLMOps (Week 8)', detail: 'Ship Dockerized FastAPI endpoints with LangSmith tracing and caching.' },
    ],
    extraFaqs: [
      {
        q: 'Which vector databases and frameworks do we practice with?',
        a: 'You build with ChromaDB, Pinecone, and FAISS alongside LangChain, LlamaIndex, RAGAS, LangSmith, Unsloth/QLoRA, Ollama/vLLM, and Docker.',
      },
      {
        q: 'What is the fee for the RAG & LLM Engineering course?',
        a: 'The complete 8-week live engineering cohort is ₹20,000 flat.',
      },
      {
        q: 'Will this help if I already built a basic LangChain chatbot?',
        a: 'Yes! This track is specifically designed to take you past fragile prototypes into measurable evaluation, hybrid search, reranking, cost optimization, and production serving.',
      },
      {
        q: 'Are sessions recorded with full GitHub code?',
        a: 'Yes, every live engineering session is recorded and backed by clean, reproducible GitHub repos and evaluation datasets.',
      },
    ],
  },
};
