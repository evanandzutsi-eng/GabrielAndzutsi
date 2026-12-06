import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distFile = path.join(root, "dist", "index.html");

const failures = [];
const notes = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

if (!fs.existsSync(distFile)) {
  console.error("dist/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const html = fs.readFileSync(distFile, "utf8");

const requiredText = [
  "Gabriel Akwashiki Andzutsi",
  "Dr. Gabriel Akwashiki Andzutsi",
  "Economics Educator",
  "College of Education, Akwanga",
  "Effect of Concept Mapping Instructional Strategy",
  "Impact of Educational Attainment on the Income Level",
  "Effect of Changes in Item-Sequence",
  "10.70382/nijerd.v8i8.026",
  "An Introduction to Mathematics for Economics Made Easy",
  "Intermediate Macroeconomics",
  "Theory, Policy and the Nigerian Economy",
  "Animation Publishers",
  "978-62116-7-1",
  "akwashandzutsi7@gmail.com",
  "+234 807 457 0809",
  "Department of Economics",
];

requiredText.forEach((text) => {
  check(html.includes(text), `Missing required text: ${text}`);
});

check(!html.includes("%VITE_"), "Unreplaced Vite placeholder remains in output.");
check(!html.includes("undefined"), "The string 'undefined' appears in the output.");
check(!html.includes("[object Object]"), "Serialized object leaked into the output.");

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
const internalLinks = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
const missingTargets = [...new Set(internalLinks.filter((target) => !ids.has(target)))];
check(
  missingTargets.length === 0,
  `Internal links without targets: ${missingTargets.join(", ")}`,
);

const externalLinks = [...html.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)].map(
  (match) => match[0],
);
const unsafeExternal = externalLinks.filter(
  (tag) => !tag.includes('rel="noopener noreferrer"') && !tag.includes('rel="noopener"'),
);
check(
  unsafeExternal.length === 0,
  `${unsafeExternal.length} external link(s) lack rel="noopener".`,
);

check(
  html.includes('<html lang="en">'),
  "HTML language attribute is missing.",
);
check(
  html.includes('name="description"'),
  "Meta description is missing.",
);
check(
  html.includes('property="og:title"'),
  "Open Graph title is missing.",
);
check(
  html.includes('name="twitter:card"'),
  "Twitter card metadata is missing.",
);
check(
  html.includes('type="application/ld+json"'),
  "Structured data is missing.",
);
check(
  html.includes('class="skip-link"'),
  "Skip link is missing.",
);
check(
  html.includes('src="/portrait.jpg"'),
  "Portrait image is missing from the prerendered output.",
);
check(
  html.includes(
    'alt="Dr. Gabriel Akwashiki Andzutsi wearing doctoral academic dress"',
  ),
  "Portrait alt text is missing or has changed.",
);
check(
  !html.includes("Approved portrait to be added"),
  "The old portrait placeholder text remains in the output.",
);
check(
  html.includes('src="/book-cover.jpg"'),
  "Book cover image is missing from the prerendered output.",
);
check(
  html.includes(
    'alt="Cover of Intermediate Macroeconomics: Theory, Policy and the Nigerian Economy by Andzutsi Gabriel Akwashiki and Zhelo Job Ibrahim"',
  ),
  "Book cover alt text is missing or has changed.",
);
check(
  html.includes('href="tel:+2348074570809"'),
  "Click-to-call phone link is missing from the output.",
);
check(
  html.includes('href="https://wa.me/2348074570809"'),
  "WhatsApp link is missing from the output.",
);
check(
  html.includes("PhD in Economics Education"),
  "The PhD qualification supplied on the book cover is missing.",
);
check(
  html.includes("Nasarawa State University, Keffi"),
  "Nasarawa State University, Keffi is missing from the education content.",
);
check(
  html.includes("University of Jos"),
  "University of Jos is missing from the education content.",
);
check(
  html.includes("Lecturer"),
  "The lectureship supplied on the book cover is missing.",
);
check(
  !html.includes("Cover to be confirmed"),
  "The old book-cover placeholder text remains in the output.",
);

const headingCount = (html.match(/<h1\b/g) || []).length;
check(headingCount === 1, `Expected exactly one h1, found ${headingCount}.`);

const sections = [
  "home",
  "about",
  "research",
  "publications",
  "book",
  "teaching",
  "education",
  "resources",
  "contact",
];
sections.forEach((id) => check(ids.has(id), `Missing section id: ${id}`));

const publicationLinks = [
  "https://doi.org/10.70382/nijerd.v8i8.026",
  "https://iafee.org/wp-content/uploads/2024/06/Impact-of-Educational-Attainment-on-the-Income-Level-of-Civil-servants-Andzutsi-G.-A.-jeer-7-1-210-221.pdf",
  "https://www.wjir.org/download_data/WJIR0904032.pdf",
];
publicationLinks.forEach((url) => {
  check(html.includes(url), `Publication link missing: ${url}`);
});

const forbiddenClaims = [
  "Professor",
  "Google Scholar",
  "ORCID",
  "Scopus",
  "ResearchGate",
  "award-winning",
  "years of experience",
];
forbiddenClaims.forEach((claim) => {
  check(!html.includes(claim), `Potentially unsupported claim found: ${claim}`);
});

notes.push(`Rendered HTML size: ${(html.length / 1024).toFixed(1)} KB`);
notes.push(`Internal anchor targets checked: ${new Set(internalLinks).size}`);
notes.push(`External links checked for rel attributes: ${externalLinks.length}`);

console.log("Content checks");
console.log("──────────────");
notes.forEach((note) => console.log(`• ${note}`));

if (failures.length > 0) {
  console.error("\nFailures");
  failures.forEach((failure) => console.error(`✗ ${failure}`));
  process.exit(1);
}

console.log("\n✓ All content and structural checks passed.");
