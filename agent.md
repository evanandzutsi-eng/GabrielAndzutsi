# Agent Guide — Gabriel Akwashiki Andzutsi Academic Portfolio

## Purpose

This repository contains the official academic portfolio for **Gabriel Akwashiki Andzutsi**, an Economics educator, researcher and author. It is a personal academic website, not an official website of the College of Education, Akwanga, and must not imply institutional endorsement.

The site is built and ready to deploy, but it is **not yet deployed**. Several personal details remain unconfirmed. Accuracy takes priority over completeness.

## Architecture

- **React 19 + TypeScript 7 + Vite 8**
- Single page with in-page anchors; no client-side router
- Build-time prerender via `src/entry-server.tsx` and `scripts/prerender.mjs`
- Self-hosted variable fonts (`@fontsource-variable/fraunces`, `@fontsource-variable/inter`)
- Icons from `lucide-react`; custom LinkedIn SVG in `src/components/icons.tsx`
- Modular CSS in `src/styles/` with tokens in `tokens.css`
- No backend, database, analytics, tracking or third-party embeds

### Important files

| Path | Responsibility |
| --- | --- |
| `src/App.tsx` | Section order and page composition |
| `src/data/profile.ts` | Name, title, portrait metadata, roles, biography, affiliation, education status, contact details |
| `src/data/publications.ts` | The three documented publication records |
| `src/data/researchInterests.ts` | Seven research themes |
| `src/data/teaching.ts` | Teaching areas reflected in research |
| `src/data/learning.ts` | Book record (cover, printed metadata) and learning-hub categories |
| `src/config.ts` | Public env configuration |
| `src/lib/contact.ts` | Validation and `mailto:` construction |
| `src/components/Portrait.tsx` | Hero portrait image, alt text and caption |
| `public/portrait.jpg` | Owner-supplied doctoral portrait (1099 × 1280) |
| `public/book-cover.jpg` | Owner-supplied front cover of *Intermediate Macroeconomics* (754 × 1010) |
| `src/components/BookSection.tsx` | Book cover and printed metadata |
| `src/components/Contact.tsx` | Contact form, email/phone/LinkedIn methods and delivery states |
| `src/components/StructuredData.tsx` | WebSite, Book and ScholarlyArticle JSON-LD |
| `index.html` | Base metadata, Person JSON-LD, Vite entry |
| `scripts/prerender.mjs` | Prerender, sitemap and robots generation |
| `scripts/check-content.mjs` | Content and structural regression checks |
| `scripts/browser-audit.mjs` | Chrome CDP visual, interaction and accessibility audit |
| `legacy-static/index.html` | Original static prototype, reference only |

## Content integrity — critical

This is a real person's professional record. Never invent or silently upgrade a detail.

### Never add without explicit confirmation

- Qualifications, degree titles, disciplines, graduation dates or award dates beyond what is published below
- Academic rank, current appointment, employment history or institutional email beyond what is published below
- Awards, memberships, grants, citations, h-index or other metrics
- Testimonials, endorsements or student outcomes
- Photographs other than the owner-supplied portrait and book cover; never use stock portraits or generated likenesses
- Phone numbers, office addresses, social profiles or contact details
- Publication records beyond the three documented works
- Publisher, year, ISBN, edition, page count or authorship claims beyond what is printed on the owner-supplied book cover
- Claims that the site is an official institutional website

### Current factual status

- **Name and title:** displayed as “Dr. Gabriel Akwashiki Andzutsi”. The “Dr.” title was supplied by the site owner. Following the owner's approval on 6 December 2026, the Education section publishes the degrees stated on the book cover: PhD in Economics Education (Nasarawa State University, Keffi), M.Sc. in Economics Education (University of Jos) and B.Sc. Ed. in Economics (Nasarawa State University, Keffi). Award dates are unknown; do not invent them.
- **Portrait:** the hero uses the owner-supplied photograph `public/portrait.jpg` (1099 × 1280) with descriptive alt text. Do not replace it with a stock or generated likeness.
- **Telephone:** +234 807 457 0809, supplied by the owner for publication as a click-to-call link, with an approved WhatsApp link (`https://wa.me/2348074570809`) to the same number. Do not add other messaging links without confirmation.
- **Attribution:** on 6 December 2026 the owner confirmed that the site content may be attributed to him. The hero introduction, perspective quote and research themes are presented without “editorial” or “proposed” disclaimers. Do not reintroduce those notes. Facts that were never supplied (award dates, book year, edition, page count) are omitted rather than invented.
- **Affiliation:** Department of Economics, College of Education, Akwanga, Nasarawa State, Nigeria. The “Lecturer” rank is published from the book cover; the current status and institutional email remain unconfirmed.
- **Email:** `akwashandzutsi7@gmail.com`, taken from the 2024 journal article and configurable through `VITE_CONTACT_EMAIL`. The site notes its source.
- **LinkedIn:** `https://ng.linkedin.com/in/andzutsi-gabriel-akwashiki-phd-021090307`, shown as a professional profile.
- **Postgraduate entry:** Nasarawa State University, Keffi (2021–2025) and the listed doctoral research topic come from a public professional profile. The degree and institution match the book-cover biography; the award date is not confirmed.
- **Publications:** three documented works (2025 concept mapping; 2024 educational attainment and income; 2020 item sequencing). Keep metadata and links aligned with the publisher records in `src/data/publications.ts`.
- **Book:** *Intermediate Macroeconomics: Theory, Policy and the Nigerian Economy* (Animation Publishers, ISBN 978-62116-7-1) is co-authored with Zhelo Job Ibrahim. Title, subtitle, authors, publisher, ISBN and cover come from the owner-supplied cover. Publication year, edition and page count are not shown and remain pending; do not invent them. *An Introduction to Mathematics for Economics Made Easy* remains a secondary, unconfirmed mention from a 2020 author biography.
- **Teaching:** the five areas describe subjects reflected in documented research. No courses, student levels, appointments or length of experience are confirmed.
- **Student hub:** categories only. No files, grades, lecture notes, course codes or LMS features exist.

See `CONFIRMATIONS.md` for the launch-blocking register.

## Editing rules

- Keep factual claims supported by `src/data/` records or clearly labelled as editorial.
- Preserve the distinction between **documented**, **publicly listed but unconfirmed** and **awaiting confirmation**.
- Keep the contact form honest: it must not say a message was sent unless an endpoint returned success.
- Use semantic HTML and a logical heading order. Keep exactly one `h1`.
- Keep controls keyboard-accessible and labelled. Preserve `aria-expanded`, `aria-controls`, `aria-live` and visible focus styles.
- Respect `prefers-reduced-motion`.
- External links that open a new tab need `rel="noopener noreferrer"`.
- Do not add fake counters, testimonials, downloads, deadlines, grades or non-functional controls.
- Do not add dependencies for features that can be implemented cleanly with the existing stack.
- Do not overwrite client-supplied assets.
- Keep the design language: navy, cream, muted gold, Fraunces display type, Inter body type, restrained motion.

## Contact form

Default behaviour (`VITE_CONTACT_ENDPOINT` empty):

1. Validate name, email, enquiry type and message.
2. Open a pre-filled `mailto:` message in the visitor's email application.
3. State that the website does not store the message.

Endpoint behaviour (`VITE_CONTACT_ENDPOINT` set):

1. `POST` JSON `{ name, email, subject, message }`.
2. Show success only for a 2xx response.
3. Show an error that directs the visitor to the public email on failure.

The endpoint must validate and sanitise input server-side, apply spam protection/rate limiting and keep credentials off the client. Never put secrets in `VITE_*` variables.

## Build and validation

```bash
npm install
cp .env.example .env
npm run build
npm run check
npm run preview
npm run audit:browser   # separate terminal; requires Chrome
```

`npm run build` runs TypeScript, the client build, the SSR build and the prerender step. It must finish with a prerendered `dist/index.html`, `dist/sitemap.xml` and `dist/robots.txt`.

`npm run audit:browser` uses the locally installed Chrome through the DevTools Protocol. Set `CHROME_PATH` if Chrome is not at the default Windows path. The preview server must be running at `http://127.0.0.1:4173/` or set `PREVIEW_URL`.

### Validation checklist for every change

- [ ] `npx tsc --noEmit` passes
- [ ] `npm run build` passes and prerenders the full page
- [ ] `npm run check` passes
- [ ] Browser audit reports no console errors or horizontal overflow
- [ ] Mobile menu opens, closes, updates `aria-expanded` and locks background scroll
- [ ] Publication filters update the count and live region
- [ ] Invalid form submission shows field errors and focuses the first invalid field
- [ ] The form does not claim delivery without an endpoint
- [ ] Internal anchors resolve; external links keep `rel="noopener noreferrer"`
- [ ] All factual claims are supported or labelled for confirmation
- [ ] The owner-supplied portrait is present, loads correctly and has descriptive alt text
- [ ] The owner-supplied book cover is present, loads correctly and its printed metadata matches `src/data/learning.ts`
- [ ] The click-to-call phone link resolves and matches `profile.phoneHref`
- [ ] The published degrees and “Lecturer” rank match `src/data/profile.ts` and the owner-approved book cover wording
- [ ] No stock portrait, placeholder or invented credential is presented as real

## Deployment guardrails

- The site is live on Vercel at `https://gabrielandzutsi.vercel.app` with GitHub auto-deploy from `main`. Do not change hosting, purchase a domain, connect external services or send messages without the project owner's explicit approval.
- Before deployment, set `VITE_SITE_URL` to the real HTTPS origin and confirm the email and LinkedIn profile are approved for publication.
- Deploy the `dist/` directory. Do not deploy `dist-server/`, `node_modules/`, `.env`, `.chrome-audit/` or local screenshots.
- No redirects or SPA rewrite rules are required: the site is a single prerendered page with hash anchors.
- If a form endpoint is added, test a real submission and confirm the provider's spam/privacy terms before launch.
- After deployment, verify the canonical URL, Open Graph image, `sitemap.xml`, `robots.txt`, contact behaviour and mobile layout on the live domain.

## Known limitations

- Award dates and certificates for the published degrees are unconfirmed; the titles and institutions come from the book cover.
- The lectureship is published from the book cover; current status and institutional email remain unconfirmed.
- No confirmed teaching record or student resources.
- The publication year, edition and page count for *Intermediate Macroeconomics* are unconfirmed.
- The contact form has no delivery backend by default.
- The site has not been tested in Safari or Firefox; Chrome-based browser audit only.
- The working directory is a Git repository (`main`) connected to the Vercel project for automatic production deploys.

## Agent operating rules

1. Make focused changes and preserve the established visual identity.
2. Investigate existing files before deleting or overwriting them.
3. Explain assumptions and list client confirmations still required.
4. Prefer omission or neutral wording over an unverified claim.
5. If a task needs credentials, private data or a third-party account, prepare the integration safely and request authorised configuration rather than inventing values.
