// Plain-English definitions, 4-step mini-workflows & practical outcomes for EVERY module across all 10 courses.

export const moduleDetails = {
  'Track 1 · Fundamentals of AI': {
    definition: 'AI means teaching software to recognize patterns, reason over data, and assist with decisions — understanding the full lifecycle from problem definition and data quality to GPUs/cloud hardware and monitoring.',
    workflow: ['Define Problem', 'Understand Data Types', 'Pick Hardware / Cloud', 'Train, Monitor & Improve'],
    outcome: 'You understand how real AI and Data Science projects move from an idea to a monitored business application.',
  },
  'Track 2 · Python for AI': {
    definition: 'Python is the everyday language of AI and Data Science. You learn clean coding, OOP reuse, data structures, and the core libraries (NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn) that turn messy tables into insights.',
    workflow: ['Setup Jupyter / VS Code', 'Core Python & OOP', 'NumPy, Pandas & Plots', 'Clean & Prep Datasets'],
    outcome: 'You can automate data cleaning, create visual charts, and complete an end-to-end Python preprocessing project.',
  },
  'Track 3 · Statistics for AI': {
    definition: 'Statistics tells you whether a pattern in your data is truly meaningful or just random chance — using mean/variance, Bayes probability, p-values, hypothesis tests, and correlation heatmaps.',
    workflow: ['Summarize Data', 'Check Probability', 'Run Hypothesis Tests', 'Select Strong Features'],
    outcome: 'You can spot outliers, run fair t-test/chi-square/ANOVA checks, and back every ML insight with statistical proof.',
  },
  'Track 4 · Machine Learning': {
    definition: 'Machine Learning teaches computers from historical examples to predict future numbers/categories (supervised) or uncover hidden customer groups (unsupervised) — tuned carefully so models work on new unseen data.',
    workflow: ['Engineer Features', 'Train & Validate Models', 'Cluster / Reduce (PCA)', 'Tune & Prevent Overfit'],
    outcome: 'You can build, evaluate, optimize, and deliver an end-to-end Machine Learning project confidently.',
  },
  'Track 5 · Deep Learning': {
    definition: 'Deep Learning stacks artificial neurons inside TensorFlow & Keras to handle tough unstructured data — images (CNNs), human language & chatbots (NLP), and time-series sequences (RNN / LSTM / GRU).',
    workflow: ['Build Neurons / ANNs', 'Train CNN Vision Nets', 'Process Text (NLP)', 'Sequence / Time Series'],
    outcome: 'You can build image classifiers, sentiment/chatbot NLP models, and LSTM forecasting or text-generation pipelines.',
  },
  'Track 6 · Transformers & Generative AI': {
    definition: 'Transformers use "attention" to understand context across whole sentences — powering GPT, BERT, T5, Claude, and Gemini. Combined with GANs/VAEs/Diffusion, Prompt Engineering, LangChain, LlamaIndex, and Hugging Face, you build modern GenAI apps.',
    workflow: ['Master GenAI Models', 'Prompt Engineering', 'Transformers & Fine-Tune', 'LangChain / LlamaIndex'],
    outcome: 'You can build and integrate custom LLM-powered applications using OpenAI, Anthropic, Google AI, and open-source models.',
  },
  'Track 7 · AI Agents & Applications': {
    definition: 'AI Agents go beyond answering single questions — they reason, plan steps, collaborate across multiple roles, and connect directly to live APIs and databases using LangGraph, CrewAI, and AutoGen.',
    workflow: ['Plan Agent Goals', 'Pick Framework Tools', 'Connect APIs & DBs', 'Test & Deploy Assistant'],
    outcome: 'You can design, test, and deploy intelligent autonomous assistant applications connected to real workflows.',
  },
  'Module 1 · Foundations & Python for GenAI': {
    definition: 'An LLM (Large Language Model) predicts the best next word/token using patterns learned from huge text datasets. This module teaches how to talk to LLMs safely using clean Python code and structured JSON instead of casual chat boxes.',
    workflow: ['Write Python Script', 'Send Prompt + Schema', 'LLM Returns Typed JSON', 'Track Tokens & Cost'],
    outcome: 'You can build a clean Python microservice that calls OpenAI, Gemini, or Claude reliably without crashing on bad outputs.',
  },
  'Module 2 · Advanced Prompt Engineering & Multimodal AI': {
    definition: 'Prompt engineering is giving clear instructions, examples, and rules so AI gives predictable answers — including reading images, PDFs, and voice audio (multimodal AI).',
    workflow: ['Define Role & Rules', 'Attach Examples / Media', 'Run Tool Calls & Checks', 'Block Bad / Unsafe Input'],
    outcome: 'You can design reusable prompt templates that extract clean data from documents/screenshots while guarding against prompt tricks.',
  },
  'Module 3 · Vector Databases & Production RAG': {
    definition: 'RAG (Retrieval-Augmented Generation) is like giving the AI an open-book exam using your own company PDFs. A vector database stores text by meaning so the AI finds the right paragraphs before answering.',
    workflow: ['Load & Split Docs', 'BM25 + Vector Search', 'Rerank Top Matches', 'Cited Answer + RAGAS'],
    outcome: 'You can ship a document Q&A copilot with exact page citations and prove its accuracy with automated RAGAS scores.',
  },
  'Module 4 · LangChain, LangGraph & Agentic AI': {
    definition: 'An AI Agent doesn’t just answer once — it plans steps, uses tools (like search, SQL, or APIs), remembers context, checks results, and pauses to ask a human before important actions.',
    workflow: ['Receive Goal', 'Plan & Call Tools', 'Observe & Retry (Cap)', 'Human Gate → Act'],
    outcome: 'You can orchestrate multi-step LangGraph & CrewAI workflows that recover cleanly from errors without looping forever.',
  },
  'Module 5 · Fine-Tuning Open-Source LLMs': {
    definition: 'Fine-tuning teaches a smaller open-weight model (like Llama or Mistral) a narrow job style using your labeled examples. LoRA/QLoRA lets you tune it cheaply without buying giant servers.',
    workflow: ['Curate Clean Data', 'LoRA / QLoRA Tune', 'Quantize (GGUF/AWQ)', 'Benchmark vs APIs'],
    outcome: 'You know when NOT to fine-tune — and how to train and serve a cheaper, private custom model when it truly helps.',
  },
  'Module 6 · LLMOps, Deployment & Career Prep': {
    definition: 'LLMOps is keeping live AI apps fast, affordable, traceable, and bug-free in the real world — packaging code with Docker, serving with FastAPI, and watching logs in LangSmith.',
    workflow: ['Wrap in FastAPI', 'Add LangSmith Traces', 'Dockerize & Deploy', 'Demo & Mock Interview'],
    outcome: 'You graduate with live deployed links, clean GitHub READMEs, and strong answers for real AI engineering interviews.',
  },
  'Module 1 · Python, SQL & Data Wrangling': {
    definition: 'Data wrangling means pulling raw, messy tables from databases (SQL) and cleaning blank, duplicate, or broken rows using Python (Pandas) before doing any math or charts.',
    workflow: ['Query SQL Tables', 'Load into Pandas', 'Clean Nulls & Dupes', 'Save Clean Dataset'],
    outcome: 'You can solve real SQL joins, CTEs, and window-function interview queries and prep messy CSVs confidently.',
  },
  'Module 2 · Statistics, Probability & Business Analytics': {
    definition: 'Statistics checks whether a business trend is genuinely real or just random luck (like A/B testing), while Power BI & Tableau turn numbers into clear visual stories for managers.',
    workflow: ['Define KPI Metric', 'Run Hypothesis Test', 'Model Star Schema', 'Publish Visual Story'],
    outcome: 'You can run fair A/B tests and design clean interactive dashboards that answer real business questions.',
  },
  'Module 3 · Supervised & Unsupervised Machine Learning': {
    definition: 'Machine Learning learns patterns from past data to predict outcomes (like customer churn or loan default) or group similar customers automatically without writing manual rules.',
    workflow: ['Engineer Features', 'Split Train / Test', 'Train & Tune XGBoost', 'Explain With SHAP'],
    outcome: 'You can train, evaluate, tune, and explain predictive models honestly using proper validation metrics.',
  },
  'Module 4 · Deep Learning & NLP': {
    definition: 'Deep Learning uses layered neural networks (in PyTorch) to understand complex patterns like images and human language (NLP) — the foundation behind modern LLMs.',
    workflow: ['Tokenize Text / Images', 'Train Neural Net', 'Use HF Embeddings', 'Evaluate Accuracy'],
    outcome: 'You understand neural nets, embeddings, sentiment classifiers, and how Transformers power modern Generative AI.',
  },
  'Module 5 · Generative AI & RAG for Data Scientists': {
    definition: 'Modern data scientists pair classic numbers with LLM superpowers — letting managers ask plain-English questions against databases (Talk-to-SQL) or documents (RAG).',
    workflow: ['Connect LLM API', 'Index Docs / Schema', 'Guardrailed RAG / SQL', 'Summarize Insights'],
    outcome: 'You can build smart AI copilots on top of traditional analytics and predictive ML projects.',
  },
  'Module 6 · MLOps, Cloud Deployment & Placements': {
    definition: 'MLOps turns a laptop notebook into a dependable live service — tracking experiments with MLflow, packaging with Docker, monitoring data drift, and exposing APIs via FastAPI.',
    workflow: ['Track in MLflow', 'Serve With FastAPI', 'Package in Docker', 'Monitor & Interview'],
    outcome: 'You present end-to-end deployed ML + GenAI portfolio systems confidently during mock technical interviews.',
  },
  'Week 1–2 · Modern AI Foundations & Structured APIs': {
    definition: 'Learn how frontier and open models read tokens, compute embeddings, and return reliable validated JSON so your remote projects work like real software.',
    workflow: ['Pick Right Model', 'Design JSON Schema', 'Call Async API', 'Measure Cost & Speed'],
    outcome: 'Ship a typed AI resume/job-description matcher with fallback handling and token tracking.',
  },
  'Week 3–5 · Enterprise RAG Architecture': {
    definition: 'Enterprise RAG makes AI trustworthy over private files by pairing exact keyword search (BM25) with meaning search (vectors), reranking, citations, and automated RAGAS checks.',
    workflow: ['Parse Tables & PDFs', 'Hybrid Retrieval', 'Rerank + Cite Pages', 'Score With RAGAS'],
    outcome: 'Deploy a multi-document Q&A engine that proves accuracy mathematically instead of guessing.',
  },
  'Week 6–8 · Agentic AI & Multi-Agent Orchestration': {
    definition: 'Orchestrate collaborating AI agents that research, decide, call external tools, remember state, and pause for human approval before risky actions.',
    workflow: ['Define Agent State', 'Connect Safe Tools', 'Add Loop & Cost Caps', 'Human Approve → Run'],
    outcome: 'Build a live lead-research & email-drafting agent workflow ready to demo remotely.',
  },
  'Week 9–10 · Fine-Tuning & Open-Source Serving': {
    definition: 'Fine-tune compact open-weight models using LoRA/QLoRA on free cloud GPUs so you can lower API bills and run private models via Ollama or vLLM.',
    workflow: ['Build Labeled Set', 'QLoRA Fine-Tune', 'Quantize Weights', 'Serve With vLLM'],
    outcome: 'Publish a clear cost, speed, and accuracy comparison between your tuned model and hosted APIs.',
  },
  'Week 11–12 · LLMOps, Capstone & Career Launch': {
    definition: 'Harden your flagship project with safety filters, PII checks, LangSmith tracing, Docker containers, and present it cleanly on capstone demo day.',
    workflow: ['Add Guardrails', 'Trace in LangSmith', 'Docker Deploy', 'Demo Day & Mocks'],
    outcome: 'Graduate with a polished, live capstone link and sharpened interview storytelling.',
  },
  'Week 1–2 · Agent Foundations, Tool Use & MCP': {
    definition: 'MCP (Model Context Protocol) is like a universal USB plug that connects AI agents cleanly and safely to databases, files, and external APIs with strict permission rules.',
    workflow: ['Define Tool Schema', 'Build MCP Server', 'Scope Read-Only Access', 'Validate Responses'],
    outcome: 'Create a custom safe MCP server exposing structured tools to AI clients.',
  },
  'Week 3–4 · Stateful Orchestration with LangGraph & CrewAI': {
    definition: 'Stateful orchestration means your agent remembers exactly where it is in a multi-step flowchart — supporting branching, parallel work, checkpoints, and pausing for human review.',
    workflow: ['Design Graph State', 'Route Conditional Nodes', 'Coordinate Roles', 'Checkpoint & Resume'],
    outcome: 'Build supervisor and multi-agent CrewAI/LangGraph pipelines with clean recovery paths.',
  },
  'Week 5–6 · Evaluation, Guardrails & Production Deployment': {
    definition: 'Production guardrails stop agents from burning money, looping forever, or leaking data — combined with LangSmith traces and async FastAPI + Docker deployment.',
    workflow: ['Trace Every Hop', 'Enforce Step/Cost Caps', 'Run Adversarial Tests', 'Ship Async API'],
    outcome: 'Deploy a reliable, auditable AI agent service ready for real users.',
  },
  'Module 1 · Advanced Excel & Business Foundations': {
    definition: 'Turn messy manual spreadsheets into repeatable, error-free trackers using modern lookups, dynamic arrays, Pivot Tables, and Power Query ETL.',
    workflow: ['Import Raw Sheets', 'Clean in Power Query', 'Apply Modern Lookups', 'Build KPI Tracker'],
    outcome: 'Automate weekly Excel reporting in minutes instead of hours of copy-paste.',
  },
  'Module 2 · SQL Mastery for Data Analysts': {
    definition: 'SQL (Structured Query Language) is how analysts pull exact answers from company databases — joining tables, grouping totals, and ranking rows accurately.',
    workflow: ['Inspect DB Schema', 'Filter & JOIN Tables', 'Apply CTEs & Windows', 'Validate Totals'],
    outcome: 'Solve practical multi-table SQL interview questions calmly under time pressure.',
  },
  'Module 3 · Power BI & Tableau Dashboards': {
    definition: 'BI (Business Intelligence) tools transform database tables into clickable, interactive dashboards so managers see sales, churn, and margins instantly.',
    workflow: ['Model Star Schema', 'Write DAX KPIs', 'Design Clean Layout', 'Publish & Share'],
    outcome: 'Build executive-ready Power BI and Tableau dashboards worthy of your portfolio.',
  },
  'Module 4 · Python for Analytics & AI Productivity': {
    definition: 'Python automates repetitive cleaning and deeper analysis on datasets too large for Excel — boosted by smart AI prompting for faster debugging.',
    workflow: ['Load CSV in Pandas', 'Run EDA Summaries', 'Plot Trends', 'Present Findings'],
    outcome: 'Deliver an end-to-end analytics capstone combining SQL, BI, and Python insights.',
  },
  'Week 1–2 · Power Query ETL & Data Modeling': {
    definition: 'ETL means Extract, Transform, Load. A star schema organizes one central “fact” table (sales) linked cleanly to lookup “dimension” tables (date, product, customer) so totals never double-count.',
    workflow: ['Connect SQL / CSV', 'Shape With M Code', 'Keep Query Folding', 'Build Star Schema'],
    outcome: 'Build clean, refresh-safe Power BI models that stay fast on large datasets.',
  },
  'Week 3–5 · DAX Mastery & Time Intelligence': {
    definition: 'DAX is Power BI’s smart formula language. Unlike Excel cell formulas, DAX calculates dynamically across whichever filters a user clicks on the dashboard.',
    workflow: ['Understand Context', 'Use CALCULATE / SUMX', 'Add YTD / YoY Logic', 'Verify Edge Cases'],
    outcome: 'Write accurate growth %, rolling averages, rankings, and KPI variance measures.',
  },
  'Week 6–8 · Dashboard UX, Security & Publishing': {
    definition: 'RLS (Row-Level Security) makes one shared dashboard show each manager only their own region or branch data inside Power BI Service.',
    workflow: ['Design Visual Flow', 'Add Drill-Through UX', 'Set Dynamic RLS', 'Schedule Auto Refresh'],
    outcome: 'Publish polished, secure executive cockpits ready to demonstrate in BI interviews.',
  },
  'Week 1–2 · Structured Prompting Foundations': {
    definition: 'Instead of vague one-liners, structured prompting clearly states Role, Context, Task, Examples, and Format so AI replies stay sharp, accurate, and ready to use.',
    workflow: ['Set Role & Context', 'Add Clear Examples', 'Define Exact Format', 'Critique & Refine'],
    outcome: 'Get consistent, high-quality outputs across ChatGPT, Gemini, and Claude on the first try.',
  },
  'Week 3–4 · Role-Based AI Playbooks': {
    definition: 'Playbooks turn repeatable office chores — emails, SOPs, meeting summaries, Excel formulas, and content calendars — into fast guided workflows.',
    workflow: ['Pick Weekly Task', 'Feed Real Notes', 'Run Draft → Edit Loop', 'Format Final Deliverable'],
    outcome: 'Save hours every week across marketing, HR, sales, finance, or operations tasks.',
  },
  'Week 5–6 · Custom Assistants & Verification': {
    definition: 'Custom GPTs/Gems package your instructions and checklists once so you reuse them anytime — paired with fact-checking and privacy rules to avoid fake info or data leaks.',
    workflow: ['Strip Private Data', 'Load SOP Guidelines', 'Test Accuracy Rules', 'Save Reusable Assistant'],
    outcome: 'Finish with a 30+ template personal AI playbook and custom document-grounded assistant.',
  },
  'Week 1–4 · Python, SQL & Exploratory Data Analysis': {
    definition: 'EDA (Exploratory Data Analysis) is inspecting raw data carefully with SQL queries, Pandas tables, and simple charts to uncover trends, gaps, and mistakes before modeling.',
    workflow: ['Query Raw Data', 'Clean With Pandas', 'Check Distributions', 'Spot Real Patterns'],
    outcome: 'Comfortably inspect and summarize unfamiliar datasets from scratch.',
  },
  'Week 5–8 · Statistics, Probability & BI': {
    definition: 'Probability and hypothesis testing help you tell real signal apart from coincidence, while Power BI presents clear executive takeaways.',
    workflow: ['Frame Hypothesis', 'Run A/B Test Math', 'Build BI Dashboard', 'Explain Business ROI'],
    outcome: 'Communicate quantitative conclusions clearly to both engineers and managers.',
  },
  'Week 9–13 · Machine Learning & Model Evaluation': {
    definition: 'Model evaluation tests your trained predictor on unseen data so you know honestly whether it generalizes — and SHAP explains *why* it made each prediction.',
    workflow: ['Split Unseen Test', 'Train Tree Models', 'Tune Thresholds', 'Explain With SHAP'],
    outcome: 'Build credible churn, risk, and forecasting models without overfitting or leakage.',
  },
  'Week 14–16 · Deep Learning, NLP, GenAI & Deployment': {
    definition: 'Combine neural networks, NLP text embeddings, and RAG/LLM APIs with FastAPI deployment so your online portfolio reflects current 2027 hiring needs.',
    workflow: ['Train / Embed Text', 'Add RAG Copilot', 'Wrap in FastAPI', 'Run Mock Interviews'],
    outcome: 'Ship a modern full-stack ML + GenAI capstone and defend design choices live.',
  },
  'Week 1–3 · Core Python & Problem Solving': {
    definition: 'Core Python covers the building blocks of every program: storing data (variables, lists, dicts), making decisions (if/else), repeating work (loops), and reusing logic (functions).',
    workflow: ['Read Problem Plainly', 'Break Into Steps', 'Write Clean Functions', 'Test & Debug Errors'],
    outcome: 'Read and write simple Python scripts calmly without memorizing syntax or fearing errors.',
  },
  'Week 4–6 · Data Libraries (NumPy, Pandas & Plots)': {
    definition: 'Pandas is like a programmable super-Excel inside Python — handling millions of rows cleanly while Matplotlib/Seaborn turn findings into clear charts.',
    workflow: ['Load CSV / Excel', 'Filter & Group Data', 'Merge Multiple Files', 'Plot Clean Charts'],
    outcome: 'Clean real-world spreadsheets automatically and produce neat visual EDA notebooks.',
  },
  'Week 7–8 · APIs, JSON & AI App Basics': {
    definition: 'An API is how two programs talk over the internet. This module teaches how to send a prompt to an AI API safely and turn the JSON reply into a tiny working web endpoint.',
    workflow: ['Load .env API Key', 'Call REST / LLM API', 'Validate With Pydantic', 'Serve via FastAPI'],
    outcome: 'Launch your first typed AI summarizer endpoint and feel ready for Data Science or GenAI.',
  },
  'Week 1–3 · Ingestion, Chunking & Hybrid Retrieval': {
    definition: 'Retrieval quality decides whether RAG works. Splitting docs cleanly (keeping tables intact) and blending keyword (BM25) + meaning (vector) search ensures the right facts show up.',
    workflow: ['Parse PDFs & Tables', 'Chunk + Tag Metadata', 'BM25 + Dense Search', 'Cross-Encode Rerank'],
    outcome: 'Build a hybrid document search engine that beats naive vector-only demos.',
  },
  'Week 4–5 · Evaluation, Citations & Guardrails': {
    definition: 'Evaluation replaces guessing with numbers. Golden Q&A tests and RAGAS score faithfulness and recall so you immediately catch hallucinations or bad updates.',
    workflow: ['Create Golden Q&As', 'Score With RAGAS', 'Enforce Page Citations', 'Block Unsafe Queries'],
    outcome: 'Automate regression checks that verify every chunk, prompt, or model tweak.',
  },
  'Week 6–8 · Fine-Tuning, Serving & LLMOps': {
    definition: 'Balance speed, privacy, and API bills by fine-tuning compact models with QLoRA, caching repeat answers, tracing calls in LangSmith, and deploying cleanly with Docker.',
    workflow: ['Compare Tune vs RAG', 'Run QLoRA / Quantize', 'Add Cache & Tracing', 'Deploy in Docker'],
    outcome: 'Ship a production-hardened, cost-optimized RAG microservice with full observability.',
  },
};
