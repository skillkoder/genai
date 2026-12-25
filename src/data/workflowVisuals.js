export const workflowImages = {
  homeOverview: {
    src: '/images/home-skillkoder-overview.svg',
    alt: 'SkillKoder Academy overview showing Generative AI, Data Science & BI, and Foundation tracks',
    caption: '10 live instructor-led programs organized across Generative AI, Data Science & Analytics, and Foundations.',
  },
  freeDemo: {
    src: '/images/free-demo-live-session.svg',
    alt: '60-minute Free Live Demo Class agenda covering Architecture Walkthrough, Live RAG Demo, Roadmap Review, and Open Q&A',
    caption: 'What happens inside our free 60-minute live demo session before you enroll.',
  },
  careerPrep: {
    src: '/images/career-prep-framework.svg',
    alt: 'Transparent Career Support Framework showing ATS Resume & LinkedIn Polish, GitHub Portfolio, Technical Mock Interviews, and Job-Search Strategy',
    caption: 'SkillKoder’s honest four-pillar career readiness framework—zero fake placement guarantees.',
  },
  blogHub: {
    src: '/images/blog-knowledge-hub.svg',
    alt: 'SkillKoder Knowledge and Guides Hub covering Roadmaps, Hybrid RAG & Agentic AI, Portfolio Projects, and SQL/Power BI Interviews',
    caption: 'Explore practical engineering guides, fee breakdowns, and interview prep articles.',
  },
  genai4Stage: {
    src: '/images/genai-4-stage-workflow.jpg',
    alt: '4-Stage Generative AI Engineering Workflow showing Foundations & APIs, Hybrid RAG & Evals, Agentic AI Systems, and Fine-Tune & LLMOps',
    caption: 'Complete 4-stage Generative AI engineering roadmap: from Python LLM APIs to Hybrid RAG, Agentic AI, and production LLMOps.',
  },
  hybridRag: {
    src: '/images/hybrid-rag-architecture.jpg',
    alt: 'Production Hybrid RAG Architecture combining BM25 keyword search, Vector DB, Cross-Encoder Reranker, LLM Generator, Inline Citations, and RAGAS evaluation',
    caption: 'Production Hybrid RAG architecture with dual retrieval (BM25 + vector search), reranking, inline citations, and RAGAS guardrails.',
  },
  langgraphFlow: {
    src: '/images/langgraph-agent-flow.svg',
    alt: 'LangGraph Stateful Agentic AI Flow showing Planner Agent, Read-Only SQL, Web & RAG Search, MCP APIs, retry loop with step cap, Human Approval Gate, and LangSmith tracing',
    caption: 'Stateful LangGraph agent orchestration featuring bounded retry loops, safe tools, human approval gates, and LangSmith tracing.',
  },
  dsPipeline: {
    src: '/images/data-science-ai-pipeline.jpg',
    alt: 'End-to-End Data Science and AI Pipeline covering SQL & Data Prep, EDA & Statistics, Machine Learning, GenAI Layer, and Deploy & Monitor',
    caption: 'End-to-end Data Science & AI pipeline: from SQL & Power BI analytics through XGBoost/ML, GenAI copilots, and Dockerized deployment.',
  },
  genaiOnline: {
    src: '/images/genai-online-cohort-workflow.svg',
    alt: 'Live Online GenAI Cohort Workflow showing Live Zoom Sessions, Cloud Lab Sandbox, RAG & Agent Builds, Mentor Code Reviews, and Capstone & Career Prep',
    caption: 'How our live online Generative AI cohort takes remote learners from Zoom coding labs to deployed GitHub capstones.',
  },
  dataAnalytics: {
    src: '/images/data-analytics-workflow.svg',
    alt: 'Modern Data Analytics Workflow showing Excel & Power Query, SQL Mastery, Power BI & Tableau Dashboards, Python EDA, and Business Decisions',
    caption: 'Complete analyst workflow: turning messy spreadsheets into SQL-backed Power BI/Tableau dashboards and Python EDA.',
  },
  powerBiDax: {
    src: '/images/power-bi-dax-workflow.svg',
    alt: 'Power BI Data Modeling & DAX Workflow showing Data Sources, Power Query M ETL, Star Schema Model, DAX Measures, and Power BI Service with RLS',
    caption: 'Production Power BI pipeline: Power Query ETL, clean star-schema modeling, fast DAX measures, and secured publishing.',
  },
  promptEng: {
    src: '/images/prompt-engineering-workflow.svg',
    alt: 'Structured Prompt Engineering Workflow showing Role & Context, Few-Shot Schemas, Critique & Refine, Grounded Fact Check, and Custom Assistants',
    caption: 'Repeatable no-code prompting framework for turning ChatGPT, Gemini, and Claude into reliable workplace assistants.',
  },
  dsOnline: {
    src: '/images/data-science-online-workflow.svg',
    alt: 'Online Data Science & ML Engineering Flow showing Python & SQL Core, Stats & A/B Tests, Machine Learning, DL/NLP/GenAI, and Deploy & Portfolio',
    caption: '4-month live online Data Science progression from SQL & A/B testing to ML, Deep Learning, GenAI, and FastAPI deployment.',
  },
  pythonAi: {
    src: '/images/python-ai-foundation-workflow.svg',
    alt: 'Python for AI & Data Science Roadmap showing Core Python, Data & Files, NumPy & Pandas, LLM & REST APIs, and FastAPI Mini App',
    caption: 'Zero-to-confident Python roadmap focused strictly on data wrangling, LLM APIs, Pydantic validation, and FastAPI.',
  },
};

// Strictly 1 unique image per course page (zero reuse across course pages).
export function getCourseVisuals(courseKey = '') {
  switch (courseKey) {
    case 'generative-ai-course-in-hyderabad':
      return [workflowImages.genai4Stage];
    case 'data-science-course-in-hyderabad':
      return [workflowImages.dsPipeline];
    case 'generative-ai-course-online':
      return [workflowImages.genaiOnline];
    case 'agentic-ai-course-in-hyderabad':
      return [workflowImages.langgraphFlow];
    case 'data-analytics-course-in-hyderabad':
      return [workflowImages.dataAnalytics];
    case 'power-bi-course-in-hyderabad':
      return [workflowImages.powerBiDax];
    case 'prompt-engineering-course-online':
      return [workflowImages.promptEng];
    case 'data-science-course-online':
      return [workflowImages.dsOnline];
    case 'python-for-ai-and-data-science-hyderabad':
      return [workflowImages.pythonAi];
    case 'rag-and-llm-engineering-course':
      return [workflowImages.hybridRag];
    default:
      return [workflowImages.homeOverview];
  }
}

export function getBlogVisual(slug = '') {
  switch (slug) {
    case 'best-generative-ai-courses-in-hyderabad-comparison':
      return workflowImages.genai4Stage;
    case 'best-data-science-courses-in-hyderabad-comparison':
      return workflowImages.dsPipeline;
    case 'generative-ai-course-fees-in-hyderabad-2027':
      return workflowImages.genaiOnline;
    case 'data-science-vs-generative-ai-roadmap-for-freshers':
      return workflowImages.dsOnline;
    case 'best-rag-and-agentic-ai-projects-for-portfolio':
      return workflowImages.langgraphFlow;
    case 'top-sql-and-power-bi-interview-questions-hyderabad':
      return workflowImages.powerBiDax;
    case 'prompt-engineering-for-work-frameworks-guide':
      return workflowImages.promptEng;
    case 'how-to-build-hybrid-rag-app-with-citations-guide':
      return workflowImages.hybridRag;
    case 'agentic-ai-vs-rag-vs-prompt-engineering-explained':
      return workflowImages.langgraphFlow;
    case 'python-roadmap-for-non-it-beginners-ai-data-science':
      return workflowImages.pythonAi;
    default:
      return null;
  }
}
