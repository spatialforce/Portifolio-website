# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

- When new Search Console exports arrive, report which pages and queries moved and tighten titles/descriptions for the weakest pages. This is now the highest-value team task because all 48 descriptions are complete.
- After any owner case-study update, check the 48 prerendered pages again: title, description, canonical, sitemap entry and whether the new slug needs a `CASE_META` snippet. The 2026-12-06 run found the new `hwange-nxai-corridor` study missing one.
- Review the seven snippets completed on 2026-12-06 on the live site once they are indexed, to confirm the prerendered head tags carry the overrides.

## For the owner to write

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course". The owner writes all page copy.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank.

## Later

- Per-page CreativeWork and BreadcrumbList structured data: `seo.tsx` effects are not carried by the locked `tools/prerender.mjs`, so this cannot ship unless scope opens.
- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- The `/maps/` and `/stories/` viewer pages have no `h1` (pre-existing, locked components). Raise with the owner only if they want it fixed.
- Recheck the two project pages added in the 2026-12-05 morning run once Search Console shows they are indexed.
