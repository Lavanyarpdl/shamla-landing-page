# Shamlatech AI Landing Page (Vue 3 + Vite)

Responsive, SEO-optimized, AI-crawler-friendly landing page built with Vue 3 and Vite, based on the [Shamlatech AI reference site](https://shamla-tech-aivercelapp.vercel.app/).

## Quick Start

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Features Implemented

### 1. Performance & Core Web Vitals
- Self-hosted **Latin-only** variable fonts (`Inter Variable` & `Geist Mono Variable` in `public/fonts/`) with `font-display: swap` and `<link rel="preload">` for instant text rendering (removed 11 unused multi-script font subsets).
- Self-hosted hero/footer artwork (`/images/home/core-poster.webp`) with explicit `width`/`height` attributes (zero CLS), `fetchpriority="high"` on desktop hero, `loading="lazy"` in footer, and `<picture media="(min-width: 641px)">` so mobile devices skip downloading hidden desktop artwork.
- Above-the-fold hero copy renders immediately without opacity delay to optimize LCP.
- Scroll-driven animations throttled with `requestAnimationFrame` (`src/useScroll.js`) and full `prefers-reduced-motion` support.
- Immutable caching and security headers configured in `vercel.json`.

### 2. SEO
- Complete metadata (`title`, `description`, `keywords`, `robots`, `author`, `theme-color`), canonical URL, Open Graph tags (with generated `/images/og-default.jpg`), and Twitter Card tags in `index.html`.
- `public/sitemap.xml` and `public/robots.txt`.
- Rich JSON-LD `@graph` structured data: `Organization`, `WebSite`, `WebPage`, `Service`, `DefinedTermSet` (6 AI glossary terms), and `FAQPage` (all 12 FAQs).
- Proper semantic landmarks (`header`, `main`, `section`, `aside`, `footer`, skip-to-content link), heading hierarchy (`h1` → `h2` → `h3`), ARIA accordions/controls, and internal anchor navigation (`#story`, `#industries`, `#challenges`, `#terms`, `#faq`, `#contact`).

### 3. AI Visibility
- `public/llms.txt` following the `llmstxt.org` specification with structured company facts, services, industries, glossary, FAQ Q&As, and contact details.
- `public/robots.txt` explicitly configured for AI search & assistant crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `anthropic-ai`, `Google-Extended`, `PerplexityBot`, `Perplexity-User`, `Applebot-Extended`, `Meta-ExternalAgent`, `Meta-ExternalFetcher`, `Amazonbot`).

### 4. Lead Form Integration
- Consultation enquiry form in `src/components/ContactForm.vue` collects Name, Work Email, Company (optional), Country, and Project Description.
- Submits directly via JSON `POST` to the [EmailJS](https://www.emailjs.com) REST API (`https://api.emailjs.com/api/v1.0/email/send`) — zero backend, zero extra npm packages, and **no Gmail App Password required** (uses Google OAuth in the EmailJS dashboard).
- Includes client-side validation, honeypot spam protection, loading/error states with a `mailto:` fallback to `prakash@shamlatech.com`, and a confirmation view.
- **Setup**:
  1. Sign up free at [emailjs.com](https://www.emailjs.com) → **Email Services** → **Add New Service** → **Gmail** → connect your Google account via OAuth. Copy the **Service ID**.
  2. **Email Templates** → **Create New Template**:
     - **To Email**: `{{to_email}}` *(receives `prakash@shamlatech.com` automatically — or hardcode `prakash@shamlatech.com`)*
     - **Reply To**: `{{reply_to}}`
     - **Subject**: `New AI project enquiry from {{from_name}}`
     - **Body**: uses `{{from_name}}`, `{{from_email}}`, `{{company}}`, `{{country}}`, `{{message}}`
     - Copy the **Template ID**.
  3. **Account → General** → copy the **Public Key**.
  4. Put all 3 values in `.env.local` (for local testing) and in **Vercel → Project Settings → Environment Variables** before deploying:
     - `VITE_EMAILJS_SERVICE_ID`
     - `VITE_EMAILJS_TEMPLATE_ID`
     - `VITE_EMAILJS_PUBLIC_KEY`

### 5. Homepage Sections Covered
- Header (with mega-menu & mobile drawer)
- AI Development Company · USA and Dubai (Hero)
- The ShamlaTech Story (+ At a Glance)
- Where AI Meets Everyday Business (+ What Gets in the Way)
- AI Terms, Made Simple (Glossary)
- FAQ (12 questions)
- Get Started (Lead Enquiry Form)
- Footer

## Deploying on Vercel

1. Push changes to GitHub.
2. Import the `shamla-vue` directory as the **Root Directory** in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. If using a custom Vercel domain instead of `https://ai.shamlatech.com/`, update the canonical URL references in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`.
