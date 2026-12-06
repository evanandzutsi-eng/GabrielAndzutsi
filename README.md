# Dr. Gabriel Akwashiki Andzutsi — Academic Portfolio

A single-page academic portfolio for **Dr. Gabriel Akwashiki Andzutsi**, an Economics educator, researcher and author. The site presents documented publications, research interests, teaching areas, academic profile, a book feature and a student learning hub in a premium navy, cream and gold design.

> **Live:** https://gabrielandzutsi.vercel.app
> **Repository:** https://github.com/evanandzutsi-eng/GabrielAndzutsi
>
> The site deliberately marks unverified details instead of presenting them as facts. See [CONFIRMATIONS.md](CONFIRMATIONS.md) before public launch.

## Technology

- **React 19** + **TypeScript 7**
- **Vite 8** for development and production builds
- **lucide-react** for interface icons
- Self-hosted variable fonts: **Fraunces** (display) and **Inter** (text)
- Modular CSS with design tokens; no UI framework
- Build-time prerendering for crawlable HTML and per-page SEO metadata

## Features

- Responsive single-page layout with sticky navigation, mobile menu and active-section tracking
- Documented publication records with full metadata, DOI/PDF links, summaries, methodology and reported findings
- Publication filtering by year with an accessible live region
- Owner-supplied doctoral portrait integrated into the hero with descriptive alternative text
- Owner-supplied book cover for *Intermediate Macroeconomics* with title, authors, publisher and ISBN reproduced from the printed cover; publication year left pending
- Click-to-call telephone number and WhatsApp link in the contact section, alongside email and LinkedIn
- Education section publishing the degrees and lectureship stated on the owner-supplied book cover, with award dates marked as not supplied
- Academic profile section separating **owner-supplied**, **documented**, **publicly listed but unconfirmed** and **awaiting confirmation** information
- Contact form with client-side validation:
  - default mode prepares an email in the visitor's own mail application (`mailto:`)
  - optional HTTP endpoint mode for real form delivery
  - honeypot spam field and clear success/error states
  - never claims delivery when no endpoint is configured
- SEO: canonical URL, Open Graph/Twitter cards, Person and ScholarlyArticle JSON-LD, sitemap, robots and a generated 1200×630 social image
- Accessibility: skip link, landmarks, labelled form controls, focus styles, reduced-motion support and keyboard-operable navigation
- Prerendered HTML so content is visible without waiting for JavaScript

## Requirements

- **Node.js 20.19+** (22 LTS or 24 recommended)
- npm 10+
- A modern browser (Chrome, Edge, Firefox or Safari)

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

### Environment variables

Create `.env` from `.env.example`. Only public, build-time values belong here.

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | Yes for launch | Canonical origin used in canonical tags, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt`. No trailing slash needed. |
| `VITE_CONTACT_EMAIL` | No | Public contact address. Defaults to `akwashandzutsi7@gmail.com` from the profile data. |
| `VITE_CONTACT_ENDPOINT` | No | Public URL accepting a JSON `POST` for the contact form. Leave blank to use the `mailto:` fallback. |

Do **not** put API secrets, private keys or SMTP credentials in any `VITE_*` variable. Vite exposes them to the browser.

The build works without a `.env` file by falling back to `https://example.com` and the profile email, but `VITE_SITE_URL` **must** be set to the real domain before deployment.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check, build the client, build the SSR entry, prerender `dist/index.html`, and generate `sitemap.xml` + `robots.txt` |
| `npm run preview` | Serve the production build locally on port 4173 |
| `npm run check` | Run content, structural, link and factual-guardrail checks against `dist/index.html` |
| `npm run audit:browser` | Run the Chrome DevTools accessibility and interaction audit. Requires a running preview server and Chrome. |
| `npm run clean` | Remove `dist` and `dist-server` |

### Recommended verification sequence

```bash
npm run build
npm run check
npm run preview
# in a second terminal:
npm run audit:browser
```

## Project structure

```text
.
├─ index.html                 # Vite entry, base SEO metadata, static Person JSON-LD
├─ src/
│  ├─ App.tsx                 # Section composition
│  ├─ config.ts               # Public environment configuration
│  ├─ entry-server.tsx        # SSR entry used for prerendering
│  ├─ components/             # UI sections and reusable components
│  ├─ data/                   # Editable content records
│  │  ├─ profile.ts           # Identity, biography, affiliation, education status
│  │  ├─ publications.ts      # Documented publication metadata
│  │  ├─ researchInterests.ts # Research themes
│  │  ├─ teaching.ts          # Teaching areas reflected in research
│  │  └─ learning.ts          # Book and learning-hub records
│  ├─ lib/contact.ts          # Validation and mailto builder
│  └─ styles/                 # Tokens, base, layout, components, sections, responsive
├─ scripts/
│  ├─ prerender.mjs           # Prerender + sitemap/robots generation
│  ├─ check-content.mjs       # Automated content guardrails
│  └─ browser-audit.mjs       # Chrome CDP visual/accessibility audit
├─ public/                    # Portrait, favicon, social image, robots and sitemap
├─ docs/                      # Audit report and screenshots
├─ legacy-static/             # Original static prototype, preserved for reference
├─ DEPLOYMENT.md
├─ CONFIRMATIONS.md
├─ TESTING.md
└─ agent.md                   # Guide for future contributors and AI agents
```

## Editing content

All copy that is likely to change is kept in `src/data/`:

- **Profile and biography:** `profile.ts`
- **Publications:** `publications.ts` — keep title, authors, journal, volume, issue, pages, DOI/URL and dates exactly as the publisher record shows.
- **Research interests:** `researchInterests.ts`
- **Teaching areas:** `teaching.ts`
- **Book and student hub:** `learning.ts`

After editing, run `npm run build` and `npm run check`. The check fails if required sections, publication links, metadata or factual guardrails regress.

### Portrait

The hero uses the owner-supplied photograph at `public/portrait.jpg` (1099 × 1280), rendered by `src/components/Portrait.tsx` with explicit dimensions, descriptive `alt` text and eager loading. Do not replace it with a stock or generated likeness.

If the owner supplies a new photograph:

1. Save the approved image under `public/` and update `profile.portrait` and `profile.portraitAlt` in `src/data/profile.ts`.
2. Keep the intrinsic `width` and `height` attributes in `Portrait.tsx` aligned with the new file to avoid layout shift.
3. Optimise the file, confirm publication permission and rerun `npm run build`, `npm run check` and `npm run audit:browser`.

## Contact form behaviour

- **No endpoint configured (default):** the form validates the fields and opens a pre-filled `mailto:` message in the visitor's email application. The page states that nothing is stored on the website.
- **Endpoint configured:** the form sends a JSON `POST` with `name`, `email`, `subject` and `message`. The success message is shown only after a successful HTTP response. Errors direct the visitor to the public email address.
- The endpoint must validate and sanitise input server-side, apply rate limiting/spam protection and return a 2xx status on success. Do not expose credentials in client code.

## Integrations

Nothing is connected by default. No analytics, advertising, CRM, newsletter, database, CMS or student information system is included.

| Integration | Status |
| --- | --- |
| Publication DOI/publisher PDFs | Outbound links only |
| LinkedIn profile | Outbound link only |
| Email | `mailto:` fallback; optional JSON form endpoint |
| Fonts | Self-hosted; no Google Fonts request |
| Search engines | Sitemap and robots generated; not submitted to any search console |
| Analytics / tracking | None |
| Payments / purchases | None |

## SEO and prerendering

`npm run build` produces:

1. a client bundle in `dist/assets/`
2. an SSR bundle in `dist-server/`
3. a prerendered `dist/index.html` containing the full page markup
4. `dist/sitemap.xml` and `dist/robots.txt` using `VITE_SITE_URL`

The page is still a single URL with in-page anchors; the prerender improves crawlability and first paint rather than creating separate routes.

## Deployment

The site is deployed on Vercel at **https://gabrielandzutsi.vercel.app**, using the free `*.vercel.app` subdomain. The GitHub repository at **https://github.com/evanandzutsi-eng/GabrielAndzutsi** is connected to the Vercel project, so pushes to `main` deploy to production automatically. Build settings are pinned in `vercel.json` (Vite, `npm run build`, output `dist`).

See [DEPLOYMENT.md](DEPLOYMENT.md) for redeployment, Netlify and generic static-hosting instructions.

No custom domain has been purchased. The public contact email and LinkedIn profile remain subject to owner confirmation.

## Factual integrity

This is a real person's professional website. The project follows strict rules:

- No invented qualifications, degree titles, academic ranks, employment history, awards, memberships, grants, citations, metrics, testimonials or contact details.
- The “Dr.” title was supplied by the site owner. Following owner approval on 6 December 2026, the Education section publishes the degree titles and institutions stated on the book cover: PhD in Economics Education (Nasarawa State University, Keffi), M.Sc. in Economics Education (University of Jos) and B.Sc. Ed. in Economics (Nasarawa State University, Keffi). Award dates and certificates have not been supplied.
- The hero portrait is the owner-supplied photograph. It must not be replaced with a stock or generated likeness.
- Publication records are limited to the three documented works and are labelled with their reported methodology and findings.
- The book cover for *Intermediate Macroeconomics* was supplied by the owner. Title, subtitle, authorship, publisher and ISBN are reproduced from the printed cover. The publication year, edition and page count are not shown and remain pending.
- *An Introduction to Mathematics for Economics Made Easy* is still presented only as identified in a 2020 author biography, with its publication details pending.
- The telephone number was supplied by the owner for the site. It is published as a click-to-call link and, after owner approval, as a WhatsApp link to the same number.
- The “Lecturer, Department of Economics, College of Education, Akwanga” appointment is published from the book-cover biography after owner approval. Current status and institutional email remain unconfirmed.
- Research interests and teaching areas are editorial summaries of documented work, not claims of an official list or a confirmed teaching record.
- The site is a personal academic portfolio, not an official College of Education, Akwanga website.

Read [CONFIRMATIONS.md](CONFIRMATIONS.md) for the full register of items that must be confirmed before launch.

## Testing

See [TESTING.md](TESTING.md) for the automated and browser-based test report, including viewports, interaction results, accessibility checks and known limitations.

## Legacy prototype

The original static prototype is preserved at `legacy-static/index.html` for design reference. It is not part of the production build.

## Ownership

Content and personal information belong to Dr. Gabriel Akwashiki Andzutsi. No open-source licence is granted unless the owner adds one.
