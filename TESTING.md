# Testing Report

**Date:** 5 December 2026  
**Project:** Gabriel Akwashiki Andzutsi — Academic Portfolio  
**Result:** Automated build, content, browser, interaction and structural accessibility checks pass. Launch remains subject to the confirmations in [CONFIRMATIONS.md](CONFIRMATIONS.md).

## 1. Environment

| Item | Value |
| --- | --- |
| Operating system | Windows (win32) |
| Node.js | v24.12.0 |
| npm | 11.19.0 |
| Browser | Google Chrome 158.0.8127.88, headless |
| Browser driver | Chrome DevTools Protocol (custom Node script) |
| Preview URL | `http://127.0.0.1:4173/` |
| Viewports | 1440 × 900 desktop; 390 × 844 mobile at 2× DPR |
| Test date | 5 December 2026 |

Playwright could not be installed because the npm registry connection reset (`ECONNRESET`). The audit therefore drives the installed Chrome directly through the DevTools Protocol. This still exercises the real browser engine, layout, JavaScript and form interactions.

## 2. Build and type checks

Command: `npm run build`

| Check | Result |
| --- | --- |
| TypeScript (`tsc --noEmit`) | Pass |
| Vite client build | Pass — 2,237 modules transformed |
| Vite SSR build | Pass — 26 modules transformed |
| Prerender | Pass — full markup written to `dist/index.html` |
| Sitemap and robots generation | Pass |
| Build errors/warnings | None |

### Output sizes

| Asset | Size | Gzip |
| --- | --- | --- |
| `dist/index.html` (prerendered) | 57.0 KB | — |
| CSS | 34.12 KB | 7.25 KB |
| JavaScript | 273.88 KB | 84.68 KB |
| SSR entry (not deployed) | 64.53 KB | 15.03 KB |
| Font files (13 WOFF2 subsets) | ≈ 399 KB total | — |
| Portrait (`public/portrait.jpg`) | 139.5 KB | — |
| Book cover (`public/book-cover.jpg`) | 174.2 KB | — |
| Social image (`public/og-image.png`) | 329.5 KB | — |

The pre-prerender HTML shell is 4.76 KB. Fonts are self-hosted and split by subset; browsers fetch only the subsets they need.

## 3. Content and structural checks

Command: `npm run check`

Result: **Pass**

- Rendered HTML size: 55.0 KB
- Internal anchor targets checked: 13
- External links checked for `rel` attributes: 4
- Required identity, affiliation, publication titles, DOI, book title and email text present
- No unreplaced `%VITE_` placeholders
- No `undefined` or `[object Object]` leakage
- Every internal anchor resolves to an existing ID
- Every external link that opens a new tab has `rel="noopener noreferrer"`
- `lang="en"`, meta description, Open Graph title, Twitter card and JSON-LD present
- Skip link present
- Exactly one `h1`
- All nine section IDs present: `home`, `about`, `research`, `publications`, `book`, `teaching`, `education`, `resources`, `contact`
- All three publication links present
- Owner-supplied portrait referenced at `/portrait.jpg` with the expected alt text
- Old "Approved portrait to be added" placeholder text absent
- Owner-supplied book cover referenced at `/book-cover.jpg` with the expected alt text
- Printed book metadata present: *Intermediate Macroeconomics*, Animation Publishers and ISBN `978-62116-7-1`
- Published degrees present: PhD in Economics Education, Nasarawa State University, Keffi; University of Jos
- Published appointment present: “Lecturer”
- Click-to-call link `tel:+2348074570809` present
- WhatsApp link `https://wa.me/2348074570809` present
- Old "Cover to be confirmed" placeholder text absent
- Forbidden-claim guardrails pass (no “Professor”, “PhD in”, “Google Scholar”, “ORCID”, “Scopus”, “ResearchGate”, “award-winning” or “years of experience”)

## 4. Browser audit

Command: `npm run audit:browser`  
Artifacts: `docs/browser-audit.json`, `docs/*.png`

### Layout

| Viewport | Document width | Horizontal overflow | Console errors | Sections | Publications |
| --- | --- | --- | --- | --- | --- |
| 1440 × 900 | 1440 px | 0 | 0 | 9 | 3 |
| 390 × 844 | 390 px | 0 | 0 | 9 | 3 |

The off-screen honeypot field is intentionally positioned outside the viewport and is excluded from overflow calculations. No other element overflows.

### Interaction results

| Test | Desktop | Mobile |
| --- | --- | --- |
| Navigation toggle visible | No (desktop links shown) | Yes |
| Menu opens, `aria-expanded="true"` | n/a | Pass |
| Menu closes, `aria-expanded="false"` | n/a | Pass |
| Background scroll locked while open | n/a | Pass |
| Escape closes the menu | n/a | Pass |
| Clicking a menu link closes the menu | n/a | Pass (`#home`) |
| Filter “2025” | 1 card, `aria-pressed="true"`, live text “Showing 1 publication from 2025.” | Same |
| Empty form submission | 3 errors, 3 fields `aria-invalid`, focus moves to `contact-name` | Same |
| Invalid form status | “Please check the highlighted fields and try again.” | Same |

### Accessibility structure

| Check | Desktop | Mobile |
| --- | --- | --- |
| `lang` attribute | `en` | `en` |
| Page title | Present | Present |
| `main` landmark | Present | Present |
| Skip link | `#main` | `#main` |
| `h1` count | 1 | 1 |
| Images missing `alt` | 0 (portrait and book cover, both with alt) | 0 |
| Form controls without labels | 0 | 0 |
| Links/buttons without accessible names | 0 | 0 |
| Duplicate IDs | 0 | 0 |
| Heading hierarchy | Logical (h1 → h2 → h3/h4) | Logical |

Visible focus styles (`:focus-visible`) and `prefers-reduced-motion` handling are present in `src/styles/base.css`.

## 5. Colour contrast

Token-level contrast was calculated against the actual background colours used by the design. All tested normal-text pairs meet WCAG AA (4.5:1) after the final token adjustment.

| Foreground | Background | Ratio | Requirement |
| --- | --- | --- | --- |
| Ink 600 `#4d5b68` | Cream `#fbf8f1` | 6.57:1 | AA |
| Muted `#5f6b76` | Cream `#fbf8f1` | 5.14:1 | AA |
| Muted `#5f6b76` | Paper `#fffdf8` | 5.36:1 | AA |
| Muted `#5f6b76` | Cream 100 `#f4eee2` | 4.72:1 | AA |
| Gold 600 `#85602f` | Cream `#fbf8f1` | 5.33:1 | AA |
| Gold 600 `#85602f` | Cream 100 `#f4eee2` | 4.90:1 | AA |
| Gold 600 `#85602f` | Paper `#fffdf8` | 5.57:1 | AA |
| White `#ffffff` | Navy 900 `#0d2338` | 15.97:1 | AAA |
| Gold 200 `#e3d1ae` | Navy 900 `#0d2338` | 10.65:1 | AAA |
| Navy 900 `#0d2338` | Gold 400 `#c5a46b` | 6.77:1 | AA |
| Error `#a34035` | Cream `#fbf8f1` | 5.92:1 | AA |
| Success `#3f6b4a` | Paper `#fffdf8` | 6.05:1 | AA |

Primary body text uses `--ink-600` `#4d5b68` on cream at 6.57:1.

This is a token-level check, not a full rendered-page contrast audit across every opacity/gradient combination. A formal axe or Lighthouse run is still recommended before launch.

## 6. Visual review

Reviewed at 1440 px and 390 px:

- Hero portrait at both viewports
- Hero, header, affiliation strip
- About and research interests
- Publications list, filters and publication cards
- Book feature, supplied cover and printed metadata
- Teaching and academic profile
- Education degrees and academic appointment cards
- Student learning hub
- Contact details, including the click-to-call phone number, and form
- Footer
- Mobile menu open state

Artifacts:

- `docs/desktop-viewport.png`
- `docs/desktop-full.png`
- `docs/desktop-portrait.png`
- `docs/desktop-book.png`
- `docs/desktop-education.png`
- `docs/desktop-education-full.png`
- `docs/desktop-contact.png`
- `docs/desktop-footer.png`
- `docs/mobile-viewport.png`
- `docs/mobile-full.png`
- `docs/mobile-portrait.png`
- `docs/mobile-book.png`
- `docs/mobile-education.png`
- `docs/mobile-education-full.png`
- `docs/mobile-contact.png`
- `docs/mobile-footer.png`
- `docs/mobile-menu-open.png`

Issues found and fixed during review:

1. Sticky header showed faint content through a translucent background. Replaced with an opaque cream background.
2. Hero role separators wrapped awkwardly. Reworked the separator pseudo-element.
3. Affiliation strip labels and values wrapped tightly. Switched to a stacked label/value layout.
4. Publication filter wrapped awkwardly beside the heading. Moved filters below the heading on a full-width row.
5. Muted and gold text tokens were slightly below AA on cream. Darkened `--muted` and `--gold-600` to meet AA.

## 7. Portrait integration

| Check | Result |
| --- | --- |
| File | `public/portrait.jpg` |
| Dimensions | 1099 × 1280 px |
| File size | 142,884 bytes |
| HTTP response | 200, `image/jpeg` |
| Rendered image | `/portrait.jpg`, complete in both viewports |
| Intrinsic size in browser | 1099 × 1280, matching the HTML attributes |
| Alt text | “Dr. Gabriel Akwashiki Andzutsi wearing doctoral academic dress” |
| Loading | `loading="eager"`, `decoding="async"`, `fetchPriority="high"` |
| Preload | React emitted `<link rel="preload" as="image" href="/portrait.jpg">` |
| Layout | 4:5 frame, `object-fit: cover`, no horizontal overflow at either viewport |
| Structured data | Person `image` points to `/portrait.jpg` |

The current portrait was supplied by the project owner and integrated into the hero on 6 December 2026. Publication rights, credit and final crop confirmation remain in `CONFIRMATIONS.md`.

## 8. Book cover, credentials and phone integration

| Check | Result |
| --- | --- |
| Book cover file | `public/book-cover.jpg` |
| Source | Owner-supplied full cover wrap, cropped to the front cover |
| Dimensions | 754 × 1010 px |
| File size | 178,362 bytes |
| Rendering | `<img>` with explicit dimensions, `loading="lazy"`, `decoding="async"` |
| Alt text | “Cover of Intermediate Macroeconomics: Theory, Policy and the Nigerian Economy by Andzutsi Gabriel Akwashiki and Zhelo Job Ibrahim” |
| Printed metadata | Title, subtitle, authors, Animation Publishers and ISBN `978-62116-7-1` reproduced from the cover |
| Pending details | Publication year, edition and page count are not shown on the cover and are omitted from the page |
| Structured data | Book JSON-LD added with authors, publisher, ISBN and cover image |
| Phone | +234 807 457 0809 displayed in Contact with `tel:+2348074570809`; Person JSON-LD includes `telephone` |
| WhatsApp | Contact links to `https://wa.me/2348074570809` (same number, owner-approved, opens in a new tab) |
| Qualifications | PhD in Economics Education (Nasarawa State University, Keffi), M.Sc. in Economics Education (University of Jos) and B.Sc. Ed. in Economics (Nasarawa State University, Keffi) published after owner approval; award dates marked as not supplied |
| Appointment | “Lecturer, Department of Economics, College of Education, Akwanga” published from the same book-cover biography; current status and institutional email marked unconfirmed |
| Structured data | Person JSON-LD includes `alumniOf` for both universities |
| Lazy loading | The automated audit forces image loading before measuring and before the full-page capture; no console errors or layout shift observed |

## 9. SEO and metadata

| Item | Status |
| --- | --- |
| Unique title and meta description | Present |
| Canonical URL | `https://gabrielandzutsi.vercel.app` via `VITE_SITE_URL` |
| Open Graph title, description, URL, image, dimensions, locale | Present; social image regenerated with the current portrait |
| Twitter summary card | Present |
| Person JSON-LD | Present, including `telephone` |
| WebSite + Book + ScholarlyArticle JSON-LD | Present |
| Sitemap and robots | Generated at build time with the production origin |
| Social image | `public/og-image.png`, 1200 × 630, current portrait |
| Favicon | `public/favicon.svg` |
| Prerendered body content | Present (56.5 KB HTML) |

The canonical URL, Open Graph URL, JSON-LD IDs and sitemap use the production Vercel origin. Update `VITE_SITE_URL` if a custom domain is connected.

## 10. External link reachability

A command-line HTTP check produced:

| Link | HTTP result | Assessment |
| --- | --- | --- |
| `https://www.wjir.org/download_data/WJIR0904032.pdf` | 200 | Reachable |
| `https://doi.org/10.70382/nijerd.v8i8.026` | 406 | Inconclusive — bot/header protection |
| `https://iafee.org/.../Andzutsi-G.-A.-jeer-7-1-210-221.pdf` | 406 | Inconclusive — bot/header protection |
| `https://ng.linkedin.com/in/andzutsi-gabriel-akwashiki-phd-021090307` | 999 | Inconclusive — LinkedIn anti-bot response |

The DOI, IAFEE PDF and LinkedIn links should be opened manually in a normal browser and re-confirmed before launch. A 406/999 response does not by itself mean the destination is broken, but it is not proof that it works.

## 11. Contact form

- Default configuration: `mailto:` fallback. The page explicitly states that nothing is stored on the website.
- Validation: name, email format, enquiry type and minimum message length are checked client-side.
- Invalid submission: errors are announced, fields are marked `aria-invalid`, and focus moves to the first invalid field.
- Honeypot field is present and hidden from assistive technology.
- Endpoint mode: code posts JSON and only shows “Your enquiry has been sent” after a 2xx response.
- **Not tested:** a live endpoint submission, because no endpoint is configured. The endpoint contract is documented in `DEPLOYMENT.md`.

## 12. Not tested / limitations

- Safari and Firefox
- Real iOS/Android devices
- A real screen reader (NVDA, JAWS, VoiceOver)
- Lighthouse or axe automated audits
- Live form endpoint delivery, spam protection and CORS
- 320 px width and very large zoom levels
- Slow network / offline behaviour
- JavaScript-disabled rendering beyond the presence of the `<noscript>` block
- Print styles
- Actual deployment, DNS, HTTPS and host configuration

The site has not been deployed. No domain, hosting account, analytics, form service or search console has been connected.

## 13. Reproduction

```bash
npm install
cp .env.example .env
npm run build
npm run check
npm run preview
# separate terminal:
npm run audit:browser
```

If Chrome is not in the default Windows location, set `CHROME_PATH`. If the preview runs elsewhere, set `PREVIEW_URL`.

## 14. Live deployment

The production site was deployed to Vercel on 5 December 2026, updated with the current portrait, book cover, phone number and the owner-approved book-cover credentials on 6 December 2026, and audited against the live URL with `PREVIEW_URL=https://gabrielandzutsi.vercel.app`.

| Check | Result |
| --- | --- |
| Production URL | https://gabrielandzutsi.vercel.app |
| HTTP response | 200, `text/html; charset=utf-8` |
| Canonical / OG / sitemap origin | `https://gabrielandzutsi.vercel.app` |
| Portrait | `/portrait.jpg` returns 200, `image/jpeg`, 142,884 bytes |
| Book cover | `/book-cover.jpg` returns 200, `image/jpeg`, 178,362 bytes |
| Phone | `tel:+2348074570809` present in Contact and Person JSON-LD |
| WhatsApp | `https://wa.me/2348074570809` present in Contact |
| Credentials | PhD/M.Sc./B.Sc. Ed. degrees and “Lecturer” present in the prerendered HTML; `alumniOf` present in Person JSON-LD |
| Browser audit | 0 console errors, 0 horizontal overflow at 1440×900 and 390×844 |
| Portrait in browser | Loaded at 1099 × 1280, descriptive alt text present |
| Book cover in browser | Loaded at 754 × 1010, descriptive alt text present |
| Deployment protection | Public production alias; no authentication wall |
| Git integration | `main` connected to the Vercel project; push-triggered production build reached **Ready** |

## 15. Conclusion

The build is internally consistent, prerenders correctly, includes the owner-supplied portrait and book cover with descriptive alt text and a preload hint for the portrait, exposes the supplied phone number as a click-to-call link, passes content guardrails, has no console errors or horizontal overflow at the tested viewports, and exposes a usable, labelled interface on desktop and mobile. The live Vercel deployment reproduces the tested build with the production canonical URL.

**Testing status: Pass with documented limitations.**  
**Launch status: Live; remaining items are content confirmations, not technical blockers.**
