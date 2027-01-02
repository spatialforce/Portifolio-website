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

## 2026-12-06: Last truncated snippets done, new corridor study covered

**Analyst:** No Search Console or Vercel export in `growth/data` yet, so no impressions or clicks to read. Sitemap has 48 URLs and the prerender PATHS match at 48; canonicals, robots and titles are clean. `cut()` still truncated six descriptions: web maps malaria 164, heat 176, dust 212, flood (Portsmouth) 219 and harare-health 205, plus story map mapping-geospatial-data at 162. The backlog's "8 remaining" was stale; it is six. Found the new `hwange-nxai-corridor` case study has no `CASE_META`, so its 306-character text is also cut mid-sentence.

**Researcher:** The truncated pages answer real searches: "malaria prevalence map Africa", "urban heat island African cities", "Saharan dust Atlantic", "sea-level rise Portsmouth map", "walking time to clinic Harare", and cartographic techniques for the story map. The new corridor page answers "elephant corridor Hwange Nxai Pan". GIS consultant, remote sensing services and GIS training in Zimbabwe still have no page; that stays owner work.

**Seo-expert and writer:** Both proposed the same task: complete the truncated snippets with slug-keyed overrides. Seo-expert again rejected per-page JSON-LD because the locked prerenderer never runs the effect, and both agreed not to shorten the 34 long titles because the owner's name tail rule stands. Writer supplied all seven descriptions within 158 characters.

**Decisions:** Shipped two small linked tasks in one file. (1) Added `WEB_META` and `STORY_META` overrides and pointed the `/maps/` and `/stories/` branches at them, so all six remaining descriptions are complete, place-qualified sentences. (2) Added the missing `CASE_META` entry for the owner's new `hwange-nxai-corridor` study, using only facts in `catalogue.ts`. Rejected anything that would touch case study content or titles.

**Shipped:** `src/pages/seo.tsx` now has seven new description overrides: `WEB_META` for malaria, heat, dust, flood and harare-health, `STORY_META` for mapping-geospatial-data, and the corridor `CASE_META` key. `api/_knowledge.js` was regenerated by the build. QA build passed, prerender wrote 48 pages with no sitemap warning, scope lock passed, every title still ends with the owner's name, and the corridor page is in the sitemap with its new description.

**Failed:** Nothing.

**Next:** Read the first GSC export when it lands and see which snippets earn clicks. Check any new owner case study for a missing `CASE_META` on the day it appears. The web map and story map viewers still have no `h1`; that is pre-existing in locked components.

**Questions for the owner:** The services section in MENTOR.md is still empty. Which services should the home page name, and is "GIS consultant" accurate enough for the home title? Also, should the six completed snippets be reviewed on the live site before the next run?

## 2026-12-07: Seven weak fallbacks sharpened

**Analyst:** No Search Console or Vercel export in `growth/data` yet, so no impressions or clicks to read. Sitemap has 48 URLs and the prerender PATHS match at 48; titles, canonicals and robots are clean, and the live home page and Chimanimani flood page carry the same title, description and canonical as the repo. `cut()` now truncates 0 of 48 descriptions. But 17 pages still fall back to short catalogue text, and 3 case studies never say Zimbabwe or the query noun: population, Mazowe and rainfall. Found a real technical defect but out of scope: retired slugs (`hwange-chobe-corridor`, `hwange-chizarira-corridor`) and unknown paths return HTTP 200 with the home title and canonical, so they are soft 404s. The redirects live only in locked `App.tsx`.

**Researcher:** The flood, landslide, solar and landfill pages already match their place searches. The population, Mazowe and rainfall pages were the metadata misses, and the weakest map snippets were SADC, the disaster gallery and seasonal migration. GIS consultant, remote sensing services and GIS training in Zimbabwe still have no page; that stays owner work.

**Seo-expert and writer:** Both proposed the same first task: complete the weakest fallback descriptions. Seo-expert rejected per-page Article, BreadcrumbList and Dataset JSON-LD again because the locked prerenderer never runs `seo.tsx` effects, and rejected the catalogue reorder because `CaseLayout` already links every case study to all others, so reordering only reshuffles owner-visible cards. Writer supplied the final strings and recommended leaving the other ten fallbacks alone because they already name the place in a complete sentence.

**Decisions:** Shipped one focused task. Added 7 meta-description overrides in `src/pages/seo.tsx`: `CASE_META` for population, Mazowe and rainfall; `WEB_META` for SADC, the disaster gallery and migration; `STORY_META` for Zimbabwe's wildlife story map. Set the matching 7 sitemap lastmods to 2026-12-07 so Google recrawls the new snippets. Titles, page copy and case-study content untouched.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. All 7 descriptions are complete sentences between 125 and 158 characters, place-qualified, and use only facts already in `catalogue.ts`. QA build passed, prerender wrote 48 pages with no sitemap warning, all 48 titles still contain the owner's name, and only the 7 intended lastmods changed.

**Failed:** Nothing. The first disaster-gallery string came in at 119 characters, under the 125 house minimum, so it was extended to 128 before QA.

**Next:** Read the first GSC export when it lands and see which snippets earn clicks. Keep checking any new owner case study for a missing `CASE_META` on the day it appears. The soft-404 slugs need a real server redirect in `vercel.json`, which the team cannot edit.

**Questions for the owner:** The services section in MENTOR.md is still empty. Which services should the home page name, and is "GIS consultant" accurate enough to use? Also, should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page?

## 2026-12-08: Five thin project snippets completed

**Analyst:** No Search Console or Vercel export in `growth/data` yet, so no impressions or clicks to read. Sitemap has 48 URLs and the prerender PATHS match at 48; all 48 titles contain the owner's name and canonicals are clean. All detail-page descriptions are 125 to 158 characters, but five project and hub pages still fell short: web-mapping 110, story-maps 101, dashboards 108, remote-sensing-indices 62 and fire-susceptibility-mapping 53. No new case study; all 19 `CASE_META` keys are present. Out of scope: retired slugs still soft-404 and the `/maps/` and `/stories/` viewers still lack an `h1`.

**Researcher:** Existing place pages already answer their searches: Chimanimani flood and landslide, solar site suitability and Bulawayo landfill. The two unfinished project pages can honestly target global technical queries, NDVI and NDWI spectral indices and wildfire susceptibility mapping, with no place claim. "GIS consultant Zimbabwe", "GIS training Zimbabwe" and "Zimbabwe spatial data download" still have no page; that stays owner work.

**Seo-expert and writer:** Both proposed finishing the five short project and hub descriptions, the only measured snippet defect left. Seo-expert rejected per-page JSON-LD and a prerendered ProfessionalService again because the locked prerenderer does not run `seo.tsx` effects, and rejected service pages and a catalogue reorder because `CaseLayout` already cross-links the case studies. Writer supplied the strings. Growth-lead dropped the writer's repeated "a project by ... Kudzanai Chakavarika" tails because the name is already in every title, and kept the informative wording.

**Decisions:** Shipped one task. Added a slug-keyed `PROJECT_META` map for the five pages and `PROJECT_TITLES` for the two unfinished pages, and pointed the three hub returns and the `/projects/:slug` branch at them. All five descriptions are now 136 to 158 characters (web-mapping 140, story-maps 158, dashboards 152, remote-sensing-indices 136, fire-susceptibility-mapping 142), complete sentences, and use only facts already in `catalogue.ts`. The two unfinished pages get title case and "wildfire" to match the query, still ending in the owner's name. Exactly the five matching sitemap lastmods moved to 2026-12-08.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA build passed, tsc clean, prerender wrote 48 pages with no sitemap warning, all 48 titles contain the owner's name, all 48 JSON-LD scripts parse, canonicals are clean and no internal links broke. No page copy, case studies, maps, components or config touched.

**Failed:** Nothing.

**Next:** Read the first GSC export when it lands and judge the place-qualified snippets. Keep checking any new owner case study for a missing `CASE_META`. The remaining technical items (soft-404 redirects, viewer `h1`s, prerendered structured data) need locked files to change.

**Questions for the owner:** The services section in MENTOR.md is still empty. Which services should the home page name, and is "GIS consultant" accurate enough to use? The research points to owner-written pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe" and "Zimbabwe spatial data download". Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page?

## 2026-12-09: Six place-less map snippets aligned to their titles

**Analyst:** No GSC or Vercel export in growth/data, so no impressions or clicks to read; PageSpeed quota was exhausted (HTTP 429). Working tree matched #5 and the sitemap's 48 URLs matched the 48 prerendered PATHS. All 48 descriptions are present, none truncated, none under 125 characters, but 12 pages still fell back to catalogue text. Six of them named no place at all: mining-footprint (whose title says Zimbabwe but whose snippet did not), corridors, languages, elephants, cyclones and africa-electricity. Out of scope: 22 iframe-only viewer pages have no h1, retired and unknown paths soft-404, and per-page structured data is not prerendered.

**Researcher:** Existing place pages already rank first for their queries, so their metadata was left alone. The remaining honest mismatch is the Bulawayo/Mutare land use page, which needs a new owner-written national land cover page rather than a title tweak. Owner-write opportunities unchanged: GIS consultant and remote sensing services Zimbabwe, GIS training Zimbabwe, land cover map Zimbabwe and Zimbabwe spatial data download.

**Seo-expert and writer:** Both rejected finishing all 12 fallbacks as churn, because the other six already name the world, Africa, Southern Africa or Lagos. Both proposed the same single task: place-qualify the six snippets that name no place. Seo-expert again rejected per-page JSON-LD, per-page og:image and a catalogue related field because the locked prerenderer and locked consumers would not carry them. Writer supplied the strings.

**Decisions:** Shipped one focused task. Added five WEB_META entries and one DASH_META entry in seo.tsx and pointed the dashboards branch at DASH_META. Rejected the writer's optional deforestation rewrite of the forests description because the owner's study uses encroachment and land loss, and the existing snippet is already complete and place-qualified. Titles, page copy and case-study content untouched.

**Shipped:** seo.tsx and sitemap.xml. The six descriptions are 142 to 155 characters, complete sentences, place-qualified and use only facts already in catalogue.ts. The six matching sitemap lastmods moved to 2026-12-09, and nothing else. QA build passed with tsc clean, prerender wrote 48 pages with no sitemap warning, all titles kept the owner's name and no locked file changed.

**Failed:** Nothing. The scope check reads origin/main...HEAD and showed 0 files until the commit; it was rechecked after committing.

**Next:** Read the first GSC export when it lands and judge which snippets earn clicks. Keep checking any new owner case study for a missing CASE_META. The remaining technical items (soft-404 redirects, viewer h1s, prerendered structured data) need locked files.

**Questions for the owner:** The services section in MENTOR.md is still empty. Which services should the home page name, and is "GIS consultant" accurate enough to use? The research points to owner-written pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe" and "Zimbabwe spatial data download". Should the retired corridor slugs get permanent redirects in vercel.json so they stop returning 200 with the home page?

## 2026-12-10: Per-page structured data now prerendered

**Analyst:** No new Search Console or Vercel export in `growth/data`. Sitemap has 48 URLs and the prerender PATHS match at 48; all 48 descriptions are 125 to 158 characters, none truncated, all titles contain the owner's name and all 19 `CASE_META` keys are present. Six pages still use catalogue fallbacks but all are complete and in range. Found 23 sitemap `lastmod` values that predate the snippet changes behind them. Out of scope: retired-slug soft 404s, viewer `h1`s, and per-page structured data that the locked prerenderer drops.

**Researcher:** Existing place pages already rank first for their main queries: Chimanimani flood, solar site suitability, Bulawayo landfill, Zimbabwe rainfall, Harare health access and the Hwange-Nxai Pan corridor. The largest unanswered searches still need owner-written pages: GIS consultant and remote sensing services in Zimbabwe, QGIS training, Zimbabwe spatial data download, national land cover and national flood risk. Two web-map titles are vague (`A Gallery of Disasters`, `Elephant Movement Patterns`), but titles are owner-facing.

**Seo-expert and writer:** Seo-expert proposed the one real lift: return page JSON-LD as JSX from `Seo` so `renderToString` and `tools/prerender.mjs` carry it, unlike the current effect. Schema: `WebPage` on every route, `CreativeWork` for case studies, projects, stories and dashboards, `Map` for web maps, the existing home `ProfessionalService`, and `sameAs` only for external ArcGIS/Tableau items. It rejected `BreadcrumbList` because no visible breadcrumb exists and `Dataset` because there are no downloads. Writer proposed no description changes: all 48 are correct, and both title flags are not description defects.

**Decisions:** Shipped one task. Implemented `pageLd` in `src/pages/seo.tsx`, rendered `<script type="application/ld+json" id="page-ld">` from `Seo`, moved the home `ProfessionalService` out of the effect into the graph and removed the old injection branch so there is no duplicate. Used only catalogue and audited snippet facts, with `<` escaped to `\u003c`. Rejected the 23 `lastmod` edits as low-value churn without GSC data, and deferred the two title tweaks until the owner confirms them.

**Shipped:** `src/pages/seo.tsx` only, 93 insertions and 29 deletions. All 48 prerendered pages now carry a valid `WebPage` node and the matching work node, and the home page carries `ProfessionalService`. QA build passed, tsc clean, prerender wrote 48 pages with no sitemap warning, every sampled JSON-LD script parsed, no duplicate `#professional-service-ld`, titles and descriptions are unchanged, and `NAME` uses stayed at 11.

**Failed:** Nothing.

**Next:** Read the first GSC export when it lands and check whether the page entities are picked up. Keep checking any new owner case study for a missing `CASE_META`. Align the stale sitemap `lastmod` dates only when the sitemap is next touched for a real content change. Ask the owner about the two vague web-map titles.

**Questions for the owner:** The services section in MENTOR.md is still empty. Which services should the home page name, and is "GIS consultant" accurate enough to use? The research points to owner-written pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe", "Zimbabwe spatial data download", national land cover and national flood risk. Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you want `/maps/event-gallery` and `/maps/elephants` retitled to name satellite disasters and Etosha and Kruger?

## 2026-12-11: Home metadata and entity aligned to the confirmed services

**Analyst:** No GSC or Vercel export in `growth/data` again, so no impressions or clicks to read. Sitemap has 48 URLs and the prerender PATHS match at 48; all 48 titles keep the owner's name, all 48 descriptions are present, 125 to 158 characters and not truncated. The one measured gap: the home `ProfessionalService` named no services and carried no offer catalog. No new case study since the MENTOR commit; retired-slug soft 404s and viewer `h1`s remain in locked files.

**Researcher:** Existing place pages already rank first for their main queries: Chimanimani flood, solar site suitability, Bulawayo landfill and Zimbabwe population density. The largest unanswered searches still need owner-written pages: GIS consultant and remote sensing services in Zimbabwe, QGIS training, and a national land cover map. "Zimbabwe spatial data download" has demand but no honest page without a real download.

**Seo-expert and writer:** Both proposed the same first task, now that MENTOR.md confirms the service list and that "GIS consultant" is accurate: align the home page with the owner's decision. Seo-expert added the structured-data half, an `OfferCatalog` on the existing `ProfessionalService`. Writer supplied the 156-character home description. Both rejected rewriting the other 48 complete descriptions as churn, and the stale `lastmod` edits as unverifiable noise.

**Decisions:** Shipped two small tasks that together answer the owner's note. Changed the home title to `Kudzanai Chakavarika | GIS Consultant and Remote Sensing Analyst`, kept name-first and under 65 characters. Rewrote the home description to name remote sensing, spatial analysis and modelling, cartography, mobile GIS, web maps, spatial databases and GIS training. Added `hasOfferCatalog` with all nine services to `SERVICE_LD`, using the owner's exact wording. Bumped only the home sitemap `lastmod` to 2026-12-11. Left every other title, description and case study untouched.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA passed: tsc and build clean, prerender wrote 48 pages with no sitemap warning, all 48 titles keep the owner's name, all 48 descriptions stay 125 to 158 characters, the home JSON-LD parses with exactly the nine services, and no locked file changed.

**Failed:** Nothing.

**Next:** Read the first GSC export when it lands and check whether the home service entity and the refreshed snippet earn impressions for "GIS consultant Zimbabwe". Keep checking any new owner case study for a missing `CASE_META`. The remaining technical items (soft-404 redirects, viewer `h1`s) still need locked files.

**Questions for the owner:** MENTOR.md now answers the services question, so the team has named those services on the home page and in structured data. Service pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe" and national land cover still need your own copy. Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you want `/maps/event-gallery` and `/maps/elephants` retitled to name satellite disasters and Etosha and Kruger?

## 2026-12-12: New HIV dashboard added to the sitemap and its metadata fixed

**Analyst:** No GSC or Vercel export in `growth/data` and no `growth/STATS.md` in the checkout, so there are still no impressions or clicks to read. The only change on main is the owner's new People Living with HIV dashboard. It prerenders and returns 200 with a canonical and JSON-LD, but `sitemap.xml` had 48 URLs while the prerender had 49: `/dashboards/hiv` was missing. Its title repeated "Dashboard | Dashboard", and `/projects/dashboards` still named only COVID-19 and Africa power. The live sitemap has no image entries.

**Researcher:** The new dashboard honestly answers "people living with HIV dashboard", "people living with HIV by country 2025", "people living with HIV map" and "UNAIDS WHO HIV estimates", not prevalence. The largest unanswered owner pages remain GIS consultant and remote sensing services in Zimbabwe, QGIS training, a national land cover map and a national flood risk map.

**Seo-expert and writer:** Both proposed the same two linked fixes. Seo-expert ranked the missing sitemap URL first, then the duplicate dashboard title and stale hub description. Writer supplied a 145-character HIV description (counts, not prevalence) and a 155-character dashboards hub description that names HIV, D3 and Tableau. Both rejected image-sitemap work as blocked: map images are Vite-hashed and only `public/sitemap.xml` is editable, so there is no stable image URL to list. Both rejected changing the HIV work node to `Dataset` without real dataset metadata.

**Decisions:** Shipped both tasks because they depend on each other. Added `/dashboards/hiv` to `sitemap.xml` with lastmod 2026-12-12, and moved the lastmods for `/projects/dashboards`, `/dashboards/covid-19` and `/dashboards/africa-electricity` to the same date because their titles or descriptions changed. In `seo.tsx`, added `DASH_META["hiv"]`, rewrote `PROJECT_META["dashboards"]`, and stopped the dashboard title builder appending a second "Dashboard" when the title already ends with it. That removed the duplicate on all three dashboards while keeping the owner's name tail. Rejected image sitemap and `Dataset` changes as blocked or unearned.

**Shipped:** `src/pages/seo.tsx`, `public/sitemap.xml` and the regenerated `api/_knowledge.js`. QA passed: build and tsc clean, prerender wrote 49 pages, the sitemap has 49 valid URLs, all 49 titles contain the owner's name, the HIV description is 145 characters, the dashboards hub is 155, all JSON-LD scripts parse, no canonical mismatches, no broken internal links of 222, and no locked file changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or a real `growth/STATS.md` and judge whether the HIV dashboard and the refreshed hub earn impressions. Check any new owner work page for a missing sitemap entry and absent `CASE_META` or `DASH_META` on the day it appears. The image sitemap needs a locked change or a stable public image path; keep it on the backlog, not as a workaround.

**Questions for the owner:** `growth/STATS.md` is still missing and there is no Search Console export in `growth/data`, so the team cannot say whether any of this is working. Please confirm the statistics workflow is running or drop the export in. Service pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe", national land cover and national flood risk still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you want `/maps/event-gallery` and `/maps/elephants` retitled to name satellite disasters and Etosha and Kruger? To get map figures into Google Images and Bing, may I have a stable public image path (or a locked prerender/sitemap change) so the sitemap can list real map images?

## 2026-12-13: Map images linked to their pages in structured data and the image sitemap

**Analyst:** No Search Console or Vercel export in `growth/data` and no `growth/STATS.md`, so there are still no impressions or clicks to read. Main has no owner change since the HIV dashboard. Sitemap has 49 URLs and the prerender has 49 PATHS; all 49 titles keep the owner's name, all 49 descriptions are 125 to 158 characters and none is truncated. The sitemap had 0 image entries even though stable public map images exist under `public/webmaps/` and `public/event-gallery/data/`. Seven `lastmod` values still predate their 2026-12-06 description changes. Out of scope: retired-slug soft 404s and viewer `h1`s.

**Researcher:** Existing pages answer real image-intent searches: "Chimanimani flood risk map", "Chimanimani landslide susceptibility map", "solar suitability map Zimbabwe", "Zimbabwe population density map 2022" and "malaria prevalence map Africa". Image eligibility beyond a sitemap comes from real `<img>` context, alt and captions, and `ImageObject`/`primaryImageOfPage`; Google's image sitemap now uses only `<image:loc>`, and Bing reads `ImageObject`. Owner-written gaps include a national wildfire risk map, a Zimbabwe malaria risk page and a Harare urban heat page.

**Seo-expert and writer:** Both agreed on image structured data from the catalogue's real map figures. Seo-expert also proposed image sitemap entries for the stable viewer files; writer proposed the Marange before/after pair plus Lagos and the three Idai frames. Growth-lead rejected Marange and every other raw raster: the mining PNGs are 98 % near-black code rasters, the malaria, rains, cities and dust files are grayscale or partial data layers, and the heat JPEG is a bare satellite base. Listing those would put grey or black rectangles in image results. The elephant JPEGs were also kept out because they are terrain basemaps, not the movement map. Only the Lagos 2026 coast and the three Idai before/peak/after frames are complete, presentable images.

**Decisions:** Shipped two linked tasks. (1) `pageLd` now emits one `ImageObject` per case study, web map, story map and dashboard from the catalogue `img`, with absolute `url`/`contentUrl`, the catalogue work name as `name` and `caption`, and the owner as `creator`; the work node points at it with `image`. `primaryImageOfPage` is set only on case studies, where the catalogue image is genuinely rendered as a map figure. (2) Added the image namespace and four `<image:loc>` entries: `/maps/lagos` and the three Idai frames on `/maps/event-gallery`. No Vite hashes were hardcoded, no new URLs were added and no `lastmod` was changed. The seven stale `lastmod` values were deferred as standalone churn.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA passed: build and tsc clean, prerender wrote 49 pages with no sitemap warning, all 49 titles keep the owner's name, all descriptions stay 125 to 158 characters, all 42 work pages have one parseable `#page-ld` with a WebPage, work node and one absolute-host ImageObject, `primaryImageOfPage` appears only on the 19 case studies, the four sitemap image URLs exist in `dist`, and no locked file changed.

**Failed:** Nothing shipped broken. One proposed task was stopped before implementation because the source files were raw data rasters, not presentable maps.

**Next:** Read the first GSC export or `growth/STATS.md` and judge whether the image entities and the HIV dashboard earn impressions. Keep checking any new owner page for a missing sitemap entry and metadata override. A full case-study image sitemap still needs a stable public image path or a locked prerender/sitemap change; do not list hashed assets.

**Questions for the owner:** `growth/STATS.md` is still missing and there is no Search Console export in `growth/data`, so the team cannot say whether any of this is working. Please confirm the statistics workflow is running or drop the export in. Service pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe", national land cover and national flood risk still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you want `/maps/event-gallery` and `/maps/elephants` retitled to name satellite disasters and Etosha and Kruger? For image search, may I have a stable public path for the case-study maps (or a locked prerender/sitemap change), and styled full-colour exports for malaria, heat, rains, cities and dust? Their current public files are raw data rasters.

## 2026-12-14: Eleven presentable map images now in the image sitemap

**Analyst:** No Search Console or Vercel export in `growth/data` and no `growth/STATS.md`, so there are still no impressions or clicks to read; PageSpeed returned HTTP 429. The live sitemap matches the repo at 49 URLs and 4 image entries, and sampled pages return 200 with the correct canonical, owner-name title, description and ImageObject JSON-LD. The image sitemap listed only 4 of 60 real public images. Seven `lastmod` values (malaria, heat, dust, flood, harare-health, mapping-geospatial-data, hwange-nxai-corridor) predated their 2026-12-06 description changes. Out of scope: retired and unknown paths still soft-404.

**Researcher:** The presentable, page-displayed images are the five full-colour Lagos coast years and the six true-colour Kilauea eruption frames, plus Idai already listed. Bengaluru and Tokyo PNGs are orange urban-extent layers, Black Summer recovery frames are colour-ramp blobs and its severity map has no legend, so none were added. These images honestly answer "Kilauea eruption 2018 satellite before after", "Kilauea lava flow map", "Lagos land reclamation before after" and "Cyclone Idai flood before after". Owner-written service pages remain the commercially valuable gap.

**Seo-expert and writer:** Both agreed the image sitemap is the in-scope lift. Seo-expert ranked the missing Lagos years and three Kilauea frames high, proposed correcting the seven stale `lastmod`s in the same edit, and rated the dashboard schema change low but accurate. It rejected all raw rasters, near-duplicate progression frames and `image:title`/`image:caption` as deprecated noise. Writer supplied accurate titles and captions but growth-lead declined them to stay consistent with the existing `loc`-only entries; writer confirmed none of the 49 descriptions needs rewriting.

**Decisions:** Shipped two small linked tasks. (1) Added the four missing Lagos years (2001, 2013, 2018, 2022) to `/maps/lagos` and three Kilauea frames (0 before, 3 peak, 5 after) to `/maps/event-gallery`, all real full-colour images the pages display; image entries rose from 4 to 11. Corrected the seven stale `lastmod`s to 2026-12-06, the real description-change date, without bumping Lagos or event-gallery. (2) Changed the dashboard work node from `CreativeWork` to `WebApplication`, matching the brief's "dashboards as datasets or web applications" and the fact that all three are interactive browser apps. Rejected image captions, raw rasters, duplicate frames and any page copy.

**Shipped:** `public/sitemap.xml` (15 insertions, 8 deletions) and `src/pages/seo.tsx` (one line). QA passed: build and tsc clean, prerender wrote 49 pages with no sitemap warning, the sitemap is valid with 49 URLs and 11 `image:loc` entries that all exist in `dist`, the seven `lastmod`s are exactly 2026-12-06, all 49 titles keep the owner's name, descriptions stay 125 to 158 characters, the three dashboards emit `WebApplication`, all JSON-LD parses, no internal link broke, and no locked file changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` and see whether the image entries and the HIV dashboard earn impressions. Keep checking any new owner page for a sitemap entry and metadata override. A full case-study image sitemap still needs a stable public image path or a locked prerender/sitemap change; do not list hashed assets.

**Questions for the owner:** `growth/STATS.md` is still missing and there is no Search Console export in `growth/data`, so the team cannot say whether any of this is working. Please confirm the statistics workflow is running or drop the export in. Service pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe", national land cover and national flood risk still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you want `/maps/event-gallery` and `/maps/elephants` retitled to name satellite disasters and Etosha and Kruger? For the case-study maps in image search, may I have a stable public image path (or a locked prerender/sitemap change)? Their files are Vite-hashed, so the static sitemap cannot list them.

## 2026-12-16: COVID-19 dashboard description names the topic and case studies are Report entities

**Analyst:** No GSC or Vercel export in `growth/data` and no `growth/STATS.md`, so there are still no impressions or clicks to read. Main has no owner change since 2026-12-14. The 49 sitemap URLs and 11 `image:loc` entries match the 49 prerender PATHS and catalogue counts; all 49 titles keep the owner's name and all descriptions are 125 to 158 characters. Found `/dashboards/covid-19` has no `DASH_META` entry, so its description never said "COVID-19". Hub pages emit a bare `WebPage` with no work node. The 15 case-study `lastmod` dates of 2026-11-11/12/13 match the locked content commits, so they are not stale.

**Researcher:** Existing pages already match their strongest queries, with the one clear mismatch being the COVID-19 description. The only presentable public images outside the sitemap are 12 CC-licensed species photos in `public/webmaps/migration/photos/`; they are not map figures and are low priority. Matching case study to web map links cannot be added through `catalogue.ts` because `CaseLayout` and `MapViewer` are locked. New owner-written gap: a Zimbabwe-specific malaria prevalence page or map, since `/maps/malaria` is Africa-wide.

**Seo-expert and writer:** Both proposed adding `DASH_META["covid-19"]`; writer supplied a 155-character description using only catalogue facts. Seo-expert also proposed changing case-study nodes to `Report` and `work()` to `author`, matching the brief's "case studies as reports ... owner as author". Seo-expert rejected the 15 `lastmod` edits as false-freshness churn and deferred hub `ItemList` schema as no rich result and unjudgeable without Search Console.

**Decisions:** Shipped two small linked tasks. Rewrote the `/dashboards/covid-19` description to name COVID-19, cases, deaths, vaccination, the world map, SADC comparison and weekly trends, and moved only that URL's sitemap `lastmod` to 2026-12-16. Changed case-study work nodes from `CreativeWork` to `Report` and replaced `creator` with `author` on work nodes while keeping `creator` on `ImageObject`. Rejected the species photos as non-map images, the lastmod churn and hub `ItemList` schema.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA passed: scope lock PASS, build and tsc clean, prerender wrote 49 pages with no sitemap warning, all 49 titles keep the owner's name, all descriptions stay 125 to 158 characters, the COVID-19 description is 155 characters, the 49 sitemap URLs and 11 image entries are valid with only the covid-19 `lastmod` changed, all JSON-LD parses, case studies emit `Report` with author `#person`, dashboards stay `WebApplication`, maps stay `Map` and ImageObject keeps `creator`.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` and judge whether the image entries and refreshed snippets earn impressions. Check any new owner page on the day it appears. If GSC later shows hub pages matter, consider `CollectionPage`/`ItemList` on the four project hubs.

**Questions for the owner:** `growth/STATS.md` is still missing and there is no Search Console export in `growth/data`, so the team cannot say whether any of this is working. Please confirm the statistics workflow is running or drop the export in. Service pages for "GIS consultant Zimbabwe", "GIS training Zimbabwe", national land cover and national flood risk still need your copy. Would you write a Zimbabwe malaria prevalence page to sit beside the Africa-wide map? Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you want `/maps/event-gallery` and `/maps/elephants` retitled to name satellite disasters and Etosha and Kruger? For case-study maps in image search, may I have a stable public image path (or a locked prerender/sitemap change)? Their files are Vite-hashed, so the static sitemap cannot list them.

## 2026-12-16 (second run): Home title names Zimbabwe and two web maps match their searches

**Analyst:** No GSC or Vercel export in `growth/data` and no `growth/STATS.md`, so there are still no impressions or clicks to read. Main has no owner change since the earlier 2026-12-16 merge. The 49 sitemap URLs and 11 `image:loc` entries match the 49 prerender PATHS; all 49 titles keep the owner's name and all descriptions are 125 to 158 characters. PageSpeed returned HTTP 429 again. The retired-slug soft 404s remain in locked `vercel.json`.

**Researcher:** Existing pages already answer their strongest queries, with `chimanimani-landslide`, `lake-kariba` and `hwange-nxai-corridor` ranking first and `chimanimani-flood` second. The remaining mismatches an existing page can fix are the home title omitting Zimbabwe for "GIS consultant Zimbabwe", `/maps/sadc` omitting SADC, `/maps/lagos` omitting Eko Atlantic and `/maps/event-gallery` naming no event despite holding Idai and Kilauea frames. Owner-written service pages remain the largest commercial gap.

**Seo-expert and writer:** Seo-expert proposed adding Zimbabwe to the home title and adding title overrides for SADC and Lagos, and the writer proposed naming Cyclone Idai and Kilauea in the event-gallery description without pre-empting the owner's pending gallery title decision. Growth-lead overrode seo-expert's name-last home title and required the owner's name to stay at the front. Both rejected rewriting the other 48 complete descriptions, retitling event-gallery or elephants before owner approval, and `lastmod` or hub-schema churn.

**Decisions:** Shipped three small metadata tasks. Changed the home title to `Kudzanai Chakavarika | GIS Consultant in Zimbabwe and Remote Sensing Analyst`, added `WEB_TITLES` overrides for SADC and Lagos and rewrote the event-gallery description to name Cyclone Idai near Beira and the 2018 Kilauea eruption. Moved only the `lastmod` of the four changed URLs to 2026-12-16. Titles, catalogue copy, descriptions elsewhere and structured data are otherwise unchanged.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA passed: scope lock PASS, build and tsc clean, prerender wrote 49 pages with no sitemap warning, all 49 titles keep the owner's name, all descriptions stay 125 to 158 characters and the event-gallery description is 155, the sitemap keeps 49 URLs and 11 image entries with exactly four `lastmod` changes, all JSON-LD parses and no locked file changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` and judge whether these titles earn impressions. Check any new owner page on the day it appears. If the owner approves retitling the gallery, apply it in `seo.tsx` in a later run.

**Questions for the owner:** `growth/STATS.md` is still missing and there is no Search Console export in `growth/data`, so the team cannot say whether any of this is working. Please confirm the statistics workflow is running or drop the export in. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe", "GIS training Zimbabwe" and national land cover/flood risk still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you approve retitling `/maps/event-gallery` to name satellite disasters and `/maps/elephants` to name Etosha and Kruger? For case-study maps in image search, may I have a stable public image path or a locked prerender/sitemap change?

## 2026-12-17: Rainfall snippets name the map and map structured data matches the page titles

**Analyst:** No GSC or Vercel export in `growth/data` and no `growth/STATS.md`, so there are still no impressions or clicks to read. Main has no owner change since 2026-12-16 (`origin/main` is fbd80f8). The 49 sitemap URLs and 11 `image:loc` entries match the 49 prerender paths and the files exist; all 49 titles keep the owner's name and descriptions are 125 to 158 characters. Found `/maps/sadc` and `/maps/lagos` Map and ImageObject names still used the old catalogue titles while `<title>` and `WebPage.name` used `WEB_TITLES`. Five maps fall back to catalogue descriptions, all valid. The retired-slug soft 404s remain in locked `vercel.json`.

**Researcher:** Existing pages answer their strongest queries, but `/case-studies/rainfall-zimbabwe` and `/case-studies/rainfall-interpolation` omitted "map" from their snippets for "Zimbabwe rainfall map", "Zimbabwe rainfall variability map" and "Zimbabwe mean annual rainfall map". Owner-written gaps: a Zimbabwe GIS data download resource page, a national mine impact map and a national health facilities map.

**Seo-expert and writer:** Both proposed rewriting the two rainfall descriptions to open on the map search phrase. Seo-expert also proposed aligning the Map and ImageObject names with `WEB_TITLES` on the two overridden map pages. Writer's separate `WEB_META["lagos"]` proposal was declined as marginal because the 142-character catalogue fallback already names Eko Atlantic. Both rejected `WEB_META` backfill for other maps, hub `ItemList` schema and keyword edits.

**Decisions:** Shipped two linked metadata fixes because they are correct, small and improve existing pages without new copy. In `seo.tsx`, the `/maps/` branch of `pageLd` now takes `name = WEB_TITLES[w.slug] ?? w.title` for the work node and ImageObject; the two rainfall `CASE_META` descriptions now lead with "map" while keeping every catalogue fact. Moved only the four affected `lastmod` values to 2026-12-17.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA passed: scope lock PASS, build and tsc clean, prerender wrote 49 pages with no sitemap warning, all 49 titles keep the owner's name, descriptions stay 125 to 158 characters, the sitemap keeps 49 URLs and 11 image entries with exactly four `lastmod` changes, `/maps/sadc` and `/maps/lagos` structured data match the titles, all JSON-LD parses and no locked file changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` and judge whether the image entries and refreshed snippets earn impressions. Check any new owner page the day it appears for its title, description, sitemap entry and structured data.

**Questions for the owner:** `growth/STATS.md` is still missing and there is no Search Console export in `growth/data`, so the team cannot say whether any of this is working. Please confirm the statistics workflow is running or drop the export in. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus a Zimbabwe GIS data download resource page, national land cover and flood risk maps, and national mine impact and health facilities maps still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json` so they stop returning 200 with the home page? Do you approve retitling `/maps/event-gallery` to name satellite disasters and `/maps/elephants` to name Etosha and Kruger? For case-study maps in image search, may I have a stable public image path or a locked prerender/sitemap change?

## 2026-12-18: No in-scope change justified without traffic data

**Analyst:** No GSC or Vercel export in `growth/data` and no `growth/STATS.md`, so there are still no impressions or clicks to read; PageSpeed returned HTTP 429. All 49 routes keep the owner's name in titles, descriptions stay 125 to 158 characters and untruncated, and the 49 sitemap URLs and 11 image entries match the 49 prerender paths and existing files. Remaining defects (retired-slug soft 404s, viewer `h1`s, hub `ItemList`, hashed case-study images) are locked or already deferred.

**Researcher:** Existing place and topic pages already match their strongest queries. Suggested rewriting the gazetted-forests description around "deforestation" and adding a `WEB_META["rains"]` override, plus a new owner idea: a Zimbabwe groundwater potential map (AHP/suitability), which was not on the backlog.

**Seo-expert and writer:** Both rejected the forests rewrite because the owner's study measures encroachment and land loss, the existing snippet already says so, and the 2026-12-09 decision rejected the same relabel. Seo-expert rejected the rains override as cosmetic churn without GSC data; writer supplied a valid 145-character version but rated impact low to moderate.

**Decisions:** Shipped nothing. With no traffic data, no new owner work and no measured defect, every remaining in-scope edit would be a cosmetic snippet or `lastmod` rewrite. Added the groundwater-potential map idea to the backlog for the owner and left all titles, descriptions, structured data, sitemap entries and case-study files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` when it lands; it is the only way to judge whether the snippets, image entries and structured data are earning impressions. Keep checking any new owner case study the day it appears. If no data arrives, avoid snippet churn on already-valid pages.

**Questions for the owner:** `growth/STATS.md` is still missing and no GSC export has been dropped into `growth/data`, so the team cannot say whether any of the recent runs are working. Please confirm the statistics workflow is running or add the export. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus national land cover, flood risk, mine impact and health facilities maps and a Zimbabwe GIS data download page still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change? Would you write a Zimbabwe groundwater potential map page?

## 2026-12-19: Image licence metadata mirrored into structured data

**Analyst:** No GSC or Vercel export in `growth/data` and no `growth/STATS.md`, so there are still no impressions or clicks to read. The 49 sitemap URLs match the 49 prerender paths; all titles keep the owner's name; only 11 `image:loc` entries. The owner's commit 92614eb adds XMP `license`/`acquireLicensePage`/`credit`/`rights` (pointing at `/#contact`) to `src/assets` map images, but the `seo.tsx` `ImageObject` carried none of it. The `green-hydrogen-zimbabwe` key in `tag_images.py` has no page or assets yet.

**Researcher:** Chimanimani flood, Chimanimani landslide and solar pages already surface for their map searches. Licence metadata feeds Google Images licensable and get-image links, not ranking, and does nothing for Bing; the 11 sitemap-listed images have no XMP while the tagged case-study maps are Vite-hashed. The highest owner gap is still a "GIS consultant Zimbabwe" services page.

**Seo-expert and writer:** Both agreed one in-scope change is justified. Seo-expert proposed mirroring the owner's licence fields into the work-page `ImageObject` (low but real impact, eligibility for licensable badges, not ranking) and rejected adding Vite-hashed case-study images to the static image sitemap. Writer proposed no description or alt-text change: all 49 snippets are correct and the owner's commit touches XMP only.

**Decisions:** Shipped one small task aligned with the owner's commit. In `src/pages/seo.tsx`, added `LICENSE_URL = ${SITE}/#contact` and added `license`, `acquireLicensePage`, `creditText: NAME` and `copyrightNotice: "© 2026 Kudzanai Chakavarika"` to the work-page `ImageObject`. Titles, descriptions, canonicals, sitemap entries and `lastmod` are untouched. Rejected sitemap entries for hashed case-study images and any description churn.

**Shipped:** `src/pages/seo.tsx` only, 5 added lines. QA passed: build and tsc clean, prerender wrote 49 pages, all titles keep the owner's name, descriptions unchanged, every `#page-ld` parses, the licence fields appear on all 42 work pages with an image, no locked file changed, and the scope lock passed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md`; it is the only way to judge whether the snippets, image entries and licence metadata earn impressions. Check any new owner page the day it appears. Add metadata for green hydrogen only when the owner publishes that page.

**Questions for the owner:** `growth/STATS.md` is still missing and no GSC export has been added, so the team cannot say whether any of this is working. The licence URL points at `/#contact`; if you want a proper reuse statement, add one there or give us the URL. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus national land cover, flood risk, mine impact and health facilities maps, still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-20: Viewer titles kept authoritative and four map snippets name place and map

**Analyst:** No GSC or Vercel export in `growth/data` and no `growth/STATS.md`; the stats workflow exits with a warning when `GSC_CREDENTIALS` is unset and there is no stats commit, so the secret appears unset. No owner changes since `62a9c4d`. All 49 sitemap URLs and 11 image entries are valid. Confirmed a runtime defect: `Seo` mounts before `Routes`, so the locked `mapviewer.tsx` effect sets `document.title` after `Seo` and overwrites `lookup()` on all 18 map routes and both story routes, dropping "Web map"/"Story map" and the SADC and Lagos overrides, while prerendered HTML and `WebPage.name` use `lookup()`.

**Researcher:** Four `CASE_META` snippets omitted "map" and/or the country although the pages are maps: land-use-land-cover, shurugwi-soil-erosion, harare-health-access, lake-kariba. Proposed adding Bengaluru and Tokyo gallery frames to the image sitemap, but pixel checks confirm they are orange urban-extent overlay layers, not full-colour maps, so the earlier rejection stands. New owner-written gaps from MENTOR.md: cartography and map production, field data collection and mobile GIS, GIS automation and scripting, and web maps, dashboards and spatial databases.

**Seo-expert and writer:** Both agreed the viewer title overwrite is a real correctness defect worth fixing even without GSC data. Seo-expert proposed a guarded microtask in `seo.tsx` re-asserting the `lookup()` title after MapViewer's mount effect, and both proposed completing the place and map wording in the four `CASE_META` snippets with 125 to 158 character rewrites using only existing facts. Both rejected `image:title` and `image:caption` in the image sitemap because Google deprecated them in 2022, and rejected the Bengaluru and Tokyo overlays. Writer found no other description worth changing.

**Decisions:** Shipped two small linked tasks. (1) In `seo.tsx`, after the head tags, a guarded `queueMicrotask` re-applies the `lookup()` title on `/maps/`, `/stories/` and `/dashboards/` paths with cleanup, so runtime titles match prerendered HTML and structured data. No title strings changed and no `lastmod` moved for this. (2) Rewrote four `CASE_META` descriptions to name the map and place while keeping every catalogue fact, and moved only those four sitemap `lastmod` values to 2026-12-20.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA passed: scope lock PASS, build and tsc clean, prerender wrote 49 pages with no sitemap warning, all 49 titles keep the owner's name, all descriptions are 125 to 158 characters (land-use-land-cover 156, harare-health-access 157, lake-kariba 149, shurugwi-soil-erosion 155), the sitemap keeps 49 URLs and 11 image entries with exactly four `lastmod` changes, all JSON-LD parses and no locked file changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md`; it is the only way to judge whether these snippets and the image entries earn impressions. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` (service account JSON with Search Console read access) or a CSV export in `growth/data`, so we cannot yet say whether any of this is working. Because `src/pages/mapviewer.tsx` is locked, please delete its `document.title = ...` line (or have it use `lookup`) so viewer titles stay correct without the `seo.tsx` workaround. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services, still need your copy. Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-21: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`, so there are still no impressions or clicks to read. No owner commit or new page since `62a9c4d`; 49 sitemap URLs and 11 image entries match routes and existing files, all 49 titles keep the owner's name and descriptions stay 125 to 158 characters. Found `src/pages/landuselandcover.tsx` is unreferenced but holds a stale canonical and copy, which is locked and routed to `cs_lulc` instead; no in-scope defect.

**Researcher:** Existing place and topic pages cover their strongest queries. Only credible new opportunity is an owner-written national soil erosion / RUSLE map for "Zimbabwe soil erosion map", alongside the existing Shurugwi study; every in-scope change left is unmeasurable without GSC data. Other owner gaps are already in the backlog.

**Seo-expert and writer:** Both recommended shipping nothing. All metadata, licence JSON-LD, sitemap entries and the viewer-title guard from 2026-12-20 are valid. Further edits would be cosmetic churn on snippets changed yesterday; the remaining technical defects are locked or already deferred.

**Decisions:** Shipped nothing. Added the soil erosion / RUSLE national map idea to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map or extend the Shurugwi study nationally? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-23: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`; `gsc_stats.mjs` still reports `GSC_CREDENTIALS` unset. No owner commit or new page since `cf247d0`; working tree was clean. Live checks found all 49 sitemap URLs return 200 with owner-name titles, 125 to 158 character descriptions, matching canonicals and parseable JSON-LD, and all 11 image entries resolve; PageSpeed returned HTTP 429 quota, so no Core Web Vitals numbers. One schema gap: `src/pages/seo.tsx:184-187` gates the project work node on `PROJECT_TITLES`, so `/projects/web-mapping` and `/projects/story-maps` emit a bare `WebPage` even though their `catalogue.ts` entries have titles and images; `/projects` and `/projects/dashboards` stay bare as already noted.

**Researcher:** Existing place and topic pages cover their strongest queries and no metadata, link or sitemap gap was missed. Proposed one new owner-content gap: a Harare or Zimbabwe cholera and waterborne-disease risk map, backed by public sources (GTFCC Zimbabwe cholera hotspot mapping report, a PLOS NTD Harare cholera geospatial study and HOT Kadoma cholera mapping). Other owner gaps are already in the backlog.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert rejected the hub-schema tweak: `CreativeWork` earns no rich result, these hubs are collections better modelled as `CollectionPage`/`ItemList` only if GSC shows hub traffic, and the `quakes`/`wildlife` images are first-card thumbnails rather than primary images. Writer found all descriptions valid and stable with no alt strings in scope, and said any further edit would be cosmetic churn.

**Decisions:** Shipped nothing. Recorded the hub-schema assessment in the backlog and added the cholera and waterborne-disease risk map idea for the owner; left all site files untouched because no GSC data can measure effects and the one schema gap has no rich result.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, or extend the Shurugwi study nationally? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-24: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`; `gsc_stats.mjs` still reports `GSC_CREDENTIALS` unset, so there are no impressions or clicks to read. No owner commit or new page since `bc955df`; HEAD, origin/main and the last journal entry match and the tree was clean. No prior breakage flagged and no defect worth fixing.

**Researcher:** Existing pages cover their strongest queries and all service and national-map gaps are already backlogged. One new owner-content idea: a single-period Zimbabwe wetland map / wetland loss page for "Zimbabwe wetland map" and "wetland mapping Zimbabwe", since no wetland work is in `catalogue.ts` and it fits the land-cover work. No metadata change is worth it without GSC data.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert confirmed all 49 sitemap URLs, 11 image entries, owner-name titles, canonicals, descriptions and JSON-LD are valid with no real correctness defect; hub `CollectionPage`/`ItemList` schema has no rich result and is deferred, and a larger image sitemap needs locked paths. Writer confirmed every description stays 125 to 158 characters with matching facts and alt text already names each figure and place.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, any edit would be cosmetic snippet churn that prior runs already rejected. Added the Zimbabwe wetland map idea to the backlog for the owner for "Zimbabwe wetland map" and "wetland mapping Zimbabwe", and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, or a Zimbabwe wetland map / wetland loss page? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-25: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`; there are still no impressions or clicks to read. HEAD, origin/main and the last journal entry match at `a7d9861`, and the working tree was clean. No in-scope defect: the sitemap has 49 unique URLs and 11 image entries whose files exist, all titles keep "Kudzanai Chakavarika", descriptions stay 125 to 158 characters, canonicals match and the JSON-LD parses.

**Researcher:** Existing pages cover their strongest queries. The two clear existing title mismatches, `/maps/event-gallery` and `/maps/elephants`, still await owner approval. One new owner-content idea: a national Zimbabwe maize and small-grain suitability map for "maize suitability map Zimbabwe" and "crop suitability Zimbabwe", fitting the existing AHP weighted-overlay work. Backlogged cholera and wetland ideas remain valid.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert confirmed all 49 URLs, 11 image entries, owner-name titles, descriptions, canonicals and JSON-LD are valid with no correctness defect, and any metadata edit now would be cosmetic churn. Writer confirmed every description is correct and stable and no alt text change is justified.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, every in-scope edit would be cosmetic snippet churn that prior runs already rejected. Added the maize and small-grain suitability map idea to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, a Zimbabwe wetland map / wetland loss page, or a national maize and small-grain suitability map? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-26: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`, so there are still no impressions or clicks to read. No owner commit or new page since `eef936e`; HEAD, main and origin/main match and the tree was clean. The sitemap has 49 unique URLs and 11 image entries whose files exist, all titles keep the owner's name, descriptions stay 125 to 158 characters, canonicals match and the JSON-LD parses.

**Researcher:** Existing pages match their strongest queries; only `/maps/event-gallery` and `/maps/elephants` have title mismatches, both awaiting owner approval. One new owner-content idea: a single-period road/walking access map to primary and secondary schools in Harare or nationally for "school accessibility map Zimbabwe", "schools map Zimbabwe" and "distance to school Zimbabwe". Backlogged cholera, wetland and maize ideas remain valid.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert confirmed all 49 URLs, 11 image entries, owner-name titles, descriptions, canonicals and JSON-LD are valid with no in-scope defect; project-hub `WebPage` schema stays deferred as no rich result. Writer confirmed every description is correct and stable and no alt text change is justified.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, any edit would be cosmetic snippet churn that prior runs already rejected. Added the school accessibility map idea to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, a Zimbabwe wetland map / wetland loss page, a national maize and small-grain suitability map, or a school accessibility map for Harare or Zimbabwe? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-27: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`, so there are still no impressions or clicks to read. HEAD, main and origin/main match at `d85e3b9` with a clean tree and no owner commit or new page. The build prerenders 49 pages matching all 49 unique sitemap URLs, all 11 image entries resolve, all titles keep "Kudzanai Chakavarika", descriptions stay 125 to 158 characters, canonicals match and all 98 JSON-LD blocks parse. No in-scope defect in the editable files.

**Researcher:** Existing pages cover their strongest Zimbabwe and Africa GIS searches. Only `/maps/event-gallery` and `/maps/elephants` have title mismatches, both awaiting owner approval. One new owner-content idea: a single-period Harare or Zimbabwe urban heat vulnerability map using Landsat land-surface temperature with settlement and population exposure, for "Harare urban heat island map" and "Zimbabwe heat map". Backlogged ideas remain valid.

**Seo-expert and writer:** Seo-expert proposed adding `image:title` and `image:caption` to the 11 image sitemap entries and adding case-study primary map images to the sitemap, but both were already rejected on 2026-12-20: Google deprecated those image tags in 2022, and the case-study map files are Vite-hashed with no stable public path. Writer confirmed every description is factually consistent, in length, and carries the place and map terms, and that the generic captions sit in locked case-study files. Both changes would be cosmetic churn without GSC data, so no task was picked.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, every remaining in-scope edit would be cosmetic snippet, schema or sitemap churn that prior runs already rejected. Added the urban heat vulnerability map idea to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, a Zimbabwe wetland map / wetland loss page, a national maize and small-grain suitability map, a school accessibility map for Harare or Zimbabwe, or a Harare or Zimbabwe urban heat vulnerability map? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-28: Corrected the Mazowe Valley description and logged three new owner map ideas

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`; `GSC_CREDENTIALS` is still unset, so there are no impressions or clicks to read. No owner commit or new page since `810d6e7`; build passes, 49 prerendered pages match 49 unique sitemap URLs, all 11 image entries resolve, all titles keep "Kudzanai Chakavarika", descriptions stay 125 to 158 characters, canonicals match and all 98 JSON-LD blocks parse. PageSpeed API returned HTTP 429, so no Core Web Vitals numbers this run.

**Researcher:** Existing pages cover their strongest Zimbabwe and Africa searches and all earlier ideas are already backlogged. Three new owner-content gaps found: an irrigation suitability map for Zimbabwe (IWMI/Mabhaudhi et al. 2022; SADC-GMI 2021 Gwayi catchment study), rainwater harvesting suitability for Chimanimani (Mushayi et al. 2023, Water SA), and dam site selection for Zimbabwe (MDPI Water 2020; Zambezi Basin dam siting study). All fit the existing AHP suitability and hydrology work; the team cannot add the pages.

**Seo-expert and writer:** Seo-expert recommended shipping no metadata or schema churn without traffic data. Writer found one real accuracy defect: the `mazowe-valley` description said "clearest around Shamva", reversing the study, where the water is clear in the upper river and turbid from Bindura downstream, most of all from Shamva through UMP, while the clearest disturbance signal is in the Shamva reach. Writer proposed a 154-character correction; the applied version is 153 characters and uses the study's 35 ha to 143 ha bare-ground figures. Both rejected further snippet or schema edits as cosmetic without GSC data.

**Decisions:** Shipped one accuracy fix: rewrote the `mazowe-valley` meta description in `seo.tsx` using facts from the locked case study, and moved only its sitemap `lastmod` to 2026-12-28. Added the three new owner map ideas to BACKLOG. All other candidates were cosmetic churn, locked, or awaited owner approval.

**Shipped:** `src/pages/seo.tsx` and `public/sitemap.xml`. QA passed: `npm run build` prerendered 49 pages, the new description is 153 characters, the title keeps the owner's name, canonical and JSON-LD are valid, the facts match `cs_mazowe.tsx`, the sitemap keeps 49 URLs and 11 image entries with only one `lastmod` change, and no locked file changed. Scope lock PASS after commit.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep remaining snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, a Zimbabwe wetland map / wetland loss page, a national maize and small-grain suitability map, a school accessibility map for Harare or Zimbabwe, a Harare or Zimbabwe urban heat vulnerability map, a Zimbabwe irrigation suitability map, a Chimanimani rainwater harvesting suitability page, or a Zimbabwe dam site selection map? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-29: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md` and no GSC or Vercel export in `growth/data`; `GSC_CREDENTIALS` is still unset, so there are no impressions or clicks to read. HEAD, origin/main and the last journal entry match at `cb7a4f6` with a clean tree and no owner commit or new page. Sitemap has 49 unique URLs and 11 image entries that all exist, descriptions stay 125 to 158 characters, every title carries "Kudzanai Chakavarika", canonicals match and JSON-LD is valid. No in-scope defect in the editable files.

**Researcher:** Existing pages match their strongest Zimbabwe and Africa GIS searches; the only title mismatches, `/maps/event-gallery` and `/maps/elephants`, still await owner approval. One new owner-content idea: a national Zimbabwe elevation / DEM / topographic map page for "Zimbabwe elevation map", "Zimbabwe DEM" and "Zimbabwe topographic map", linking to the Mukuvisi DEM/watershed work, with public sources in HDX, RCMRD and NextGIS. All earlier ideas remain backlogged.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert confirmed all 49 URLs, 11 image entries, titles, descriptions, canonicals and JSON-LD are valid with no measured defect, and any edit now would be cosmetic churn. Writer found no factual defect in the descriptions; two accuracy-neutral phrasing notes on `chimanimani-landslide` and `hwange-air` do not justify changes without GSC data. No alt text sits in an editable file.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, every remaining in-scope edit would be cosmetic snippet, schema or sitemap churn that prior runs already rejected. Added the elevation / DEM / topographic map idea to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, a Zimbabwe wetland map / wetland loss page, a national maize and small-grain suitability map, a school accessibility map for Harare or Zimbabwe, a Harare or Zimbabwe urban heat vulnerability map, a Zimbabwe irrigation suitability map, a Chimanimani rainwater harvesting suitability page, a Zimbabwe dam site selection map, or a national Zimbabwe elevation / DEM / topographic map? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-30: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md`, no GSC or Vercel export in `growth/data`, and `GSC_CREDENTIALS` is still unset, so there are no impressions or clicks to read. HEAD, origin/main and the last journal entry match at `5ea1b7c` with a clean tree and no owner commit or new page. All 49 titles keep "| Kudzanai Chakavarika", descriptions stay 125 to 158 characters, canonicals match the sitemap, all 49 JSON-LD graphs parse and the 11 sitemap image files exist. Sitemap image entries lack `image:title`/`image:caption`, but that was already rejected as deprecated.

**Researcher:** Existing pages cover their strongest Zimbabwe and Africa GIS searches; the only title mismatches, `/maps/event-gallery` and `/maps/elephants`, still await owner approval. Two new owner-content ideas: a Zimbabwe drought risk/vulnerability map for "Zimbabwe drought risk map" and "drought vulnerability map Zimbabwe", and a Zimbabwe wind energy suitability map for "wind farm site suitability Zimbabwe" and "wind energy suitability map Zimbabwe". Both are single-period spatial models with cited public sources and fit the existing suitability work.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert confirmed `image:title`/`image:caption` were deprecated by Google in 2022 and case-study map files are Vite-hashed with no stable public path, and that the two remaining title candidates need owner approval. Writer found every description accurate, in length and carrying place and map terms, with no editable alt-text defect. Any further edit would be cosmetic churn without GSC data.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, every remaining in-scope edit would be cosmetic snippet, schema or sitemap churn that prior runs already rejected. Added the drought risk and wind suitability map ideas to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a national soil erosion / RUSLE map, a Harare or Zimbabwe cholera and waterborne-disease risk map, a Zimbabwe wetland map / wetland loss page, a national maize and small-grain suitability map, a school accessibility map for Harare or Zimbabwe, a Harare or Zimbabwe urban heat vulnerability map, a Zimbabwe irrigation suitability map, a Chimanimani rainwater harvesting suitability page, a Zimbabwe dam site selection map, a national Zimbabwe elevation / DEM / topographic map, a Zimbabwe drought risk/vulnerability map, or a Zimbabwe wind energy suitability map? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2026-12-31: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md`, no GSC or Vercel export in `growth/data`, and `GSC_CREDENTIALS` is still unset, so there are no impressions or clicks to read. HEAD, origin/main and the last journal entry match at `5d38bf2` with a clean tree and no owner commit or new page. All 49 sitemap URLs are unique and match catalogue entries, every title keeps "| Kudzanai Chakavarika", descriptions stay accurate and in length, canonicals and JSON-LD logic are sound, and all 11 image sitemap files exist.

**Researcher:** Existing pages cover their strongest Zimbabwe and Africa GIS searches; the only title mismatches, `/maps/event-gallery` and `/maps/elephants`, still await owner approval. One new owner-content idea: a Harare urban flood risk / flood susceptibility map (single-period AHP weighted overlay; elevation, slope, drainage, impervious cover, rainfall and population/buildings) for "Harare flood risk map", "Harare flood hazard map", "Harare flood susceptibility" and "urban flood mapping Zimbabwe". Public sources: JUSIRZ 2024 Ruwa/Harare urban flood hazard mapping, Herald 2025 Harare Master Plan flood-zone report, HDX/JRC Zimbabwe flood exposure indicators and Gumindoga et al. 2014. The existing Mukuvisi study is runoff, not city flood susceptibility.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert confirmed all 49 URLs, 11 image entries, titles, descriptions, canonicals and JSON-LD are valid with no measured defect, and the two remaining title candidates need owner approval. Writer rechecked every description against the locked case studies and found no factual error or place/map-term omission; alt text sits in locked files. Any further edit would be cosmetic snippet, schema or sitemap churn already rejected in prior runs.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, every remaining in-scope edit would be cosmetic churn. Added the Harare urban flood susceptibility map idea to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a Harare urban flood risk map, alongside the backlogged national maps and suitability ideas? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2027-01-01: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md`, no GSC export in `growth/data` and `GSC_CREDENTIALS` is still unset, so there are no impressions or clicks to read. HEAD and origin/main match at `15f27d4` with a clean tree and no owner commit or new page since 2026-12-31. All 49 sitemap URLs are unique and match catalogue entries, every title keeps "| Kudzanai Chakavarika", descriptions and canonicals are sound, and all 11 image entries resolve.

**Researcher:** Existing pages and the backlog already cover the remaining Zimbabwe and Africa GIS search gaps, so no new map idea was proposed today. The only title mismatches, `/maps/event-gallery` and `/maps/elephants`, still await owner approval, and the binding constraint is missing search data, not a shortage of ideas.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert found no measured defect across titles, descriptions, canonicals, sitemap and JSON-LD, and rejected deprecated image tags, hashed case-study maps and unapproved retitles. Writer confirmed all 49 descriptions are 125 to 158 characters, factually accurate and carry place or map terms; alt text sits in locked files.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, every remaining in-scope edit would be cosmetic churn already rejected in prior runs. Backlog order is unchanged and no new owner idea was added.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write any of the backlogged map ideas (Harare urban flood, national flood, drought, wind, elevation or others)? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?

## 2027-01-02: No in-scope change justified without traffic data

**Analyst:** No `growth/STATS.md`, no GSC export in `growth/data` and `GSC_CREDENTIALS` is still unset, so there are no impressions or clicks to read. HEAD and origin/main match at `adacd12` with a clean tree and no owner commit or new page. All 49 sitemap URLs are unique and match catalogue entries, every title keeps "| Kudzanai Chakavarika", descriptions stay 125 to 156 characters, canonicals and JSON-LD are valid, and all 11 image entries resolve; PageSpeed returned HTTP 429.

**Researcher:** Existing pages cover their strongest Zimbabwe and Africa GIS searches; the only title mismatches, `/maps/event-gallery` and `/maps/elephants`, still await owner approval. One new owner-content idea: a single-period Harare informal-settlement extent map page for "Harare informal settlements map" and "informal settlements map Zimbabwe", citing the IIED Harare Slum Profiles Report and the ACRC Harare City Report 2024.

**Seo-expert and writer:** Both recommended shipping nothing. Seo-expert confirmed all 49 URLs, 11 image entries, titles, descriptions, canonicals and JSON-LD are valid with no editable defect, and rejected any cosmetic churn without GSC data. Writer verified all 49 descriptions are accurate and in range against the locked case studies, and confirmed alt text sits in locked files.

**Decisions:** Shipped nothing. With no traffic data, no owner change and no measured defect, every remaining in-scope edit would be cosmetic snippet, schema or sitemap churn already rejected in prior runs. Added the Harare informal-settlement extent map idea to the backlog for the owner and left all site files untouched.

**Shipped:** Nothing. QA ran `npm run build` and the scope lock passed with only `growth/JOURNAL.md` and `growth/BACKLOG.md` changed.

**Failed:** Nothing.

**Next:** Read the first GSC export or `growth/STATS.md` as soon as it lands, since it is the only way to judge recent snippets, image entries and licence metadata. Check any new owner page the day it appears. Keep snippets stable until data arrives.

**Questions for the owner:** `growth/STATS.md` is still missing; the stats workflow needs the repo secret `GSC_CREDENTIALS` or a CSV export in `growth/data`, so we cannot tell whether recent runs are working. Service pages for "GIS consultant Zimbabwe", "remote sensing services Zimbabwe" and "GIS training Zimbabwe", plus cartography and map production, mobile GIS and field data collection, GIS automation and scripting, and web map, dashboard and spatial database services still need your copy. Would you write a Harare informal-settlement extent map, alongside the backlogged national and suitability map ideas? Should the retired corridor slugs get permanent redirects in `vercel.json`? Do you approve retitling `/maps/event-gallery` and `/maps/elephants`? For case-study map images, may we have a stable public image path or a locked prerender/sitemap change?
