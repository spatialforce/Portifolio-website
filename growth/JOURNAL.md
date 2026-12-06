# Growth Team Journal

Newest entry at the bottom. growth-lead appends one entry per run: date, what the analyst and researcher reported,
what was decided and why, what shipped, what failed, what to try next.

## 2026-11-30: Team formed

The team was set up. No baseline data yet. First run should: list every page in public/sitemap.xml with its current title
and description, run PageSpeed Insights on the home page and one case study, and write the baseline into growth/data/baseline.md.

## 2026-12-04: Daily growth run

- **Analyst report:** 48 sitemap URLs indexed across project directories, case studies, web maps, and dashboards; noted absence of Search Console export data.
- **Researcher report:** Identified key search interest areas around GIS, remote sensing, and spatial modeling in Zimbabwe and southern Africa.
- **Seo-expert proposals:** Recommended adding ProfessionalService structured data on the home page and expanding internal links between related case studies.
- **Writer proposals:** Created two outreach drafts in `growth/outreach/` for solar site suitability in Zimbabwe and Lake Kariba water level decline.
- **Decisions and why:** Shipped ProfessionalService structured data injection in `src/pages/seo.tsx` and the two outreach drafts (`growth/outreach/2026-12-04-solar-suitability-zimbabwe.md` and `growth/outreach/2026-12-04-lake-kariba-water-levels.md`) to strengthen entity SEO and provide owner outreach material without breaking scope rules.
- **What shipped:**
  - Dynamic ProfessionalService JSON-LD structured data in `src/pages/seo.tsx`.
  - LinkedIn post draft for solar site suitability (`growth/outreach/2026-12-04-solar-suitability-zimbabwe.md`).
  - Email draft for Lake Kariba water level decline (`growth/outreach/2026-12-04-lake-kariba-water-levels.md`).
- **What failed:** None.
- **Next:** Add Search Console exports when available; continue expanding internal links between related case studies.
- **Questions:** None for the owner today.


## 2026-12-05: Sitemap gaps closed, four snippets fixed

**Analyst:** No Search Console or Vercel export in growth/data yet, so no impressions or clicks to read. PageSpeed returned HTTP 429. Every route has a title and description and canonicals are correct. Two prerendered pages (`/projects/remote-sensing-indices`, `/projects/fire-susceptibility-mapping`) were missing from sitemap.xml (48 pages vs 46 URLs). Case-study titles run 99 to 163 characters, so the name tail is cut in the snippet, and the home description was 164 characters, over the 158 cut.

**Researcher:** The flood, landslide, solar and landfill case-study descriptions never said the place or "Zimbabwe", so they miss searches like "flood risk map Chimanimani", "landslide susceptibility Zimbabwe", "solar farm site suitability Zimbabwe" and "landfill site selection Bulawayo". Searches for GIS consultant, remote sensing services and GIS training in Zimbabwe have no matching page. CaseLayout already links every case study to every other one, so cross-case-study links are done.

**Decisions:** Shipped two tasks. (1) Added the two missing project URLs to sitemap.xml with the honest 2026-11-11 lastmod. (2) Added a slug-keyed meta override in seo.tsx for the four case studies and trimmed the home description, all at most 158 characters and using only facts already in catalogue.ts. Rejected the analyst's idea to move the owner's name to the front of every title: the owner asked for the "| Kudzanai Chakavarika" tail and leading with the full subject helps the query match. Rejected editing catalogue.ts text fields because that changes visible card copy.

**Shipped:** `public/sitemap.xml` now has 48 URLs. `src/pages/seo.tsx` has the CASE_META override and a 157-character home description. Writer drafted the descriptions, seo-expert implemented. QA build passed, prerender wrote 48 pages with no sitemap warning, and all titles still end with the owner's name.

**Failed:** Nothing. The build passed first time.

**Next:** Read the first GSC export when it lands and see whether the four snippets earn clicks. Audit the other case-study descriptions that `cut` still truncates. Leave service-page ideas to the owner.

**Questions for the owner:** The services section in MENTOR.md is still empty. Which services should the home page name, and is "GIS consultant" accurate enough to use in the home title?

## 2026-12-05 (afternoon run): Complete snippets for 12 case studies

**Analyst:** No Search Console or Vercel export in growth/data. Sitemap and prerender PATHS match at 48 URLs and canonicals and robots are clean. `cut()` still truncated 17 descriptions mid-sentence, including 11 case studies. 36 of 48 titles exceed 60 characters, so Google will cut the owner's name off the longest ones, but the owner's rule keeps the full formal titles.

**Researcher:** Existing pages already answer the flood, landslide, solar, landfill and Harare health searches. The gazetted-forests page was the one weak snippet: it did not say Matabeleland North, Zimbabwe, forest encroachment or deforestation. GIS consultant, land cover mapping and GIS training searches in Zimbabwe still have no page, which is owner work.

**Seo-expert and writer:** Both proposed the same one task: finish the truncated case-study snippets in `CASE_META`. Seo-expert rejected per-page JSON-LD because `seo.tsx` writes it in an effect that `tools/prerender.mjs` never runs, and the prerenderer is locked. Both agreed not to shorten titles to the card name.

**Decisions:** Shipped one task. Added 12 `CASE_META` overrides for the 11 remaining truncated case studies plus the gazetted forests. Every description is 125 to 157 characters, a complete sentence, place-qualified and uses only facts already in `catalogue.ts`. Rejected the structured-data item for now because the locked prerenderer cannot carry it.

**Shipped:** `src/pages/seo.tsx` has 16 `CASE_META` keys, up from 4. `api/_knowledge.js` was regenerated by the build, as expected. QA build passed, prerender wrote 48 pages with no sitemap warning, every title still contains the owner's name, and no description ends in an ellipsis.

**Failed:** Nothing.

**Next:** Tidy the remaining 8 web-map, story-map and dashboard descriptions that `cut()` still truncates. Read the first GSC export when it lands and check whether these snippets earn clicks.

**Questions for the owner:** None new today. The services section is still empty, so the search phrases the owner writes pages for cannot be confirmed.
