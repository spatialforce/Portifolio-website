# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

1. Read the first real Search Console export or `growth/STATS.md` and report which pages and queries moved. This is still the top priority: without traffic data no snippet, entity or image change can be judged. The stats workflow warns and exits when repo secret `GSC_CREDENTIALS` is unset; no `STATS.md` or `data/gsc` has appeared.
2. After any owner case-study or dashboard update, check all 49 prerendered pages: title, description, canonical, sitemap entry, structured data and any new slug's `CASE_META` or `DASH_META`.
3. Image sitemap now lists 11 real, presentable public images: five Lagos coast years on `/maps/lagos`, three Idai frames and three Kilauea frames on `/maps/event-gallery` (2026-12-14). Do not add raw data rasters, colour-ramp blobs or hashed assets. A full case-study image sitemap still needs a stable public image path or a locked prerender/sitemap change.
4. When the Rich Results Test or Search Console is available, confirm the page, work, `Report` and `ImageObject` entities are read, including the three `WebApplication` dashboards and the licence fields added 2026-12-19. Then check Google Images for licensable badges on case-study map figures.
5. Review the 2026-12-05 to 2026-12-17 snippets plus the home, SADC, Lagos, rainfall and event-gallery metadata on the live site once indexed, to confirm the prerendered head tags carry them.
6. Keep `lastmod` aligned only when a real page change happens, not as standalone churn. The 2026-11-11/12/13 case-study dates match their locked content commits and are not stale.

## For the owner to write or fix

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course", plus cartography and map production (thesis, report and study area layouts), field data collection and mobile GIS (QField, KoBo forms), GIS automation and scripting (Python, Earth Engine) and web maps, dashboards and spatial databases. MENTOR.md confirms these services, but the owner writes all page copy.
- Remove the `document.title = ...` line in locked `src/pages/mapviewer.tsx` so map, story and dashboard viewers keep the `lookup()` title (including the "Web map"/"Story map" suffix and the SADC and Lagos overrides). The 2026-12-20 `seo.tsx` microtask works around it.
- The image licence metadata (XMP on the files and `ImageObject` in the JSON-LD, added 2026-12-19) points at `/#contact`. A short reuse statement there, or a dedicated licence URL, would make that link useful to a person who wants to use a map.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank. A national land cover map, a national flood risk map, a national wildfire risk map, a Zimbabwe-specific malaria prevalence map, a national mine impact map, a national health facilities map and a Zimbabwe GIS data download resource page would answer searches the existing place and Africa-wide pages cannot.
- Researcher (2026-12-18): a Zimbabwe groundwater potential map (AHP/weighted overlay validated against boreholes) would answer "Zimbabwe groundwater potential map" and fits the owner's suitability work.
- Researcher (2026-12-21): a national Zimbabwe soil erosion / RUSLE map (or extending the Shurugwi soil erosion study nationally) would answer "Zimbabwe soil erosion map" and "RUSLE soil erosion Zimbabwe" and fits the owner's spatial modelling work.
- Researcher (2026-12-23): a Harare or Zimbabwe cholera and waterborne-disease risk map (single-period WASH and settlement risk overlay) would answer searches around cholera risk mapping and links to the existing Harare health-access and population work; public sources include the GTFCC Zimbabwe cholera hotspot mapping report, a PLOS NTD Harare cholera geospatial study and HOT Kadoma cholera mapping.
- Researcher (2026-12-24): a single-period Zimbabwe wetland map / wetland loss page (remote sensing and land-cover change) would answer "Zimbabwe wetland map" and "wetland mapping Zimbabwe"; no wetland work exists in `catalogue.ts` and it fits the existing land-cover and remote-sensing work in MENTOR.md.
- Researcher (2026-12-25): a national Zimbabwe maize and small-grain suitability map (AHP / weighted overlay) would answer "maize suitability map Zimbabwe" and "crop suitability Zimbabwe"; it fits the existing suitability work (`/case-studies/solar-site-suitability`, `/case-studies/baobab-habitat-suitability`) and public sources include Chivasa et al. 2022 (SAJG) and Rurinda 2021.
- Retired slugs `/case-studies/hwange-chobe-corridor` and `/case-studies/hwange-chizarira-corridor`, and unknown paths, return HTTP 200 with the home title and canonical. They need permanent redirects in `vercel.json`, which the team cannot edit.
- Confirm whether to retitle `/maps/event-gallery` and `/maps/elephants` so the titles name satellite disasters and Etosha and Kruger. The team can apply the titles in `seo.tsx` after the owner agrees.
- If image search matters for malaria, heat, rains, cities and dust, export one styled full-colour map image per page. The current public files are raw grayscale or code rasters and would appear as grey or black rectangles in image results.
- Case studies and their matching web maps (`/case-studies/harare-health-access` with `/maps/harare-health`, `/case-studies/rainfall-zimbabwe` with `/maps/rains`, `/case-studies/mazowe-valley` with `/maps/mining-footprint`, `/case-studies/hwange-nxai-corridor` with `/maps/elephants`) cannot be cross-linked through `catalogue.ts` because `CaseLayout` and `MapViewer` are locked. Raise with the owner if locked component links should be added.
- No GSC data has arrived for the last several runs; until `GSC_CREDENTIALS` is set or a CSV is exported, avoid further snippet rewrites except clear missing place or map terms.

## Later

- Case-study map figures are real `<img>` elements with alt text, but the files are Vite-hashed. Listing them in the image sitemap needs a stable public image path or a locked prerender/sitemap change; do not fake it with the shared `og-image.jpg`.
- The four project hubs (`/projects`, `/projects/web-mapping`, `/projects/story-maps`, `/projects/dashboards`) emit a bare `WebPage` with no `mainEntity` or `ItemList`. Analyst (2026-12-23) confirmed `/projects/web-mapping` and `/projects/story-maps` are bare only because `PROJECT_TITLES` lacks their slugs, while their catalogue entries have titles and images; seo-expert advised against adding `CreativeWork` there (no rich result, collection hubs fit `CollectionPage`/`ItemList`, and the images are first-card thumbnails, not primary images). Revisit with `CollectionPage`/`ItemList` only if Search Console shows the hubs are indexed or used.
- The 12 CC-licensed species photos under `public/webmaps/migration/photos/` are presentable and displayed on `/maps/migration`, but they are not map figures, so they were left out of the image sitemap.
- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- The `/maps/` and `/stories/` viewer pages have no `h1` (pre-existing, locked components). Raise with the owner only if they want it fixed.
- The separate `public/event-gallery/` embed page keeps its own static title without the owner's name (pre-existing, locked asset).
- Extend the JSON-LD with more image or place detail only if Search Console shows the current entity graph is used. Do not add `BreadcrumbList` without a visible breadcrumb trail.
