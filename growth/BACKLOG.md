# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

- When new Search Console exports arrive, report which pages and queries moved and tighten titles/descriptions for the weakest pages. All 48 descriptions are now complete, 125 to 158 characters and place-qualified where honest, so only real GSC data can justify further snippet changes.
- After any owner case-study update, check the 48 prerendered pages again: title, description, canonical, sitemap entry and whether the new slug needs a `CASE_META` snippet.
- Review the 2026-12-05 to 2026-12-09 snippet overrides on the live site once indexed, including the five project/hub pages and the six place-qualified map and dashboard pages, to confirm the prerendered head tags carry them.

## For the owner to write or fix

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course", "Zimbabwe spatial data download". The owner writes all page copy.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank.
- Retired slugs `/case-studies/hwange-chobe-corridor` and `/case-studies/hwange-chizarira-corridor`, and unknown paths, return HTTP 200 with the home title and canonical. They need permanent redirects in `vercel.json`, which the team cannot edit.

## Later

- Structured data beyond the static Person + WebSite graph in `index.html`: per-page CreativeWork and BreadcrumbList, and the home ProfessionalService, are still added only by client effects, so the locked `tools/prerender.mjs` does not carry them. A JSX-rendered script could work but is riskier; leave unless scope opens.
- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- The `/maps/` and `/stories/` viewer pages have no `h1` (pre-existing, locked components). Raise with the owner only if they want it fixed.
- The separate `public/event-gallery/` embed page keeps its own static title without the owner's name (pre-existing, locked asset).
