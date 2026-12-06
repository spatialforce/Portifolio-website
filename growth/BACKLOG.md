# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## SEO tasks

- Give the remaining 8 web-map, story-map and dashboard descriptions that `cut()` still truncates complete, place-qualified snippets (seo.tsx overrides, facts from catalogue.ts). Case-study snippets are done.
- When new Search Console exports arrive, report which pages and queries moved and tighten titles/descriptions for the weakest pages.
- After any owner case-study update, check the 48 prerendered pages again: title, description, canonical and sitemap entry.

## For the owner to write

- Service pages for real searches: "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe / QGIS course". The owner writes all page copy.
- Answer common questions in the owner's own pages (flood risk in Chimanimani, landfill siting, solar farm siting) where the team has no page to rank.

## Later

- Per-page CreativeWork and BreadcrumbList structured data: `seo.tsx` effects are not carried by the locked `tools/prerender.mjs`, so this cannot ship unless scope opens.
- Titles longer than 60 characters cut the owner's name off in Google, but the owner asked for full formal titles with the name tail. Leave them unless that rule changes.
- Recheck the two project pages added in the 2026-12-05 morning run once Search Console shows they are indexed.
