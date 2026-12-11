# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

- Per-page structured data ships in prerendered HTML: `WebPage` on all 48 pages, `CreativeWork` or `Map` work nodes, the home `ProfessionalService`, and (since 2026-12-11) a `hasOfferCatalog` naming the nine owner-confirmed services. Next: when Search Console or the Rich Results Test is available, confirm the entity markup is read. No `BreadcrumbList` until a visible breadcrumb exists; no `Dataset` until a real download exists.
- When new Search Console exports arrive, report which pages and queries moved and tighten titles/descriptions for the weakest pages. All 48 descriptions are complete, 125 to 158 characters and place-qualified where honest, so only real GSC data can justify further snippet changes.
- After any owner case-study update, check the 48 prerendered pages again: title, description, canonical, sitemap entry, structured data and whether the new slug needs a `CASE_META` snippet.
- Review the 2026-12-05 to 2026-12-11 snippet and home metadata overrides on the live site once indexed, to confirm the prerendered head tags carry them.
- Stale sitemap `lastmod` values remain for pages untouched since November. This is a low-value crawl hint; align them only when the sitemap is next touched for a real content change, not as standalone churn.

## For the owner to write or fix

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course". MENTOR.md now confirms these services, but the owner writes all page copy.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank.
- Retired slugs `/case-studies/hwange-chobe-corridor` and `/case-studies/hwange-chizarira-corridor`, and unknown paths, return HTTP 200 with the home title and canonical. They need permanent redirects in `vercel.json`, which the team cannot edit.
- Confirm whether to retitle `/maps/event-gallery` and `/maps/elephants` so the titles name satellite disasters and Etosha and Kruger. The team can apply the titles in `seo.tsx` after the owner agrees.

## Later

- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- The `/maps/` and `/stories/` viewer pages have no `h1` (pre-existing, locked components). Raise with the owner only if they want it fixed.
- The separate `public/event-gallery/` embed page keeps its own static title without the owner's name (pre-existing, locked asset).
- Extend the JSON-LD with `ImageObject` or more place detail only if Search Console shows the current entity graph is used. Do not add `BreadcrumbList` without a visible breadcrumb trail.
