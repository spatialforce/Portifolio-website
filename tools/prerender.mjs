// Writes every page of the site as real HTML after `vite build`, so visitors without
// JavaScript, link previews (LinkedIn, WhatsApp) and recruiter tools see the content,
// each page with its own title, description and preview tags. React takes the HTML over
// in the browser (src/main.tsx).
//
//   dist/index.html                  home page
//   dist/<path>/index.html           every other page in src/entry-server.tsx PATHS
//   dist/app.html                    empty shell for unknown addresses (vercel.json, 404.html on Pages)
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(import.meta.url), "..", "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");
const { render, PATHS } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

const template = readFileSync(join(dist, "index.html"), "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("dist/index.html has no <!--app-html--> placeholder");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// set the content of one existing tag, and fail loudly if index.html no longer has it
function setTag(html, re, value, what) {
  if (!re.test(html)) throw new Error(`index.html is missing ${what}`);
  return html.replace(re, (_m, a, b) => a + esc(value) + b);
}

function page(path) {
  const { html, title, text, url } = render(path);
  if (!html.trim()) throw new Error(`${path} rendered nothing`);
  let out = template.replace("<!--app-html-->", () => html);
  out = setTag(out, /(<title>)[^<]*(<\/title>)/, title, "<title>");
  out = setTag(out, /(<meta\s+name="description"\s+content=")[^"]*(")/, text, "meta description");
  out = setTag(out, /(<meta property="og:title" content=")[^"]*(")/, title, "og:title");
  out = setTag(out, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, text, "og:description");
  out = setTag(out, /(<meta property="og:url" content=")[^"]*(")/, url, "og:url");
  out = setTag(out, /(<meta name="twitter:title" content=")[^"]*(")/, title, "twitter:title");
  out = setTag(out, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, text, "twitter:description");
  out = setTag(out, /(<link rel="canonical" href=")[^"]*(")/, url, "canonical link");
  return out;
}

// the empty shell first, before index.html is overwritten with the home page
writeFileSync(join(dist, "app.html"), template.replace("<!--app-html-->", ""));

for (const path of PATHS) {
  const file = path === "/" ? join(dist, "index.html") : join(dist, ...path.split("/").filter(Boolean), "index.html");
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, page(path));
}
console.log(`prerender: wrote ${PATHS.length} pages`);

// pages the sitemap does not list yet, so search engines may not find them
const sitemap = join(root, "public", "sitemap.xml");
if (existsSync(sitemap)) {
  const listed = new Set([...readFileSync(sitemap, "utf8").matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1].replace(/\/+$/, "") || "/"));
  const missing = PATHS.filter((p) => !listed.has(p));
  if (missing.length) console.log(`prerender: not in public/sitemap.xml: ${missing.join(", ")}`);
}

rmSync(ssrDir, { recursive: true, force: true });
