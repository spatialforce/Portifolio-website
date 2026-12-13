# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

1. Read the first real Search Console export or `growth/STATS.md` and report which pages and queries moved. This is now the top priority: without traffic data no snippet, entity or image change can be judged.
2. After any owner case-study or dashboard update, check all 49 prerendered pages: title, description, canonical, sitemap entry, structured data and any new slug's `CASE_META` or `DASH_META`. Done for the HIV dashboard on 2026-12-12; repeat on the next publish.
3. Per-page structured data now includes an `ImageObject` and work `image` on all 42 work pages, with `primaryImageOfPage` on the 19 case studies (2026-12-13). When the Rich Results Test or Search Console is available, confirm the page and image entities are read.
4. Image sitemap now lists four real, presentable public images: the Lagos 2026 coast on `/maps/lagos` and Idai pre/peak/post on `/maps/event-gallery` (2026-12-13). Do not add raw data rasters or hashed assets. A full case-study image sitemap still needs a stable public image path or a locked prerender/sitemap change.
5. Review the 2026-12-05 to 2026-12-13 snippets, home and dashboard metadata on the live site once indexed, to confirm the prerendered head tags carry them.
6. Stale sitemap `lastmod` values remain for seven pages whose descriptions changed on 2026-12-06 (the corridor case study and six viewer pages). Align them only when the sitemap is next touched for a real content change, not as standalone churn.

## For the owner to write or fix

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course". MENTOR.md confirms these services, but the owner writes all page copy.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank. A national land cover map, a national flood risk map and a national wildfire risk map would answer searches the existing place pages cannot.
- Retired slugs `/case-studies/hwange-chobe-corridor` and `/case-studies/hwange-chizarira-corridor`, and unknown paths, return HTTP 200 with the home title and canonical. They need permanent redirects in `vercel.json`, which the team cannot edit.
- Confirm whether to retitle `/maps/event-gallery` and `/maps/elephants` so the titles name satellite disasters and Etosha and Kruger. The team can apply the titles in `seo.tsx` after the owner agrees.
- If image search matters for malaria, heat, rains, cities and dust, export one styled full-colour map image per page. The current public files are raw grayscale or code rasters and would appear as grey or black rectangles in image results.

## Later

- Case-study map figures are real `<img>` elements with alt text, but the files are Vite-hashed. Listing them in the image sitemap needs a stable public image path or a locked prerender/sitemap change; do not fake it with the shared `og-image.jpg`.
- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- The `/maps/` and `/stories/` viewer pages have no `h1` (pre-existing, locked components). Raise with the owner only if they want it fixed.
- The separate `public/event-gallery/` embed page keeps its own static title without the owner's name (pre-existing, locked asset).
- Extend the JSON-LD with more image or place detail only if Search Console shows the current entity graph is used. Do not add `BreadcrumbList` without a visible breadcrumb trail.
