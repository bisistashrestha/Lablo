import { createHash } from "node:crypto";
import { readFile, writeFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const appDirectory = join(process.cwd(), ".next", "server", "app");
const manifestPath = join(process.cwd(), ".next", "routes-manifest.json");
const scriptHashes = new Set();
const styleHashes = new Set();
const styleAttributeHashes = new Set();

function hashSource(value) {
  return `'sha256-${createHash("sha256").update(value, "utf8").digest("base64")}'`;
}

function decodeEntities(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|quot|amp|lt|gt|apos);/gi, (entity, code) => {
    if (code[0] === "#") {
      const point =
        code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return String.fromCodePoint(point);
    }
    return { quot: '"', amp: "&", lt: "<", gt: ">", apos: "'" }[code.toLowerCase()];
  });
}

async function collectHtml(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectHtml(path);
      continue;
    }
    if (!entry.name.endsWith(".html")) continue;

    const html = await readFile(path, "utf8");
    const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
    for (const match of html.matchAll(scriptPattern)) {
      if (/\bsrc\s*=/i.test(match[1])) continue;
      const digest = createHash("sha256").update(match[2], "utf8").digest("base64");
      scriptHashes.add(`'sha256-${digest}'`);
    }
    const withoutScripts = html.replace(scriptPattern, "");
    for (const match of withoutScripts.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) {
      styleHashes.add(hashSource(match[1]));
    }
    for (const match of withoutScripts.matchAll(/\bstyle="([^"]*)"/gi)) {
      styleAttributeHashes.add(hashSource(decodeEntities(match[1])));
    }
  }
}

await collectHtml(appDirectory);

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const globalHeaders = manifest.headers?.find((entry) => entry.source === "/:path*");
const csp = globalHeaders?.headers?.find(
  (header) => header.key.toLowerCase() === "content-security-policy",
);
if (!csp)
  throw new Error("Global Content-Security-Policy header not found in Next.js routes manifest.");

if (scriptHashes.size) {
  const sortedScripts = [...scriptHashes].sort().join(" ");
  csp.value = csp.value.replace(/script-src\s+([^;]+)/, `script-src 'self' ${sortedScripts}`);
} else {
  console.log("No inline scripts found; retaining the same-origin-only script-src policy.");
}
if (styleHashes.size) {
  const sortedStyles = [...styleHashes].sort().join(" ");
  csp.value = csp.value.replace(/style-src\s+([^;]+)/, `style-src 'self' ${sortedStyles}`);
}
if (styleAttributeHashes.size) {
  const sortedStyleAttributes = [...styleAttributeHashes].sort().join(" ");
  csp.value = csp.value.replace(
    /style-src-attr\s+([^;]+)/,
    `style-src-attr 'unsafe-hashes' ${sortedStyleAttributes}`,
  );
}
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(
  `Added ${scriptHashes.size} script, ${styleHashes.size} style, and ${styleAttributeHashes.size} style-attribute hashes to the strict CSP.`,
);
