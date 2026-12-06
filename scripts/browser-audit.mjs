import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const docs = path.join(root, "docs");
const chromePath =
  process.env.CHROME_PATH ||
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const port = 9333;
const baseUrl = process.env.PREVIEW_URL || "http://127.0.0.1:4173/";

if (!fs.existsSync(chromePath)) {
  console.error(`Chrome not found at ${chromePath}. Set CHROME_PATH.`);
  process.exit(1);
}

fs.mkdirSync(docs, { recursive: true });

const profile = path.join(root, ".chrome-audit");
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--hide-scrollbars",
    "--remote-allow-origins=*",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

async function waitForChrome() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return response.json();
    } catch {
      // Chrome is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("Chrome DevTools endpoint did not start.");
}

await waitForChrome();
const targets = await (
  await fetch(`http://127.0.0.1:${port}/json/list`)
).json();
const pageTarget = targets.find((target) => target.type === "page");
if (!pageTarget) {
  throw new Error("No Chrome page target available.");
}
const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});

let nextId = 0;
const pending = new Map();
const errors = [];

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
    return;
  }

  if (message.method === "Runtime.exceptionThrown") {
    errors.push({
      type: "exception",
      text: message.params.exceptionDetails.text,
      description: message.params.exceptionDetails.exception?.description,
    });
  }

  if (message.method === "Runtime.consoleAPICalled") {
    if (["error", "warning"].includes(message.params.type)) {
      errors.push({
        type: message.params.type,
        text: message.params.args
          .map((arg) => arg.value ?? arg.description ?? "")
          .join(" "),
      });
    }
  }
};

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = (nextId += 1);
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text);
  }
  return result.result.value;
}

async function wait(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

await send("Page.enable");
await send("Runtime.enable");

const report = {};

async function auditViewport(name, width, height, mobile) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
  await send("Page.navigate", { url: baseUrl });
  await wait(1400);
  await evaluate("document.fonts.ready.then(() => true)");
  await evaluate(`(async () => {
    [...document.images].forEach((image) => {
      image.loading = "eager";
    });
    const step = Math.max(400, Math.round(innerHeight * 0.8));
    const pageHeight = document.body.scrollHeight;
    for (let y = 0; y < pageHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
    const images = [...document.images];
    const started = Date.now();
    while (Date.now() - started < 8000) {
      if (images.every((image) => image.complete)) break;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
    return true;
  })()`);

  const metrics = await evaluate(`(() => {
    const overflow = [...document.querySelectorAll('body *')]
      .filter((element) => !element.closest('.honeypot'))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && (rect.right > innerWidth + 1 || rect.left < -1);
      })
      .slice(0, 12)
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName,
          className: String(element.className || "").slice(0, 70),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width)
        };
      });

    return {
      innerWidth,
      innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      overflow,
      h1: document.querySelector("h1")?.textContent?.trim(),
      sections: [...document.querySelectorAll("main section")].map((section) => section.id),
      navToggle: getComputedStyle(document.querySelector(".nav__toggle")).display,
      navLinks: getComputedStyle(document.querySelector(".nav__links")).display,
      pubs: document.querySelectorAll(".pub").length,
      email: document.querySelector('a[href^="mailto:"]')?.getAttribute("href")
    };
  })()`);

  const accessibility = await evaluate(`(() => {
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    const inputs = [...document.querySelectorAll("input, select, textarea")].filter(
      (element) => !element.closest(".honeypot") && element.type !== "hidden"
    );
    const unlabeled = inputs
      .filter((element) => !element.id || !document.querySelector('label[for="' + element.id + '"]'))
      .map((element) => element.id || element.name || element.type);
    const controls = [...document.querySelectorAll("a, button")];
    const unnamed = controls
      .filter((element) => {
        const label = (element.getAttribute("aria-label") || element.textContent || "").trim();
        const image = element.querySelector("img[alt]:not([alt=''])");
        return !label && !image;
      })
      .map((element) => element.className || element.tagName);
    const headings = [...document.querySelectorAll("h1, h2, h3, h4")].map((heading) => ({
      level: Number(heading.tagName.slice(1)),
      text: heading.textContent.trim().slice(0, 70)
    }));
    return {
      lang: document.documentElement.lang,
      title: document.title,
      mainLandmark: Boolean(document.querySelector("main")),
      skipLink: document.querySelector(".skip-link")?.getAttribute("href"),
      h1Count: document.querySelectorAll("h1").length,
      images: [...document.images].map((image) => ({
        src: image.getAttribute("src"),
        alt: image.getAttribute("alt"),
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
        complete: image.complete
      })),
      imagesMissingAlt: [...document.images].filter((image) => !image.hasAttribute("alt")).length,
      unlabeledInputs: unlabeled,
      unnamedControls: unnamed,
      duplicateIds: duplicates,
      headings
    };
  })()`);

  const interaction = await evaluate(`(async () => {
    const output = {};
    const toggle = document.querySelector(".nav__toggle");
    toggle.click();
    await new Promise((resolve) => setTimeout(resolve, 120));
    output.menuOpen = {
      expanded: toggle.getAttribute("aria-expanded"),
      links: getComputedStyle(document.querySelector(".nav__links")).display
    };
    await new Promise((resolve) => setTimeout(resolve, 180));
    toggle.click();
    await new Promise((resolve) => setTimeout(resolve, 120));
    output.menuClosed = {
      expanded: toggle.getAttribute("aria-expanded"),
      links: getComputedStyle(document.querySelector(".nav__links")).display
    };

    if (getComputedStyle(toggle).display !== "none") {
      toggle.click();
      await new Promise((resolve) => setTimeout(resolve, 120));
      output.bodyLocked = document.body.classList.contains("menu-open");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await new Promise((resolve) => setTimeout(resolve, 120));
      output.escapeClose = {
        expanded: toggle.getAttribute("aria-expanded"),
        locked: document.body.classList.contains("menu-open")
      };

      toggle.click();
      await new Promise((resolve) => setTimeout(resolve, 120));
      document.querySelector(".nav__links a").click();
      await new Promise((resolve) => setTimeout(resolve, 160));
      output.linkClose = {
        expanded: toggle.getAttribute("aria-expanded"),
        hash: location.hash
      };
    }

    const filter = [...document.querySelectorAll(".pub-filter button")].find((button) =>
      button.textContent.includes("2025")
    );
    filter.click();
    await new Promise((resolve) => setTimeout(resolve, 120));
    output.filter = {
      pressed: filter.getAttribute("aria-pressed"),
      count: document.querySelectorAll(".pub").length,
      live: document.querySelector(".pub-count").textContent.trim()
    };
    [...document.querySelectorAll(".pub-filter button")]
      .find((button) => button.textContent.includes("All"))
      .click();
    await new Promise((resolve) => setTimeout(resolve, 80));

    document.querySelector(".contact-form button[type=submit]").click();
    await new Promise((resolve) => setTimeout(resolve, 150));
    output.validation = {
      errors: document.querySelectorAll(".field__error").length,
      status: document.querySelector(".form-status").textContent.trim(),
      invalid: document.querySelectorAll('[aria-invalid="true"]').length,
      focused: document.activeElement?.id || null
    };
    return output;
  })()`);

  const menuState = await evaluate(`(async () => {
    const toggle = document.querySelector(".nav__toggle");
    if (getComputedStyle(toggle).display === "none") return { skipped: true };
    window.scrollTo({ top: 0, behavior: "instant" });
    toggle.click();
    await new Promise((resolve) => setTimeout(resolve, 220));
    return {
      expanded: toggle.getAttribute("aria-expanded"),
      links: getComputedStyle(document.querySelector(".nav__links")).display,
      bodyLocked: document.body.classList.contains("menu-open")
    };
  })()`);

  if (!menuState.skipped) {
    const menuShot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    fs.writeFileSync(
      path.join(docs, `${name}-menu-open.png`),
      Buffer.from(menuShot.data, "base64"),
    );
    await evaluate(`document.querySelector(".nav__toggle").click(); "ok"`);
    await wait(200);
  }

  await evaluate(`window.scrollTo({ top: 0, behavior: "instant" }); "ok"`);
  await wait(300);
  const viewportShot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  fs.writeFileSync(
    path.join(docs, `${name}-viewport.png`),
    Buffer.from(viewportShot.data, "base64"),
  );

  await evaluate(`(async () => {
    [...document.images].forEach((image) => {
      if (!image.loading) return;
      const replacement = image.cloneNode(true);
      replacement.removeAttribute("loading");
      image.replaceWith(replacement);
    });
    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {}))
    );
    return true;
  })()`);
  await wait(300);

  const layout = await send("Page.getLayoutMetrics");
  const content = layout.cssContentSize;
  const fullShot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: {
      x: 0,
      y: 0,
      width: Math.ceil(content.width),
      height: Math.min(Math.ceil(content.height), 16000),
      scale: 1,
    },
  });
  fs.writeFileSync(
    path.join(docs, `${name}-full.png`),
    Buffer.from(fullShot.data, "base64"),
  );

  await evaluate(
    `document.querySelector(".portrait").scrollIntoView({ block: "center", behavior: "instant" }); "ok"`,
  );
  await wait(300);
  const portraitShot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  fs.writeFileSync(
    path.join(docs, `${name}-portrait.png`),
    Buffer.from(portraitShot.data, "base64"),
  );

  for (const section of ["book", "education", "contact"]) {
    await evaluate(
      `document.querySelector("#${section}").scrollIntoView({ block: "start", behavior: "instant" }); "ok"`,
    );
    await wait(300);
    const sectionShot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    fs.writeFileSync(
      path.join(docs, `${name}-${section}.png`),
      Buffer.from(sectionShot.data, "base64"),
    );

    if (section === "education") {
      const rect = JSON.parse(
        await evaluate(`(() => {
          const box = document.querySelector("#education").getBoundingClientRect();
          return JSON.stringify({
            x: box.left + scrollX,
            y: box.top + scrollY,
            width: box.width,
            height: box.height,
          });
        })()`),
      );
      const sectionFullShot = await send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: { ...rect, scale: 1 },
      });
      fs.writeFileSync(
        path.join(docs, `${name}-education-full.png`),
        Buffer.from(sectionFullShot.data, "base64"),
      );
    }
  }

  await evaluate(`window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }); "ok"`);
  await wait(300);
  const footerShot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  fs.writeFileSync(
    path.join(docs, `${name}-footer.png`),
    Buffer.from(footerShot.data, "base64"),
  );

  report[name] = {
    metrics,
    accessibility,
    interaction,
    contentHeight: Math.ceil(content.height),
    viewportScreenshot: `docs/${name}-viewport.png`,
    fullScreenshot: `docs/${name}-full.png`,
    portraitScreenshot: `docs/${name}-portrait.png`,
    bookScreenshot: `docs/${name}-book.png`,
    educationScreenshot: `docs/${name}-education.png`,
    educationFullScreenshot: `docs/${name}-education-full.png`,
    contactScreenshot: `docs/${name}-contact.png`,
    footerScreenshot: `docs/${name}-footer.png`,
  };
}

await auditViewport("desktop", 1440, 900, false);
await auditViewport("mobile", 390, 844, true);

report.consoleErrors = errors;

fs.writeFileSync(
  path.join(docs, "browser-audit.json"),
  JSON.stringify(report, null, 2),
  "utf8",
);

console.log(JSON.stringify(report, null, 2));

ws.close();
chrome.kill();
setTimeout(() => process.exit(0), 400);
