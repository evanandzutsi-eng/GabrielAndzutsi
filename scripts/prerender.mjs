import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

function readEnv() {
  const file = path.join(root, ".env");
  if (!fs.existsSync(file)) return {};
  return Object.fromEntries(
    fs
      .readFileSync(file, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => {
        const index = line.indexOf("=");
        const key = line.slice(0, index).trim();
        const value = line.slice(index + 1).trim().replace(/^["']|["']$/g, "");
        return [key, value];
      }),
  );
}

const env = { ...readEnv(), ...process.env };
const siteUrl = (env.VITE_SITE_URL || "https://example.com").replace(/\/$/, "");

const templatePath = path.join(dist, "index.html");
if (!fs.existsSync(templatePath)) {
  throw new Error("dist/index.html not found. Run vite build first.");
}

const template = fs.readFileSync(templatePath, "utf8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error('Prerender marker <div id="root"></div> not found.');
}

const serverEntry = path.join(root, "dist-server", "entry-server.js");
if (!fs.existsSync(serverEntry)) {
  throw new Error("dist-server/entry-server.js not found. Run the SSR build first.");
}

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();

if (!appHtml || appHtml.length < 1000) {
  throw new Error("Prerendered markup looks empty.");
}

const contactEmail = env.VITE_CONTACT_EMAIL || "akwashandzutsi7@gmail.com";

const html = template
  .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
  .replaceAll("%VITE_SITE_URL%", siteUrl)
  .replaceAll("%VITE_CONTACT_EMAIL%", contactEmail);

if (html.includes("%VITE_")) {
  throw new Error("Unreplaced Vite environment placeholders remain in index.html.");
}

fs.writeFileSync(templatePath, html, "utf8");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap, "utf8");

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(dist, "robots.txt"), robots, "utf8");

console.log(
  `Prerendered dist/index.html (${(html.length / 1024).toFixed(1)} KB), wrote sitemap.xml and robots.txt for ${siteUrl}.`,
);
