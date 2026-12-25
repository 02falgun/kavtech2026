export type ProjectCategory = "AI" | "Web" | "Mobile";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  roleLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  year: string;
  liveUrl: string;
  codeUrl: string;
  featured: boolean;
  tintClass: string;
  badgeClass: string;
  accentHex: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  isCurrent: boolean;
  projectLabel: string;
  focusLine: string;
  bullets: string[];
  tech: string[];
}

export interface PortfolioContent {
  projects: ProjectItem[];
  experience: ExperienceItem[];
  updatedAt: string;
}

export interface SkillGroup {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  items: string[];
  iconSrc: string;
  surfaceTint: string;
  badgeClass: string;
  href: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  url?: string;
}

export const PROFILE = {
  name: "Kavya Kumar Thakur",
  shortName: "Kavya Thakur",
  monogram: "KKT",
  wordmarkLead: "Kavya",
  wordmarkTail: "Thakur",
  role: "Full-Stack Software Engineer",
  roleLine: "Full-Stack Software Engineer | React, Next.js, TypeScript, Node.js, PostgreSQL",
  currentRoleShort: "Software Engineer Intern · SculpX Techlabs",
  location: "Greater Noida, India",
  phone: "+91-9798398911",
  phoneHref: "tel:+919798398911",
  email: "kavyathakur449@gmail.com",
  siteUrl: "https://kavyathakur.com.np",
  photo: "/images/kavya.jpg",
  resumeUrl: "https://kavyathakur.com.np/Kavya-Kumar-Thakur-Resume.pdf",
  linkedinUrl: "https://www.linkedin.com/in/kavya-kumar-thakur",
  leetcodeUrl: "https://leetcode.com/u/kavya_Kumar_Thakur/",
  leetcodeUsername: "kavya_Kumar_Thakur",
  copyright:
    "© 2026 Kavya Kumar Thakur. Built to share my work, my skills, and the way I approach product engineering.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kavya-kumar-thakur" },
    { label: "LeetCode", href: "https://leetcode.com/u/kavya_Kumar_Thakur/" },
  ],
} as const;

export const HERO = {
  eyebrow: "Greater Noida, India · Software Engineer Intern at SculpX Techlabs",
  headlineTop: "Kavya Kumar",
  headlineBottom: "Thakur.",
  subheadline:
    "Full-stack software engineer and B.Tech CSE student (2027) building multi-tenant web products end to end — React/Next.js interfaces, Node.js REST APIs, PostgreSQL/Supabase with RLS, and LLM-powered systems.",
  primaryCta: "View Projects",
  secondaryCta: "Get in Touch",
  showcaseLabel: "kavyathakur.com.np · Selected Work Showcase",
  developerJson: `{
  "name": "Kavya K. Thakur",
  "role": "Full-Stack SWE Intern",
  "location": "Greater Noida, IN",
  "stack": ["Next.js", "TypeScript", "PostgreSQL"],
  "security": ["RLS", "RBAC/ABAC", "HMAC"],
  "status": "building_multi_tenant_saas"
}`,
} as const;

export const ABOUT_COPY = {
  heading: "I build multi-tenant web products that are secure, clear, and built to scale.",
  paragraphs: [
    "Full-stack software engineer and B.Tech Computer Science student (2027 graduate) who builds and ships multi-tenant web products end to end: React/Next.js interfaces, Node.js and REST APIs, PostgreSQL/Supabase backends with Row-Level Security, and LLM-powered features.",
    "Across three internships, three deployed SaaS projects, 20 automated test suites, and hands-on PRD/SRS documentation, I focus on pairing clean UI architecture with rigorous testing, security, and clear communication.",
    "I enjoy projects that demand both strong implementation underneath—RLS tenant isolation, RBAC/ABAC, fail-closed AI guardrails—and a fast, thoughtful presentation layer on top.",
  ],
} as const;

export const STATEMENT_TEXT = "Engineering Multi-Tenant Products That Feel Effortless";

export const STATS = [
  { value: 3, suffix: "", label: "Engineering Internships" },
  { value: 20, suffix: "", label: "Automated Test Suites" },
  { value: 334, suffix: "", label: "LeetCode Solved" },
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    number: "01",
    title: "Languages & Frontend",
    shortTitle: "Frontend",
    summary:
      "Type-safe, responsive React and Next.js interfaces with reusable components and clean state management.",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Python",
      "SQL",
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "State Management",
    ],
    iconSrc: "/assets/icon-code.png",
    surfaceTint: "bg-[#EEF5FF]",
    badgeClass: "bg-blue-100 text-blue-800",
    href: "/skills#frontend",
  },
  {
    id: "backend",
    number: "02",
    title: "Backend, APIs & Auth",
    shortTitle: "Backend",
    summary:
      "Secure Node.js REST APIs, multi-tenant authorization, webhook verification, and payment/payroll integrations.",
    items: [
      "Node.js",
      "REST APIs",
      "JWT Auth",
      "RBAC / ABAC",
      "Webhooks",
      "Razorpay",
      "Xero Integrations",
    ],
    iconSrc: "/assets/icon-camera.png",
    surfaceTint: "bg-[#FFF5EC]",
    badgeClass: "bg-amber-100 text-amber-800",
    href: "/skills#backend",
  },
  {
    id: "databases-ai",
    number: "03",
    title: "Databases & AI / LLM",
    shortTitle: "DB & AI",
    summary:
      "PostgreSQL/Supabase backends with RLS, RPC functions, triggers, and fail-closed LLM pipelines with guardrails.",
    items: [
      "PostgreSQL",
      "Supabase",
      "Row-Level Security",
      "RPC & Triggers",
      "MySQL",
      "MongoDB",
      "Gemini 2.5 Flash",
      "OpenAI API",
      "Prompt Guardrails",
      "PII Scrubbing",
    ],
    iconSrc: "/assets/icon-brain.png",
    surfaceTint: "bg-[#F4F0FF]",
    badgeClass: "bg-violet-100 text-violet-800",
    href: "/skills#databases-ai",
  },
  {
    id: "testing-devops",
    number: "04",
    title: "Testing & DevOps",
    shortTitle: "Testing",
    summary:
      "Automated test suites, load testing, idempotent CI migration pipelines, and reliable edge deployments.",
    items: [
      "Jest",
      "Automated Test Suites",
      "Load Testing",
      "CI Migration Pipelines",
      "Vercel",
      "Netlify",
      "Sentry",
      "PRD / SRS Docs",
    ],
    iconSrc: "/assets/icon-chart.png",
    surfaceTint: "bg-[#EEF9F1]",
    badgeClass: "bg-emerald-100 text-emerald-800",
    href: "/skills#testing-devops",
  },
];

export const TECH_CHIPS = [
  "TypeScript",
  "Next.js 16",
  "React 19",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS v4",
  "Python",
  "SQL",
  "MongoDB",
  "MySQL",
  "REST APIs",
] as const;

export const TOOLING_CHIPS = [
  "Row-Level Security",
  "RBAC / ABAC",
  "Gemini 2.5 Flash",
  "OpenAI API",
  "Prompt Guardrails",
  "HMAC-SHA256",
  "Razorpay",
  "Xero Export",
  "Jest",
  "Sentry",
  "Vercel",
] as const;

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "gfs-connect",
    title: "GFS Connect",
    category: "Web",
    roleLabel: "Multi-Tenant Workforce Management SaaS",
    summary:
      "Built a full-stack workforce management platform covering rostering, geofenced attendance, timesheets, and payroll-ready Xero export, deployed on Vercel.",
    highlights: [
      "Architected multi-tenant authorization with PostgreSQL RLS, JWT custom claims, and a six-role RBAC/ABAC model.",
      "Encrypted sensitive worker data and validated permissions with automated RLS verification scripts.",
      "Delivered rostering, geofenced attendance, timesheets, and payroll-ready Xero export end to end.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS v4"],
    year: "2026",
    liveUrl: "",
    codeUrl: "",
    featured: true,
    tintClass: "from-[#E6F1FF] via-[#D6E7FF] to-[#DFDCFF]",
    badgeClass: "bg-blue-900/10 text-blue-900",
    accentHex: "#2563EB",
  },
  {
    id: "recoverai",
    title: "RecoverAI",
    category: "AI",
    roleLabel: "Autonomous B2B Revenue Recovery · Razorpay Buildathon 2026",
    summary:
      "Engineered a fail-closed LLM pipeline that extracts payment commitments from invoice emails and issues Razorpay payment orders in under 3 seconds.",
    highlights: [
      "Built 8 policy guardrails (86% policy accuracy), validated with 20 automated test suites and a 50-worker load test (0% server errors).",
      "Secured with HMAC-SHA256 webhooks, rate limiting, and PII scrubbing, blocking 8/8 prompt-injection attempts.",
      "Combined Gemini 2.5 Flash and OpenAI APIs with Supabase/PostgreSQL for reliable B2B recovery automation.",
    ],
    stack: ["Next.js", "TypeScript", "Gemini 2.5 Flash", "OpenAI", "Supabase", "PostgreSQL"],
    year: "2026",
    liveUrl: "",
    codeUrl: "",
    featured: true,
    tintClass: "from-[#EFEAFF] via-[#E4E8FF] to-[#D9F0FA]",
    badgeClass: "bg-violet-900/10 text-violet-900",
    accentHex: "#6D28D9",
  },
  {
    id: "ebill",
    title: "eBill",
    category: "Web",
    roleLabel: "Multi-Tenant Invoicing SaaS",
    summary:
      "Built an invoicing platform with a dynamic invoice builder, PostgreSQL RPC-based tax/total calculations, revenue analytics dashboards, and QR-verified PDF invoices.",
    highlights: [
      "Implemented RLS tenant isolation and trigger-based tenant provisioning for multi-tenant reliability.",
      "Built an idempotent migration runner for schema versioning in CI.",
      "Shipped QR-verified PDF generation using React PDF alongside real-time revenue analytics dashboards.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "React PDF"],
    year: "2026",
    liveUrl: "",
    codeUrl: "",
    featured: true,
    tintClass: "from-[#E8F6EE] via-[#D9F0E3] to-[#E2EFFA]",
    badgeClass: "bg-emerald-900/10 text-emerald-900",
    accentHex: "#5E9E4A",
  },
  {
    id: "ciphersqlstudio",
    title: "CipherSQLStudio",
    category: "AI",
    roleLabel: "Full-Stack · AI Learning Platform",
    summary:
      "An AI-assisted SQL learning platform with a secure backend, guided challenges, and a clean learning flow designed to make database concepts easier to practice.",
    highlights: [
      "Built the learning interface in React and kept the experience focused on practice instead of clutter.",
      "Structured the backend with Node.js, Express, and PostgreSQL so lessons and progress data can scale cleanly.",
      "Kept the flow simple so the product can be used as a study tool without a steep learning curve.",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL"],
    year: "2026",
    liveUrl: "",
    codeUrl: "",
    featured: false,
    tintClass: "from-[#FBEAF2] via-[#F7DCE9] to-[#EAE2F9]",
    badgeClass: "bg-pink-900/10 text-pink-900",
    accentHex: "#DB2777",
  },
  {
    id: "ai-movie-insight-builder",
    title: "AI Movie Insight Builder",
    category: "AI",
    roleLabel: "Sentiment Analysis Dashboard",
    summary:
      "A sentiment-analysis project that turns movie reviews into readable insights and shows how I connect Python, APIs, and React in a practical dashboard.",
    highlights: [
      "Built the analysis flow in Python and surfaced the results in a React dashboard.",
      "Worked with REST APIs to move review data and scores through the stack cleanly.",
      "Designed the interface to keep the findings readable instead of overwhelming the user.",
    ],
    stack: ["Python", "React", "REST APIs"],
    year: "2025",
    liveUrl: "https://ai-movie-insight-builder-seven.vercel.app/",
    codeUrl: "",
    featured: false,
    tintClass: "from-[#E6F1FF] via-[#D6E7FF] to-[#DFDCFF]",
    badgeClass: "bg-blue-900/10 text-blue-900",
    accentHex: "#2563EB",
  },
  {
    id: "karostartup-landing-page",
    title: "KaroStartup Landing Page",
    category: "Web",
    roleLabel: "Conversion-First Web UI",
    summary:
      "A fast, responsive landing page built with a conversion-first layout, polished interactions, and a focus on clarity across devices.",
    highlights: [
      "Built a conversion-first layout that keeps the message clear on desktop and mobile.",
      "Used React and Vite for a fast build pipeline and a light, responsive UI.",
      "Kept the motion subtle so the page feels polished without being noisy.",
    ],
    stack: ["React", "Vite", "JavaScript"],
    year: "2025",
    liveUrl: "https://landingpage-karostartup.netlify.app/",
    codeUrl: "",
    featured: false,
    tintClass: "from-[#FFF3E0] via-[#FDE6CE] to-[#F7D7C4]",
    badgeClass: "bg-amber-900/10 text-amber-900",
    accentHex: "#D97706",
  },
];

export const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: "sculpx-swe-intern",
    role: "Software Engineer Intern",
    company: "SculpX Techlabs (Remote)",
    period: "Oct 2026 - Present",
    isCurrent: true,
    projectLabel: "SculpX Tours & CRM Workflows",
    focusLine:
      "Building responsive React.js frontend systems and CRM workflows for tours, packages, bookings, and operations.",
    bullets: [
      "Developing the SculpX Tours frontend in React.js with reusable components, delivering responsive, modern UI/UX across the platform.",
      "Integrating REST APIs and managing state for dynamic tour and package experiences; building CRM interfaces and workflows for packages, bookings, customers, and operations.",
    ],
    tech: ["React.js", "REST APIs", "State Management", "CRM Workflows"],
  },
  {
    id: "verastix-sde-intern",
    role: "Software Development Engineer (SDE) Intern",
    company: "Verastix Pvt. Ltd., Kathmandu, Nepal",
    period: "Apr 2026 - Jun 2026",
    isCurrent: false,
    projectLabel: "KavConsultant & EduLead CRM",
    focusLine: "",
    bullets: [
      "Designed and built KavConsultant, a multi-tenant Education CRM prototype (Next.js, TypeScript, Supabase/PostgreSQL) with RLS-based tenant isolation and RBAC.",
      "Authored PRD, SRS, and system architecture documentation for EduLead CRM modules covering lead management, dashboard analytics, and access control.",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL RLS", "RBAC", "PRD/SRS"],
  },
  {
    id: "terabyte-web-intern",
    role: "Web Developer Intern",
    company: "Terabyte Innovations Pvt. Ltd., Kathmandu, Nepal",
    period: "Apr 2025 - Jun 2025",
    isCurrent: false,
    projectLabel: "Responsive Web Applications & Performance",
    focusLine: "",
    bullets: [
      "Built 5+ responsive web applications and converted 20+ UI/UX designs into functional websites with 100% on-time delivery, improving user engagement by 25%.",
      "Resolved 30+ bugs, reducing performance issues by 35% and improving load speed by 40%.",
    ],
    tech: ["React", "JavaScript", "UI/UX Conversion", "Performance"],
  },
];

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  projects: DEFAULT_PROJECTS,
  experience: DEFAULT_EXPERIENCE,
  updatedAt: "2026-12-26T00:00:00.000Z",
};

export const EDUCATION = {
  period: "2023 - 2027 (Expected)",
  degree: "B.Tech, Computer Science & Engineering",
  institution: "Sharda University",
  location: "Greater Noida, India",
  cgpa: "8.25 / 10",
  scholarship: "Full 100% Government Scholarship – EdCIL (India) Ltd., Government of India",
  details: [
    "CGPA: 8.25 / 10 · Full 100% Government Scholarship – EdCIL (India) Ltd., Government of India.",
    "Focused on multi-tenant web architecture, PostgreSQL/RLS security, LLM guardrails, and production software delivery.",
  ],
} as const;

export const ACHIEVEMENTS = [
  "Full 100% Government Scholarship — EdCIL (India) Ltd., Government of India",
  "Built 20 automated test suites & 50-worker load test with 0% server errors (RecoverAI)",
  "Blocked 8/8 prompt-injection attempts with PII scrubbing & HMAC-SHA256 webhooks",
  "Resolved 30+ bugs, cutting performance issues by 35% & boosting load speed by 40%",
] as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-jpmorgan-forage",
    title: "JPMorganChase - Software Engineering Job Simulation",
    issuer: "Forage",
    issued: "Jan 2026",
    credentialId: "tJRBJbNP5YiKFKQtn",
    url: "https://kavyathakur.com.np/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_6977dad2b1ee4126d0de3c1a_1769616382228_completion_certificate.pdf",
  },
  {
    id: "cert-hackerrank-software-engineer",
    title: "Software Engineer Certificate",
    issuer: "HackerRank",
    issued: "Jul 2025",
    credentialId: "3012f3a4639d",
    url: "https://kavyathakur.com.np/HackerRank.png",
  },
  {
    id: "cert-java-foundations-oracle",
    title: "Java Foundations Certified",
    issuer: "Oracle",
    issued: "May 2025",
    url: "https://kavyathakur.com.np/oracle.pdf",
  },
  {
    id: "cert-flutter-ainwik",
    title: "Proficiency in Flutter",
    issuer: "Ainwik Infotech",
    issued: "Apr 2025",
    url: "https://kavyathakur.com.np/1754633734895.jpeg",
  },
  {
    id: "cert-unstop-dsa",
    title: "Certificate of Completion | 30 Days DSA Bootcamp",
    issuer: "Unstop",
    issued: "Mar 2025",
    credentialId: "33b137d0-4231-4328-84f9-7ccdfde64114",
  },
  {
    id: "cert-aws-cloud-security",
    title: "AWS Academy Graduate - Cloud Security Foundations",
    issuer: "Amazon Web Services (AWS)",
    issued: "Jun 2024",
    url: "https://kavyathakur.com.np/AWS_Academy_Graduate___AWS_Academy_Cloud_Security_Foundations_Badge20250103-28-2d4g0.pdf",
  },
];

export const LEETCODE_STATS = {
  username: "kavya_Kumar_Thakur",
  profileUrl: "https://leetcode.com/u/kavya_Kumar_Thakur/",
  ranking: "#452,974",
  totalSolved: 334,
  easy: { solved: 70, total: 982 },
  medium: { solved: 209, total: 2166 },
  hard: { solved: 55, total: 1004 },
  contestRating: 1485,
  highestRating: 1520,
  contestRanking: "440,796 / 897,632",
  topPercent: "49.55%",
} as const;

export const PROCESS_STEPS = [
  {
    id: "understand-scope",
    stepNumber: "01",
    title: "PRD, Schema & Security",
    subtitle: "Write clear specs, tenant models, and RLS authorization rules before coding.",
    bullets: [
      "Author concise PRD/SRS flows and PostgreSQL schemas with triggers & RPCs",
      "Model tenant isolation with Row-Level Security, JWT claims, and RBAC/ABAC",
      "Plan fail-closed AI guardrails, rate limits, and validation upfront",
    ],
    cards: [
      { label: "PRD / SRS Specs", status: "Defined", tint: "bg-[#EEF5FF]" },
      { label: "RLS & RBAC Model", status: "Planned", tint: "bg-[#F4F0FF]" },
      { label: "API Contracts", status: "Mapped", tint: "bg-[#FFF5EC]" },
      { label: "Threat Checks", status: "Set", tint: "bg-[#EEF9F1]" },
    ],
  },
  {
    id: "build-integrate",
    stepNumber: "02",
    title: "Build & Integrate",
    subtitle: "Ship modular Next.js/React frontends connected to resilient backend services.",
    bullets: [
      "Reusable TypeScript components with clean state management and responsive UX",
      "Node.js REST APIs, HMAC-SHA256 webhooks, Razorpay & Xero integrations",
      "Gemini/OpenAI pipelines with PII scrubbing and prompt-injection defense",
    ],
    cards: [
      { label: "Next.js / React UI", status: "Built", tint: "bg-[#FFF5EC]" },
      { label: "REST & Webhooks", status: "Secured", tint: "bg-[#EEF5FF]" },
      { label: "LLM Guardrails", status: "Verified", tint: "bg-[#F4F0FF]" },
      { label: "Postgres RPCs", status: "Tuned", tint: "bg-[#EEF9F1]" },
    ],
  },
  {
    id: "test-ship",
    stepNumber: "03",
    title: "Test, Verify & Ship",
    subtitle: "Validate permissions and load before deploying with zero-downtime CI pipelines.",
    bullets: [
      "Automated test suites (Jest) and RLS verification scripts in CI",
      "Load testing (50+ workers, 0% server errors) & idempotent schema migrations",
      "Static HTML generation, CDN caching, Sentry monitoring & strict security headers",
    ],
    cards: [
      { label: "20 Test Suites", status: "Passing", tint: "bg-[#EEF9F1]" },
      { label: "Load Testing", status: "0% Errors", tint: "bg-[#EEF5FF]" },
      { label: "CI Migrations", status: "Idempotent", tint: "bg-[#F4F0FF]" },
      { label: "Live Deploy", status: "Shipped", tint: "bg-[#FFF5EC]" },
    ],
  },
] as const;

export const FAQS = [
  {
    q: "What kind of roles or projects are you open to?",
    a: "I am open to full-stack software engineering roles, SDE internships, and production web collaborations involving React, Next.js, TypeScript, Node.js, PostgreSQL/Supabase, and applied LLM systems.",
  },
  {
    q: "What are you currently working on?",
    a: "I am working as a Software Engineer Intern at SculpX Techlabs (Remote), building the SculpX Tours frontend and CRM workflows in React.js, while completing my B.Tech CSE (2027) at Sharda University (CGPA 8.25, 100% EdCIL Government Scholarship).",
  },
  {
    q: "How do you approach security and performance?",
    a: "I build security in from the start: PostgreSQL Row-Level Security, RBAC/ABAC, HMAC-SHA256 webhooks, PII scrubbing, prompt-injection guardrails, strict security headers, rate limiting, automated RLS checks, and static HTML generation with CDN caching.",
  },
  {
    q: "How can I reach you directly?",
    a: `Use the Contact page form, email ${PROFILE.email}, or call ${PROFILE.phone}. I read every message and reply personally.`,
  },
] as const;

export const HUB_ICONS = [
  { label: "Next.js & React", src: "/assets/icon-code.png" },
  { label: "Postgres & RLS", src: "/assets/icon-chart.png" },
  { label: "LLM Guardrails", src: "/assets/icon-brain.png" },
  { label: "CRM & SaaS UI", src: "/assets/icon-camera.png" },
  { label: "Auth & Security", src: "/assets/icon-chat.png" },
  { label: "CI & Testing", src: "/assets/icon-rocket.png" },
] as const;
