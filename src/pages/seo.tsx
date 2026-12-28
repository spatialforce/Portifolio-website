import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { CASESTUDIES, PROJECTS, WEBMAPS, STORYMAPS, DASHBOARDS } from "./catalogue";

// One place for every page's title, description and canonical address.
// Search engines run the site's JavaScript, so each route gets its own head tags as it opens.
export const SITE = "https://portfolio.spatialforce.co.zw";
const NAME = "Kudzanai Chakavarika";
const LICENSE_URL = `${SITE}/#contact`;
const HOME = {
  title: "Kudzanai Chakavarika | GIS Consultant in Zimbabwe and Remote Sensing Analyst",
  text: "GIS consultant in Bulawayo, Zimbabwe. Remote sensing, spatial analysis and modelling, cartography, mobile GIS, web maps, spatial databases and GIS training.",
};
const cut = (s: string) => (s.length > 158 ? s.slice(0, 155).replace(/\s+\S*$/, "") + "..." : s);
const CASE_META: Record<string, string> = {
  "solar-site-suitability": "Solar farm site suitability in Matabeleland South, Zimbabwe. Six weighted criteria on a 250 m grid place the best land in Bulilima and Mangwe.",
  "chimanimani-flood": "Flood risk map of Chimanimani District, Zimbabwe. High and very high susceptibility covers 31 % of the district and holds about 63 % of buildings and people.",
  "chimanimani-landslide": "Landslide susceptibility map of Chimanimani District, Zimbabwe. High and very high risk covers 39 % of the district and holds 95 % of mapped landslides.",
  "bulawayo-landfill": "Landfill site selection for Bulawayo, Zimbabwe. Only 9.4 % is highly or very highly suitable and four candidate sites of 154 to 1 864 ha were found.",
  "baobab-habitat-suitability": "About a third of Zimbabwe, 121 857 km², has a climate suitable for the baobab, mainly in the warm south-east lowlands. Only 21.6 % of that land is protected.",
  "rainfall-interpolation": "Mean annual rainfall map of Zimbabwe: kriging and a thin-plate spline matched within 1 % at 65 gauges, while inverse distance weighting was less accurate.",
  "rainfall-zimbabwe": "Rainfall variability map of Zimbabwe over 34 seasons: mean October to April rainfall, the 2023/24 drought and drought frequency and trend by province.",
  "mukuvisi-runoff": "In Harare, the 224 km² Mukuvisi catchment has a mean curve number of 82.4. A 10-year storm of 60 mm would send a peak near 145 m³/s past the outlet.",
  "population-zimbabwe": "Population map of Zimbabwe: district density and growth from the 2012 and 2022 censuses, a 300 m population grid and the sex ratio of each district.",
  "land-use-land-cover": "Land use and land cover map, Bulawayo and Mutare, Zimbabwe: grassland and woodland cultivated, housing in three northern suburbs, diamond mining in Ward 30.",
  "mazowe-valley": "Gold mining and river siltation in the Mazowe Valley, Zimbabwe: bare ground grew from 35 to 143 ha around Shamva and the river runs turbid below Bindura.",
  "hwange-carbon": "In Hwange National Park, laser footprints upscaled to a 100 m map place about 7.87 Mt of above-ground carbon, two thirds of it in shrubland.",
  "hwange-air": "In Hwange, NO₂ and SO₂ about doubled after Units 7 and 8 came into service. About 20 500 people now live where NO₂ is twice the background.",
  "hwange-nxai-corridor": "A 136.9 km elephant route of least human pressure between Hwange and Nxai Pan National Parks in Zimbabwe and Botswana crosses no farmland and only the A33.",
  "harare-health-access": "Harare health access map, Zimbabwe: 57 % of 2.69 million people live within a 2 km walk of a mapped clinic or hospital, but only 19 % of a listed public one.",
  "sugarcane-triangle": "At Triangle and Hippo Valley, 1 947 cane fields covering 16 272 ha were traced from seven years of monthly Sentinel-2 images.",
  "lake-kariba": "Lake Kariba water level map, Zambia and Zimbabwe: mean live storage halved; 850 km² dried and the lake reached its minimum operating level from 2022.",
  "shurugwi-soil-erosion": "Shurugwi soil erosion map, Zimbabwe: about 1.57 million tonnes a year, a mean of 4.36 t/ha/yr and 529 km² at high gully risk, mostly in the south and east.",
  "zimbabwe-gazetted-forests": "In Matabeleland North, Zimbabwe, seven gazetted forests lost land to cultivation; the study measures forest encroachment and what it means for protection.",
};
const WEB_META: Record<string, string> = {
  "malaria": "Malaria prevalence in children across Africa from 2000 to 2025. Press play to watch the share carrying parasites change, or click a place for its trend.",
  "heat": "Urban heat islands in African cities. Landsat ground temperatures on a clear mid-morning show which neighbourhoods run hot and which stay cool and why.",
  "dust": "Saharan dust crossing the Atlantic to the Caribbean and north into Europe, shown every three hours through major outbreaks from 2020 to 2026.",
  "flood": "Sea-level rise in Portsmouth. Raise the sea over a 3D model of the city built from 1 m LiDAR and see what the water reaches and where walls hold it back.",
  "harare-health": "Walking time to the nearest of Harare's 151 clinics. About 980 000 people live over 30 minutes away and five proposed sites would bring 270 000 within reach.",
  "event-gallery": "Satellite before and after views of Cyclone Idai flooding near Beira in Mozambique and the 2018 Kilauea eruption in Hawaii, plus fires and other disasters.",
  "sadc": "Compare the 16 SADC countries in Southern Africa on World Bank development indicators and follow how each has changed over time.",
  "migration": "Wildlife migration map: watch migratory species move across the world month by month, drawn from GBIF species occurrence records.",
  "mining-footprint": "Seven mines across Zimbabwe seen from space before and after. Compare the two years side by side and see how much ground has been stripped bare.",
  "corridors": "Eight trade corridors from seven ports across Southern Africa, traced along the real rail and road network. Pick one to see its route and its border posts.",
  "languages": "Nearly two hundred languages of Southern Africa, coloured by group or by how endangered they are. Open one to see its speakers and where recordings exist.",
  "elephants": "GPS-collared elephants in Etosha and Kruger National Parks, played back through the wet and dry seasons. Follow one animal or show every path at once.",
  "cyclones": "Close to 400 tropical cyclones in the South-West Indian Ocean, from Eline to Idai and Chido. Pick one to watch it cross the ocean and where it struck.",
};
const WEB_TITLES: Record<string, string> = {
  "sadc": "Development Indicators Across the SADC Region",
  "lagos": "Eko Atlantic and Land Reclamation in Lagos",
};
const DASH_META: Record<string, string> = {
  "hiv": "This dashboard shows UNAIDS estimates of people living with HIV by country from 2000 to 2025, with a world map, WHO regions and trends over time.",
  "covid-19": "COVID-19 dashboard: cases, deaths and vaccination from 2020 to 2026, with a world map of deaths per million, the SADC countries compared and weekly trends.",
  "africa-electricity": "Power generated across Africa from 2000 to 2024: electricity by source, people without electricity by region and the share from clean sources.",
};
const STORY_META: Record<string, string> = {
  "zimbabwe-wildlife": "A story map of Zimbabwe's wildlife heartlands, from the elephant herds of Hwange to the rhinos of the Matobo Hills, told through parks and safari areas.",
  "mapping-geospatial-data": "A story map on cartographic techniques and how they represent, interpret and communicate spatial information through maps of Zimbabwe.",
};
const PROJECT_META: Record<string, string> = {
  "web-mapping": "Interactive web maps on earthquakes, cyclones, rivers, cities, health access and rainfall across Africa, plus dust, heat and sea-level rise.",
  "story-maps": "ArcGIS story maps on Zimbabwe's wildlife heartlands, from Hwange's elephants to the Matobo Hills rhinos, plus one on cartographic techniques for spatial data.",
  "dashboards": "Interactive dashboards cover people living with HIV by country, COVID-19 cases and vaccination as well as power generation in Africa, using D3 and Tableau.",
  "remote-sensing-indices": "Remote sensing indices such as NDVI and NDWI derived from satellite imagery to show and compare vegetation and water across a landscape.",
  "fire-susceptibility-mapping": "Wildfire susceptibility mapping from vegetation and climate data, showing where fire risk is highest and identifying the most dangerous zones.",
};
const PROJECT_TITLES: Record<string, string> = {
  "remote-sensing-indices": "Remote Sensing Indices",
  "fire-susceptibility-mapping": "Wildfire Susceptibility Mapping",
};

export function lookup(path: string): { title: string; text: string } {
  const p = path.replace(/\/+$/, "") || "/";
  if (p === "/") return HOME;
  if (p === "/projects") return { title: `Case studies | ${NAME}`, text: "GIS and remote sensing case studies: population, rainfall and drought, land use change, mining, floods and forests, mostly in Zimbabwe." };
  if (p === "/projects/web-mapping") return { title: `Web maps | ${NAME}`, text: PROJECT_META["web-mapping"] };
  if (p === "/projects/story-maps") return { title: `Story maps | ${NAME}`, text: PROJECT_META["story-maps"] };
  if (p === "/projects/dashboards") return { title: `Dashboards | ${NAME}`, text: PROJECT_META["dashboards"] };
  let m = p.match(/^\/case-studies\/(.+)$/);
  if (m) { const c = CASESTUDIES.find((x) => x.slug === m![1]); if (c) return { title: `${c.title} | ${NAME}`, text: cut(CASE_META[c.slug] ?? c.text) }; }
  m = p.match(/^\/projects\/(.+)$/);
  if (m) { const c = PROJECTS.find((x) => x.slug === m![1]); if (c) return { title: `${PROJECT_TITLES[c.slug] ?? c.title} | ${NAME}`, text: cut(PROJECT_META[c.slug] ?? c.text) }; }
  m = p.match(/^\/maps\/(.+)$/);
  if (m) { const w = WEBMAPS.find((x) => x.slug === m![1]); if (w) return { title: `${WEB_TITLES[w.slug] ?? w.title} | Web map | ${NAME}`, text: cut(WEB_META[w.slug] ?? w.text) }; }
  m = p.match(/^\/stories\/(.+)$/);
  if (m) { const s = STORYMAPS.find((x) => x.slug === m![1]); if (s) return { title: `${s.title} | Story map | ${NAME}`, text: cut(STORY_META[s.slug] ?? s.text) }; }
  m = p.match(/^\/dashboards\/(.+)$/);
  if (m) { const d = DASHBOARDS.find((x) => x.slug === m![1]); if (d) { const suffix = d.title.trim().toLowerCase().endsWith("dashboard") ? "" : " Dashboard"; return { title: `${d.title}${suffix} | ${NAME}`, text: cut(DASH_META[d.slug] ?? d.text) }; } }
  return HOME;
}

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
}

/* the address search engines should treat as the page, without a trailing slash */
export const canonical = (pathname: string) => SITE + (pathname.replace(/\/+$/, "") || "/");

/* Catalogue images are imported through Vite, so they arrive root-relative and may
   still carry the deployment base (for example /Portifolio-website/). The canonical
   host serves from the domain root, so drop that base and add SITE. */
const absoluteImage = (src: string) => {
  if (/^https?:\/\//i.test(src)) return src;
  const base = import.meta.env.BASE_URL;
  const path = base !== "/" && src.startsWith(base) ? src.slice(base.length - 1) : src;
  return SITE + (path.startsWith("/") ? path : `/${path}`);
};

type LdNode = Record<string, unknown>;

const SERVICE_LD: LdNode = {
  "@type": "ProfessionalService",
  "name": "Kudzanai Chakavarika GIS & Remote Sensing Consulting",
  "image": `${SITE}/assets/og-image.jpg`,
  "@id": `${SITE}/#service`,
  "url": `${SITE}/`,
  "telephone": "+263779135076",
  "email": "kudzanaichakavarika67@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bulawayo",
    "addressCountry": "ZW",
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "GIS and remote sensing services",
    "itemListElement": [
      "GIS consulting",
      "Remote sensing and satellite image analysis",
      "Spatial analysis and modelling",
      "Cartography and map production",
      "Field data collection and mobile GIS",
      "GIS automation and scripting",
      "Web maps, dashboards and spatial databases",
      "Natural resource, environmental and land-use mapping",
      "GIS training",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  "areaServed": ["Zimbabwe", "Southern Africa"],
};

/* Structured data for one page, built from the same catalogue facts as the page itself.
   It is returned as JSX (not added by an effect) so the build-time render includes it. */
export function pageLd(path: string): { "@context": string; "@graph": LdNode[] } {
  const p = path.replace(/\/+$/, "") || "/";
  const url = canonical(p);
  const { title, text } = lookup(p);
  const person = { "@id": `${SITE}/#person` };
  const website = { "@id": `${SITE}/#website` };
  const work = (type: string, name: string, sameAs?: string): LdNode => {
    const node: LdNode = {
      "@type": type,
      "@id": `${url}#work`,
      url,
      name,
      description: text,
      inLanguage: "en",
      author: person,
      isPartOf: website,
    };
    if (sameAs) node.sameAs = sameAs;
    return node;
  };

  let workNode: LdNode | undefined;
  let img: string | undefined;
  let imgName: string | undefined;
  let m = p.match(/^\/case-studies\/(.+)$/);
  if (m) {
    const c = CASESTUDIES.find((x) => x.slug === m![1]);
    if (c) {
      const node = work("Report", c.title);
      if (c.place) node.about = { "@type": "Place", name: c.place };
      workNode = node;
      img = c.img;
      imgName = c.card ?? c.title;
    }
  } else if ((m = p.match(/^\/projects\/(.+)$/))) {
    const c = PROJECTS.find((x) => x.slug === m![1]);
    const name = c ? PROJECT_TITLES[c.slug] : undefined;
    if (name) workNode = work("CreativeWork", name);
  } else if ((m = p.match(/^\/maps\/(.+)$/))) {
    const w = WEBMAPS.find((x) => x.slug === m![1]);
    if (w) { const name = WEB_TITLES[w.slug] ?? w.title; workNode = work("Map", name); img = w.img; imgName = name; }
  } else if ((m = p.match(/^\/stories\/(.+)$/))) {
    const s = STORYMAPS.find((x) => x.slug === m![1]);
    if (s) { workNode = work("CreativeWork", s.title, s.src.startsWith("http") ? s.src : undefined); img = s.img; imgName = s.title; }
  } else if ((m = p.match(/^\/dashboards\/(.+)$/))) {
    const d = DASHBOARDS.find((x) => x.slug === m![1]);
    if (d) { workNode = work("WebApplication", d.title, d.src.startsWith("http") ? d.src : undefined); img = d.img; imgName = d.title; }
  }

  const page: LdNode = {
    "@type": "WebPage",
    "@id": `${url}#page`,
    url,
    name: title,
    description: text,
    inLanguage: "en",
    isPartOf: website,
    about: person,
  };
  if (p === "/") page.mainEntity = { "@id": `${SITE}/#service` };
  else if (workNode) page.mainEntity = { "@id": `${url}#work` };

  const graph: LdNode[] = [page];
  if (p === "/") graph.push(SERVICE_LD);

  let imageNode: LdNode | undefined;
  if (workNode && img) {
    imageNode = {
      "@type": "ImageObject",
      "@id": `${url}#primaryimage`,
      url: absoluteImage(img),
      contentUrl: absoluteImage(img),
      name: imgName,
      caption: imgName,
      creator: person,
      license: LICENSE_URL,
      acquireLicensePage: LICENSE_URL,
      creditText: NAME,
      copyrightNotice: "© 2026 Kudzanai Chakavarika",
    };
    workNode.image = { "@id": `${url}#primaryimage` };
    /* Only case study pages render the catalogue image as a map figure on the page.
       /maps, /stories and /dashboards show an iframe, so they get no primaryImageOfPage. */
    if (p.startsWith("/case-studies/")) page.primaryImageOfPage = { "@id": `${url}#primaryimage` };
  }
  if (workNode) graph.push(workNode);
  if (imageNode) graph.push(imageNode);
  return { "@context": "https://schema.org", "@graph": graph };
}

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
    /* MapViewer (locked) sets a shorter title in its own mount effect, after this one.
       Re-assert the lookup title in a microtask so the tab, history and rendered DOM match
       the prerendered HTML and WebPage.name on map, story and dashboard pages. */
    let cancelled = false;
    if (/^\/(maps|stories|dashboards)\//.test(pathname)) {
      queueMicrotask(() => {
        if (!cancelled && document.title !== title) document.title = title;
      });
    }
    return () => { cancelled = true; };
  }, [pathname]);

  const data = pageLd(pathname);
  return (
    <script
      type="application/ld+json"
      id="page-ld"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
