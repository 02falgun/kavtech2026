# Security & Performance Checklist

This project implements the application-layer controls for security and high-traffic performance. Edge/infrastructure controls (DNS, CDN WAF, GitHub branch protection) must be enabled in your hosting dashboard.

## Security
- [x] **HTTPS & security headers** — Configured in `next.config.ts`: `Strict-Transport-Security` (2 years, `includeSubDomains; preload`), `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `poweredByHeader: false`.
- [ ] **WAF & DDoS protection** *(app layer ready; enable edge rules in dashboard)* — `src/proxy.ts` blocks common scanner paths (`/.env`, `/wp-admin`, `/.git`, etc.) and oversized API payloads. For 1,000+ concurrent users / DDoS defense, proxy DNS through **Cloudflare** (enable Bot Fight Mode + Managed WAF Rules + DDoS Protection) or **Vercel Firewall**.
- [x] **Rate limiting & bot protection** — Distributed-ready limiter in `src/lib/rate-limit.ts` (uses Upstash Redis when configured, bounded in-memory fallback otherwise):
  - `/api/auth/login`: 5 attempts / 15 min per IP
  - `/api/contact`: 5 submissions / 10 min per IP + honeypot + HMAC-signed stateless math challenge + optional Cloudflare Turnstile (`TURNSTILE_SECRET_KEY`)
  - `/api/console/content`: 60 saves / min per session
- [x] **No exposed secrets** — Zero hardcoded credentials or tokens. `.env.local` is gitignored. See `.env.example` and generate hashed credentials via `npm run auth:setup`. Old Levithon GitHub `origin` remote has been removed.
- [x] **Dependency scanning** — Removed unused/vulnerable packages (`tailwind-bootstrap-grid`, `@tailwindcss/typography`, `gsap`, `lenis`). `npm audit --audit-level=low` reports **0 vulnerabilities**. Run `npm run audit` regularly.
- [x] **MFA & protected deployments** — Built-in RFC 6238 TOTP MFA (`src/lib/totp.ts`, works with Google Authenticator / Authy / 1Password) enforced when `CONSOLE_TOTP_SECRET` is set. `scrypt` password hashing + `timingSafeEqual` + HMAC-SHA256 `HttpOnly; Secure; SameSite=Lax` cookie (`__Host-kkt_session` on HTTPS). Enable MFA on your new GitHub, Vercel/Cloudflare, and DNS accounts, plus branch protection on `main`.

## Performance (1,000+ Concurrent Traffic)
- [x] **Static HTML generation** — All public routes (`/`, `/projects`, `/experience`, `/skills`, `/about`, `/contact`, `/privacy-policy`) use SSG + ISR (`revalidate = 3600`) with instant on-demand `revalidatePath()` when saving in `/console`.
- [x] **CDN & browser caching** — `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` on `/assets/*` and `/images/*`, immutable hashing on `_next/static/*`, and `no-store, private` on `/console`, `/signin`, and `/api/*`.
- [x] **Optimized images & fonts** — Self-hosted `Plus Jakarta Sans` via `next/font/google` (`display: "swap"`). Assets reduced from **13.5 MB → 2.1 MB** (84% reduction), explicit `width`/`height` attributes, `fetchPriority="high"` on LCP hero sky.
- [x] **Minimal JavaScript** — Removed unused `gsap`, `lenis`, `tailwind-bootstrap-grid`, and `@tailwindcss/typography`. Public pages are Server Components with minimal client islands.
- [x] **Lazy loading & compression** — `compress: true` in `next.config.ts`, `loading="lazy"` on below-the-fold images, `content-visibility: auto` (`.cv-auto`) on below-the-fold sections. External broken SVG stats endpoints removed.

## Quick Setup for `/console` & `/signin`
1. Run `npm run auth:setup` locally to generate your `scrypt` password hash, session secret, and optional TOTP MFA secret.
2. Copy the printed lines into `.env.local` (for local dev) and into your hosting provider's encrypted environment variables (for production).
3. Scan the printed `otpauth://` URI in Google Authenticator / Authy / 1Password.
4. For persistent edits with **Supabase** (recommended on Vercel/serverless): run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor, then set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and server-only `SUPABASE_SECRET_KEY` (never expose the secret key with `NEXT_PUBLIC_`). Upstash Redis is also supported as an alternative.
5. Push this repo to your new GitHub repository with:
   ```bash
   git remote add origin <your-new-github-url>
   git push -u origin main
   ```
