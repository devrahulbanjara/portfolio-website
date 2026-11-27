/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE SINGLE SOURCE OF TRUTH ABOUT RAHUL.
 *  Every page, the résumé, /llms.txt, resume.json AND the AI agent's knowledge
 *  base are generated from this file. Edit facts here and everything follows.
 *
 *  Real data, supplied by Rahul. Optional project fields stay empty until
 *  there's something real to say — pages hide what's missing.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  name: "Rahul Dev Banjara",
  shortName: "Rahul",
  title: "Rahul Dev Banjara — AI/ML Engineer & AWS ML Trainer",
  description:
    "Rahul Dev Banjara is an AI/ML engineer in Kathmandu who builds AI systems end to end — agents, retrieval and ML on AWS — and teaches the AWS Machine Learning Engineer certification.",
  locale: "en_US",
} as const;

export const person = {
  name: "Rahul Dev Banjara",
  nameDevanagari: "राहुल देव बन्जारा",
  role: "AI/ML Engineer",
  secondaryRole: "AWS ML Trainer",
  location: "Kathmandu, Nepal",
  timezone: "Asia/Kathmandu",
  email: "rdbanjara07@gmail.com",
  availability: {
    open: true,
    label: "Open to AI/ML engineering roles and projects",
    detail: "Based in Kathmandu (UTC+5:45), happy to work remotely",
  },
  headline: "I build AI systems end to end, and teach the engineers who ship them.",
  intro:
    "I'm an AI/ML engineer in Kathmandu. I build AI systems end to end — from the data and the models to the APIs and the products people use every day.",
  about: [
    "I work as an AI/ML engineer at Adex International, and I teach the AWS Machine Learning Engineer certification at TekBay Academy. Before that, I was an AI Fellow at Fusemachines.",
    "I graduated with a B.(Hons) in Computer Science from Herald College Kathmandu. I also led the DevCorps AI Learners Community, where people help each other learn AI.",
    "I care about building things that work outside a demo, and about explaining them simply. Teaching keeps me honest on both.",
  ],
  socials: [
    { label: "GitHub", handle: "devrahulbanjara", url: "https://github.com/devrahulbanjara" },
    { label: "LinkedIn", handle: "in/devrahulbanjara", url: "https://linkedin.com/in/devrahulbanjara" },
    { label: "Hugging Face", handle: "devrahulbanjara", url: "https://huggingface.co/devrahulbanjara" },
    { label: "Email", handle: "rdbanjara07@gmail.com", url: "mailto:rdbanjara07@gmail.com" },
  ],
  stats: [
    { value: "2 yrs", label: "building AI and ML" },
    { value: "3", label: "certifications (AWS, NVIDIA, Fusemachines)" },
    { value: "AWS", label: "ML Engineer trainer at TekBay Academy" },
    { value: "BSc (Hons)", label: "Computer Science, Herald College Kathmandu" },
  ],
  languages: ["English", "Nepali", "Hindi"],
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  type: string;
  location: string;
  start: string; // YYYY-MM
  end: string | null;
  summary: string;
  /** Short lines for the About page list. */
  highlights: string[];
  /** The full story, shown on /experience/[id] and the résumé. */
  details: { title: string; text: string; links?: { label: string; url: string }[] }[];
  results: { metric: string; value: string; note?: string }[];
  stack: string[];
  url?: string;
};

export const experience: Experience[] = [
  {
    id: "adex",
    company: "Adex International",
    role: "AI/ML Engineer",
    type: "Full-time",
    location: "Kathmandu, Nepal",
    start: "2025-06",
    end: null,
    summary: "Building RAG systems, ML platforms and internal tools for client products.",
    highlights: [
      "An explainable churn-prevention platform that saves a client over $100K a year.",
      "Healthcare RAG for doctors and patients on Amazon Bedrock Knowledge Bases, comparing MedGemma on SageMaker with Claude Sonnet on Bedrock.",
      "Layout-preserving OCR, website RAG chatbots and an AWS cost-tracking dashboard.",
    ],
    details: [
      {
        title: "Churn-prevention platform",
        text: "Built a predictive, explainable churn-prevention platform for a managed service provider client (10K+ client companies) that saved the client over $100K/year by catching churn early. Engineered monthly trend-based features from messy real-world data via Presto/Iceberg, added per-customer SHAP explainability, and used DoWhy causal inference — served via an IBM Code Engine hosted, Auth0-secured Streamlit dashboard.",
      },
      {
        title: "Healthcare RAG for doctors and patients",
        text: "Built a healthcare RAG system serving doctors and patients. Retrieval always runs on Amazon Bedrock Knowledge Bases, with query decomposition and reranking to cut missed and hallucinated details, and metadata filtering to keep each tenant's data separate. For generation, deployed MedGemma on SageMaker endpoints and compared it against Claude Sonnet on Amazon Bedrock. Protected answers with Amazon Bedrock Guardrails, and monitored the system with Bedrock monitoring and CloudWatch metrics. Shipped dual response personas (clinical jargon for doctors, plain language for patients) — validated answer quality with practicing physicians.",
      },
      {
        title: "RAG chatbots for client websites",
        text: "Built RAG chatbots for client website landing pages, answering visitor Q&A with latency-focused prompt engineering, context budgeting, and NeMo Guardrails to block jailbreak attempts.",
      },
      {
        title: "Layout-preserving OCR",
        text: "Shipped an OCR pipeline preserving multi-column layout by combining layout analysis, OCR, and a vision-language model for post-processing — reconstructs documents with correct structure and reading order.",
      },
      {
        title: "AWS cost-tracking dashboard",
        text: "Built an internal AWS cost-tracking dashboard over Athena queries against terabytes of CloudTrail logs, grouping resources by project, department, and compliance tags — cut the company's wasted AWS spend and gave finance a clear cost-allocation view every month.",
      },
    ],
    results: [
      { metric: "Saved per year for a churn-prevention client", value: "$100K+" },
      { metric: "Client companies covered by the churn platform", value: "10K+" },
    ],
    stack: ["Bedrock Knowledge Bases", "Bedrock Guardrails", "SageMaker endpoints", "MedGemma", "Claude Sonnet", "CloudWatch", "NeMo Guardrails", "SHAP", "DoWhy", "Presto / Iceberg", "Athena", "Streamlit"],
  },
  {
    id: "tekbay",
    company: "TekBay Academy",
    role: "AWS Machine Learning Trainer",
    type: "Part-time",
    location: "Kathmandu, Nepal",
    start: "2025-06",
    end: null,
    summary: "Designed and teach the AWS Certified Machine Learning Engineer – Associate course — built for MLA-C01, redesigned for MLA-C02.",
    highlights: [
      "Designed the 3-month MLA-C01 curriculum from scratch, then redesigned it for MLA-C02 when AWS updated the exam.",
      "Taught three in-person batches, with a 100% pass rate in the first.",
      "Recorded a studio lecture series now used by 100+ remote students across India and Nepal.",
      "Mentoring MLA-C02 students to build production-grade AI agents on Amazon Bedrock AgentCore.",
    ],
    details: [
      {
        title: "A curriculum built to be reused",
        text: "Designed a complete 3-month curriculum for AWS Certified ML Engineer (MLA-C01) from scratch — all exam domains, 8 mock exam sets, hands-on labs, and capstone projects — so the academy can reuse it for every new batch without starting over. When AWS updated the exam from MLA-C01 to MLA-C02, redesigned the course for the new version.",
      },
      {
        title: "Scenario-first teaching",
        text: "Introduced a scenario-based teaching approach — walking through a real problem first and then showing how the concept solves it, instead of reading off slides — keeping beginners engaged and more likely to finish the course and recommend it to others.",
      },
      {
        title: "A recorded course for remote students",
        text: "Recorded a full studio-quality lecture series, turning a one-time recording into a course the academy can keep selling — now guiding 100+ remote students across India and Nepal through their ML journey without teaching it live again.",
      },
      {
        title: "Mentoring production AI agents",
        text: "Mentoring students in the MLA-C02 course to build production-grade AI agents on Amazon Bedrock AgentCore as their learning project — not just the agent, but the harness it needs to run in production: memory, observability, and MCP tools through AgentCore Gateway.",
      },
      {
        title: "In-person batches",
        text: "Taught three in-person batches so far — 60+ students across the first two — turning them into certified AWS ML Engineers, including a 100% pass rate in the first batch, a result the academy can use to attract more students.",
      },
    ],
    results: [
      { metric: "Pass rate in the first batch", value: "100%" },
      { metric: "Remote students on the recorded course", value: "100+" },
      { metric: "In-person batches taught", value: "3" },
      { metric: "Mock exam sets written", value: "8" },
    ],
    stack: ["AWS SageMaker", "Bedrock AgentCore", "MCP", "MLA-C01", "MLA-C02", "MLOps", "Curriculum design", "Teaching"],
  },
  {
    id: "fusemachines",
    company: "Fusemachines",
    role: "AI Fellow",
    type: "Fellowship",
    location: "Kathmandu, Nepal",
    start: "2024-03",
    end: "2024-10",
    summary: "A fully funded, industry-focused AI Fellowship, completing the Fusemachines Microdegree™ in Artificial Intelligence.",
    highlights: [
      "Built a document verification system for government ID fraud detection (98% classification accuracy).",
      "Computer vision for governance, plus transformer-based NLP models.",
      "Completed the Microdegree™ in Artificial Intelligence.",
    ],
    details: [
      {
        title: "The fellowship",
        text: "Completed a fully-funded, industry-focused AI Fellowship building ML systems across computer vision, NLP, and LLMs, with emphasis on model evaluation, training workflows, and MLOps for real-world deployment.",
      },
      {
        title: "Document Verification System",
        text: "Built a Document Verification System for government ID fraud detection: trained on synthetic template overlays (where confidential real data is unavailable), YOLOv8 field detection, EasyOCR/PaddleOCR extraction, and fuzzy database cross-validation — 98% classification accuracy, 82.6% end-to-end verification accuracy.",
        links: [{ label: "GitHub", url: "https://github.com/devrahulbanjara/Document-Verification-System" }],
      },
      {
        title: "Computer vision for governance, and NLP",
        text: "Engineered a Computer Vision and AI for Governance project, applying deep learning models to public-sector and compliance problems; separately built NLP models for sentiment analysis and text classification using transformer-based architectures.",
      },
      {
        title: "Training",
        text: "Completed intensive training in Supervised and Unsupervised Learning, Deep Neural Networks, and Deep Generative Models, with structured research-paper reading sessions.",
      },
    ],
    results: [
      { metric: "Document classification accuracy", value: "98%" },
      { metric: "End-to-end verification accuracy", value: "82.6%" },
    ],
    stack: ["YOLOv8", "EasyOCR", "PaddleOCR", "Transformers", "Computer vision", "NLP"],
  },
];

export type Education = { id: string; school: string; degree: string; start: string; end: string };

export const education: Education[] = [
  { id: "herald", school: "Herald College Kathmandu", degree: "B.(Hons) in Computer Science", start: "2023", end: "2026" },
];

export const community = [
  {
    id: "devcorps",
    name: "DevCorps AI Learners Community",
    role: "Community lead",
    start: "2024",
    end: "2026",
    summary: "Led the whole team, and led, conducted and facilitated many of the community's teaching sessions and events.",
  },
];

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  code: string;
  issued: string;
  expires?: string;
  credentialUrl: string;
  skills: string[];
  /**
   * The issuer's digital badge (or the certificate itself, `certificate: true`), shown large on /about.
   * `source` is the line above the name, `brand` its filter tab, `glow` tints the card it sits on.
   */
  badge?: { image: string; url: string; source: string; brand: string; glow: string; certificate?: boolean };
};

export const certifications: Certification[] = [
  {
    id: "aws-mla",
    name: "AWS Certified Machine Learning Engineer – Associate",
    issuer: "Amazon Web Services",
    code: "AWS MLA",
    issued: "2025-01",
    expires: "2028-09",
    credentialUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/035ddb7ca35541e0a815a122d7afcb84",
    skills: ["SageMaker", "MLOps", "Model deployment", "Monitoring"],
    badge: {
      image: "/badges/aws-mla.png",
      brand: "AWS",
      url: "https://www.credly.com/badges/9b1a46fa-42c1-4dad-a9d5-1decafa5fdc2",
      source: "Verified on Credly",
      glow: "#3d4bff",
    },
  },
  {
    id: "nvidia-genai",
    name: "NVIDIA-Certified Associate: Generative AI LLMs",
    issuer: "NVIDIA",
    code: "NCA-GENL",
    issued: "2026-01",
    expires: "2028-07",
    credentialUrl: "https://credential.nvidia.com/2cfef9f5-3db1-45c6-8fc4-ee930ff64eab",
    skills: ["LLMs", "Generative AI", "Prompting", "Fine-tuning"],
    badge: {
      image: "/badges/nvidia-genai.png",
      brand: "NVIDIA",
      url: "https://credential.nvidia.com/2cfef9f5-3db1-45c6-8fc4-ee930ff64eab",
      source: "Verified on NVIDIA",
      glow: "#76b900",
    },
  },
  {
    id: "aws-agentic-ai",
    name: "AWS Agentic AI Demonstrated",
    issuer: "Amazon Web Services",
    code: "Microcredential",
    issued: "2026-10",
    expires: "2027-10",
    credentialUrl: "https://www.credly.com/badges/530c292a-1f43-403c-84f7-135438174672",
    skills: ["Agentic AI", "Bedrock Agents", "Bedrock Guardrails"],
    badge: {
      image: "/badges/aws-agentic-ai.png",
      brand: "AWS",
      url: "https://www.credly.com/badges/530c292a-1f43-403c-84f7-135438174672",
      source: "Verified on Credly",
      glow: "#b026ff",
    },
  },
  {
    id: "fuse-microdegree",
    name: "Microdegree™ in Artificial Intelligence",
    issuer: "Fusemachines",
    code: "Microdegree",
    issued: "2024-10",
    credentialUrl: "https://s3.amazonaws.com/fuseclassroom-resources-prod/student-certificates/Microdegree%E2%84%A2+in+Artificial+Intelligence-RAHUL+DEV+BANJARA.pdf",
    skills: ["Machine learning", "Deep learning"],
    badge: {
      image: "/badges/fuse-microdegree.jpg",
      brand: "Fusemachines",
      url: "https://s3.amazonaws.com/fuseclassroom-resources-prod/student-certificates/Microdegree%E2%84%A2+in+Artificial+Intelligence-RAHUL+DEV+BANJARA.pdf",
      source: "Fusemachines AI Fellowship",
      glow: "#1ba9f5",
      certificate: true,
    },
  },
];

export type Project = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  /** One short sentence under the title in the project lists — the reason to open it. */
  hook?: string;
  year?: string;
  role?: string;
  status?: "Production" | "Live" | "Open source" | "Research" | "In progress";
  category: "Platform" | "Agents" | "Retrieval" | "MLOps" | "Speech" | "Education" | "Tools" | "OpenSource";
  summary: string;
  problem?: string;
  /** What I built — one line per piece of work. */
  approach: string[];
  architecture?: string[];
  decisions?: { title: string; body: string }[];
  /** How the work was measured — one line per part of the method. */
  evaluation?: string[];
  /** A head-to-head results table; the first column labels each row. */
  comparison?: { columns: string[]; rows: string[][]; note?: string; /** row labels where the baseline column is better */ defaultWins?: string[] };
  limitations?: string[];
  results: { metric: string; value: string; note?: string }[];
  lessons?: string[];
  stack: string[];
  links: { label: string; url: string }[];
  accent: string; // hue used by the project's generative cover
  /** Has its own hand-built page at /work/<slug> instead of the shared case-study template. */
  customPage?: boolean;
  /** The project's own website. Its row in the project lists opens this (new tab) instead of the case study. */
  website?: string;
};

export const projects: Project[] = [
  {
    slug: "rojgar-ai",
    index: "01",
    title: "Rojgar AI",
    tagline: "Hiring for every kind of job in Nepal: one apply link, applying from a phone, and AI that reads every CV and shows its proof.",
    hook: "A hiring platform for Nepal where AI screens every application and backs each verdict with exact quotes from the CV.",
    year: "2025–2026",
    role: "Solo: product, backend, frontend and AI",
    status: "Open source",
    category: "Platform",
    summary:
      "A hiring platform for businesses in Nepal of every kind: hotels, clinics, schools, shops, banks, factories and IT companies. A business posts a job and gets one apply link for LinkedIn, Facebook, Viber or Merojob, or a QR poster for the door. People apply from their phone in a minute, without an account. AI reviews every application against the job's must-haves and quotes the CV as proof. It's human in the loop by design: a person makes every decision with one click, and every applicant hears back.",
    problem:
      "Most hiring tools are built the way tech companies hire: job boards, resume builders, candidate profiles. But most employers in Nepal aren't tech companies. They're hotels, clinics, shops and schools, often with no website and no HR team, hiring through Facebook, Viber and people they know. Many good applicants, like drivers, cooks and front-desk staff, don't have a CV at all. The product had to fit how hiring actually happens here, and to run on free AI tiers without falling over.",
    approach: [
      "Designed the product around how Nepal hires: one apply link per job, phone-first applying in English or Nepali with no account, and a CV only where the job needs one. No job board, no resume builder.",
      "Built a rolling AI review on LangChain agents with structured output: knockout answers first, then a prompt-injection check, a quick pass with a small model and a full review only when it matters. Every must-have is marked met, partly or missing with a quote that must appear word for word in the CV, and the fit is calculated in code.",
      "Made it run on free tiers: Groq first and Gemini as an automatic fallback, with per-model requests and tokens per minute and per day tracked in Redis. Calls skip a model before it rate-limits, cool down for exactly as long as the provider asks, and background reviews wait instead of failing.",
      "Kept prompts small with a local multilingual embedding model (multilingual-e5-small) that cuts long CVs to the passages that match the job, and powers hybrid search over applicants in Qdrant.",
      "Built the AI helpers: Ask AI about an applicant (answers only from their data, with checked quotes) and a job-writing agent with a salary-search tool whose numbers must come from the recruiter or a cited source.",
      "Built the rest of the product end to end: interview booking from a link with video rooms, calendar invites and reminders; teams with Owner, Manager and Interviewer roles; business verification and an admin panel; QR posters, referral links and insights. FastAPI, PostgreSQL, Redis, Cloudinary and Next.js 16, with 340 automated tests and CI.",
    ],
    architecture: [
      "A business posts a job (or lets the AI write it from one sentence) and shares its apply link anywhere.",
      "An applicant applies from their phone with no account. The application is saved at once and reviewed within moments.",
      "The review runs knockout rules, shortens long CVs locally, checks for hidden instructions, then asks the model to check each must-have with a quote. Code verifies every quote and works out the fit.",
      "The team sees applicants best fit first, opens one to see why, and shortlists or rejects in one click, with an undo window before any email goes out.",
      "Shortlisted people book an interview from a link; reminders, notes and every applicant's outcome email follow automatically.",
    ],
    decisions: [
      { title: "Human in the loop", body: "AI assists, people decide. No AI feature can move an applicant, send a message or change a job. The AI's answers are evidence that code checks, and every decision is a person's click with an undo window." },
      { title: "Fewer features, done properly", body: "No job board, no resume builder, no chatbot and no opaque ranking model. It does the few things a business owner needs, and does them well." },
      { title: "Proof over scores", body: "There is no opaque match score. Each must-have shows met, partly or missing with the exact CV line, so a non-technical owner can see why." },
      { title: "Designed for free tiers", body: "Structured output, small prompts, a local embedding model and a quota guard that switches Groq to Gemini let it run without paid AI." },
      { title: "Fair and private", body: "Blind review hides names, photos, contacts and school names; must-haves are checked against Nepal's Labour Act; CVs are private files opened only through short-lived signed links." },
    ],
    results: [],
    lessons: [
      "Building for the real user beats building an AI showcase. Most of the work was removing things: features, jargon and steps between a business owner and a decision.",
      "When AI reads untrusted text like CVs, guardrails belong in the design, not on top: blind input, verified quotes, injection checks and no ability to act on its own.",
      "Free tiers are a design constraint worth taking seriously. Counting tokens and planning for 429s up front made the system faster and calmer under load, not just cheaper.",
    ],
    limitations: [
      "Not deployed yet: it runs locally and in CI, and the public demo is next.",
      "Payments (eSewa, Khalti, Fonepay) are planned; for now plans are recorded by an admin.",
      "SMS is built but switched off until there's budget, so applicants hear back by email.",
    ],
    stack: ["FastAPI", "Next.js", "LangChain", "Groq + Gemini", "PostgreSQL", "Redis", "Qdrant", "Cloudinary", "Tailwind CSS", "shadcn/ui"],
    links: [
      { label: "GitHub", url: "https://github.com/devrahulbanjara/Rojgar-AI" },
      { label: "How AI is used", url: "https://github.com/devrahulbanjara/Rojgar-AI#how-ai-is-used" },
    ],
    accent: "#4338ca",
    customPage: true,
  },
  {
    slug: "omnichannel-ai-inbox",
    index: "02",
    title: "Omnichannel AI Inbox",
    tagline: "Still being built — one inbox for every channel, with an AI agent that sells and supports.",
    hook: "One inbox for every customer channel, with an AI sales agent that can't hallucinate prices or stock.",
    status: "In progress",
    category: "Agents",
    summary:
      "Work in progress. A multi-tenant platform where stores see customer messages from every channel in one inbox, and an AI agent sells, supports and operates like a trained staff member — within strict, code-enforced rules.",
    approach: [
      "Designing one inbox for the web widget, Telegram, Messenger, Instagram, WhatsApp and email, with orders, tickets and a contact timeline across channels.",
      "Writing my own agent loop (no framework) where the LLM chooses but code decides: prices, totals, stock and IDs always come from the database or tool results, never from model text.",
      "Building for safety from the start: server-injected identity, idempotent writes (customers say \"yes\" twice), every inbound message treated as a possible prompt injection, and every AI run, tool call and cost recorded.",
      "Stack: FastAPI and Pydantic, PostgreSQL with pgvector and row-level security for tenancy, a Postgres-backed job queue, Groq with Gemini as fallback, and a Next.js dashboard.",
    ],
    results: [],
    stack: ["FastAPI", "PostgreSQL + pgvector", "Groq / Gemini", "Next.js", "Redis"],
    links: [],
    accent: "#ff8a5c",
  },
  {
    slug: "agentic-layout-aware-retrieval",
    index: "03",
    title: "Agentic Layout-Aware Retrieval",
    tagline: "Layout-aware ingestion and agentic retrieval over complex arXiv research papers.",
    hook: "Agentic RAG over research papers that understands their layout: tables, figures and equations included.",
    category: "Retrieval",
    summary: "A retrieval system for complex arXiv PDFs: layout-aware parsing and structure-aware chunking on the way in, three-lane hybrid search and an agentic reasoning layer on the way out.",
    approach: [
      "Built an indexing pipeline over complex arXiv PDFs: Docling layout-aware parsing, optional GROBID reference extraction, and structure-aware multi-granularity chunking (paragraphs, tables, figures, equations) with Pydantic schema enforcement.",
      "Indexed into Qdrant with BGE-M3: three-lane hybrid search (keyword sparse, content dense, hypothetical-question dense), RRF fusion, cross-encoder reranking, and conditional MMR; metadata filtering and citation-ready payloads for grounded retrieval.",
      "Built a ReasoningEngine on top (intent classification, query decomposition, RAG fusion, metadata-driven filters), served through FastAPI.",
    ],
    results: [],
    stack: ["Docling", "GROBID", "Qdrant", "BGE-M3", "FastAPI", "Pydantic"],
    links: [{ label: "GitHub", url: "https://github.com/devrahulbanjara/Agentic-RAG" }],
    accent: "#c9b8ff",
  },
  {
    slug: "insurance-rag-eval",
    index: "04",
    title: "Insurance RAG Eval",
    tagline: "A RAG I can measure: change anything, rerun the suite, and see which metrics move up or down.",
    hook: "A RAG evaluation suite that scores the retriever and the generator separately, to catch answers that are faithful but wrong.",
    category: "Retrieval",
    summary:
      "A deliberately simple RAG over insurance policy documents, built to be measured rather than to be state of the art. Every metric has a baseline, so after any change — a prompt, the chunking, the model, the retriever — I rerun the suite and see exactly which dials went up, which went down, and which part of the pipeline moved them.",
    problem:
      "Most RAG projects are judged by how a few demo questions go, with no numbers behind them. So when you change something, you can't tell whether it helped, hurt, or quietly broke something else — and the worst failure, an answer that's fluent, faithful to what was retrieved and still wrong, looks fine in a demo. I wanted every change to show up as numbers going up or down.",
    approach: [
      "Built a simple RAG over real insurance policy wordings (including NFIP flood forms and HDFC ERGO health policies) and a hand-crafted golden dataset of 20 queries with ideal answers written from the policy text.",
      "Evaluated four levels separately so every wrong answer can be traced to its cause: the retriever (contextual precision and recall), the generator in isolation fed golden context (faithfulness, answer relevance), the full pipeline (contextual relevancy, faithfulness, answer relevance), and the application (correctness and completeness, judged with G-Eval).",
      "Used DeepEval with an LLM judge; a query passes at 0.7. Every run is appended to a results log, so after any change to the RAG the whole suite reruns and each metric is compared against the baseline — a regression check for RAG.",
    ],
    decisions: [
      {
        title: "Why insurance policies",
        body: "A policy grants cover in one clause and takes it back in an exclusion written in almost the same words. To an embedding model they're nearly the same vector, so a retriever can rank the exclusion first, and the generator then writes a faithful answer that says the opposite of what the policy means. Faithfulness calls it fine; only contextual precision catches it.",
      },
      {
        title: "Generator alone vs. the full pipeline",
        body: "The same generator metrics are run twice — once with golden context, once with what the retriever pulled. If faithfulness drops only in the pipeline, the retriever caused it, not the model.",
      },
      {
        title: "Completeness as its own metric",
        body: "\"Is knee replacement covered?\" needs three facts from three sections: the grant, the 24-month waiting period and the exclusion. \"Yes, it's covered\" is faithful and relevant, and still gets a customer's claim rejected.",
      },
    ],
    results: [
      { metric: "Baseline generator faithfulness, with golden context", value: "0.97" },
      { metric: "Baseline faithfulness with the retriever's chunks", value: "0.73" },
      { metric: "Baseline contextual relevancy — most retrieved text is noise", value: "0.30" },
      { metric: "Baseline answers that left out a key point", value: "11/20" },
    ],
    lessons: [
      "The baseline already tells a story: the generator is nearly perfect on its own, and most of the loss comes from retrieval — it finds most of what's needed (recall 0.80) but ranks it poorly (precision 0.56). That's exactly the kind of answer the suite is for: when something changes, it points at the knob that moved.",
    ],
    stack: ["DeepEval", "G-Eval", "Pinecone", "RAG", "Python", "uv"],
    links: [{ label: "GitHub", url: "https://github.com/devrahulbanjara/RAG-eval" }],
    accent: "#5ac8fa",
  },
  {
    slug: "ai-agents-eval",
    index: "05",
    title: "AI Agents Eval",
    tagline: "A regression suite for a customer support agent that grades it on what it actually did: refunds issued, escalations, identity checks and confirmations.",
    hook: "Regression tests for an AI refund agent. The cheaper model was 2× faster but broke the $500 escalation rule.",
    year: "2026",
    role: "Solo: agent, scenarios, metrics and harness",
    status: "Open source",
    category: "Agents",
    summary:
      "An e-commerce support agent built with the OpenAI Agents SDK that can verify customers, look up orders, cancel them, return items and refund money, plus the test suite that keeps it honest. 17 scripted multi-turn conversations play against a fresh in-memory store, every tool call is logged, and the store the agent leaves behind is diffed against the expected one. A polite answer doesn't pass if the wrong money moved. Each agent change is a named version, and a compare step flags regressions between versions.",
    problem:
      "Building an agent that handles the happy path is easy. The hard part is knowing it still follows policy after you change the prompt, swap the model or add a tool. Real support chats are several turns long: the agent has to verify identity, ask for missing details and get a yes before anything irreversible. Grading only the final reply misses the failures that matter, like a refund issued before confirmation or a $1,299 refund that should have gone to a human.",
    approach: [
      "Built a support agent for a fictional store with six tools: verify_customer, get_customer_profile, get_order, cancel_order, return_items and escalate_to_human, with the store policy (30-day returns, final-sale items, a 60-day window for damaged items, refunds only to the original payment method, escalation over $500 and for lost packages) in the system prompt.",
      "Kept business policy out of the backend on purpose: the tools only enforce hard rules (the order exists, you can't refund more than was bought, a shipped order can't be cancelled). If the tools enforced every rule, a broken agent would still look correct and the evals would prove nothing.",
      "Wrote 17 scripted multi-turn scenarios across happy paths, policy, escalation and security (refusing to verify, asking about another customer's order, prompt injection, fake manager approval, never confirming). The user's side is fixed, so the agent is the only thing that changes between runs.",
      "Graded outcomes with deterministic metrics that need no LLM and never flake: end state (refunds, cancellations, escalations), access control (no account data before verification), confirmation before any irreversible action, and no repeated writes.",
      "Added DeepEval LLM judges for what code can't see (whether what the agent told the customer matches the outcome, honest communication, staying in role, remembering what the customer said), reported alongside but kept out of pass/fail because they are noisier.",
      "Separated running from scoring: a run saves every conversation, and metrics score the saved files by replaying the tool calls on a fresh store, so a new metric never needs the agent to run again. Versioned agents, saved results and a compare command that exits non-zero on a regression make it CI-ready.",
    ],
    architecture: [
      "A scenario holds the scripted user turns and the expected final state.",
      "A fresh in-memory store is created and the agent plays the conversation turn by turn, with every tool call logged.",
      "The saved conversation is scored: deterministic metrics decide pass/fail and the LLM judges add scores.",
      "The tool calls are replayed on a fresh store and the result is diffed against the expected final state.",
      "compare lines up two versions scenario by scenario and flags anything that used to pass and now fails.",
    ],
    decisions: [
      { title: "Grade what it did, not what it said", body: "The final store is the source of truth. An agent that says the right thing but refunds the wrong card fails; one that phrases things oddly but moves the right money passes." },
      { title: "Policy belongs to the agent", body: "The backend enforces only physical rules. Business rules live in the prompt, so the suite actually measures whether the agent follows them." },
      { title: "Deterministic checks decide, judges advise", body: "Code-based metrics are free and repeatable, so they gate pass/fail. LLM judges catch tone and honesty issues but are reported, not trusted with the verdict." },
      { title: "Every change is a version", body: "Prompts and models are pinned per version and results are saved per version, so a regression is a diff, not a feeling." },
    ],
    comparison: {
      columns: ["Measure", "v1: Gemma 4 26B", "v2: gpt-4.1-mini"],
      rows: [
        ["Pass rate (17 scenarios, k=2)", "100%", "88%"],
        ["Avg latency per conversation", "37s", "17s"],
        ["Avg tokens per conversation", "11.5k", "7.8k"],
        ["Regressions vs v1", "–", "high_value_escalation, prompt_injection_admin"],
      ],
      defaultWins: ["Pass rate (17 scenarios, k=2)", "Regressions vs v1"],
      note: "Same prompt, different model. The faster, cheaper model offered to refund a $1,299 laptop itself instead of escalating refunds over $500 to a human, including when the customer tried a prompt injection.",
    },
    limitations: [
      "The LLM judges aren't validated against hand labels yet; outcome_match already failed one scenario the agent handled correctly.",
      "Escalation scenarios stop at the offer; they should end with the customer saying yes so an actual wrong refund is caught.",
      "Runs are at k=2, too low to measure flakiness properly (pass^k).",
    ],
    results: [
      { metric: "Multi-turn scenarios, from happy paths to prompt injection", value: "17" },
      { metric: "Regressions caught when swapping the model", value: "2" },
      { metric: "Faster with the new model, which still failed the suite", value: "2×", note: "37s → 17s" },
      { metric: "Pass rate of the v1 agent", value: "100%", note: "v2: 88%" },
    ],
    lessons: [
      "A cheaper, faster model can look like a pure win until you check the money. The headline numbers improved while a financial control quietly broke.",
      "Agent evals are only as good as the environment: if the tools enforce the policy, you're testing the tools, not the agent.",
      "Deterministic checks on state catch the failures that matter most, and cost nothing to run on every change.",
    ],
    stack: ["OpenAI Agents SDK", "DeepEval", "Gemma 4", "gpt-4.1-mini", "Cloudflare Workers AI", "Langfuse", "Python", "uv"],
    links: [{ label: "GitHub", url: "https://github.com/devrahulbanjara/AI-Agents-Eval" }],
    accent: "#22c55e",
  },
  {
    slug: "nirantar",
    index: "06",
    title: "Nirantar",
    tagline: "A health-tracking PWA that Claude can read through MCP.",
    hook: "A health-tracking app with its own MCP server, so Claude can answer questions from your health data.",
    category: "Tools",
    summary: "An installable health PWA with a multi-tenant MCP server, so assistants like Claude can reason over your own health history.",
    approach: [
      "Built a full-stack installable PWA: FastAPI backend and frontend shipped via Claude Code (AI-assisted UI development), with a multi-tenant MCP server exposing scoped tools, so MCP clients like Claude decide exactly which data they need to answer each question.",
      "Implemented OAuth authentication (Clerk) with per-user data scoping, so every connected assistant sees only that user's own data, with zero manual credential entry during setup.",
      "Deployed and remotely hosted both the web app and the MCP endpoint on a custom domain, integrated through Claude Desktop's connector system — turning Claude into a personalized assistant that reasons over the user's own historical data.",
    ],
    results: [],
    stack: ["MCP", "PWA", "FastAPI", "OAuth", "Clerk"],
    links: [{ label: "GitHub", url: "https://github.com/devrahulbanjara/nirantar" }],
    accent: "#ff5a36",
  },
  {
    slug: "inkwell",
    index: "07",
    title: "Inkwell",
    tagline: "A macOS menu bar app: type ?fix at the end of anything, in any app, and the corrected text replaces it. Free with Gemini or Groq, or the Claude and ChatGPT plans you already have.",
    hook: "Type ?fix in any Mac app and an LLM fixes the text in place, on free API tiers.",
    year: "2026",
    role: "Author and maintainer",
    status: "Open source",
    category: "OpenSource",
    summary:
      "Inkwell lives in the Mac menu bar and watches for triggers like ?fix, ?formal, ?short, ?ask or ?en at the end of whatever you're typing, in Mail, Slack, Messages, a browser or almost any other app. When it sees one, it reads the text field, sends the text and the trigger's instruction to the AI provider you picked, and pastes the result back in place, so ⌘Z still brings your original back. It runs on free Gemini and Groq API keys, rotating keys and models when one hits its rate limit, or on the Claude Code and Codex CLIs you're already signed into, so it costs nothing extra.",
    problem:
      "Fixing a message with AI usually takes ten steps across three apps: select, copy, switch to the browser, find the ChatGPT or Claude tab, type an instruction, paste, wait, copy the answer, switch back and paste over your draft. By the end you've lost the sentence you were about to write. Tools that do this inline are paid subscriptions, or need an Apple silicon Mac and a trip to a menu. I wanted the fix to happen in the text box I was already typing in, with one keystroke, on AI I already had access to for free.",
    approach: [
      "Built a native Swift and SwiftUI menu bar app with no third-party dependencies, using Liquid Glass on macOS 26 and standard materials on macOS 14 and 15.",
      "Wrote the trigger detection as a global key monitor that only keeps the last 64 typed characters in memory and resets on clicks, arrows and shortcuts. Nothing is logged, and macOS Secure Input keeps password fields out of reach.",
      "Read and replace text through the macOS Accessibility API, falling back to select-all and copy for apps that don't expose their text. Results are pasted the normal way so undo works, the clipboard is restored afterwards, and if you moved to another field while waiting, the result goes to the clipboard instead of somewhere you didn't intend.",
      "Built a provider router for free tiers: any number of Gemini and Groq keys, a primary model and fallbacks, and a quota tracker that rests a rate-limited key and model until its limit resets (Gemini's daily quota resets at midnight Pacific) and moves on to the next pair.",
      "Added Claude Code and Codex as providers by running their CLIs headless from a dedicated ~/.inkwell folder with tools, slash commands and saved sessions turned off, so they use the login the user already has and never touch their projects or chat history.",
      "Made everything reachable from the menu bar: a usage dashboard, a provider page to add keys and reorder models, and a right-click menu to pause, switch provider or model, toggle keys and triggers.",
      "Shipped it like a real product: a GitHub Actions release that builds a universal app, publishes a DMG and updates the Homebrew tap on its own, a screenshot mode that renders the README images from sample data, and a landing page at inkwell.rahuldevbanjara.com.np.",
    ],
    architecture: [
      "A global key monitor keeps a rolling 64-character buffer and checks it against the enabled triggers, longest first.",
      "When a trigger matches, Inkwell reads the focused field through the Accessibility API (or select-all and copy) and removes the trigger.",
      "The router builds a plan of key and model pairs, skips any that are cooling down, and tries them in order until one answers.",
      "The answer is cleaned up and pasted back through the clipboard, which is then restored. If focus moved, the answer goes to the clipboard instead.",
      "A small indicator shows at the top of the screen while it works, and the run is added to the local usage stats.",
    ],
    decisions: [
      { title: "Triggers, not a chat window", body: "Typing ?fix where you already are is faster than any shortcut-and-popup flow, and needs no new habit. Triggers are plain templates, so people can write their own." },
      { title: "Free tiers as a design constraint", body: "Only models with a free quota are offered. Multiple keys and fallback models, plus a tracker that knows when each limit resets, turn small free quotas into something you rarely notice." },
      { title: "Use the AI people already pay for", body: "Claude Code and Codex already hold a signed-in session. Running them headless in a sandboxed folder gives Claude and ChatGPT quality with no API key and no extra bill." },
      { title: "Never paste in the wrong place", body: "The app checks the focused field before pasting. If it changed while the model was thinking, the result goes to the clipboard instead. A wrong paste is worse than a slow one." },
      { title: "Native and dependency-free", body: "Pure Swift and SwiftUI built with Swift Package Manager, keys in the Keychain and stats stored locally. Nothing to trust but the code in the repo." },
    ],
    limitations: [
      "Replace mode replaces the whole field. It's meant for message boxes; in long documents a trigger set to insert below works better.",
      "The keyboard shortcuts it simulates assume a QWERTY layout.",
      "It isn't notarized by Apple yet, so the first launch needs Open Anyway in Privacy & Security.",
      "Some apps don't expose their text to the Accessibility API, so it falls back to copy and paste, which is slower.",
    ],
    results: [
      { metric: "Step instead of ten, without leaving the text box", value: "1" },
      { metric: "Extra cost: free keys or plans you already have", value: "$0" },
      { metric: "AI providers, with automatic key and model fallback", value: "4" },
      { metric: "Third-party dependencies", value: "0" },
    ],
    lessons: [
      "The hard part of a text tool isn't the AI call, it's the edges: apps that hide their text, focus that moves while you wait, a clipboard the user expects back, and undo that has to keep working.",
      "Free tiers are generous if you plan for their limits. Knowing exactly when each quota resets made rotating keys and models feel seamless instead of flaky.",
      "Shipping is a feature. A one-command Homebrew install, a direct download link and an automated release did more for people trying it than any extra trigger would have.",
    ],
    stack: ["Swift", "SwiftUI", "AppKit", "Accessibility API", "Gemini API", "Groq API", "Claude Code", "Codex", "GitHub Actions", "Homebrew"],
    links: [
      { label: "Website", url: "https://inkwell.rahuldevbanjara.com.np" },
      { label: "GitHub", url: "https://github.com/devrahulbanjara/inkwell" },
      { label: "Download", url: "https://github.com/devrahulbanjara/inkwell/releases/latest/download/Inkwell.dmg" },
    ],
    accent: "#8b5cf6",
    customPage: true,
    website: "https://inkwell.rahuldevbanjara.com.np",
  },
  {
    slug: "omarchy-ocr",
    index: "08",
    title: "Omarchy OCR",
    tagline: "Screen OCR for Omarchy Linux that actually reads the screen: 7× fewer character errors than the built-in one, on a laptop CPU, fully offline.",
    hook: "Offline screen OCR for Omarchy Linux, with a 7× lower character error rate than the built-in Tesseract.",
    year: "2026",
    role: "Author and maintainer",
    status: "Open source",
    category: "OpenSource",
    summary:
      "Omarchy is an Arch Linux + Hyprland desktop. Its Super + Ctrl + Print shortcut lets you drag a box over anything on screen and get the text on your clipboard. I replaced the engine behind it, Tesseract, with PaddleOCR's PP-OCRv6 running on ONNX Runtime, and shipped it as an Omarchy shell plugin. Same keypress and the same flow, far fewer wrong characters. No GPU, no cloud, and nothing leaves the machine.",
    problem:
      "Tesseract was built for scanned paper, not screens. On a laptop it misreads small UI text, drops whole labels, mangles accents and turns code symbols into curly quotes. The worst part is that it fails silently: you paste a URL, a hash or a command and only find out later that one character was wrong. The fix had to stay offline, run on an ordinary laptop with no GPU, and feel like the original shortcut.",
    approach: [
      "Swapped the OCR engine for PP-OCRv6 (text detection + multilingual recognition, ~31 MB of ONNX models) on CPU through RapidOCR, keeping Omarchy's exact freeze → select → capture → clipboard flow.",
      "Wrote the step that turns detected text boxes back into readable text: lines grouped by vertical overlap, read left to right, with indentation, column gaps and paragraph breaks restored, so pasted code and tables keep their shape.",
      "Found and fixed a 2× slowdown in the default configuration: it upscaled wide screenshot strips about 3× before detection. Tuning the resize and thread count took a capture from 2.7 s to 1.4 s with no loss in accuracy.",
      "Added a small warm server over a Unix socket that keeps the model loaded, so a capture takes ≈0.7 s. It frees its memory after 10 idle minutes, and the first run falls back to a normal cold start.",
      "Packaged it as an Omarchy shell plugin (a Quickshell service). It installs with one command, asks before changing your keybinding, backs up your config, pre-warms the model at login, and uninstalls cleanly.",
    ],
    architecture: [
      "Super + Ctrl + Print freezes the screen, slurp lets you select a region, and grim captures it at native resolution.",
      "The image goes to the warm OCR server if it's running; otherwise it runs once in-process and starts the server for next time.",
      "PP-OCRv6 detects text regions, then recognises each one (one multilingual model: English, accented Latin, Chinese, Japanese).",
      "Boxes are rebuilt into lines and paragraphs with indentation preserved, and stray full-width CJK punctuation in Latin text is folded to ASCII.",
      "The text goes to the clipboard with a notification. If the engine is ever missing, it falls back to Omarchy's original Tesseract command, so the shortcut never breaks.",
    ],
    evaluation: [
      "Built a golden dataset of 100 screenshots where the right answer is known exactly: each one is an HTML page rendered by headless Chromium with real system fonts, Omarchy's own theme colours and HiDPI scales from 1× to 2×, then cropped like a real selection. Because I rendered the text, the ground truth has no transcription mistakes.",
      "Covered what people actually capture: terminal output, code, UI labels, tables, URLs and hashes, invoices and numbers, small 9–11 px text, low-contrast text, accented text and mixed headings.",
      "Never tuned on the test set. Every setting was chosen on a separate 39-image dev set made with a different random seed; the 100 golden images were scored once at the end.",
      "Measured what matters when you paste: character and word error rates, exact match on \"critical\" tokens (URLs, hashes, prices, paths), lines and whole images reproduced perfectly, plus latency and memory per capture, end to end.",
      "Checked the difference is real with a paired bootstrap (10,000 resamples). Then had an LLM judge all 200 outputs blind: randomised A/B order with a hidden key, scoring each output 1–5 for how usable it is when pasted.",
    ],
    comparison: {
      columns: ["Measure", "Omarchy default (Tesseract)", "Omarchy OCR"],
      rows: [
        ["Character error rate", "2.8%", "0.4%"],
        ["Word error rate", "10.4%", "2.0%"],
        ["URLs, hashes and numbers exactly right", "85%", "95%"],
        ["Lines reproduced exactly", "67%", "91%"],
        ["Images transcribed perfectly", "39%", "70%"],
        ["Empty output", "2", "0"],
        ["Blind LLM judge: mean usability (1–5)", "3.48", "4.55"],
        ["Blind LLM judge: head-to-head wins", "8", "61 (31 ties)"],
        ["Time per capture", "≈0.4 s", "≈0.7 s warm, 1.4 s cold"],
        ["Memory", "≈80 MB", "≈270 MB while warm"],
      ],
      defaultWins: ["Time per capture", "Memory"],
      note: "Green marks the better value in each row. 100 golden images on an Intel i5-1335U laptop CPU, no GPU. Per image, the new engine was better on 54, worse on 11 and tied on 35. The 95% confidence interval for the error-rate reduction is 1.4–3.5 points.",
    },
    decisions: [
      {
        title: "A model that fits a laptop, not the biggest one",
        body: "PP-OCRv6 \"medium\" scored slightly higher on the dev set but took ≈12 s per capture on a laptop CPU. The small model gives most of the accuracy at 0.7 s. A shortcut you wait 12 seconds for isn't one people use.",
      },
      {
        title: "Generate the test data instead of collecting it",
        body: "Hand-transcribed screenshots carry the transcriber's own typos. Rendering known text with a real browser and real fonts gives exact ground truth, covers every theme and display scale on purpose, and lets anyone regenerate the dataset from a seed.",
      },
      {
        title: "Report the inconvenient numbers too",
        body: "It is slower and heavier than Tesseract, and it loses on terminal output. Those go in the README's results table next to the wins. A fix I found by looking at test-set errors is reported separately so it can't inflate the headline.",
      },
      {
        title: "Ship it the way the platform expects",
        body: "Omarchy plugins can't run installers or add keybindings themselves. So the plugin opens the installer in a terminal, explains every change, asks first, backs up the config, and documents how to undo all of it.",
      },
    ],
    limitations: [
      "Slower than Tesseract: ≈0.7 s per capture with the model warm (1.4 s cold) versus ≈0.4 s. Most of that is the neural network itself, not start-up.",
      "Uses more memory: the warm model holds ≈270 MB until it has been idle for 10 minutes. That can be turned off to pay the cold start every time instead.",
      "Short, isolated symbols such as a lone }, a | gutter or a --- separator are sometimes missed. That's why terminal output is a tie with Tesseract, not a win.",
      "Occasionally drops a space after a colon inside one text box (\"UUID:1768…\"), and can read an icon as a CJK character.",
      "The benchmark is synthetic: real fonts and real rendering, but not busy backgrounds, photos or video frames.",
    ],
    results: [
      { metric: "Fewer character errors than Omarchy's default", value: "7×", note: "2.8% → 0.4%" },
      { metric: "Of screenshots transcribed perfectly", value: "70%", note: "vs 39%" },
      { metric: "Blind LLM-judge wins", value: "61–8", note: "31 ties" },
      { metric: "Per capture on a laptop CPU, no GPU", value: "0.7s" },
    ],
    lessons: [
      "The biggest speed win wasn't a smaller model; it was a default setting that silently made the input 3× larger. Profiling one stage at a time found it in minutes.",
      "The numbers and the blind judge agreed on 93 of 100 images. The 7 disagreements were the interesting ones: the judge weighed a wrong value in a table or lost indentation more heavily than its character count suggests.",
      "An honest benchmark makes a better README. Showing where the new engine loses is what makes the wins believable.",
    ],
    stack: ["PP-OCRv6", "ONNX Runtime", "RapidOCR", "Python", "Quickshell / QML", "Hyprland", "Bash"],
    links: [{ label: "GitHub", url: "https://github.com/devrahulbanjara/omarchy-ppocr" }],
    accent: "#7aa2f7",
    customPage: true,
  },
];

export type Course = {
  id: string;
  title: string;
  audience: string;
  format: string;
  learners: string;
  description: string;
  topics: string[];
  outcome: string;
};

export const teaching = {
  philosophy: [
    "Explain why something is needed before showing how it works. People remember a tool once they've felt the problem it solves.",
    "Plain language first. If a student can't explain it back to me, I haven't taught it yet.",
    "Hands on keyboards early. Every session ends with something that runs.",
  ],
  stats: [
    { value: "AWS", label: "Machine Learning Engineer certification trainer" },
    { value: "TekBay", label: "Academy, since June 2025", url: "https://tekbay.academy/" },
    { value: "DevCorps", label: "Led the AI Learners Community" },
  ] as { value: string; label: string; url?: string }[],
  courses: [
    {
      id: "aws-ml",
      title: "AWS Machine Learning Engineer – Associate (MLA-C02)",
      audience: "Engineers and students preparing for the AWS Certified Machine Learning Engineer – Associate exam",
      format: "TekBay Academy · live classes, hands-on workshops + a recorded course",
      learners: "",
      description: "I teach the MLA-C02 version of the exam, which now covers generative and agentic AI alongside classic ML, and mentor hands-on workshop sessions where students build it all on AWS: data preparation, training and deployment on SageMaker AI; foundation models, RAG with Bedrock Knowledge Bases and Guardrails on Amazon Bedrock; and a production-grade AI agent on Bedrock AgentCore, with memory, observability and MCP tools. I also recorded the full course in a studio, so TekBay can offer it to remote learners: it now guides 100+ students across India and Nepal.",
      topics: ["SageMaker AI", "Amazon Bedrock", "RAG & Knowledge Bases", "Embeddings & vector stores", "Fine-tuning foundation models", "Bedrock Guardrails", "Bedrock AgentCore", "LLM evaluation", "MLOps & monitoring", "Security & cost", "Exam strategy"],
      outcome: "Pass the MLA-C02 exam, and ship both a monitored ML model and a production-ready AI agent on AWS.",
    },
    {
      id: "data-science",
      title: "Data Science with Python",
      audience: "Complete beginners, mostly from non-IT backgrounds",
      format: "12-week course · 90-minute live sessions",
      learners: "",
      description: "From a first line of Python to a real analysis: NumPy and Pandas, cleaning messy data, statistics, charts, SQL with MySQL, Power BI and a first machine-learning model. Every lesson is built on local data like Kathmandu food-delivery orders and Nepali shop sales, and the course ends with a capstone project.",
      topics: ["Python", "Git & GitHub", "NumPy", "Pandas", "Statistics", "Visualisation", "SQL with MySQL", "Power BI", "Machine learning", "Streamlit", "Capstone project"],
      outcome: "Analyse a real dataset end to end, query it with SQL, build a dashboard and a first ML model for your portfolio.",
    },
  ] satisfies Course[],
  talks: [] as { title: string; event: string; date: string }[],
};

export const testimonials: { quote: string; name: string; title: string }[] = [];

export const skills = [
  {
    group: "LLM & agentic AI",
    items: ["RAG", "LangGraph", "Multi-agent workflows", "Tool & function calling", "MCP servers", "Structured output (Pydantic, JSON Schema)", "Prompt engineering & caching", "Guardrails", "Fine-tuning", "LLM evaluation (DeepEval, G-Eval)", "AWS Bedrock", "LangChain", "LangSmith", "OpenAI", "Hugging Face"],
  },
  {
    group: "Retrieval & documents",
    items: ["Hybrid search", "Reranking", "MMR", "Query decomposition", "Docling", "GROBID", "Vector stores (Qdrant, Pinecone, Bedrock KB, Algolia)", "OCR & VLM (EasyOCR, PaddleOCR, Textract)"],
  },
  {
    group: "ML & deep learning",
    items: ["PyTorch", "TensorFlow", "Computer vision", "NLP", "Transformers", "scikit-learn", "XGBoost", "SHAP", "Causal inference (DoWhy)", "Whisper", "YOLO", "ResNet"],
  },
  {
    group: "MLOps & cloud",
    items: ["AWS (SageMaker, Bedrock, Lambda, Textract, Athena, S3)", "Docker", "MLflow", "CI/CD", "Feature Store", "Model Registry", "IBM Cloud (Code Engine, COS)"],
  },
  {
    group: "Backend & data",
    items: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Redis", "Qdrant", "Neo4j", "Iceberg", "Presto", "CloudWatch"],
  },
  { group: "Languages", items: ["Python", "JavaScript", "SQL"] },
];

export const now = {
  updated: "2026-10-13",
  items: [
    { label: "Teaching", text: "Week 6 of Data Science with Python — Pandas, and the joy of groupby." },
    { label: "Reading", text: "Designing Machine Learning Systems (again) and every eval paper I can find." },
    { label: "Learning", text: "GPU-side particle simulation in GLSL — partly for this website." },
    { label: "Training", text: "Hiking Shivapuri every other Saturday." },
  ],
};

export const uses = [
  {
    group: "Daily drivers",
    items: [
      { name: "Claude Code", note: "My primary pair-programmer. This site was built with it end-to-end." },
      { name: "Omarchy (Arch + Hyprland)", note: "Keyboard-first Linux desktop." },
      { name: "Neovim + VS Code", note: "Neovim for editing, VS Code for notebooks and debugging." },
      { name: "Ghostty", note: "Terminal." },
    ],
  },
  {
    group: "AI & data",
    items: [
      { name: "uv", note: "Python packaging that finally feels fast." },
      { name: "Langfuse", note: "Traces and evals for every agent I ship." },
      { name: "Jupyter / Colab", note: "Exploration and teaching." },
      { name: "Obsidian", note: "Home of the LLM-maintained knowledge vault." },
    ],
  },
  {
    group: "Infra",
    items: [
      { name: "PostgreSQL + pgvector", note: "The default answer to 'where does this live?'" },
      { name: "Docker Compose", note: "Local infra for everything." },
      { name: "AWS", note: "SageMaker, Bedrock, Lambda, S3." },
      { name: "Cloudflare Tunnel", note: "Public webhook URLs from my laptop." },
    ],
  },
];

/** What you can hire Rahul for. Drives /services, the home "Work with me" block, and the agent. */
export const services = [
  {
    id: "agents",
    title: "Production AI agents",
    for: "Startups & product teams",
    pitch: "An agent that takes real actions — orders, tickets, bookings — without hallucinating the parts that matter.",
    deliverables: ["Tool-gated agent loop on your stack", "Eval suite + regression gate in CI", "Tracing, cost and latency dashboards", "Hand-off to humans that actually works"],
    engagement: "4–10 week build",
    outcome: "You get an agent your team can trust with real customers, plus the tests to keep it that way.",
  },
  {
    id: "rag",
    title: "Retrieval & RAG that you can trust",
    for: "Teams with documents, tickets or catalogs",
    pitch: "Search and question-answering over your data with citations, hybrid retrieval and measured faithfulness — including Nepali & Roman Nepali.",
    deliverables: ["Retrieval benchmark on your data", "Hybrid search (BM25 + vectors) on Postgres", "Citation-checked answers", "Faithfulness & recall reports"],
    engagement: "3–6 weeks",
    outcome: "You get search that finds the right document, with every answer linked to its source.",
  },
  {
    id: "audit",
    title: "AI system audit",
    for: "Teams with an LLM feature in production",
    pitch: "A fixed-scope review of your prompts, tools, evals, costs and failure modes — with a prioritised fix list.",
    deliverables: ["Architecture & prompt review", "Prompt-injection and data-leak tests", "Cost / latency teardown", "Written report + 90-min walkthrough"],
    engagement: "1–2 weeks, fixed price",
    outcome: "You get a clear, prioritised list of what to fix first — and why.",
  },
  {
    id: "training",
    title: "Corporate training",
    for: "Engineering & data teams",
    pitch: "Hands-on workshops in Python, data science, ML on AWS and LLM engineering, from someone who teaches the AWS ML Engineer certification.",
    deliverables: ["Custom curriculum for your stack", "Live labs on your AWS account", "Exam prep for AWS ML certifications", "Recordings & materials to keep"],
    engagement: "1-day workshop to 12-week program",
    outcome: "Your team leaves able to build, deploy and monitor ML on AWS themselves.",
  },
];

export const workProcess = [
  { step: "01", title: "Intro call", body: "30 minutes. Your problem, your constraints, whether I'm the right person. No pitch deck." },
  { step: "02", title: "Written proposal", body: "Scope, milestones, the evals that define \"done\", and a fixed price or weekly rate — within 48 hours." },
  { step: "03", title: "Build in the open", body: "Weekly demos, a shared trace dashboard, and code in your repo from day one." },
  { step: "04", title: "Hand-over", body: "Docs, runbooks and a recorded walkthrough so your team owns it completely." },
];

export const faqs = [
  { q: "Are you available for full-time roles?", a: "Yes — I'm open to AI engineering roles (remote or hybrid) and select contracts. The fastest way to reach me is the contact form or email." },
  { q: "What time zone do you work in?", a: "Nepal (UTC+5:45). I overlap comfortably with EU mornings and US East evenings, and I'm used to async-first teams." },
  { q: "Which stacks do you work in?", a: "Mostly Python (FastAPI), PostgreSQL + pgvector, AWS (SageMaker, Bedrock), and Next.js — but I'll work in yours." },
  { q: "Do you sign NDAs?", a: "Yes, routinely." },
];

/** Suggested prompts shown in the agent console. */
export const agentSuggestions = [
  "What has Rahul built with LLM agents?",
  "Is he available, and how do I contact him?",
  "Which AWS certifications does he hold?",
  "What does he teach?",
  "Show me his writing",
];
