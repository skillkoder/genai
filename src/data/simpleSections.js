// Plain-English beginner-friendly explanations & interview prep topics per course.
// Zero fake claims, zero Azure/Fabric mentions, easy for students & freshers to read.

export const simpleCourseExtras = {
  'generative-ai-course-in-hyderabad': {
    simpleTitle: 'In Simple Words: What Is Generative AI?',
    simpleIntro:
      'Think of regular software as a calculator — it only follows exact fixed rules. Generative AI (like ChatGPT, Gemini, or Claude) can read documents, understand questions, write code, summarize reports, and take smart steps like a helpful digital assistant.',
    simplePoints: [
      { label: 'LLMs', text: 'The “brain” that reads and writes human language, emails, summaries, and code.' },
      { label: 'RAG', text: 'Like giving that brain your own company PDFs so it answers from real facts instead of guessing.' },
      { label: 'AI Agents', text: 'Helping the AI actually do multi-step tasks — search data, check tools, draft emails, and ask you before sending.' },
      { label: 'Deployment', text: 'Putting your AI project online as a real working web app that recruiters and users can open and test.' },
    ],
    multimodalNote:
      'Bonus Multimodal Overview: Also explores image/text-to-image concepts, PDF screenshot reading (vision Q&A), speech-to-text, and voice-assistant workflows so you understand more than plain text chat.',
    interviewTopics: [
      'How tokens, embeddings, and context windows affect accuracy and API cost',
      'Why RAG reduces hallucinations compared to plain prompting',
      'Chunking strategy, hybrid search (BM25 + vectors), and reranking trade-offs',
      'When to use Prompting vs RAG vs Fine-Tuning (LoRA / QLoRA)',
      'How to prevent infinite agent loops and keep tool calls safe',
      'Measuring quality with evaluation datasets (RAGAS) and LangSmith tracing',
    ],
    prerequisites: [
      'Basic computer comfort and eagerness to practice every week',
      'Simple Python helps, and Module 1 includes a friendly ramp-up for beginners',
      'Any normal laptop with 8 GB RAM (no expensive GPU laptop needed)',
      'Doubt support available in English, Telugu, and Hindi',
    ],
  },
  'data-science-course-in-hyderabad': {
    simpleTitle: 'In Simple Words: What Is Data Science?',
    simpleIntro:
      'Companies collect huge amounts of data every day — orders, clicks, payments, and customer messages. Data Science teaches you how to clean that messy data, spot patterns, predict what might happen next, and explain the answer clearly with charts and AI tools.',
    simplePoints: [
      { label: 'Python & SQL', text: 'The two everyday tools used to pull data from databases and clean messy tables.' },
      { label: 'Stats & Power BI', text: 'Turning raw numbers into easy charts and checking whether a trend is real or just luck.' },
      { label: 'Machine Learning', text: 'Teaching the computer from past examples to predict churn, loan risk, or future sales.' },
      { label: 'Generative AI', text: 'Adding modern chatbots and smart summaries on top of your data projects.' },
    ],
    interviewTopics: [
      'SQL JOIN traps, CTEs, GROUP BY vs HAVING, and window functions',
      'Handling missing values, outliers, and imbalanced datasets honestly',
      'Precision vs recall vs ROC-AUC — which metric fits which business problem',
      'Why XGBoost/Random Forest beat simple models on messy tabular data',
      'How to explain model predictions clearly using SHAP values',
      'Connecting classic ML models with modern RAG and Talk-to-SQL copilots',
    ],
    prerequisites: [
      'Open to freshers (B.Tech, B.Sc, BCA, MCA, MBA, B.Com) and career switchers',
      'Zero prior coding assumed — we start cleanly from Python and SQL basics',
      'Standard 8 GB RAM laptop + free Google Colab for heavier ML/AI labs',
      'Doubt clarification in English, Telugu, and Hindi',
    ],
  },
  'generative-ai-course-online': {
    simpleTitle: 'In Simple Words: How Does This Live Online Cohort Work?',
    simpleIntro:
      'Watching recorded videos alone is hard — one tiny error can stop you for three days. In this live online batch, an instructor codes right in front of you, answers questions live, helps debug errors, and keeps you moving week by week until your projects are deployed online.',
    simplePoints: [
      { label: 'Learn Live', text: 'See real code written, tested, and debugged in real time on Zoom.' },
      { label: 'Build Projects', text: 'Create working RAG, Agent, and API apps step-by-step instead of just watching slides.' },
      { label: 'Revise Anytime', text: 'Missed a session? Watch the recording after class at your own pace.' },
      { label: 'Ask Freely', text: 'Get doubts explained clearly in English, Telugu, or Hindi.' },
    ],
    multimodalNote:
      'Also covers practical multimodal concepts including document OCR/vision Q&A and voice-enabled AI workflows.',
    interviewTopics: [
      'Designing production LLM API wrappers with retries, timeouts, and JSON validation',
      'Building accurate RAG over PDFs, tables, and changing company docs',
      'Evaluating LLM outputs quantitatively before deploying changes',
      'Orchestrating multi-step LangGraph agents with human approval checkpoints',
      'Comparing hosted APIs (OpenAI/Gemini/Claude) vs open-source models',
    ],
    prerequisites: [
      'Stable internet connection and any standard 8 GB RAM laptop',
      'Basic Python/coding familiarity recommended (freshers can start with our Python track)',
      'Exact live batch timings shared by our advisor on call (+91 99515 99922)',
      'Cloud notebooks (Colab) keep hardware costs zero',
    ],
  },
  'agentic-ai-course-in-hyderabad': {
    simpleTitle: 'In Simple Words: What Is Agentic AI?',
    simpleIntro:
      'A normal chatbot only answers one message at a time. An AI Agent can think through a checklist — search information, check a database, draft a result, verify if anything failed, try again safely, and pause to ask a human before taking an important action.',
    simplePoints: [
      { label: 'Planner', text: 'Breaks one big goal into smaller clear steps automatically.' },
      { label: 'Tools (MCP)', text: 'Lets the AI safely read databases, APIs, or websites instead of guessing.' },
      { label: 'Safety Gate', text: 'Stops runaway loops and waits for human approval before risky actions.' },
      { label: 'Tracing', text: 'Shows every single step the agent took so bugs are easy to spot and fix.' },
    ],
    interviewTopics: [
      'Single-prompt LLM vs RAG vs stateful Agentic workflows',
      'How LangGraph manages state, branching, checkpoints, and retries',
      'Designing safe, read-only SQL tools and typed JSON tool schemas',
      'Model Context Protocol (MCP) basics and permission boundaries',
      'Controlling agent latency, infinite loops, and unexpected API costs',
    ],
    prerequisites: [
      'Comfortable with basic Python and calling an LLM API (OpenAI/Gemini)',
      'No advanced machine learning math required',
      'Standard laptop with 8 GB RAM',
      'Live doubt support in English, Telugu, and Hindi',
    ],
  },
  'data-analytics-course-in-hyderabad': {
    simpleTitle: 'In Simple Words: What Does a Data Analyst Do?',
    simpleIntro:
      'Imagine a shop owner asking: “Why did sales drop last month, and which products are selling best?” A Data Analyst cleans the sales sheets, writes SQL queries, builds clear Power BI/Tableau dashboards, and gives simple answers that help the business make better decisions.',
    simplePoints: [
      { label: 'Excel & ETL', text: 'Cleaning messy spreadsheets fast so reports don’t break every week.' },
      { label: 'SQL', text: 'Asking smart questions directly inside company databases.' },
      { label: 'Dashboards', text: 'Building clickable Power BI & Tableau visuals managers actually love reading.' },
      { label: 'Python + AI', text: 'Speeding up repetitive analysis and checking patterns automatically.' },
    ],
    interviewTopics: [
      'Top SQL JOIN, CTE, GROUP BY vs HAVING, and window-function queries',
      'Power Query cleaning steps and star-schema data modeling',
      'Core DAX measures (CALCULATE, SUMX, YTD/YoY comparisons)',
      'Designing clean executive dashboards with clear KPI storytelling',
      'Using Pandas for quick exploratory data analysis (EDA)',
    ],
    prerequisites: [
      'Zero coding required — ideal for B.Com, BBA, B.Sc, MBA, B.Tech & non-IT learners',
      'Basic computer and spreadsheet comfort is more than enough',
      'Windows laptop preferred for Power BI Desktop (free software)',
      'Doubt support in English, Telugu, and Hindi',
    ],
  },
  'power-bi-course-in-hyderabad': {
    simpleTitle: 'In Simple Words: Why Learn Power BI Properly?',
    simpleIntro:
      'Instead of emailing 10 confusing Excel files every Monday, Power BI connects directly to data, cleans it automatically, calculates totals accurately with DAX, and gives managers one live interactive dashboard they can click and filter safely.',
    simplePoints: [
      { label: 'Power Query', text: 'Fixes messy rows, columns, and dates once — then repeats automatically.' },
      { label: 'Data Model', text: 'Connects tables cleanly (star schema) so numbers never double-count.' },
      { label: 'DAX Formulas', text: 'Smart formulas for growth %, YTD totals, rankings, and KPI targets.' },
      { label: 'Security (RLS)', text: 'Lets each branch or manager see only the data meant for them.' },
    ],
    interviewTopics: [
      'Star schema vs flat tables and why relationships matter',
      'Row context vs filter context inside DAX formulas',
      'How CALCULATE modifies filters and handles time intelligence',
      'Query folding and performance tuning for large reports',
      'Configuring scheduled refresh and Row-Level Security (RLS)',
    ],
    prerequisites: [
      'No coding required — great for Excel users, MIS executives, and freshers',
      'Power BI Desktop is completely free to install on Windows',
      'Essential SQL basics for connecting data are covered inside class',
      'Telugu, Hindi, and English doubt clarification',
    ],
  },
  'prompt-engineering-course-online': {
    simpleTitle: 'In Simple Words: What Is Prompt Engineering?',
    simpleIntro:
      'Asking AI “write an email” gives boring generic text. Asking AI clearly — with context, role, rules, examples, and exact format — turns ChatGPT, Gemini, and Claude into a sharp assistant that saves hours on emails, Excel sheets, research, SOPs, and planning every week.',
    simplePoints: [
      { label: 'Clear Structure', text: 'Simple repeatable templates (Role, Context, Task, Format) you can reuse daily.' },
      { label: 'Better Quality', text: 'Asking AI to critique and improve its own draft before you use it.' },
      { label: 'Less Guessing', text: 'Grounding answers in your actual notes or PDFs to avoid fake facts.' },
      { label: 'Safe Usage', text: 'Knowing what private work data should never be pasted into public AI chats.' },
    ],
    interviewTopics: [
      'Structured prompting vs casual chatting for consistent workplace outputs',
      'Few-shot examples, Chain-of-Thought, and critique-refine loops',
      'Reducing hallucinations with grounded context and verification checklists',
      'Building reusable custom assistants (GPTs / Gems) for recurring work tasks',
      'Responsible AI privacy and data-safety habits for teams',
    ],
    prerequisites: [
      'Zero coding or technical background required',
      'Works for students, marketers, HR, sales, finance, ops & founders',
      'Any laptop or desktop with a web browser',
      'Live doubt support in English, Telugu, and Hindi',
    ],
  },
  'data-science-course-online': {
    simpleTitle: 'In Simple Words: How Does Online Data Science Work?',
    simpleIntro:
      'You learn the complete Data Science journey live from home — starting from clean Python and SQL, moving into statistics and Power BI charts, building predictive Machine Learning models, adding modern Generative AI skills, and finishing with deployed projects you can show in interviews.',
    simplePoints: [
      { label: 'Live Step-by-Step', text: 'Follow along as your mentor codes and explains concepts clearly.' },
      { label: 'Real Business Data', text: 'Practice on churn, forecasting, and risk datasets — not toy examples.' },
      { label: 'Modern AI Added', text: 'Learn RAG and LLM basics alongside classic ML for today’s job market.' },
      { label: 'Easy Revision', text: 'Every class recording is shared afterward so working pros never fall behind.' },
    ],
    interviewTopics: [
      'Writing clean SQL window functions and analytical CTEs',
      'Choosing validation splits and preventing data leakage in ML',
      'Explaining Random Forest, XGBoost, and regression trade-offs simply',
      'Basic Deep Learning, NLP embeddings, and RAG integration patterns',
      'Presenting deployed APIs and business impact clearly in interviews',
    ],
    prerequisites: [
      'Any standard 8 GB RAM laptop + reliable internet connection',
      'Starts from beginner Python and SQL basics',
      'Batch timings shared on call (+91 99515 99922) to suit your schedule',
      'English, Telugu, and Hindi doubt clarification',
    ],
  },
  'python-for-ai-and-data-science-hyderabad': {
    simpleTitle: 'In Simple Words: Why Start With This Python Track?',
    simpleIntro:
      'If code looks scary right now, this course removes the fear. Instead of boring textbook puzzles, you learn only the practical Python used every day in Data Analytics, Data Science, and AI — cleaning spreadsheets, drawing charts, and talking to AI APIs step by step.',
    simplePoints: [
      { label: 'Gentle Start', text: 'Variables, loops, and functions explained with everyday examples.' },
      { label: 'Data Tools', text: 'Using Pandas and NumPy to clean messy CSV & Excel sheets in seconds.' },
      { label: 'First AI Script', text: 'Calling an AI API safely and receiving clean structured JSON.' },
      { label: 'Next Step Ready', text: 'Prepares you smoothly for Data Science or Generative AI courses.' },
    ],
    interviewTopics: [
      'Lists vs dictionaries vs sets vs tuples — when to use each',
      'Writing clean reusable functions and handling exceptions safely',
      'Filtering, grouping, merging, and cleaning missing data in Pandas',
      'Parsing JSON payloads and calling REST APIs securely with .env files',
      'Building a simple typed endpoint using FastAPI and Pydantic',
    ],
    prerequisites: [
      'Zero prior programming experience required',
      'Ideal for non-IT graduates, freshers, and Excel users',
      'Any Windows, Mac, or Linux laptop with 8 GB RAM',
      'Telugu, Hindi, and English doubt clarification',
    ],
  },
  'rag-and-llm-engineering-course': {
    simpleTitle: 'In Simple Words: What Is RAG & LLM Engineering?',
    simpleIntro:
      'A normal AI model guesses when it doesn’t know your company’s rules or latest files. RAG connects the AI to your actual documents first — finding the exact right paragraph, checking relevance, attaching page numbers, and testing accuracy automatically so the answer stays trustworthy.',
    simplePoints: [
      { label: 'Smart Search', text: 'Combines keyword matching (BM25) + meaning search (vectors) so nothing gets missed.' },
      { label: 'Reranking', text: 'Picks only the best snippets before asking the LLM to write the answer.' },
      { label: 'Citations & Tests', text: 'Shows exact page links and measures accuracy with RAGAS benchmarks.' },
      { label: 'Cost Control', text: 'Compares fine-tuned small models, caching, and Dockerized serving.' },
    ],
    interviewTopics: [
      'Why naive chunking breaks tables, codes, and policy references',
      'Hybrid retrieval (BM25 + dense vectors) and cross-encoder reranking',
      'Measuring faithfulness, context recall, and precision using RAGAS',
      'RAG vs QLoRA fine-tuning trade-offs on cost, privacy, and freshness',
      'Semantic caching, fallback routing, and LangSmith observability',
    ],
    prerequisites: [
      'Basic Python fluency and comfort reading JSON / REST APIs',
      'No expensive GPU needed — fine-tuning runs on Google Colab',
      'Ideal for backend developers, AI builders, and data scientists',
      'Live doubt support in English, Telugu, and Hindi',
    ],
  },
};
