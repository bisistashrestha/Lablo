import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const appDirectory = path.resolve(".next/server/app");
const origin = "https://lablo.vercel.app";

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const filePath = path.join(directory, entry.name);
      if (entry.isDirectory()) return htmlFiles(filePath);
      return entry.name.endsWith(".html") ? [filePath] : [];
    }),
  );
  return files.flat();
}

function routeFile(route) {
  const pathname = route.pathname.replace(/\/$/, "") || "/";
  const relative = pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`;
  return path.join(appDirectory, relative);
}

const documents = new Map();
for (const filePath of await htmlFiles(appDirectory)) {
  const relative = path.relative(appDirectory, filePath).split(path.sep).join("/");
  if (relative.startsWith("_") || relative.includes("/_")) continue;
  const html = await readFile(filePath, "utf8");
  documents.set(filePath, html);
}

if (documents.size === 0) throw new Error("No prerendered HTML found. Run `npm run build` first.");

const issues = [];
for (const [filePath, html] of documents) {
  const relative = path.relative(appDirectory, filePath).split(path.sep).join("/");
  const headingCount = (html.match(/<h1\b/gi) ?? []).length;
  if (headingCount !== 1) issues.push(`${relative}: expected one h1, found ${headingCount}`);
  if (!/<html\b[^>]*\blang="en"/i.test(html)) issues.push(`${relative}: missing html lang`);
  if (!/class="skip-link"[^>]*href="#main-content"/.test(html)) {
    issues.push(`${relative}: missing skip link to main content`);
  }

  for (const anchor of html.matchAll(/<a\b([^>]*?)\bhref=(['"])(.*?)\2([^>]*)>/gi)) {
    const attributes = `${anchor[1]} ${anchor[4]}`;
    const href = anchor[3].replaceAll("&amp;", "&");
    if (
      /\btarget=['"]_blank['"]/i.test(attributes) &&
      !/\brel=['"][^'"]*\bnoopener\b[^'"]*\bnoreferrer\b/i.test(attributes)
    ) {
      issues.push(`${relative}: target="_blank" link is missing noopener noreferrer`);
    }

    let destination;
    try {
      destination = new URL(
        href,
        `${origin}${relative === "index.html" ? "/" : `/${relative.replace(/\.html$/, "")}`}`,
      );
    } catch {
      continue;
    }
    if (destination.origin !== origin || !destination.pathname.startsWith("/")) continue;
    if (!destination.pathname.startsWith("/_next/")) {
      const destinationFile = routeFile(destination);
      try {
        await stat(destinationFile);
      } catch {
        issues.push(`${relative}: broken internal link ${href}`);
        continue;
      }
      if (destination.hash) {
        const destinationHtml =
          documents.get(destinationFile) ?? (await readFile(destinationFile, "utf8"));
        const idPattern = new RegExp(`\\bid=(['"])${destination.hash.slice(1)}\\1`);
        if (!idPattern.test(destinationHtml))
          issues.push(`${relative}: missing fragment target ${href}`);
      }
    }
  }

  for (const image of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt=(['"])/i.test(image[1])) issues.push(`${relative}: image is missing alt text`);
  }
}

if (issues.length) {
  console.error(`Static output check found ${issues.length} issue(s):\n${issues.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${documents.size} prerendered pages: headings, language, skip links, images, and internal links pass.`,
  );
}
