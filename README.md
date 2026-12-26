# Kavya Kumar Thakur — Personal Portfolio (`kavtech2026`)

Multi-page personal software engineering portfolio built with **Next.js 16** (App Router, Turbopack, SSG + ISR), **React 19**, **TypeScript**, and **Tailwind CSS 4**, featuring an unlisted split-screen **Console** (`/signin` → `/console`) for updating Projects and Experience with a real-time side-by-side preview.

## Highlights
- **Multi-page architecture** — Static HTML generation (`revalidate = 3600`) with instant on-demand revalidation after console edits:
  - `/` — Home (hero showcase reel, `developer.json` profile card, skills bento, static LeetCode stats, tech marquee, 3-step engineering process, hub diagram, experience & education preview, FAQ)
  - `/projects` — Filterable projects archive (`All`, `AI`, `Web`, `Mobile`), featuring **GFS Connect**, **RecoverAI**, **eBill**, **CipherSQLStudio**, **AI Movie Insight Builder**, and **KaroStartup Landing Page**
  - `/experience` — Three internships (**SculpX Techlabs**, **Verastix Pvt. Ltd.**, **Terabyte Innovations Pvt. Ltd.**) & Education (B.Tech CSE, Sharda University — 8.25 CGPA, 100% EdCIL Gov. Scholarship)
  - `/skills` — Grouped skills across Frontend, Backend/APIs/Auth, Databases & AI/LLM, and Testing & DevOps
  - `/about` — Profile summary, achievements, LeetCode stats, and 6 certifications
  - `/contact` — Hardened contact form (HMAC-signed human check, honeypot, rate limiting, optional Resend & Turnstile)
  - `/privacy-policy` — Privacy policy
- **Unlisted Split-Screen Console (`/signin` → `/console`)**:
  - Not linked in the navbar, footer, `robots.txt`, or `sitemap.xml` (`noindex, nofollow, noarchive`, `Cache-Control: no-store, private`)
  - Left pane: full editor for **Projects** and **Experience** (add, edit, reorder, duplicate, delete, stack tags, impact bullets, card theme presets, import/export JSON)
  - Right pane: live desktop/mobile preview using the exact same `ProjectCard` and `ExperienceCard` components shown publicly
  - Persists to **Supabase PostgreSQL** with strict **Row-Level Security** (run [`supabase/schema.sql`](supabase/schema.sql) once; public reads via `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, server-only writes via `SUPABASE_SECRET_KEY`), falling back to Upstash Redis or atomic `data/portfolio-content.json` with a 30s in-memory cache

## Security & Performance
See [`SECURITY_CHECKLIST.md`](SECURITY_CHECKLIST.md) for the complete checklist covering:
- Strict HTTP security headers (`CSP`, 2-year `HSTS`, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP`)
- `src/proxy.ts` scanner-path blocking, payload size caps, and early auth redirect for `/console`
- Distributed-ready rate limiting (Upstash Redis + bounded in-memory fallback) & bot protection
- `scrypt` password hashing, `timingSafeEqual`, HMAC-SHA256 `HttpOnly` session cookies (`__Host-kkt_session` on HTTPS), and zero-dependency RFC 6238 **TOTP MFA**
- **0 npm vulnerabilities** (`npm run audit`), compressed assets (**13.5 MB → 2.1 MB**), explicit image dimensions, `fetchPriority="high"` on LCP hero media, native lazy loading, and `content-visibility: auto`

## Local Setup
```bash
npm install
npm run auth:setup   # generates scrypt password hash, session secret & optional TOTP MFA secret
npm run dev
```

Copy the output of `npm run auth:setup` into `.env.local` (never commit `.env.local`). See [`.env.example`](.env.example) for all optional environment variables.

## Scripts
- `npm run dev` — Regenerate theme CSS and start Next.js dev server (Turbopack)
- `npm run build` — Regenerate theme CSS and build production static output
- `npm run start` — Start production server
- `npm run auth:setup` — Generate hashed admin credentials, session secret, and TOTP MFA URI
- `npm run audit` — Run `npm audit --audit-level=moderate`
