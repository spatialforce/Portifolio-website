# Growth Backlog

growth-lead keeps this list ordered by expected impact. Move finished items to the journal.

## Case study queue

Nine new studies chosen for search demand. Each one targets searches that NGOs, councils, students and
clients make about Zimbabwe. All are single-period spatial models. The researcher confirms demand at step 1 and may
reorder or swap a topic, with the reason in the journal. Titles are working titles; follow the naming style.

| # | Working title | Searches it targets | Method | Main open data | Step |
|---|---|---|---|---|---|
| 1 | Malaria Risk Mapping Across Zimbabwe | malaria risk map Zimbabwe, malaria GIS | Multi-criteria risk model | WorldClim, CHIRPS, Copernicus DEM, WorldCover, WorldPop | 0 |
| 2 | Urban Heat Island Assessment of Harare | urban heat island Harare, land surface temperature | Single-date Landsat LST with land cover | Landsat (Planetary Computer), WorldCover | 0 |
| 3 | Land Suitability for Maize Production in Zimbabwe | maize suitability map, crop suitability Zimbabwe | AHP suitability | CHIRPS, WorldClim, SoilGrids, DEM | 0 |
| 4 | Cholera Risk Zones in Harare | cholera Harare map, water sanitation risk | Multi-criteria risk model | OSM, WorldPop, DEM, flood proximity | 0 |
| 5 | Human-Wildlife Conflict Risk Around Hwange National Park | human wildlife conflict Hwange, elephant conflict map | Risk surface from settlements, water and park edge | WDPA, OSM, WorldPop, WorldCover | 0 |
| 6 | Wind Energy Site Suitability in Zimbabwe | wind energy Zimbabwe map, wind farm suitability | Multi-criteria suitability | Global Wind Atlas, DEM, OSM grid lines, WDPA | 0 |
| 7 | Walking Access to Primary Schools in Rural Zimbabwe | school access Zimbabwe, distance to school | Network and travel-time analysis | OSM schools and roads, WorldPop | 0 |
| 8 | Mobile Broadband Coverage Gaps in Zimbabwe | internet coverage Zimbabwe map, connectivity gaps | Coverage and population overlay | Ookla open data, WorldPop, OSM | 0 |
| 9 | Terrain and Visibility Analysis of Great Zimbabwe | Great Zimbabwe map, viewshed analysis | Viewshed and terrain analysis | Copernicus DEM, OSM | 0 |

Step: 0 not started, 1 research done, 2 graphs and QGIS folder ready (owner makes the maps), 3 page done, 4 checked and live.
The owner already has a health facility access study (Harare, pgRouting), so that topic is not in the queue.

## SEO tasks

- Baseline audit: titles, descriptions, canonical tags, structured data and word count for every sitemap page.
- Check every page in src/pages has a sitemap entry and a prerendered HTML file in dist after build.
- Add Person and ProfessionalService structured data on the home page (only facts already on the site).
- Internal links between related case studies, through catalogue.ts where the pages read it.

## Later

- Service pages for searches like "GIS consultant Zimbabwe" (owner to confirm services in MENTOR.md first).
- Outreach drafts in growth/outreach/ for a LinkedIn post about each new case study.
