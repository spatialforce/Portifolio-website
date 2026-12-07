# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

- When new Search Console exports arrive, report which pages and queries moved and tighten titles/descriptions for the weakest pages. This is now the highest-value team task because all 48 descriptions are complete and only place-qualified queries can be judged with real data.
- After any owner case-study update, check the 48 prerendered pages again: title, description, canonical, sitemap entry and whether the new slug needs a `CASE_META` snippet.
- Review the 2026-12-06 and 2026-12-07 snippet overrides on the live site once they are indexed, to confirm the prerendered head tags carry them.

## For the owner to write or fix

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course". The owner writes all page copy.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank.
- Retired slugs `/case-studies/hwange-chobe-corridor` and `/case-studies/hwange-chizarira-corridor`, and unknown paths, return HTTP 200 with the home title and canonical. They need permanent redirects in `vercel.json`, which the team cannot edit.

## Later

- Per-page CreativeWork and BreadcrumbList structured data: `seo.tsx` effects are not carried by the locked `tools/prerender.mjs`, so this cannot ship unless scope opens.
- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- The `/maps/` and `/stories/` viewer pages have no `h1` (pre-existing, locked components). Raise with the owner only if they want it fixed.
- The separate `public/event-gallery/` embed page keeps its own static title without the owner's name (pre-existing, locked asset).
- Recheck the two project pages added in the 2026-12-05 morning run once Search Console shows they are indexed.
