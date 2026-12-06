# Deployment Guide

This guide covers deploying the site to a static host. **No deployment, domain purchase or third-party account connection has been performed.** Obtain the owner's approval before publishing.

## 1. Pre-deployment checklist

1. Read [CONFIRMATIONS.md](CONFIRMATIONS.md) and resolve every launch-blocking item.
2. Set the real HTTPS origin in `.env`:

   ```dotenv
   VITE_SITE_URL=https://your-real-domain.example
   VITE_CONTACT_EMAIL=akwashandzutsi7@gmail.com
   VITE_CONTACT_ENDPOINT=
   ```

   - No trailing slash is needed.
   - `VITE_SITE_URL` controls the canonical URL, Open Graph URLs, JSON-LD IDs, `sitemap.xml` and `robots.txt`.
   - Leave `VITE_CONTACT_ENDPOINT` blank to use the `mailto:` fallback.

3. Run the full verification sequence:

   ```bash
   npm install
   npm run build
   npm run check
   npm run preview
   # separate terminal:
   npm run audit:browser
   ```

4. Confirm `dist/index.html` contains the real domain, the full page markup and the approved email.
5. Confirm `dist/sitemap.xml` and `dist/robots.txt` show the real domain.
6. Test the contact form behaviour you intend to ship.

## 2. Build output

| Path | Deploy? | Purpose |
| --- | --- | --- |
| `dist/` | **Yes** | Complete static site |
| `dist/index.html` | Yes | Prerendered page |
| `dist/assets/` | Yes | Hashed JS, CSS and font files |
| `dist/favicon.svg`, `dist/og-image.png` | Yes | Brand and social image |
| `dist/robots.txt`, `dist/sitemap.xml` | Yes | Crawler metadata |
| `dist-server/` | No | Intermediate SSR bundle used by the prerender script |
| `node_modules/`, `.env`, `.chrome-audit/`, `docs/` | No | Local/build-only files |

There are no server-side routes. The site is one prerendered HTML page with in-page anchors, so no SPA rewrite rule is required.

## 3. Vercel

**Current deployment**

| Item | Value |
| --- | --- |
| Production URL | https://gabrielandzutsi.vercel.app |
| Vercel project | `gabrielandzutsi` (team `evanandzutsi-engs-projects`) |
| GitHub repository | https://github.com/evanandzutsi-eng/GabrielAndzutsi |
| Production branch | `main` (Git integration connected; pushes deploy automatically) |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | 26.x on Vercel (Vite requires ≥ 20.19) |

`vercel.json` pins the framework, build command, install command and output directory so Vercel does not fall back to serving `public/`. Environment variables `VITE_SITE_URL` and `VITE_CONTACT_EMAIL` are set for both Production and Preview.

**Manual deploy**

1. `vercel link --project gabrielandzutsi`
2. `vercel --prod`
3. Verify `https://gabrielandzutsi.vercel.app/`, `/portrait.jpg`, `/og-image.png`, `/sitemap.xml` and `/robots.txt`.

**New project from scratch**

1. Import the repository into Vercel.
2. Framework preset: **Vite**; build command `npm run build`; output directory `dist`.
3. Add `VITE_SITE_URL` for Production and Preview. Add `VITE_CONTACT_EMAIL` and `VITE_CONTACT_ENDPOINT` only if used.
4. Use Node.js 20.19+ (22 LTS or newer recommended).
5. Deploy, then verify the live canonical URL, social image, sitemap and contact form.

## 4. Netlify

1. Add a new site from the repository (requires owner approval).
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Add `VITE_SITE_URL` under **Site configuration → Environment variables**.
5. Set `NODE_VERSION` to `22` (or another supported version ≥ 20.19) if the default is older.
6. Deploy and run the post-deployment checks.

If you want to use Netlify Forms instead of the built-in `mailto:`/JSON endpoint, the form markup and submission logic must be adapted and tested. Do not claim Netlify delivery with the current generic JSON client unless the endpoint is configured and returns success.

## 5. Generic static hosting / cPanel

1. Run `npm run build` locally or in CI.
2. Upload the **contents** of `dist/` to the web root (`public_html` or equivalent), preserving the `assets/` folder.
3. Ensure `.html` files are served as `text/html`, `.js` as `text/javascript`, `.css` as `text/css` and `.woff2` as `font/woff2`.
4. Enable HTTPS and force it after the certificate is active.
5. Verify `https://your-domain/`, `/sitemap.xml`, `/robots.txt` and `/og-image.png`.

## 6. GitHub Pages

The build uses root-relative asset paths, so it works on a custom domain or an account/organisation root site.

A **project** page such as `https://user.github.io/repo/` requires setting Vite's `base` option and adjusting canonical/sitemap paths. That configuration is not included and must be tested before use. A custom domain at the root is the simplest supported option.

## 7. Contact form endpoint

The form can post to any endpoint that accepts:

```http
POST <VITE_CONTACT_ENDPOINT>
Content-Type: application/json
Accept: application/json

{
  "name": "Visitor name",
  "email": "visitor@example.com",
  "subject": "Academic enquiry",
  "message": "Message text"
}
```

Requirements:

- Return a 2xx status on success.
- Validate and sanitise all fields server-side.
- Apply spam protection and rate limiting.
- Allow the deployed origin in CORS if the endpoint is on another origin.
- Keep API keys, SMTP credentials and private tokens on the server.
- Publish a privacy notice if submissions are stored or forwarded to a third party.

If no endpoint is configured, the form opens a pre-filled email in the visitor's own mail application and explicitly says that nothing is stored on the website.

## 8. Domain and DNS

Do not purchase a domain or change DNS without the owner's approval. Once a domain is approved:

1. Point the host's recommended A/AAAA or CNAME records.
2. Enable HTTPS and automatic certificate renewal.
3. Set `VITE_SITE_URL` to the final `https://` origin and rebuild.
4. Redeploy so canonical tags, JSON-LD and sitemap use the final domain.

## 9. Post-deployment verification

- [ ] `https://your-domain/` loads over HTTPS without mixed-content warnings
- [ ] Page title, description and social preview are correct
- [ ] `https://your-domain/portrait.jpg` returns the owner-supplied portrait
- [ ] `https://your-domain/book-cover.jpg` returns the owner-supplied book cover
- [ ] The contact phone link resolves to `tel:+2348074570809` and the WhatsApp link opens `https://wa.me/2348074570809`
- [ ] `https://your-domain/og-image.png` returns the 1200×630 image
- [ ] `https://your-domain/sitemap.xml` and `robots.txt` show the real domain
- [ ] All navigation anchors work and the mobile menu operates
- [ ] Publication DOI/PDF links resolve
- [ ] Contact form either opens a pre-filled email or returns a genuine success state
- [ ] No console errors or horizontal scrolling at 390 px and 1440 px
- [ ] The site is clearly presented as a personal academic portfolio, not an official institutional site

Search Console, Bing Webmaster Tools, analytics and other third-party services are **not** connected. Add them only with owner approval and an appropriate privacy notice.

## 10. Rollback

Static hosts keep deployment history. If a release is faulty:

1. Promote the previous successful deployment in the host dashboard, or
2. Rebuild from the last known-good source and redeploy `dist/`.

Do not delete the previous deployment until the new one has been verified.

## 11. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Canonical/sitemap still show `example.com` | `VITE_SITE_URL` missing at build time | Set it in the host environment, rebuild and redeploy |
| Contact form opens an email app unexpectedly | `VITE_CONTACT_ENDPOINT` is blank | Set a working JSON endpoint or keep the `mailto:` behaviour intentionally |
| Form fails with CORS | Endpoint does not allow the site origin | Configure CORS on the endpoint |
| Assets 404 on a subpath | Root-relative asset paths | Use a root domain or configure Vite `base` and retest |
| Fonts do not load | Host blocks `.woff2` or rewrites paths | Check MIME types and the `assets/` directory |
| `npm run build` fails on placeholders | No `.env` and an old build cache | Copy `.env.example` to `.env`, set the URL and rebuild |

## 12. Approval status

- Deployment: **not performed**
- Domain purchase/DNS: **not performed**
- Form service or backend: **not connected**
- Analytics/search consoles: **not connected**
- Owner approval for public launch: **pending**
