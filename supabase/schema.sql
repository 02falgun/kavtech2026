-- ============================================================================
-- Kavya Kumar Thakur Portfolio — Supabase Schema (Idempotent)
-- Run once in Supabase Dashboard -> SQL Editor
-- ============================================================================

create table if not exists public.portfolio_content (
  id text primary key default 'default' check (id = 'default'),
  projects jsonb not null default '[]'::jsonb,
  experience jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Enable Row-Level Security (fail-closed by default)
alter table public.portfolio_content enable row level security;

-- Drop & recreate read policy so script is safely re-runnable
drop policy if exists "Allow public read of portfolio content" on public.portfolio_content;
create policy "Allow public read of portfolio content"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

-- Explicitly NO insert/update/delete policies for anon or authenticated roles.
-- Writes happen exclusively server-side in /api/console/content (after auth + MFA)
-- using SUPABASE_SECRET_KEY (sb_secret_...) which bypasses RLS on the server only.

-- Seed initial portfolio content (does not overwrite existing edits)
insert into public.portfolio_content (id, projects, experience, updated_at)
values (
  'default',
  '[
    {
      "id": "gfs-connect",
      "title": "GFS Connect",
      "category": "Web",
      "roleLabel": "Multi-Tenant Workforce Management SaaS",
      "summary": "Built a full-stack workforce management platform covering rostering, geofenced attendance, timesheets, and payroll-ready Xero export, deployed on Vercel.",
      "highlights": [
        "Architected multi-tenant authorization with PostgreSQL RLS, JWT custom claims, and a six-role RBAC/ABAC model.",
        "Encrypted sensitive worker data and validated permissions with automated RLS verification scripts.",
        "Delivered rostering, geofenced attendance, timesheets, and payroll-ready Xero export end to end."
      ],
      "stack": ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS v4"],
      "year": "2026",
      "liveUrl": "",
      "codeUrl": "",
      "featured": true,
      "tintClass": "from-[#E6F1FF] via-[#D6E7FF] to-[#DFDCFF]",
      "badgeClass": "bg-blue-900/10 text-blue-900",
      "accentHex": "#2563EB"
    },
    {
      "id": "recoverai",
      "title": "RecoverAI",
      "category": "AI",
      "roleLabel": "Autonomous B2B Revenue Recovery · Razorpay Buildathon 2026",
      "summary": "Engineered a fail-closed LLM pipeline that extracts payment commitments from invoice emails and issues Razorpay payment orders in under 3 seconds.",
      "highlights": [
        "Built 8 policy guardrails (86% policy accuracy), validated with 20 automated test suites and a 50-worker load test (0% server errors).",
        "Secured with HMAC-SHA256 webhooks, rate limiting, and PII scrubbing, blocking 8/8 prompt-injection attempts.",
        "Combined Gemini 2.5 Flash and OpenAI APIs with Supabase/PostgreSQL for reliable B2B recovery automation."
      ],
      "stack": ["Next.js", "TypeScript", "Gemini 2.5 Flash", "OpenAI", "Supabase", "PostgreSQL"],
      "year": "2026",
      "liveUrl": "",
      "codeUrl": "",
      "featured": true,
      "tintClass": "from-[#EFEAFF] via-[#E4E8FF] to-[#D9F0FA]",
      "badgeClass": "bg-violet-900/10 text-violet-900",
      "accentHex": "#6D28D9"
    },
    {
      "id": "ebill",
      "title": "eBill",
      "category": "Web",
      "roleLabel": "Multi-Tenant Invoicing SaaS",
      "summary": "Built an invoicing platform with a dynamic invoice builder, PostgreSQL RPC-based tax/total calculations, revenue analytics dashboards, and QR-verified PDF invoices.",
      "highlights": [
        "Implemented RLS tenant isolation and trigger-based tenant provisioning for multi-tenant reliability.",
        "Built an idempotent migration runner for schema versioning in CI.",
        "Shipped QR-verified PDF generation using React PDF alongside real-time revenue analytics dashboards."
      ],
      "stack": ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "React PDF"],
      "year": "2026",
      "liveUrl": "",
      "codeUrl": "",
      "featured": true,
      "tintClass": "from-[#E8F6EE] via-[#D9F0E3] to-[#E2EFFA]",
      "badgeClass": "bg-emerald-900/10 text-emerald-900",
      "accentHex": "#5E9E4A"
    },
    {
      "id": "ciphersqlstudio",
      "title": "CipherSQLStudio",
      "category": "AI",
      "roleLabel": "Full-Stack · AI Learning Platform",
      "summary": "An AI-assisted SQL learning platform with a secure backend, guided challenges, and a clean learning flow designed to make database concepts easier to practice.",
      "highlights": [
        "Built the learning interface in React and kept the experience focused on practice instead of clutter.",
        "Structured the backend with Node.js, Express, and PostgreSQL so lessons and progress data can scale cleanly.",
        "Kept the flow simple so the product can be used as a study tool without a steep learning curve."
      ],
      "stack": ["React", "Node.js", "Express", "PostgreSQL"],
      "year": "2026",
      "liveUrl": "",
      "codeUrl": "",
      "featured": false,
      "tintClass": "from-[#FBEAF2] via-[#F7DCE9] to-[#EAE2F9]",
      "badgeClass": "bg-pink-900/10 text-pink-900",
      "accentHex": "#DB2777"
    },
    {
      "id": "ai-movie-insight-builder",
      "title": "AI Movie Insight Builder",
      "category": "AI",
      "roleLabel": "Sentiment Analysis Dashboard",
      "summary": "A sentiment-analysis project that turns movie reviews into readable insights and shows how I connect Python, APIs, and React in a practical dashboard.",
      "highlights": [
        "Built the analysis flow in Python and surfaced the results in a React dashboard.",
        "Worked with REST APIs to move review data and scores through the stack cleanly.",
        "Designed the interface to keep the findings readable instead of overwhelming the user."
      ],
      "stack": ["Python", "React", "REST APIs"],
      "year": "2025",
      "liveUrl": "https://ai-movie-insight-builder-seven.vercel.app/",
      "codeUrl": "",
      "featured": false,
      "tintClass": "from-[#E6F1FF] via-[#D6E7FF] to-[#DFDCFF]",
      "badgeClass": "bg-blue-900/10 text-blue-900",
      "accentHex": "#2563EB"
    },
    {
      "id": "karostartup-landing-page",
      "title": "KaroStartup Landing Page",
      "category": "Web",
      "roleLabel": "Conversion-First Web UI",
      "summary": "A fast, responsive landing page built with a conversion-first layout, polished interactions, and a focus on clarity across devices.",
      "highlights": [
        "Built a conversion-first layout that keeps the message clear on desktop and mobile.",
        "Used React and Vite for a fast build pipeline and a light, responsive UI.",
        "Kept the motion subtle so the page feels polished without being noisy."
      ],
      "stack": ["React", "Vite", "JavaScript"],
      "year": "2025",
      "liveUrl": "https://landingpage-karostartup.netlify.app/",
      "codeUrl": "",
      "featured": false,
      "tintClass": "from-[#FFF3E0] via-[#FDE6CE] to-[#F7D7C4]",
      "badgeClass": "bg-amber-900/10 text-amber-900",
      "accentHex": "#D97706"
    }
  ]'::jsonb,
  '[
    {
      "id": "sculpx-swe-intern",
      "role": "Software Engineer Intern",
      "company": "SculpX Techlabs (Remote)",
      "period": "Oct 2026 - Present",
      "isCurrent": true,
      "projectLabel": "SculpX Tours & CRM Workflows",
      "focusLine": "Building responsive React.js frontend systems and CRM workflows for tours, packages, bookings, and operations.",
      "bullets": [
        "Developing the SculpX Tours frontend in React.js with reusable components, delivering responsive, modern UI/UX across the platform.",
        "Integrating REST APIs and managing state for dynamic tour and package experiences; building CRM interfaces and workflows for packages, bookings, customers, and operations."
      ],
      "tech": ["React.js", "REST APIs", "State Management", "CRM Workflows"]
    },
    {
      "id": "verastix-sde-intern",
      "role": "Software Development Engineer (SDE) Intern",
      "company": "Verastix Pvt. Ltd., Kathmandu, Nepal",
      "period": "Apr 2026 - Jun 2026",
      "isCurrent": false,
      "projectLabel": "KavConsultant & EduLead CRM",
      "focusLine": "",
      "bullets": [
        "Designed and built KavConsultant, a multi-tenant Education CRM prototype (Next.js, TypeScript, Supabase/PostgreSQL) with RLS-based tenant isolation and RBAC.",
        "Authored PRD, SRS, and system architecture documentation for EduLead CRM modules covering lead management, dashboard analytics, and access control."
      ],
      "tech": ["Next.js", "TypeScript", "Supabase", "PostgreSQL RLS", "RBAC", "PRD/SRS"]
    },
    {
      "id": "terabyte-web-intern",
      "role": "Web Developer Intern",
      "company": "Terabyte Innovations Pvt. Ltd., Kathmandu, Nepal",
      "period": "Apr 2025 - Jun 2025",
      "isCurrent": false,
      "projectLabel": "Responsive Web Applications & Performance",
      "focusLine": "",
      "bullets": [
        "Built 5+ responsive web applications and converted 20+ UI/UX designs into functional websites with 100% on-time delivery, improving user engagement by 25%.",
        "Resolved 30+ bugs, reducing performance issues by 35% and improving load speed by 40%."
      ],
      "tech": ["React", "JavaScript", "UI/UX Conversion", "Performance"]
    }
  ]'::jsonb,
  now()
)
on conflict (id) do nothing;
