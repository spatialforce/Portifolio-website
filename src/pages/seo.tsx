import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { CASESTUDIES, PROJECTS, WEBMAPS, STORYMAPS, DASHBOARDS } from "./catalogue";

// One place for every page's title, description and canonical address.
// Search engines run the site's JavaScript, so each route gets its own head tags as it opens.
export const SITE = "https://portfolio.spatialforce.co.zw";
const NAME = "Kudzanai Chakavarika";
const HOME = {
  title: `${NAME} | GIS and Remote Sensing Analyst`,
  text: "GIS and remote sensing analyst in Bulawayo, Zimbabwe. Case studies, web maps, story maps and 3D terrain, spatial analysis, satellite imagery and cartography.",
};
const cut = (s: string) => (s.length > 158 ? s.slice(0, 155).replace(/\s+\S*$/, "") + "..." : s);
const CASE_META: Record<string, string> = {
  "solar-site-suitability": "Solar farm site suitability in Matabeleland South, Zimbabwe. Six weighted criteria on a 250 m grid place the best land in Bulilima and Mangwe.",
  "chimanimani-flood": "Flood risk map of Chimanimani District, Zimbabwe. High and very high susceptibility covers 31 % of the district and holds about 63 % of buildings and people.",
  "chimanimani-landslide": "Landslide susceptibility map of Chimanimani District, Zimbabwe. High and very high risk covers 39 % of the district and holds 95 % of mapped landslides.",
  "bulawayo-landfill": "Landfill site selection for Bulawayo, Zimbabwe. Only 9.4 % is highly or very highly suitable and four candidate sites of 154 to 1 864 ha were found.",
};

export function lookup(path: string): { title: string; text: string } {
  const p = path.replace(/\/+$/, "") || "/";
  if (p === "/") return HOME;
  if (p === "/projects") return { title: `Case studies | ${NAME}`, text: "GIS and remote sensing case studies: population, rainfall and drought, land use change, mining, floods and forests, mostly in Zimbabwe." };
  if (p === "/projects/web-mapping") return { title: `Web maps | ${NAME}`, text: "Interactive web maps on earthquakes, cyclones, rivers, cities, health access, rainfall and more across Africa." };
  if (p === "/projects/story-maps") return { title: `Story maps | ${NAME}`, text: "ArcGIS story maps on Zimbabwe's wildlife heartlands and on different ways of mapping geospatial data." };
  if (p === "/projects/dashboards") return { title: `Dashboards | ${NAME}`, text: "Interactive Tableau dashboards built from open data, starting with COVID-19 in the world, SADC and Zimbabwe." };
  let m = p.match(/^\/case-studies\/(.+)$/);
  if (m) { const c = CASESTUDIES.find((x) => x.slug === m![1]); if (c) return { title: `${c.title} | ${NAME}`, text: cut(CASE_META[c.slug] ?? c.text) }; }
  m = p.match(/^\/projects\/(.+)$/);
  if (m) { const c = PROJECTS.find((x) => x.slug === m![1]); if (c) return { title: `${c.title} | ${NAME}`, text: cut(c.text) }; }
  m = p.match(/^\/maps\/(.+)$/);
  if (m) { const w = WEBMAPS.find((x) => x.slug === m![1]); if (w) return { title: `${w.title} | Web map | ${NAME}`, text: cut(w.text) }; }
  m = p.match(/^\/stories\/(.+)$/);
  if (m) { const s = STORYMAPS.find((x) => x.slug === m![1]); if (s) return { title: `${s.title} | Story map | ${NAME}`, text: cut(s.text) }; }
  m = p.match(/^\/dashboards\/(.+)$/);
  if (m) { const d = DASHBOARDS.find((x) => x.slug === m![1]); if (d) return { title: `${d.title} | Dashboard | ${NAME}`, text: cut(d.text) }; }
  return HOME;
}

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
}

/* the address search engines should treat as the page, without a trailing slash */
export const canonical = (pathname: string) => SITE + (pathname.replace(/\/+$/, "") || "/");

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, text } = lookup(pathname);
    const url = canonical(pathname);
    document.title = title;
    setMeta("name", "description", text);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", text);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", text);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = url;

    let ldScript = document.head.querySelector<HTMLScriptElement>('script#professional-service-ld');
    if (pathname === "/") {
      if (!ldScript) {
        ldScript = document.createElement("script");
        ldScript.id = "professional-service-ld";
        ldScript.type = "application/ld+json";
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "Kudzanai Chakavarika GIS & Remote Sensing Consulting",
        "image": "https://portfolio.spatialforce.co.zw/assets/og-image.jpg",
        "@id": "https://portfolio.spatialforce.co.zw/#service",
        "url": "https://portfolio.spatialforce.co.zw/",
        "telephone": "+263779135076",
        "email": "kudzanaichakavarika67@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bulawayo",
          "addressCountry": "ZW"
        },
        "priceRange": "$$",
        "areaServed": ["Zimbabwe", "Southern Africa"]
      });
    } else if (ldScript) {
      ldScript.remove();
    }
  }, [pathname]);
  return null;
}
