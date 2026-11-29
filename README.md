# Pioneer Cabinets & Flooring — Website

A premium, editorial website for **Pioneer Cabinets & Flooring** (Elyria, Ohio), built to turn visitors into qualified kitchen-cabinet leads. It includes the signature **Envision Your Kitchen** AI visualizer.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Supabase (Postgres + private storage) · OpenAI GPT Image (server-side) · Resend (email) · Vercel

---

## Contents

1. [Quick start (local)](#1-quick-start-local)
2. [Project structure](#2-project-structure)
3. [Environment variables](#3-environment-variables)
4. [Set up Supabase (leads + images)](#4-set-up-supabase)
5. [Connect the AI visualizer](#5-connect-the-ai-visualizer)
6. [Receiving leads](#6-receiving-leads)
7. [Admin dashboard](#7-admin-dashboard)
8. [Deploy to Vercel](#8-deploy-to-vercel)
9. [Before launch: replace placeholders](#9-before-launch-replace-placeholders)
10. [SEO, analytics & ads](#10-seo-analytics--ads)
11. [Security & cost controls](#11-security--cost-controls)
12. [Extending the site](#12-extending-the-site)

---

## 1. Quick start (local)

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
cp .env.example .env.local     # values can stay empty for a first run
npm run dev                    # http://localhost:3000
```

With an empty `.env.local` the site runs fully in **development fallback mode**:

- The visualizer runs in a clearly labeled **Demo mode** (no AI rendering, no cost). Results show your original photo marked “Demo — not an AI rendering”.
- Leads and uploaded images are kept **in memory** and printed to the terminal (lost on restart).
- In production (`NODE_ENV=production`) these fallbacks are disabled: lead and image storage require Supabase.

Other scripts: `npm run build`, `npm start`, `npm run typecheck`.

## 2. Project structure

```
src/
  app/                       Pages (App Router) + API routes
    page.tsx                 Homepage
    collections/             Collections index + /collections/[slug]
    gallery/ about/ contact/ quote/ privacy/ visualizer/ admin/
    api/leads/               Quote & consultation submissions
    api/visualizer/*         session, uploads, generate, jobs/[id], image/[kind]/[id], unlock
    api/admin/*              login, logout, settings
    api/cron/cleanup         Daily image-retention job
    sitemap.ts robots.ts opengraph-image.tsx
  components/                Layout, UI primitives, homepage sections, forms, gallery, admin
  components/art/CabinetArt  SVG kitchen illustrations used as photography placeholders
  content/                   ✏️  Business info, collections, gallery, testimonials, media
  lib/                       Server helpers (env, Supabase, security, rate limit, email, SEO, leads)
  modules/visualizer/        🔁  Self-contained "Envision Your Kitchen" module
    config.ts                Option catalog (door styles, finishes, counters…), schema, disclosure
    prompt.ts                Image-edit prompt builder (layout preservation rules)
    providers/               Provider interface + OpenAI + Demo providers
    server/                  Service, repository, storage, settings, visitor cookie
    client/                  The 5-step UI (upload → customize → generate → explore → quote)
supabase/migrations/0001_init.sql   Database schema, RLS and storage buckets
public/visualizer/example-kitchen.jpg   "Try our example kitchen" image (replace with a real photo)
```

Most day-to-day edits happen in **`src/content/`** — no code changes needed.

## 3. Environment variables

All variables are documented in **`.env.example`**. Server-only secrets never use the `NEXT_PUBLIC_` prefix and are only read inside API routes / server components, so they are never shipped to the browser.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | ✅ prod | Canonical URL (e.g. `https://www.pioneercabinets.com`) for SEO, sitemap, structured data |
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ prod | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ prod | Server-only key for writing leads and images |
| `OPENAI_API_KEY` | for live AI | Leave empty to keep Demo mode |
| `OPENAI_IMAGE_MODEL` | optional | Default `gpt-image-1.5`; any GPT Image model that supports `/v1/images/edits` |
| `OPENAI_IMAGE_QUALITY` | optional | `low` / `medium` / `high` default (admin setting overrides) |
| `OPENAI_INPUT_FIDELITY` | optional | `high` preserves the original photo more closely. **Set to empty** if your chosen model rejects this parameter |
| `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `LEAD_FROM_EMAIL` | recommended | Email notifications for new leads |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | optional | Cloudflare Turnstile spam protection on forms |
| `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | for /admin | Dashboard login (secret ≥ 16 random chars) |
| `IP_HASH_SALT` | ✅ prod | Random string used to hash IP addresses (raw IPs are never stored) |
| `CRON_SECRET` | ✅ prod | Protects `/api/cron/cleanup` (Vercel Cron sends it automatically) |
| `NEXT_PUBLIC_GA_ID` | optional | Google Analytics 4 measurement ID |
| `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | optional | Google Ads lead-conversion tracking |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | optional | Google Search Console HTML-tag verification code |

Generate random secrets with: `openssl rand -base64 32`

## 4. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of `supabase/migrations/0001_init.sql`, and run it. This creates:
   - `leads`, `visualizer_visitors`, `visualizer_sources`, `visualizer_generations`, `app_settings`
   - Row Level Security on every table with **no public policies** (only the server can access data)
   - Two **private** storage buckets: `visualizer` and `lead-uploads`
3. In **Project Settings → API**, copy the Project URL → `NEXT_PUBLIC_SUPABASE_URL` and the `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`.

> Never expose the service-role key in client code. This project only reads it in server files that import `server-only`.

## 5. Connect the AI visualizer

The visualizer is fully functional in Demo mode for testing. To turn on live AI generation:

1. Create an API key at [platform.openai.com](https://platform.openai.com) and set a **monthly spend limit** in the OpenAI billing settings.
2. Set `OPENAI_API_KEY` (and optionally `OPENAI_IMAGE_MODEL`, `OPENAI_IMAGE_QUALITY`, `OPENAI_INPUT_FIDELITY`).
3. Redeploy. The “Demo mode” badge disappears and the admin dashboard shows “Live AI”.
4. Generate a test design with the example kitchen and with a real phone photo. If you get an error mentioning `input_fidelity`, set `OPENAI_INPUT_FIDELITY=` (empty) and redeploy.
5. Check the real per-image cost in your OpenAI usage page and enter it in **/admin → Est. cost per design** so cost tracking is accurate.

**How it works**

1. The browser resizes the photo (max 1536 px, EXIF-rotated, JPEG) and uploads it with the visitor's consent.
2. The server validates the file by magic bytes, size and dimensions, stores it privately, and checks limits.
3. `POST /api/visualizer/generate` creates a job and returns immediately; the OpenAI call runs in Next.js `after()`.
4. The browser polls `GET /api/visualizer/jobs/:id`. Progress messages map to real job states (queued → processing → finalizing → completed). No fake percentages.
5. Images are streamed only to the visitor who created them (`/api/visualizer/image/...`, httpOnly cookie ownership check).
6. Downloads include a burned-in disclosure strip; every on-screen result shows the conceptual-visualization disclosure.

**Function duration:** generations usually take 30–120 seconds. The generate route sets `maxDuration = 300`. Make sure your Vercel plan allows this duration (Fluid Compute enabled — the default for new projects). If a job exceeds ~6 minutes it is automatically marked failed and does not consume the visitor's credit.

**Switching providers:** implement `ImageEditProvider` (`src/modules/visualizer/providers/types.ts`) for another API (Replicate, Stability, Google, etc.) and return it from `providers/index.ts`. Nothing else changes.

**Reusing the module on another site:** copy `src/modules/visualizer/`, `src/components/ui/BeforeAfterSlider.tsx`, the visualizer API routes and the visualizer tables from the migration. Edit the catalog in `config.ts` to match that business's products.

**Replace the example kitchen:** swap `public/visualizer/example-kitchen.jpg` for a real (ideally “before”) kitchen photo, ~1536×1024 JPEG. The bundled file is an illustration and produces illustration-like results.

## 6. Receiving leads

Every quote / consultation request:

- is validated server-side (Zod), protected by a honeypot, a minimum fill time, per-IP rate limiting, same-origin checks and (optionally) Turnstile;
- is stored in **Supabase → `leads`**, with optional photos in the private `lead-uploads` bucket;
- triggers an **email to `LEAD_NOTIFICATION_EMAIL`** via Resend with all details and 7-day links to photos;
- when sent from the visualizer, automatically attaches the **original photo, the generated design and the selections** (and those images are exempt from automatic deletion).

**Resend setup:** create an account, verify your domain, create an API key, then set `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL` (where leads go) and `LEAD_FROM_EMAIL` (a sender on your verified domain).

To review leads: the **/admin** dashboard shows the 25 most recent; the full records are in Supabase → Table Editor → `leads` (you can export CSV from there). Update the `status` column to track your pipeline.

## 7. Admin dashboard

Visit **`/admin`** (not indexed by search engines) and sign in with `ADMIN_PASSWORD`.

- Usage: designs in the last 24 h / 7 / 30 days, estimated 30-day cost, uploads, email unlocks, visualizer → quote conversions, total leads, failed generations.
- Configurable limits: enable/disable the visualizer instantly, free designs per visitor, extra designs after email, per-network daily cap, **global daily cap** (hard budget ceiling), upload size, cost estimate, image retention days and image quality.
- Integration status: Supabase, live AI vs demo, lead emails.

## 8. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project →** import the repository (framework preset: Next.js).
3. Add the environment variables from section 3 (Production + Preview).
4. Deploy. Then add your domain in **Project → Settings → Domains** and set `NEXT_PUBLIC_SITE_URL` to it; redeploy.
5. `vercel.json` schedules the daily cleanup cron (`/api/cron/cleanup`). Make sure `CRON_SECRET` is set; Vercel sends it automatically as a Bearer token.
6. Smoke test after deploy:
   - Submit the quote form → row appears in Supabase and the notification email arrives.
   - Run the visualizer with the example kitchen → design generates, slider works, download works.
   - Request a quote from the visualizer → lead contains the design.
   - Visit `/sitemap.xml`, `/robots.txt`, `/opengraph-image`.

## 9. Before launch: replace placeholders

Unverified information is **never invented**. It appears on the site as dashed “Placeholder” badges and is omitted from structured data until filled in.

| What | Where |
|---|---|
| Phone, email, street address, ZIP, hours, showroom details, social links, whether installation is offered | `src/content/site.ts` (each `null` value) |
| Nearby communities list (currently suggested, flagged “confirm”) | `src/content/site.ts → nearbyCommunities` |
| Logo | `src/components/layout/Logo.tsx` (typographic wordmark — swap for the official SVG) |
| Hero, About and collection photography | Add files to `public/images/` and set paths in `src/content/media.ts` |
| Gallery projects + before/after photos | `src/content/gallery.ts` (set `image`, `beforeImage`, `location`, `placeholder: false`) |
| Customer testimonials | `src/content/testimonials.ts` — only authentic reviews, with permission |
| Founder / company story, certifications, warranties | `src/app/about/page.tsx` (placeholder block) |
| Finish names & availability, door styles offered | `src/content/collections.ts` and `src/modules/visualizer/config.ts` |
| Privacy Policy review + effective date | `src/app/privacy/page.tsx` |
| Example kitchen photo for the visualizer | `public/visualizer/example-kitchen.jpg` |

Search the codebase for `Placeholder` / `null` in `src/content/` to find everything.

## 10. SEO, analytics & ads

Included: unique titles and meta descriptions per page, canonical URLs, Open Graph/Twitter cards (generated OG image), `HomeAndConstructionBusiness` JSON-LD with service areas (Elyria, Lorain County, Northeast Ohio), breadcrumb JSON-LD, XML sitemap, robots.txt (blocks `/api` and `/admin`), semantic HTML, image alt text, and target keywords: *kitchen cabinets Elyria Ohio*, *kitchen cabinetry Northeast Ohio*, *kitchen cabinets Lorain County*, *kitchen cabinet design Elyria*, *kitchen remodeling cabinetry*.

- **Google Search Console:** add the property, choose the HTML tag method and put the code in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`; then submit `https://yourdomain/sitemap.xml`.
- **Google Analytics 4:** set `NEXT_PUBLIC_GA_ID`. Custom events: `generate_lead`, `visualizer_upload`, `visualizer_generate`, `visualizer_complete`, `visualizer_email_unlock`, `visualizer_download`. Mark `generate_lead` as a key event.
- **Google Ads:** set `NEXT_PUBLIC_GOOGLE_ADS_ID` (AW-XXXXXXX) and `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`; a conversion fires on each successful lead.
- **Google Business Profile:** once the address/phone are filled in `site.ts`, keep them identical to your Business Profile (NAP consistency matters for local SEO).
- Consider a cookie-consent banner if you add marketing tags beyond basic analytics.

## 11. Security & cost controls

- API keys live only in server env vars; the OpenAI call happens server-side.
- Uploads: consent required, magic-byte type check (JPG/PNG/WebP), size limit, minimum dimensions, client-side downscaling.
- Images are in **private** buckets and served only to their owner (cookie-bound visitor ID) or via short-lived signed links in owner emails.
- Rate limits: per-IP burst limits (in-memory) + durable database limits (per visitor, per IP per day, global per day). Failed generations don't consume credits.
- Email gate: first design free (configurable), more after email.
- Retention: visualizer images not attached to a lead are deleted after the configured number of days.
- Same-origin checks on all POST endpoints; security headers in `next.config.ts`; raw IPs are never stored (salted hash only).
- Admin: password + HMAC-signed, httpOnly, `SameSite=Strict` session cookie, rate-limited login.

## 12. Extending the site

The structure leaves room for: online catalogs and pricing (`src/content/collections.ts` → move to a CMS or Supabase table), instant estimates (new API route + form), online scheduling (embed Cal.com/Calendly in the consultation flow), customer accounts and saved designs (Supabase Auth + `visualizer_visitors` → user link), CRM integrations (forward from `src/app/api/leads/route.ts` after `saveLead`), and additional showroom locations (extend `site.ts` and the JSON-LD helper in `src/lib/seo.ts`).

---

**AI disclosure:** All generated images are conceptual visualizations and do not guarantee exact product appearance, dimensions, pricing or installation feasibility. This notice is shown with every result and burned into downloaded images.
