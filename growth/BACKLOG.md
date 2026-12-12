# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

- Read the first real Search Console export or `growth/STATS.md` and report which pages and queries moved. All 49 descriptions are complete and 125 to 158 characters, so only real data should justify further snippet changes.
- After any owner case-study or dashboard update, check all 49 prerendered pages: title, description, canonical, sitemap entry, structured data and any new slug's `CASE_META` or `DASH_META`. Done for the HIV dashboard on 2026-12-12; repeat on the next publish.
- Per-page structured data ships in prerendered HTML: `WebPage` on all 49 pages, `CreativeWork` or `Map` work nodes, the home `ProfessionalService` and its nine-service `hasOfferCatalog`. Next: when Search Console or the Rich Results Test is available, confirm the entity markup is read. No `BreadcrumbList` until a visible breadcrumb exists; no `Dataset` until a real download exists.
- Review the 2026-12-05 to 2026-12-12 snippet, home and dashboard metadata on the live site once indexed, to confirm the prerendered head tags carry them.
- Stale sitemap `lastmod` values remain for pages untouched since November. Align them only when the sitemap is next touched for a real content change, not as standalone churn.

## For the owner to write or fix

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course". MENTOR.md confirms these services, but the owner writes all page copy.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank. A national land cover map and a national flood risk map would answer searches the existing place pages cannot.
- Retired slugs `/case-studies/hwange-chobe-corridor` and `/case-studies/hwange-chizarira-corridor`, and unknown paths, return HTTP 200 with the home title and canonical. They need permanent redirects in `vercel.json`, which the team cannot edit.
- Confirm whether to retitle `/maps/event-gallery` and `/maps/elephants` so the titles name satellite disasters and Etosha and Kruger. The team can apply the titles in `seo.tsx` after the owner agrees.

## Later

- Image search: the owner wants map figures in Google Images and Bing, but `public/sitemap.xml` has no image entries because case-study maps are Vite-hashed and only `public/sitemap.xml` is editable. This needs a stable public image path or a locked prerender/sitemap change; do not fake it with the shared `og-image.jpg`.
- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- The `/maps/` and `/stories/` viewer pages have no `h1` (pre-existing, locked components). Raise with the owner only if they want it fixed.
- The separate `public/event-gallery/` embed page keeps its own static title without the owner's name (pre-existing, locked asset).
- Extend the JSON-LD with `ImageObject` or more place detail only if Search Console shows the current entity graph is used. Do not add `BreadcrumbList` without a visible breadcrumb trail.
