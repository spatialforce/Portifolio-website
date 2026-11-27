import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "./App";
import { lookup, canonical } from "./pages/seo";
import { CASESTUDIES, WEBMAPS, STORYMAPS, DASHBOARDS } from "./pages/catalogue";

/* Used only at build time (tools/prerender.mjs). Each page is written out as plain HTML so
   visitors without JavaScript, link previews and recruiter tools see the real content;
   in the browser React then takes over the same HTML (main.tsx). */

// every address that shows a page of its own (redirects are left to vercel.json)
export const PATHS: string[] = [
  "/",
  "/projects",
  "/projects/web-mapping",
  "/projects/story-maps",
  "/projects/dashboards",
  "/projects/remote-sensing-indices",
  "/projects/fire-susceptibility-mapping",
  "/case-studies/zimbabwe-gazetted-forests",
  ...CASESTUDIES.map((c) => `/case-studies/${c.slug}`),
  ...WEBMAPS.map((m) => `/maps/${m.slug}`),
  ...STORYMAPS.map((s) => `/stories/${s.slug}`),
  ...DASHBOARDS.map((d) => `/dashboards/${d.slug}`),
].filter((p, i, a) => a.indexOf(p) === i);

export function render(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={base + path} basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, ...lookup(path), url: canonical(path) };
}
