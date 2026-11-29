#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { exec } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = resolve(root, "index.html");
const siteUrl = "https://jatin-sharma-portfolio-ten.vercel.app";

const LINKS = {
  google: "https://search.google.com/search-console",
  bing: "https://www.bing.com/webmasters",
};

function openInBrowser(url) {
  const command =
    process.platform === "win32"
      ? `start "" "${url}"`
      : process.platform === "darwin"
        ? `open "${url}"`
        : `xdg-open "${url}"`;
  exec(command, () => undefined);
}

function upsertMeta(html, name, content) {
  const tag = `<meta name="${name}" content="${content}" />`;
  const pattern = new RegExp(`<meta\\s+name="${name}"\\s+content="[^"]*"\\s*/?>`);
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function show(args) {
  if (args.includes("--google")) return "google";
  if (args.includes("--bing")) return "bing";
  return null;
}

const args = process.argv.slice(2);
const provider = show(args);
const codeIndex = args.findIndex((a) => a === "--google" || a === "--bing");
const code = codeIndex >= 0 ? args[codeIndex + 1] : null;

if (!provider) {
  console.log("Personal brand builder — Search Console setup");
  console.log("Opening verification pages in your browser…");
  openInBrowser(LINKS.google);
  openInBrowser(LINKS.bing);
  console.log(`
Steps (the app handles everything except these two user actions):
1. Google: Add property "${siteUrl}/" (URL prefix) → HTML tag method → copy the content value.
   Then run: node scripts/seo-verify.mjs --google YOUR_CODE
2. Bing: Add site "${siteUrl}" → Meta tag method → copy the code.
   Then run: node scripts/seo-verify.mjs --bing YOUR_CODE
3. After verification, submit sitemap: ${siteUrl}/sitemap.xml in both tools.
`);
  process.exit(0);
}

if (!code || code.startsWith("--")) {
  console.error(`Missing verification code for ${provider}.`);
  process.exit(1);
}

const html = readFileSync(indexPath, "utf8");
const metaName =
  provider === "google" ? "google-site-verification" : "msvalidate.01";
writeFileSync(indexPath, upsertMeta(html, metaName, code), "utf8");
console.log(
  `Added ${metaName}. Run "npm run build" and redeploy, then submit ${siteUrl}/sitemap.xml.`,
);
