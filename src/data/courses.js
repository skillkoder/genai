import {
  officialDataScienceCurriculum,
  officialDataScienceTools,
  officialGenAiCurriculum,
  officialTools,
} from './officialSyllabi.js';

export const courses = {
  'generative-ai-course-in-hyderabad': {
    id: 'genai-hyderabad',
    slug: '/generative-ai-course-in-hyderabad',
    shortTitle: 'Generative AI Course (Hyderabad)',
    navLabel: 'GenAI Course Hyderabad',
    badge: 'Most Popular · Live Online (Hyderabad)',
    h1: 'Generative AI Course in Hyderabad',
    subtitle:
      'Master Large Language Models (LLMs), Prompt Engineering, RAG, LangChain, Fine-Tuning & Agentic AI with live instructor-led training from SkillKoder Academy, Hyderabad (live online cohorts with classroom expansion planned).',
    metaTitle: 'Generative AI Course in Hyderabad | SkillKoder Academy',
    metaDescription:
      'Join SkillKoder’s live Generative AI course in Hyderabad. Learn LLMs, Prompt Engineering, RAG, LangChain, LangGraph, Agentic AI & LLMOps with hands-on projects & honest placement support.',
    metaKeywords:
      'generative ai course in hyderabad, skillkoder generative ai, genai training in hyderabad, llm course hyderabad, agentic ai training hyderabad, rag langchain course hyderabad',
    mode: 'Live Online (Hyderabad Cohort · Classroom Planned)',
    duration: '4 Months (16 Weeks · Live Instructor-Led)',
    level: 'Beginner to Production-Ready',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Live instructor-led batch',
    nextBatch: '2 Jan 2027 · Timings shared on call',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Build 6 end-to-end LLM & RAG applications deployed on cloud',
      'Small batch size (max 25 learners) for 1:1 debugging',
      'Live instructor-led sessions built for Hyderabad learners (classroom expansion planned)',
      'Resume/LinkedIn reviews, GitHub portfolio setup & mock AI engineer interviews',
    ],
    idealFor: [
      'Software developers & Python engineers upgrading to GenAI roles',
      'Data analysts & data scientists adding LLMs, RAG & Agents',
      'Final-year CS/IT students targeting Hyderabad GCC & startup jobs',
      'Non-coders wanting practical AI automation & prompt workflows (guided Python ramp-up included)',
    ],
    syllabusPdf: '/documents/GenAi.pdf',
    tools: officialTools,
    curriculum: officialGenAiCurriculum,
    projects: [
      {
        title: 'Enterprise Policy & Contract RAG Copilot',
        tag: 'Hybrid RAG · Citations',
        desc: 'Ingests 100+ PDFs with table parsing, hybrid search, cross-encoder reranking, and inline page citations evaluated via RAGAS.',
      },
      {
        title: 'Multi-Agent Lead Research & Outreach Assistant',
        tag: 'LangGraph · Tools',
        desc: 'Researches company websites, extracts hiring/funding signals, scores ICP fit, and drafts tailored outreach emails with human approval.',
      },
      {
        title: 'Talk-to-SQL Analytics Chatbot',
        tag: 'Text-to-SQL · Guardrails',
        desc: 'Lets business teams ask natural language questions against PostgreSQL with read-only validation, charts, and query explanations.',
      },
      {
        title: 'Domain Fine-Tuned Customer Support SLM',
        tag: 'QLoRA · vLLM',
        desc: 'Fine-tunes a compact open-source LLM on domain tickets for 6x lower inference cost and benchmarks it against frontier APIs.',
      },
      {
        title: 'Voice-Enabled AI Appointment Booker',
        tag: 'Multimodal · Real-Time',
        desc: 'Handles inbound voice queries, qualifies intent, checks availability, and logs structured leads directly into a CRM webhook.',
      },
      {
        title: 'Production LLMOps Monitoring Dashboard',
        tag: 'FastAPI · Docker · Cloud',
        desc: 'Deploys a containerized API with semantic caching, fallback routing, latency alerts, and token cost analytics.',
      },
    ],
    faqs: [
      {
        q: 'Do I need strong coding skills to join this Generative AI course in Hyderabad?',
        a: 'Basic programming comfort helps, but we include a 2-week Python & API ramp-up at the start. Many working professionals from analytics, QA, and non-CS backgrounds complete all 6 projects smoothly.',
      },
      {
        q: 'Where is SkillKoder located in Hyderabad and are classes online or offline?',
        a: 'Our registered office is in Amberpet, Hyderabad (500013). Currently, all batches are 100% live instructor-led online so learners across HITEC City, Gachibowli, Kukatpally, Ameerpet, and across India can join seamlessly, with physical classroom options planned in Hyderabad.',
      },
      {
        q: 'Will I receive recordings if I miss a live class?',
        a: 'Yes. Every live session is recorded in HD and uploaded to your portal the same evening with lifetime access, GitHub notebooks, and code templates.',
      },
      {
        q: 'Are doubts explained in Telugu or Hindi?',
        a: 'All technical instruction and materials are in clear English, and trainers also clarify doubts in Telugu and Hindi during lab hours and 1:1 sessions.',
      },
      {
        q: 'What placement support is included after the course?',
        a: 'We provide transparent career support—resume & LinkedIn reviews, GitHub portfolio guidance, mock technical interviews, interview strategy, and referrals to relevant openings—without overhyped fake placement guarantees.',
      },
    ],
    priceNumeric: 20000,
  },

  'data-science-course-in-hyderabad': {
    id: 'ds-hyderabad',
    slug: '/data-science-course-in-hyderabad',
    shortTitle: 'Data Science + GenAI Course (Hyderabad)',
    navLabel: 'Data Science Hyderabad',
    badge: 'Job-Ready Track · Live Online (Hyderabad)',
    h1: 'Data Science Course in Hyderabad with Generative AI',
    subtitle:
      'Go from Python & SQL fundamentals to Machine Learning, Deep Learning, Power BI, MLOps, and modern Generative AI applications—trained live by SkillKoder Academy from Hyderabad with hands-on industry capstones.',
    metaTitle: 'Data Science Course in Hyderabad with GenAI | SkillKoder Academy',
    metaDescription:
      'Join SkillKoder’s live Data Science course in Hyderabad. Learn Python, SQL, Statistics, Machine Learning, Deep Learning, Power BI, MLOps & Generative AI with real-world projects & career support.',
    metaKeywords:
      'data science course in hyderabad, skillkoder data science, data science with generative ai hyderabad, machine learning course hyderabad, data analytics course hyderabad',
    mode: 'Live Online (Hyderabad Cohort · Classroom Planned)',
    duration: '4 Months (16 Weeks · Live Instructor-Led)',
    level: 'Zero-to-Hero · Freshers & Career Switchers',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Timings shared on call',
    nextBatch: '2 Jan 2027 · Timings shared on call',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Complete stack: Python, SQL, Stats, Power BI, ML, Deep Learning & GenAI',
      '8 real-world domain projects (FinTech, Retail, Healthcare & SaaS)',
      'Designed for freshers, non-IT switchers, and analysts targeting Hyderabad tech roles',
      'Dedicated placement cell with mock SQL/ML/case-study rounds',
    ],
    idealFor: [
      'Freshers (B.Tech, B.Sc, BCA, MCA, MBA) entering Data Science & Analytics',
      'Non-IT professionals transitioning into high-growth data roles',
      'BI/Excel analysts upgrading to Python, Machine Learning & GenAI',
      'Developers who want solid statistics, ML, and MLOps depth',
    ],
    syllabusPdf: '/documents/DataScience.pdf',
    tools: officialDataScienceTools,
    curriculum: officialDataScienceCurriculum,
    projects: [
      {
        title: 'Bank Loan Default & Credit Risk Scoring Engine',
        tag: 'XGBoost · SHAP',
        desc: 'End-to-end imbalanced classification pipeline with feature engineering, threshold tuning, SHAP explainability, and FastAPI scoring.',
      },
      {
        title: 'Executive E-Commerce BI Dashboard + Forecast',
        tag: 'SQL · Power BI',
        desc: 'Tracks cohort retention, LTV, and SKU demand forecasting powered by Prophet and PostgreSQL analytics views.',
      },
      {
        title: 'Customer Churn Prediction + Retention Copilot',
        tag: 'ML · GenAI',
        desc: 'Predicts churn risk and uses an LLM layer to summarize account notes and generate personalized retention playbooks.',
      },
      {
        title: 'Hybrid Movie & Product Recommender System',
        tag: 'NLP · Embeddings',
        desc: 'Combines collaborative filtering with dense semantic embeddings deployed in an interactive web interface.',
      },
      {
        title: 'Healthcare Document Extraction & Q&A Assistant',
        tag: 'RAG · ChromaDB',
        desc: 'Automates structured field extraction from clinical PDFs and enables grounded question answering with source links.',
      },
      {
        title: 'Containerized MLOps Sentiment Service',
        tag: 'PyTorch · MLflow · Docker',
        desc: 'Tracks experiments, packages the trained model in Docker, logs prediction drift, and exposes REST endpoints.',
      },
    ],
    faqs: [
      {
        q: 'Is this Data Science course suitable for non-IT or zero-coding beginners?',
        a: 'Yes! We start from scratch with Python basics, SQL, and visual statistics before moving into Machine Learning and Generative AI. Extra Saturday practice labs help freshers and career switchers stay ahead.',
      },
      {
        q: 'How is this different from older Data Science courses in Hyderabad?',
        a: 'Traditional institutes stop at Excel, basic Python, and Iris-dataset ML. We include production MLOps (MLflow, FastAPI, Docker) plus a dedicated 3-week Generative AI & RAG module so you compete for current Data Scientist and Applied AI roles.',
      },
      {
        q: 'What roles can I apply for after completing this program?',
        a: 'Depending on your prior experience, graduates target Data Analyst, Business Analyst, Junior Data Scientist, ML Engineer, BI Developer, and Applied AI Analyst roles.',
      },
      {
        q: 'What is the fee and do you offer EMI or installment options?',
        a: 'The complete 16-week Data Science course fee is ₹20,000 (standard SkillKoder fee). Attend a free live demo class or call +91 99515 99922 for upcoming weekday/weekend batch schedules.',
      },
    ],
    priceNumeric: 20000,
  },

  'generative-ai-course-online': {
    id: 'genai-online',
    slug: '/generative-ai-course-online',
    shortTitle: 'Generative AI Course Online (Live)',
    navLabel: 'GenAI Course Online',
    badge: 'Pan-India & Global · 100% Live',
    h1: 'Generative AI Course Online — Live Instructor-Led Cohort',
    subtitle:
      'Learn LLMs, RAG, LangChain, Multi-Agent Systems & Production Deployment from anywhere in India or worldwide. Live weekend & evening batches, lifetime HD recordings, and 1:1 mentor office hours.',
    metaTitle: 'Generative AI Course Online (Live Cohort) | SkillKoder Academy',
    metaDescription:
      'Join SkillKoder’s live online Generative AI course in India & globally. Build real-world LLM, RAG & Agentic AI apps with practitioner mentors, flexible evening/weekend batches & career support.',
    metaKeywords:
      'generative ai course online, online generative ai course india, live generative ai training, llm rag course online, agentic ai online bootcamp',
    mode: '100% Live Online (Zoom + Discord + Lab Cloud)',
    duration: '4 Months (16 Weeks · Live Evening / Weekend)',
    level: 'Developers, Analysts & Tech Professionals',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Timings shared on call',
    nextBatch: '2 Jan 2027 · Timings shared on call',
    languages: 'English (live) · Optional Telugu/Hindi Q&A breakout',
    highlights: [
      'No boring pre-recorded videos — 100% live coding & architecture reviews',
      'Flexible live IST batch options — exact timings shared by our advisor on call',
      'Private mentor Discord + weekly live debugging clinics',
      'Verified completion certificate & deployed GitHub portfolio projects',
    ],
    idealFor: [
      'Software engineers across Bengaluru, Pune, Chennai, Mumbai, Delhi-NCR & global hubs',
      'Working professionals who need live evening or weekend classes',
      'Founders, product managers & freelancers building AI products or client solutions',
      'Remote learners seeking structured accountability instead of scattered YouTube tutorials',
    ],
    syllabusPdf: '/documents/GenAi.pdf',
    tools: officialTools,
    curriculum: officialGenAiCurriculum,
    projects: [
      {
        title: 'AI SaaS Starter Kit (RAG + Auth + Streaming)',
        tag: 'Full-Stack · FastAPI',
        desc: 'Ship a working SaaS-style document copilot with streaming responses, usage tracking, and citation cards.',
      },
      {
        title: 'Autonomous Market & Competitor Research Agent',
        tag: 'LangGraph · Web Tools',
        desc: 'Plans web research steps, gathers structured competitor specs, and compiles clean Markdown/PDF briefs.',
      },
      {
        title: 'Voice/WhatsApp AI Lead Qualification Bot',
        tag: 'Agents · CRM Webhook',
        desc: 'Captures intent conversationally, scores leads dynamically, books demo slots, and syncs structured records.',
      },
      {
        title: 'Enterprise RAG Evaluation Benchmark Suite',
        tag: 'RAGAS · CI',
        desc: 'Automated golden-dataset testing suite that catches regressions whenever prompts, models, or chunk sizes change.',
      },
    ],
    faqs: [
      {
        q: 'Are the online Generative AI classes live or pre-recorded?',
        a: '100% live instructor-led over Zoom with real-time coding, Q&A, and screen-sharing debugging. Recordings are provided afterward for revision if you ever miss a session.',
      },
      {
        q: 'What if I am in a different time zone (US, UK, UAE, Singapore)?',
        a: 'Our advisor will confirm the exact live IST batch timings on call or WhatsApp (+91 99515 99922) based on your time zone. All sessions are recorded for revision.',
      },
      {
        q: 'Do I need to pay extra for expensive GPU servers or API credits?',
        a: 'No expensive hardware is needed. We use free-tier/low-cost APIs (Gemini, Groq, OpenAI starter credits) and Google Colab/free GPU tiers for fine-tuning labs. Total optional API spend is typically under ₹500–₹800.',
      },
      {
        q: 'Is there a free demo session before enrolling?',
        a: 'Yes! Register via the form on this page to attend a free 60-minute live demo where we build a working RAG app live and walk through the full syllabus and batch schedule.',
      },
    ],
    priceNumeric: 20000,
  },

  'agentic-ai-course-in-hyderabad': {
    id: 'agentic-hyderabad',
    slug: '/agentic-ai-course-in-hyderabad',
    shortTitle: 'Agentic AI Course (Hyderabad & Online)',
    navLabel: 'Agentic AI Course',
    badge: 'New Intensive · Fast-Track',
    h1: 'Agentic AI Course in Hyderabad & Live Online',
    subtitle:
      'Go beyond basic chatbots. Build reliable multi-agent workflows with LangGraph, CrewAI, MCP tool integration, memory, human-in-the-loop approvals, and production evaluation.',
    metaTitle: 'Agentic AI Course in Hyderabad & Online | SkillKoder Academy',
    metaDescription:
      'Intensive 6-week Agentic AI course from SkillKoder Academy (Hyderabad & live online). Master LangGraph, CrewAI, Model Context Protocol (MCP), tool-use agents, memory & production deployment.',
    metaKeywords:
      'agentic ai course in hyderabad, ai agents training hyderabad, langgraph crewai course india, mcp ai agent course',
    mode: 'Live Online (Hyderabad Cohort)',
    duration: '6 Weeks (60+ Live Hours)',
    level: 'Intermediate · Builders & Developers',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Includes 3 deployed agent capstones',
    nextBatch: '2 Jan 2027 (Weekend Intensive)',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Deep focus on stateful graphs, tool calling, memory & MCP servers',
      'Build 3 portfolio-ready autonomous agent workflows from scratch',
      'Covers real failure modes: loops, hallucinations, retries & cost caps',
      'Live architecture reviews with practicing AI engineers',
    ],
    idealFor: [
      'Developers already familiar with Python & basic LLM API calls',
      'AI engineers upgrading from single-prompt RAG to multi-agent systems',
      'Tech founders & consultants automating business workflows with AI agents',
    ],
    tools: ['Python', 'LangGraph', 'CrewAI', 'MCP', 'OpenAI / Gemini', 'FastAPI', 'Postgres', 'Redis', 'LangSmith', 'Docker'],
    curriculum: [
      {
        module: 'Week 1–2 · Agent Foundations, Tool Use & MCP',
        weeks: 'Weeks 1–2',
        summary: 'ReAct loops, reliable tool schemas, and connecting external systems via MCP.',
        topics: ['Tool-calling reliability & error recovery', 'Building custom Model Context Protocol (MCP) servers', 'Structured state & message histories'],
      },
      {
        module: 'Week 3–4 · Stateful Orchestration with LangGraph & CrewAI',
        weeks: 'Weeks 3–4',
        summary: 'Multi-agent routing, supervisor patterns, persistence & human approval gates.',
        topics: ['Branching graphs, parallel nodes & reducers', 'Supervisor vs swarm collaboration in CrewAI', 'Checkpointing, pausing & human-in-the-loop reviews'],
      },
      {
        module: 'Week 5–6 · Evaluation, Guardrails & Production Deployment',
        weeks: 'Weeks 5–6',
        summary: 'Make agents safe, observable, fast, and ready for real users.',
        topics: ['Tracing every step with LangSmith', 'Budget caps, loop detection & adversarial testing', 'Deploying agent APIs with FastAPI, Docker & async queues'],
      },
    ],
    projects: [
      {
        title: 'Autonomous SDR & CRM Enrichment Agent',
        tag: 'LangGraph · Web + API',
        desc: 'Researches inbound leads, enriches company context, scores fit, and queues personalized emails for human approval.',
      },
      {
        title: 'Custom MCP Server for Internal Databases',
        tag: 'MCP · SQL · Security',
        desc: 'Exposes safe read-only business tools to AI clients with role-based permissions and audit logs.',
      },
      {
        title: 'Multi-Agent Code Review & QA Pipeline',
        tag: 'CrewAI · GitHub',
        desc: 'Coordinates planner, reviewer, and test-writer agents to analyze pull requests and suggest scoped patches.',
      },
    ],
    faqs: [
      {
        q: 'Can I join the Agentic AI fast-track without finishing a full GenAI course?',
        a: 'If you know Python and have called an LLM API (OpenAI/Gemini) before, yes! If you are brand new to Python and RAG, our 4-month Generative AI course is a better starting point.',
      },
      {
        q: 'Is this available both in Hyderabad and online?',
        a: 'Yes, classes are streamed live online so you can join from anywhere in Hyderabad or across India and globally.',
      },
    ],
    priceNumeric: 20000,
  },

  'data-analytics-course-in-hyderabad': {
    id: 'data-analytics-hyd',
    slug: '/data-analytics-course-in-hyderabad',
    shortTitle: 'Data Analytics Course (Hyderabad)',
    navLabel: 'Data Analytics Hyd',
    badge: 'Beginner-Friendly · Live Online',
    h1: 'Data Analytics Course in Hyderabad',
    subtitle:
      'Learn Excel, SQL, Power BI, Tableau, Python & ETL pipelines from scratch with live instructor-led training from SkillKoder Academy, Hyderabad. Built for freshers, analysts, and career switchers.',
    metaTitle: 'Data Analytics Course in Hyderabad | Excel, SQL, Power BI & Python | SkillKoder',
    metaDescription:
      'Join SkillKoder’s 12-week live Data Analytics course in Hyderabad. Master Excel, SQL, Power BI, Tableau, Python & AI-assisted analytics with real business projects for ₹20,000.',
    metaKeywords:
      'data analytics course in hyderabad, data analyst training hyderabad, sql power bi course hyderabad, skillkoder data analytics, excel python analytics course',
    mode: 'Live Online (Hyderabad Cohort)',
    duration: '12 Weeks (Live Instructor-Led)',
    level: 'Beginner to Job-Ready Analyst',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Timings shared on call',
    nextBatch: '2 Jan 2027 · Timings shared on call',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Complete analytics stack: Excel, SQL, Power BI, Tableau & Python',
      'Build 5 real-world business dashboards & end-to-end ETL case studies',
      'AI-assisted reporting & Prompt Engineering bonus for analysts',
      'Resume/LinkedIn review, SQL mock interviews & job-search guidance',
    ],
    idealFor: [
      'Freshers (B.Com, BBA, B.Sc, B.Tech, MBA) starting a data career',
      'Non-IT professionals transitioning into Data Analyst or MIS roles',
      'Excel users upgrading to SQL, Power BI, Tableau & Python automation',
      'Business executives wanting data-driven reporting skills',
    ],
    tools: ['Excel', 'Power Query', 'SQL (PostgreSQL / MySQL)', 'Power BI', 'DAX', 'Tableau', 'Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter', 'Prompt Engineering'],
    curriculum: [
      {
        module: 'Module 1 · Advanced Excel & Business Foundations',
        weeks: 'Weeks 1–2',
        summary: 'Clean messy spreadsheets, automate lookups, and build dynamic KPI trackers.',
        topics: ['XLOOKUP, INDEX-MATCH, dynamic arrays & conditional logic', 'Pivot tables, slicers, Power Query ETL & data validation', 'KPI framing across sales, finance, HR & operations'],
      },
      {
        module: 'Module 2 · SQL Mastery for Data Analysts',
        weeks: 'Weeks 3–5',
        summary: 'Write production queries tested in nearly every analyst interview.',
        topics: ['Filtering, aggregations, subqueries & multi-table JOINs', 'CTEs, window functions (ROW_NUMBER, RANK, LAG/LEAD)', 'Query optimization, views & real interview case studies'],
      },
      {
        module: 'Module 3 · Power BI & Tableau Dashboards',
        weeks: 'Weeks 6–8',
        summary: 'Design executive-ready interactive dashboards and storytelling reports.',
        topics: ['Star-schema data modeling & Power Query transformations', 'DAX measures, time intelligence & row-level security', 'Tableau stories, drill-downs, parameters & dashboard UX'],
      },
      {
        module: 'Module 4 · Python for Analytics & AI Productivity',
        weeks: 'Weeks 9–12',
        summary: 'Automate EDA, clean large datasets, and speed up analysis using AI tools.',
        topics: ['Python basics, Pandas data wrangling & NumPy', 'Exploratory Data Analysis (EDA) & statistical summaries', 'AI-assisted SQL/Python debugging & capstone presentation'],
      },
    ],
    projects: [
      { title: 'E-Commerce Sales & Cohort Retention Dashboard', tag: 'SQL · Power BI', desc: 'Tracks revenue, churn cohorts, margins, and regional performance with drill-down KPIs.' },
      { title: 'Banking Operations & Loan Funnel Tracker', tag: 'Excel · Power Query', desc: 'Automates weekly ingestion and SLA tracking across branch-level CSV exports.' },
      { title: 'Retail Inventory & Demand EDA Report', tag: 'Python · Pandas', desc: 'Identifies slow-moving SKUs, seasonal spikes, and pricing opportunities.' },
      { title: 'Executive SaaS Growth Metrics Suite', tag: 'Tableau · SQL', desc: 'Visualizes MRR, CAC, LTV, and funnel conversion across acquisition channels.' },
      { title: 'End-to-End Analytics Capstone Portfolio', tag: 'Full Stack', desc: 'Clean raw business tables, model metrics, publish dashboard, and present executive findings.' },
    ],
    faqs: [
      { q: 'Is coding required before joining the Data Analytics course?', a: 'No prior coding is needed. We start with Excel and visual concepts before guiding you step-by-step through SQL, Power BI, and beginner-friendly Python.' },
      { q: 'What is the fee for the Data Analytics course in Hyderabad?', a: 'The complete 12-week live online course fee is ₹20,000. Call or WhatsApp +91 99515 99922 for upcoming weekday/weekend timings.' },
    ],
    priceNumeric: 20000,
  },

  'power-bi-course-in-hyderabad': {
    id: 'power-bi-hyd',
    slug: '/power-bi-course-in-hyderabad',
    shortTitle: 'Power BI Course (Hyderabad & Online)',
    navLabel: 'Power BI Course',
    badge: 'Focused Track · Hands-On BI',
    h1: 'Power BI Course in Hyderabad & Live Online',
    subtitle:
      'Master Power Query, Star-Schema Data Modeling, DAX Measures, Executive Dashboards, Row-Level Security & AI Visuals with live hands-on practice from SkillKoder Academy.',
    metaTitle: 'Power BI Course in Hyderabad & Online | DAX & Dashboards | SkillKoder',
    metaDescription:
      'Learn Power BI, Power Query, DAX, SQL integration, and interactive executive dashboards with live instructor-led training from SkillKoder Academy (Hyderabad & online) for ₹20,000.',
    metaKeywords:
      'power bi course in hyderabad, dax training hyderabad, power bi online course india, business intelligence training hyderabad, skillkoder power bi',
    mode: 'Live Online (Hyderabad & Global)',
    duration: '8 Weeks (Live Instructor-Led)',
    level: 'Beginners, MIS & Analysts',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Live labs & portfolio projects',
    nextBatch: '2 Jan 2027 · Timings shared on call',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Master Power Query ETL, star schemas, and complex DAX patterns',
      'Build 4 interactive executive dashboards ready for your portfolio',
      'Includes SQL connection basics & Power BI Service publishing',
      'Focused interview prep covering common DAX & modeling scenarios',
    ],
    idealFor: [
      'MIS executives & Excel analysts upgrading to modern BI roles',
      'Data Analytics learners wanting deep DAX & modeling mastery',
      'Finance, HR, sales & operations managers automating weekly reports',
    ],
    tools: ['Power BI Desktop', 'Power Query (M)', 'DAX', 'Power BI Service', 'SQL', 'Excel', 'Figma Wireframing', 'AI Visuals'],
    curriculum: [
      {
        module: 'Week 1–2 · Power Query ETL & Data Modeling',
        weeks: 'Weeks 1–2',
        summary: 'Connect, clean, shape, and model messy business data properly.',
        topics: ['Connecting Excel, CSV, SQL & web sources', 'Unpivoting, merging, appending & M-language basics', 'Star schema, cardinality & fact vs dimension tables'],
      },
      {
        module: 'Week 3–5 · DAX Mastery & Time Intelligence',
        weeks: 'Weeks 3–5',
        summary: 'Write accurate, fast measures for real-world reporting requirements.',
        topics: ['CALCULATE, filter context, row context & iterators (SUMX)', 'YTD, MTD, QoQ, YoY & rolling averages', 'Ranking, dynamic titles & KPI variance measures'],
      },
      {
        module: 'Week 6–8 · Dashboard UX, Security & Publishing',
        weeks: 'Weeks 6–8',
        summary: 'Design polished dashboards, configure access, and ship to stakeholders.',
        topics: ['Layout hierarchy, bookmarks, drill-through & tooltips', 'Power BI Service, scheduled refresh & Row-Level Security (RLS)', 'Copilot/AI visuals, performance analyzer & capstone review'],
      },
    ],
    projects: [
      { title: 'Executive Revenue & Margin Cockpit', tag: 'DAX · Star Schema', desc: 'Multi-page boardroom dashboard comparing actuals vs budget with YoY variance.' },
      { title: 'HR Attrition & Workforce Analytics', tag: 'Power Query · RLS', desc: 'Department-secured dashboard tracking hiring velocity, tenure, and attrition drivers.' },
      { title: 'Supply Chain & SLA Performance Tracker', tag: 'SQL · Power BI', desc: 'Live KPI monitoring of vendor lead times, stockouts, and fulfillment rates.' },
    ],
    faqs: [
      { q: 'Do I need to know SQL before taking this Power BI course?', a: 'No, we cover essential SQL joins and data extraction needed to feed Power BI reports inside the batch.' },
      { q: 'Are sessions recorded for revision?', a: 'Yes, every live session is recorded and shared so you can revisit DAX formulas and modeling steps anytime.' },
    ],
    priceNumeric: 20000,
  },

  'prompt-engineering-course-online': {
    id: 'prompt-eng-online',
    slug: '/prompt-engineering-course-online',
    shortTitle: 'Prompt Engineering Course (Online)',
    navLabel: 'Prompt Engineering',
    badge: 'No-Code Friendly · Fast-Track',
    h1: 'Prompt Engineering Course Online — AI Productivity & Workflows',
    subtitle:
      'Turn ChatGPT, Gemini, and Claude into reliable work assistants for marketing, sales, operations, coding, research, and content automation—taught live by SkillKoder Academy.',
    metaTitle: 'Prompt Engineering Course Online | AI Productivity Training | SkillKoder',
    metaDescription:
      'Join SkillKoder’s live online Prompt Engineering course. Master structured prompting, custom GPTs/Gems, AI workflows, research & automation for ₹20,000. No coding required.',
    metaKeywords:
      'prompt engineering course online, prompt engineering course hyderabad, ai productivity training india, chatgpt gemini claude course, skillkoder prompt engineering',
    mode: '100% Live Online',
    duration: '6 Weeks (Live Practical Labs)',
    level: 'All Professionals · Zero Coding Required',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Ideal for working professionals & founders',
    nextBatch: '2 Jan 2027 (Weekend Live Batch)',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Practical frameworks for ChatGPT, Gemini, Claude & Perplexity',
      'Automate docs, emails, Excel formulas, presentations & research briefs',
      'Build reusable prompt libraries, custom assistants & SOP workflows',
      'Covers accuracy verification, privacy hygiene & hallucination checks',
    ],
    idealFor: [
      'Working professionals in marketing, HR, sales, finance & operations',
      'Founders, freelancers & consultants automating repetitive tasks',
      'Students & job seekers accelerating learning, resumes & interview prep',
      'Managers rolling out practical AI adoption across their teams',
    ],
    tools: ['ChatGPT', 'Gemini', 'Claude', 'Perplexity', 'NotebookLM', 'Custom GPTs / Gems', 'No-Code Automation', 'Sheets / Docs AI'],
    curriculum: [
      {
        module: 'Week 1–2 · Structured Prompting Foundations',
        weeks: 'Weeks 1–2',
        summary: 'Move beyond vague questions to predictable, high-quality outputs.',
        topics: ['Role, context, constraints, examples & output schemas', 'Few-shot, Chain-of-Thought & self-critique refinement loops', 'Choosing the right model for writing, coding, research & vision'],
      },
      {
        module: 'Week 3–4 · Role-Based AI Playbooks',
        weeks: 'Weeks 3–4',
        summary: 'Apply AI directly to daily office, marketing, analytics & research workflows.',
        topics: ['Email drafting, SOPs, meeting summaries & executive decks', 'Data cleaning, formula generation & instant chart insights', 'SEO research, content calendars & customer support replies'],
      },
      {
        module: 'Week 5–6 · Custom Assistants & Verification',
        weeks: 'Weeks 5–6',
        summary: 'Build reusable AI helpers while staying accurate, safe, and private.',
        topics: ['Designing custom GPTs/Gems & document-grounded assistants', 'Fact-checking, reducing hallucinations & protecting client data', 'Final capstone: Personal AI productivity toolkit'],
      },
    ],
    projects: [
      { title: 'Personal Prompt Playbook (30+ Tested Templates)', tag: 'Reusable Library', desc: 'Role-specific templates tailored to your exact job workflows.' },
      { title: 'Custom Research & SOP Assistant', tag: 'Document-Grounded', desc: 'Summarizes PDFs, meeting notes, and policies with structured outputs.' },
      { title: 'Automated Content & Reporting Workflow', tag: 'No-Code AI', desc: 'Chains research, drafting, QA critique, and formatting into a repeatable system.' },
    ],
    faqs: [
      { q: 'Do I need any programming or technical background?', a: 'None at all. This course is built for non-coders and business professionals who want immediate, measurable day-to-day productivity gains.' },
      { q: 'How is this different from the 4-month Generative AI course?', a: 'Prompt Engineering focuses on using AI tools and no-code workflows effectively at work. The 4-month Generative AI course focuses on coding Python LLM apps, RAG, LangGraph, and AI engineering.' },
    ],
    priceNumeric: 20000,
  },

  'data-science-course-online': {
    id: 'ds-online',
    slug: '/data-science-course-online',
    shortTitle: 'Data Science Course Online (Live)',
    navLabel: 'Data Science Online',
    badge: 'Pan-India & Global · Live Cohort',
    h1: 'Data Science Course Online — Live Instructor-Led Training',
    subtitle:
      'Master Python, SQL, Statistics, Machine Learning, Deep Learning, NLP & Generative AI from anywhere in India or worldwide. 100% live coding, weekend/evening batches & career support.',
    metaTitle: 'Data Science Course Online (Live Cohort) | Python, ML & GenAI | SkillKoder',
    metaDescription:
      'Enroll in SkillKoder’s 16-week live online Data Science course. Learn Python, SQL, Statistics, ML, NLP, PyTorch & GenAI with real-world capstones for ₹20,000.',
    metaKeywords:
      'data science course online, online data science course india, live machine learning course, python data science online training, skillkoder data science online',
    mode: '100% Live Online (India & Global)',
    duration: '4 Months (16 Weeks · Live Evening / Weekend)',
    level: 'Freshers & Working Professionals',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Flexible IST timings',
    nextBatch: '2 Jan 2027 · Timings shared on call',
    languages: 'English (live) · Optional Telugu/Hindi Q&A',
    highlights: [
      '100% live Python, SQL, ML, Deep Learning & NLP coding sessions',
      'Includes practical Generative AI & RAG bonus module',
      'Same-day HD recordings with revision access for working pros',
      'Honest career support: resume polish, portfolio & mock interviews',
    ],
    idealFor: [
      'Remote learners across Bengaluru, Chennai, Pune, Mumbai, Delhi-NCR & overseas',
      'Software engineers & analysts pivoting into Data Science / ML roles',
      'Graduates seeking structured live mentorship over passive video courses',
    ],
    syllabusPdf: '/documents/DataScience.pdf',
    tools: officialDataScienceTools,
    curriculum: officialDataScienceCurriculum,
    projects: [
      { title: 'Customer Churn Prediction & Retention Insights', tag: 'XGBoost · SHAP', desc: 'Scores churn probability and explains top drivers for business action.' },
      { title: 'E-Commerce Demand Forecasting Pipeline', tag: 'Time Series · SQL', desc: 'Forecasts weekly SKU demand with error benchmarks.' },
      { title: 'Sentiment Analysis & Ticket Classifier', tag: 'NLP · PyTorch', desc: 'Automatically categorizes support tickets and tracks customer sentiment.' },
      { title: 'Deployed ML + GenAI Portfolio API', tag: 'FastAPI · RAG', desc: 'Exposes a trained ML model alongside natural-language Q&A summaries.' },
    ],
    faqs: [
      { q: 'Are classes live or pre-recorded?', a: 'All classes are 100% live instructor-led with Q&A and real-time coding. Recordings are uploaded after class for revision.' },
      { q: 'What is the total fee for the online Data Science course?', a: 'The complete 16-week live online program is ₹20,000.' },
    ],
    priceNumeric: 20000,
  },

  'python-for-ai-and-data-science-hyderabad': {
    id: 'python-ai-hyd',
    slug: '/python-for-ai-and-data-science-hyderabad',
    shortTitle: 'Python for AI & Data Science',
    navLabel: 'Python for AI & Data',
    badge: 'Foundation Track · Beginners',
    h1: 'Python for AI & Data Science Course in Hyderabad & Online',
    subtitle:
      'Build rock-solid Python coding skills tailored specifically for Data Science, Machine Learning, and Generative AI APIs—starting from zero programming experience.',
    metaTitle: 'Python for AI & Data Science Course in Hyderabad & Online | SkillKoder',
    metaDescription:
      'Learn Python from scratch for Data Science, Machine Learning & Generative AI. Covers core Python, OOP, Pandas, NumPy, APIs & FastAPI in live batches for ₹20,000.',
    metaKeywords:
      'python course for data science hyderabad, python for ai hyderabad, learn python for generative ai, python training hyderabad online, skillkoder python',
    mode: 'Live Online (Hyderabad & Global)',
    duration: '8 Weeks (Live Hands-On)',
    level: 'Absolute Beginners & Non-CS Learners',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Ideal launchpad for GenAI & DS',
    nextBatch: '2 Jan 2027 · Timings shared on call',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Zero-to-confident Python tailored for AI & data careers (no fluff)',
      'Covers Pandas, NumPy, REST APIs, JSON, OOP & FastAPI basics',
      'Directly prepares you for Generative AI & Data Science interviews',
      'Daily practice exercises with live code reviews & debugging',
    ],
    idealFor: [
      'Non-IT graduates & freshers afraid of starting coding from scratch',
      'Analysts transitioning from Excel/SQL into Python automation',
      'Professionals preparing for Generative AI, RAG & Data Science tracks',
    ],
    tools: ['Python 3', 'VS Code', 'Jupyter', 'Git & GitHub', 'NumPy', 'Pandas', 'Matplotlib', 'Pydantic', 'REST APIs', 'FastAPI'],
    curriculum: [
      {
        module: 'Week 1–3 · Core Python & Problem Solving',
        weeks: 'Weeks 1–3',
        summary: 'Write clean, confident Python scripts without memorizing syntax.',
        topics: ['Variables, loops, functions, lists, dicts, sets & comprehensions', 'File handling (CSV/JSON), exceptions & debugging techniques', 'OOP essentials, virtual environments & Git basics'],
      },
      {
        module: 'Week 4–6 · Data Libraries (NumPy, Pandas & Plots)',
        weeks: 'Weeks 4–6',
        summary: 'Manipulate, clean, aggregate, and visualize tabular datasets efficiently.',
        topics: ['NumPy vectorized operations & arrays', 'Pandas filtering, groupby, merges & missing value strategies', 'Matplotlib & Seaborn charts for EDA'],
      },
      {
        module: 'Week 7–8 · APIs, JSON & AI App Basics',
        weeks: 'Weeks 7–8',
        summary: 'Bridge core Python straight into modern AI engineering.',
        topics: ['Calling REST & LLM APIs with Pydantic validation', 'Building simple backend endpoints with FastAPI', 'Mini-capstone: Automated data pipeline + AI summary script'],
      },
    ],
    projects: [
      { title: 'Automated Expense & Sales CSV Cleaner', tag: 'Core Python · File IO', desc: 'Parses messy multi-file CSVs, validates rows, and exports clean summary reports.' },
      { title: 'Exploratory Data Analysis Notebook Suite', tag: 'Pandas · Seaborn', desc: 'Analyzes a real-world dataset with statistical insights and publication-ready charts.' },
      { title: 'FastAPI Mini AI Summarizer Service', tag: 'APIs · Pydantic', desc: 'Exposes a typed endpoint that calls an LLM API and returns structured JSON summaries.' },
    ],
    faqs: [
      { q: 'I have never written a single line of code. Can I join?', a: 'Yes! This course is built specifically for zero-coding beginners, with live step-by-step exercises and Telugu/Hindi/English doubt clarification.' },
      { q: 'Should I take this before the Generative AI course?', a: 'If you have no coding experience, starting here (or taking the 16-week Data Science track) builds a smooth foundation. If you already know basic Python, jump directly into Generative AI.' },
    ],
    priceNumeric: 20000,
  },

  'rag-and-llm-engineering-course': {
    id: 'rag-llm-eng',
    slug: '/rag-and-llm-engineering-course',
    shortTitle: 'RAG & LLM Engineering Course',
    navLabel: 'RAG & LLM Engineering',
    badge: 'Specialized · Production LLMs',
    h1: 'RAG & LLM Engineering Course Online & Hyderabad',
    subtitle:
      'Specialize in production Retrieval-Augmented Generation, vector databases, hybrid search, reranking, evaluation (RAGAS), fine-tuning (LoRA/QLoRA), and LLMOps deployment.',
    metaTitle: 'RAG & LLM Engineering Course Online & Hyderabad | SkillKoder Academy',
    metaDescription:
      'Master production RAG, vector DBs (Pinecone/ChromaDB), reranking, RAGAS evaluation, LoRA fine-tuning & LLMOps with live hands-on mentoring from SkillKoder Academy for ₹20,000.',
    metaKeywords:
      'rag course online, llm engineering course india, langchain rag training hyderabad, fine tuning llm course, llmops training online, skillkoder rag',
    mode: 'Live Online (Hyderabad & Global)',
    duration: '8 Weeks (Live Engineering Cohort)',
    level: 'Developers & AI Builders',
    feeDisplay: '₹20,000',
    feeNote: 'Standard SkillKoder course fee · Production architecture & evaluation focus',
    nextBatch: '2 Jan 2027 (Weekend Engineering Lab)',
    languages: 'English · Telugu · Hindi doubt support',
    highlights: [
      'Deep engineering dive: chunking, hybrid BM25+vector search & reranking',
      'Automated hallucination & retrieval testing using RAGAS golden sets',
      'Practical QLoRA fine-tuning & open-source serving with Ollama / vLLM',
      'Ship containerized FastAPI RAG services with LangSmith tracing',
    ],
    idealFor: [
      'Software & backend engineers moving into LLM Engineering roles',
      'AI builders upgrading fragile prototype chatbots into reliable enterprise RAG',
      'Data Scientists adding modern retrieval & evaluation depth',
    ],
    tools: ['Python', 'OpenAI / Gemini / Claude', 'LangChain', 'LlamaIndex', 'ChromaDB', 'Pinecone', 'FAISS', 'RAGAS', 'LangSmith', 'QLoRA / Unsloth', 'vLLM', 'Docker'],
    curriculum: [
      {
        module: 'Week 1–3 · Ingestion, Chunking & Hybrid Retrieval',
        weeks: 'Weeks 1–3',
        summary: 'Solve the hardest part of RAG—getting the exact right context every time.',
        topics: ['PDF/table/HTML parsing & metadata enrichment', 'Semantic vs recursive chunking & embedding benchmarks', 'Hybrid search (BM25 + dense vectors), HyDE & cross-encoder reranking'],
      },
      {
        module: 'Week 4–5 · Evaluation, Citations & Guardrails',
        weeks: 'Weeks 4–5',
        summary: 'Measure quality objectively instead of guessing with vibes.',
        topics: ['Building golden evaluation datasets & regression checks', 'RAGAS metrics: faithfulness, recall, precision & answer relevance', 'Inline source citations, prompt-injection defense & PII filtering'],
      },
      {
        module: 'Week 6–8 · Fine-Tuning, Serving & LLMOps',
        weeks: 'Weeks 6–8',
        summary: 'Cut latency and API spend while maintaining reliability at scale.',
        topics: ['RAG vs fine-tuning decision framework & QLoRA labs', 'Quantization & serving compact models with Ollama/vLLM', 'Semantic caching, fallback routing, LangSmith tracing & Docker deploy'],
      },
    ],
    projects: [
      { title: 'Hybrid Enterprise Doc Search with Citations', tag: 'BM25 · Rerank', desc: 'Parses multi-column PDFs and returns cited answers with confidence thresholds.' },
      { title: 'Automated RAG Regression Test Suite', tag: 'RAGAS · CI', desc: 'Scores chunking and prompt changes against a curated Q&A benchmark.' },
      { title: 'Cost-Optimized Fine-Tuned SLM Microservice', tag: 'QLoRA · Docker', desc: 'Benchmarks latency and accuracy vs frontier APIs and serves behind FastAPI.' },
    ],
    faqs: [
      { q: 'What prerequisites should I have for RAG & LLM Engineering?', a: 'Basic Python comfort and familiarity with REST APIs or JSON is recommended. Total beginners should start with our Python or 4-month Generative AI course.' },
      { q: 'Do I need an expensive GPU laptop?', a: 'No. We use free/low-cost cloud API tiers and Google Colab GPUs for fine-tuning exercises.' },
    ],
    priceNumeric: 20000,
  },
};

export const courseList = Object.values(courses);
