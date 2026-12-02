export const profile = {
  name: "Sachin Kaushik",
  role: "Full-Stack Software Engineer",
  location: "India",
  email: "skkaushik5362@gmail.com",
  linkedin: "https://www.linkedin.com/in/sachin-kaushik-597940135/",
  github: "https://github.com/skkaushik",
  // Social links shown as icons in Contact. Leave a value empty to hide that icon.
  socials: {
    linkedin: "https://www.linkedin.com/in/sachin-kaushik-597940135/",
    github: "https://github.com/skkaushik",
    whatsapp: "", // leave empty to hide the WhatsApp icon
    instagram: "", // add full profile URL, e.g. https://instagram.com/<handle>
    x: "", // add full profile URL, e.g. https://x.com/<handle>
  },
  headline: "I turn product ideas into real, working software.",
  intro:
    "Have an idea for a web app, a business dashboard or an AI assistant? I take it from a rough concept to a live product — planning, building and launching it — so you can focus on your business.",
  offers: ["Web apps", "AI assistants", "Dashboards", "Business software"],
  trustedBy: ["Zaggle", "BPCL", "Cuatro Labs", "Prismberry"], // real employer & clients shown in the hero
  // Hero card: how an idea becomes a product (plain language, for non-technical readers)
  process: [
    { title: "Understand", body: "We talk through your idea, your users and what success looks like." },
    { title: "Plan", body: "A clear scope and the simplest first version worth building." },
    { title: "Build", body: "Working software you can see and try as it takes shape." },
    { title: "Launch", body: "Live, secure and ready for real users, with support after launch." },
  ],
};

export const about =
  "Good software comes from good collaboration. Here's what you can expect when we work together.";

export const principles = [
  {
    icon: "target",
    title: "I understand the problem first",
    body: "Before writing any code, I learn how your business works and what a good result looks like for you.",
  },
  {
    icon: "chat",
    title: "You'll always know where things stand",
    body: "Regular, honest updates on what's done, what's next and anything that needs your input. No surprises.",
  },
  {
    icon: "steps",
    title: "Progress you can see, early",
    body: "I deliver working pieces in small steps, so you can try them, give feedback and change direction early.",
  },
  {
    icon: "check",
    title: "I own it, start to finish",
    body: "From planning to launch and after, I take responsibility for the whole result, not just my part of it.",
  },
  {
    icon: "layers",
    title: "Built to grow with you",
    body: "Clean, well-organized work that is easy to change and extend later, by me or by anyone on your team.",
  },
  {
    icon: "lock",
    title: "Your data stays safe",
    body: "Security and privacy are part of the plan from day one, especially when AI is working with your information.",
  },
];

export const experience = [
  {
    company: "Prismberry Technologies",
    title: "Software Engineer",
    period: "Nov 2023 – Present",
    place: "India",
    about: "Software engineering company building its own AI products and platforms for fintech clients.",
    points: [
      "Led development of fintech web applications for Zaggle covering expense management, payments and rewards, serving 1,000+ users.",
      "Built AI features across AgentIQ and VisionIQ: multi-tenant RAG, MCP-based agent workflows and real-time analytics over WebSockets.",
      "Designed and built REST APIs in Python (FastAPI) and Node.js (NestJS, Express) across 15+ modules.",
      "Containerized services with Docker, ran CI/CD in Jenkins and managed deployments on AWS.",
    ],
    projects: ["zatix", "taxspanner", "agentiq", "visioniq"],
  },
];

export const freelanceRole = {
  title: "Independent Software Engineer",
  label: "Freelance",
  period: "Ongoing · in parallel",
  about: "Products built and delivered directly for my own clients, end to end.",
  projects: ["atoma", "dragbizz", "bpcl"],
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  domain: string;
  kind: "company" | "freelance";
  featured?: boolean;
  client: string; // who the product is for
  role: string; // my role on it
  partners?: string;
  problem: string;
  built: string[];
  contribution?: string[]; // what I personally did — from the resume
  architecture: string;
  stack: string[];
  repos?: string[];
  image?: { src: string; width: number; height: number; alt: string };
  url?: { href: string; label: string };
  links?: { href: string; label: string }[];
};

export const projects: Project[] = [
  {
    id: "zatix",
    featured: true,
    image: { src: "/projects/zatix.webp", width: 1200, height: 562, alt: "Zatix corporate card dashboard showing card limits, outstanding amounts and account summary" },
    client: "Zaggle",
    role: "Frontend lead",
    partners: "YES Bank · BoB (BFSL)",
    name: "Zatix",
    tagline: "Corporate card & spend management platform",
    domain: "Fintech",
    kind: "company",
    problem:
      "Banks and the companies using their co-branded corporate credit cards needed one platform to issue and control cards, set limits, approve spend, move budgets and see where money was going.",
    built: [
      "Onboarding for banks, corporates and their users, with relationship management.",
      "Full card lifecycle — request, approve/reject, limits and controls — plus prepaid cards and service requests.",
      "Virtual cards issued against purchase requests, including bulk issuance from an Excel template and retry for failures.",
      "Programs, multi-wallets, budget allocation and fund-transfer requests with approval flows.",
      "Spend analytics: scheduled management reports and a dashboard for limit utilization, merchant-category spend and cards needing attention.",
      "Bank and card-network integration layer: card platform APIs, UPI, KYC validation and encrypted SFTP file exchange.",
      "User Management Service: fine-grained RBAC across clients, products, roles and permissions, with audit trails.",
    ],
    contribution: [
      "Owned the frontend architecture: reusable components, API integrations and product workflows.",
      "Built the card, limit, transaction and approval flows for the co-branded corporate credit card.",
    ],
    architecture:
      "React/TypeScript frontend over Spring Boot services for core business, virtual cards, banking integrations and auth (UMS), connected through queue-based event processing.",
    stack: ["React", "TypeScript", "MUI", "Spring Boot", "PostgreSQL", "MongoDB", "Redis", "SQS", "JWT"],
    repos: ["cc-frontend", "cc-backend", "cc-bank-service", "ums-java", "zatix-virtual-cards-be"],
  },
  {
    id: "taxspanner",
    image: { src: "/projects/taxspanner.webp", width: 1200, height: 552, alt: "TaxSpanner homepage: file your ITR in under 2 minutes, with filing-progress card and trust stats" },
    client: "Zaggle · TaxSpanner",
    role: "Developer",
    name: "TaxSpanner",
    tagline: "Online income-tax filing for individuals and businesses",
    domain: "Fintech",
    kind: "company",
    problem: "Preparing and filing income-tax returns in India is complex and error-prone without guided tooling.",
    built: [
      "Online preparation and filing of income-tax returns.",
      "Support for both individual and business filers.",
    ],
    architecture: "Consumer web platform for guided ITR filing, part of the Zaggle group.",
    stack: [],
  },
  {
    id: "agentiq",
    featured: true,
    image: { src: "/projects/agentiq.webp", width: 1200, height: 574, alt: "AgentIQ website: ask your CRM in plain language, with a sample answer table" },
    client: "Prismberry (in-house)",
    role: "Full-stack & AI engineer",
    name: "AgentIQ",
    tagline: "Multi-tenant enterprise AI agent platform",
    domain: "AI",
    kind: "company",
    problem:
      "Organizations wanted AI assistants that could answer from their own documents, databases and CRMs — and take action — without leaking data between tenants or sending whole schemas to an LLM.",
    built: [
      "Agent runtime on LangGraph with chat, tool-use, planner and autonomous modes; step/tool/time budgets and a persisted trace of every run.",
      "Multi-LLM gateway (OpenAI, Anthropic, Google, Mistral and more) with fallback, token counting and per-organization cost tiers.",
      "Hybrid RAG — vector + keyword search, reranking, query rewriting and citations — over PDF, DOCX and HTML knowledge bases.",
      "Schema engine for natural-language questions over very large databases: hybrid table retrieval, token-budgeted schema pruning, two-stage SQL generation and read-only validation.",
      "MCP hub to connect external tools (Jira, GitHub, databases) to agents, plus streamed responses rendered as markdown, tables, charts and citations.",
      "Signals & monitors engine producing scheduled digests, briefs and CRM hygiene alerts through a queue-driven worker pipeline.",
      "Guardrails for PII detection, prompt injection, moderation and SQL injection; voice and WhatsApp channels; an embeddable chat widget.",
      "Organization management: members, invitations, roles, audit log, usage quotas, API keys and a super-admin console — in English, Arabic (RTL) and Hindi.",
    ],
    contribution: [
      "Implemented the multi-tenant RAG workflow: organizations create their own assistant from company documents and system prompts, with tenant-specific retrieval and context.",
      "Built MCP-based agent workflows that act on Jira, GitHub and databases from natural-language requests.",
      "Combined LLMs, retrieval, tools and application APIs with structured outputs, validation and fallbacks for incomplete or unexpected AI responses.",
      "Integrated AgentIQ as an independent micro-frontend so users can query VisionIQ analytics in plain language.",
    ],
    architecture:
      "FastAPI backend with PostgreSQL, Redis and a Milvus vector store; React SPA and embeddable widget over REST + SSE; a statically exported Next.js marketing site. Keycloak auth throughout; containerized and deployed with Helm on Kubernetes.",
    stack: ["FastAPI", "LangGraph", "LlamaIndex", "LiteLLM", "Milvus", "PostgreSQL", "Redis", "React", "Next.js", "Keycloak", "SSE", "Docker", "AWS"],
    repos: ["agentiq-be", "pb-ai-agent-41", "agentiq-website"],
  },
  {
    id: "visioniq",
    featured: true,
    image: { src: "/projects/visioniq.webp", width: 1200, height: 562, alt: "VisionIQ live view with face, PPE, number-plate and crowd detections on four cameras" },
    client: "Prismberry (in-house)",
    role: "Full-stack developer",
    name: "VisionIQ",
    tagline: "Real-time AI video analytics for safety and operations",
    domain: "Computer Vision",
    kind: "company",
    problem:
      "Warehouses, hospitals and construction sites had cameras everywhere but no way to turn footage into timely, actionable safety and operational signals.",
    built: [
      "AI detection for people counting (in/out), crowds, gender and age, fire, restricted-area intrusion, PPE compliance, objects, falls, foreign objects and face-based entry/exit.",
      "Event pipeline — queue consumer, dispatcher, typed deserialization and a handler registry — so new detection types plug in cleanly.",
      "Live camera streaming over WebRTC with zone drawing, camera groups and site hierarchy.",
      "Real-time multimodal dashboard combining video, detections, evidence images and event data, pushed over WebSockets (STOMP).",
      "Customizable drag-and-drop dashboards, heatmaps, alert trends and recorded-video analysis.",
      "Role- and client-driven features: dynamic tabs, permissions and industry-specific landing pages.",
      "Scheduled Excel/PDF reports delivered by email; an AI chatbot drawer (AgentIQ) to query analytics in natural language.",
    ],
    contribution: [
      "Built AI-driven detection workflows for people, objects, PPE compliance, intrusion and crowd analysis.",
      "Developed the real-time multimodal interface combining video streams, detections, evidence images and event data over WebSockets (STOMP).",
      "Embedded the AgentIQ assistant as a micro-frontend for natural-language analytics.",
    ],
    architecture:
      "Spring Boot backend on PostgreSQL ingesting detection events from a queue and fanning them out over STOMP; React + Redux frontend with WebRTC live view. AgentIQ embedded as an independent micro-frontend.",
    stack: ["React", "TypeScript", "Redux Toolkit", "Mantine", "WebSockets", "WebRTC", "Spring Boot", "PostgreSQL", "AWS Kinesis", "Docker"],
    repos: ["smart-vision-fe", "smart-vision-BE"],
  },
  {
    id: "atoma",
    client: "Freelance · Cuatro Labs",
    role: "Freelance developer",
    name: "Atoma",
    tagline: "At-home beauty and wellness services, booked online or in the app",
    domain: "Consumer",
    kind: "freelance",
    problem:
      "People wanted salon-quality care on their own schedule, without traveling or waiting. Atoma, run by Cuatro Labs Pvt. Ltd., brings the professional to the customer's door.",
    built: [
      "Service catalogue: hair, skincare and facials, nails, bridal and party makeup, spa, waxing and threading.",
      "Online booking flow for at-home appointments.",
      "Companion iOS and Android apps, live on both stores.",
    ],
    architecture: "Customer website plus native mobile apps on the App Store and Google Play.",
    stack: [],
    image: { src: "/projects/atoma.webp", width: 1200, height: 606, alt: "Atoma website homepage with a featured service card and a Book a Service button" },
    url: { href: "https://atoma.in", label: "atoma.in" },
    links: [
      { href: "https://apps.apple.com/us/app/atoma-home-beauty-services/id6761768564", label: "App Store" },
      { href: "https://play.google.com/store/apps/details?id=com.atoma.user", label: "Google Play" },
    ],
  },
  {
    id: "dragbizz",
    client: "Freelance · DragBizz",
    role: "Freelance developer",
    name: "DragBizz",
    tagline: "Billing, inventory, GST and online sales for Indian retailers",
    domain: "Retail SaaS",
    kind: "freelance",
    problem:
      "Indian retailers ran their business on several disconnected tools. DragBizz puts the counter, the stock room, compliance and the online store in one place.",
    built: [
      "Point-of-sale billing.",
      "Inventory with multi-store sync.",
      "GST compliance and filing.",
      "Built-in online store.",
      "AI business assistant that flags problems such as low stock before they cost money.",
    ],
    architecture: "Multi-store retail SaaS with POS, inventory, compliance and storefront modules sharing one data layer.",
    stack: [],
    image: { src: "/projects/dragbizz.webp", width: 1200, height: 606, alt: "DragBizz retail dashboard showing revenue, GST status, stock and an AI insight" },
    url: { href: "https://dragbizz.io", label: "dragbizz.io" },
  },
  {
    id: "bpcl",
    featured: true,
    client: "Freelance · BPCL",
    role: "Freelance developer",
    name: "BPCL Notification Intelligence",
    tagline: "SAP notification dashboard with automated alerts and an AI assistant",
    domain: "Enterprise AI",
    kind: "freelance",
    problem:
      "Teams struggled to track SAP notifications across many units and departments and to follow up on the ones still pending, often by searching large Excel exports by hand.",
    built: [
      "One dashboard for every notification, with unit and department filters, summary tiles and charts.",
      "Automatic email alerts routed to the right department by unit type and priority.",
      "RAG-based chat assistant for asking about notifications in plain language.",
      "Role- and department-level access control at retrieval time, so the LLM only sees permitted records.",
    ],
    architecture:
      "Batch ingestion from SAP/Excel → routing rules → email; a separate retrieval layer filters by user permissions before any context reaches the LLM.",
    stack: ["Python", "LLM APIs", "RAG", "SAP", "Excel", "Access control"],
    image: { src: "/projects/bpcl.webp", width: 1200, height: 616, alt: "BPCL SAP notification dashboard with filters, summary tiles, charts and critical equipment" },
  },
];

// Core tech stack, shown as an orbit: inner ring → outer ring.
export const skills = [
  {
    key: "frontend",
    title: "Frontend",
    note: "Interfaces people use",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "backend",
    title: "Backend & Data",
    note: "APIs, logic and databases",
    items: ["Node.js", "Python", "FastAPI", "NestJS", "PostgreSQL", "MongoDB"],
  },
  {
    key: "ai",
    title: "AI & Cloud",
    note: "Assistants, automation and deployment",
    items: ["OpenAI", "RAG", "AI Agents", "MCP", "Docker", "AWS", "CI/CD"],
  },
];

export const schooling = {
  school: "VidyaGyan School, Bulandshahr",
  degree: "Class X & XII",
};

export const education = {
  school: "Rajkiya Engineering College, Banda",
  degree: "B.Tech in Information Technology",
  period: "2019 – 2023",
};

export type Testimonial = {
  context: string; // which engagement this is about
  quote: string; // the recommender's own words
  name: string;
  role?: string; // designation, only when known
  company: string;
  linkedin?: string; // full profile URL; the LinkedIn button shows only when set
};

export const testimonials: Testimonial[] = [
  {
    context: "BPCL",
    quote:
      "We came to Sachin with a set of business requirements, and he turned them into an automated dashboard and an AI-powered assistant. What stood out was how clearly he understood our needs. Strong technical skills, and solutions that were practical rather than just clever.",
    name: "Jatin Kumar",
    linkedin: "https://www.linkedin.com/in/jatin-kumar-655a511b0/",
    role: "Executive Engineer",
    company: "BPCL",
  },
  {
    context: "Atoma / DragBizz",
    quote:
      "What I value most is that he thinks about the product, not only the code. He gets the business side of a requirement, owns his work, and brings a practical full-stack approach. Someone you can depend on when you're building a product.",
    name: "Mukesh Singh",
    linkedin: "https://www.linkedin.com/in/kabawat/",
    role: "Senior Software Engineer",
    company: "Cuatro Labs",
  },
  {
    context: "Prismberry",
    quote:
      "I've worked with Sachin across several products: Corporate, HR, Tax Planner, VisionIQ and AgentIQ. He understands product requirements well, has strong full-stack skills, and takes real ownership of shipping software that's high quality and easy to maintain.",
    name: "Richa Sharma",
    linkedin: "https://www.linkedin.com/in/richa-sharma-029289125/",
    role: "Team Lead",
    company: "Prismberry",
  },
];
