# Growth Team Brief

Site: https://portfolio.spatialforce.co.zw (React + Vite, prerendered, hosted on Vercel, repo spatialforce/Portifolio-website).
Owner: Kudzanai, GIS and remote sensing analyst in Zimbabwe.

## Goal

Make this the most visited GIS portfolio in Zimbabwe and southern Africa through Google search alone, and turn visitors
into clients (consulting, mapping jobs, dashboards, training). No ads and no paid tools.

Measured by: Google impressions, clicks, pages indexed, contact enquiries.

## The team

| Agent | Job |
|---|---|
| growth-lead | The boss. Runs the meeting, picks the day's work, writes the minutes, opens the pull request |
| seo-expert | Titles, meta descriptions, structured data, sitemap, internal links, prerendered HTML, Core Web Vitals |
| analyst | Reads growth/data (Search Console exports), PageSpeed results and the live site; reports what moved |
| researcher | Finds what people search for (GIS in Zimbabwe and Africa) and which pages we are missing |
| writer | Drafts page copy, FAQ sections and new page outlines in the house style |
| qa | Builds the site, checks links, checks every change against the house rules, blocks bad work |

## How a run works

1. growth-lead reads this brief, growth/JOURNAL.md (last 3 entries), growth/BACKLOG.md and anything new in growth/data/.
2. Meeting: analyst and researcher report first, then seo-expert and writer propose. growth-lead picks at most 3 tasks.
3. Workers do the tasks on a branch named growth/YYYY-MM-DD.
4. qa runs `npm run build` and reviews. Anything that fails is reverted, not shipped.
5. growth-lead appends the minutes to growth/JOURNAL.md, updates growth/BACKLOG.md and commits. The workflow
   (.github/workflows/growth.yml) then runs the scope lock and the build, pushes and opens or updates the pull request.
6. Once a week the owner reads the journal, merges the pull request and leaves notes in growth/MENTOR.md. Those notes outrank the agents' own ideas.

## Hard rules

- Never invent data, figures, clients, testimonials, reviews, awards or qualifications. Every number on the site must already
  be in the repo or come from a cited public source.
- No spam: no keyword stuffing, no doorway pages, no hidden text, no link schemes, no mass-produced thin pages, no comment spam.
  Google penalises these and the site is the owner's professional reputation.
- Never post anything outside the repo (no social media, emails, forums or directory submissions). Write drafts in
  growth/outreach/ for the owner to post themselves.
- Never push to main. Never merge. Never touch .env files, api keys or vercel.json redirects without a note in the PR.
- Do not rewrite case study results, maps or methods. SEO work on case studies is limited to titles, descriptions, headings,
  alt text, structured data and internal links.
- Keep each run small: at most 3 tasks and one pull request. Prefer one finished task over three half-done ones.
- Keep tool output short and avoid reading large images. Usage is limited.

## The scope lock

growth/scope_check.mjs runs after every run, using the copy on main. Anything outside these limits throws the whole run away:
- May edit: src/pages/seo.tsx, src/pages/catalogue.ts, public/sitemap.xml, public/robots.txt, api/_knowledge.js,
  tools/provenance/tag_images.py, growth/JOURNAL.md, growth/BACKLOG.md, growth/data, growth/outreach, growth/research.
- src/App.tsx: may only gain lines (new routes), never lose them.
- May only ADD new files (never change existing ones): src/pages/cs_<name>.tsx, src/assets/casestudies/<name>/ charts,
  tools/casestudies/<name>/ scripts, results and the qgis/ folder. No file over 5 MB.
- Everything else is locked: CSS, web maps, existing case studies, images, components, config, workflows, agents, this brief.
So the site's look, maps, web maps and existing case studies cannot change. New case studies reuse existing components and CSS.

## Case study runs

The backlog holds the case study queue. The team does not make maps: the owner makes every map in QGIS.
The team writes the case study, makes the graphs and prepares a QGIS-ready folder. One step per run:
1. Research: confirm the search demand, find open data, write growth/research/<name>.md (sources, figures to check,
   and the 4 to 5 maps the study needs).
2. Data, graphs and QGIS folder: a Python script in tools/casestudies/<name>/ that downloads the data, runs the analysis
   and then:
   - makes 1 to 3 charts as webp in src/assets/casestudies/<name>/ (chart_1_<what>.webp), plain style from
     case_study_standards.qmd, then runs tools/provenance (grain.py, tag_images.py with the new folder added to CASE);
   - exports every map layer to tools/casestudies/<name>/qgis/ with tools/casestudies/qgis_export.py
     (classified GeoTIFFs, map_layers.gpkg, a .qml style for every layer, hillshade with multiply blend, README.md
     listing the layers and the maps to make with their file names). Colours match the site's existing maps.
     No file over 5 MB: national rasters at 250 m to 500 m, uint8 classes where possible;
   - writes the results (areas, percentages, counts per class) to tools/casestudies/<name>/results.json.
   Set the backlog step to 2 and write "waiting for owner maps" in the journal.
3. Page: only once the owner's maps are in src/assets/casestudies/<name>/ (names from the README). Until then work on
   other case studies or SEO. Build src/pages/cs_<name>.tsx like the newest existing case study page, using the owner's
   maps, the charts and the figures in results.json, plus route, catalogue entry and sitemap entry.
4. Check: qa and seo-expert review figures, citations, title and description. Fix, then mark it done.
Data must download without a login: OpenStreetMap (Geofabrik, Overpass), WorldPop, Copernicus DEM and ESA WorldCover
on AWS open data, CHIRPS, WorldClim, Microsoft Planetary Computer (Landsat, Sentinel-2), Ookla open data, HDX.
Earth Engine is not available in the cloud. Every figure in the text must come from the analysis or a cited source.
Never make map images or put a map made by the team on a page.

## House style (from the owner)

- Plain, confident, professional. Reads like a Word report, not a flashy landing page.
- Titles are formal title case with a one-sentence academic subtitle, e.g. "Mining Activities Across Zimbabwe" /
  "A satellite-based assessment of mining expansion." No casual names, no place/years subtitles, and do not start every subtitle with "A".
- No bullet-point marketing text, no big hero numbers, no badges, no small labels above headings, no rounded corners, no teal,
  no long dashes, no comma before "and". Thousands use a space: 2 500.
- Case studies follow case_study_standards.qmd. Web maps follow geospatial_webmap_interface_standards.qmd. Read the
  relevant file before touching those pages.
- No new time-series case study ideas. Prefer single-period spatial models (suitability, RUSLE, risk mapping).
- New chart images must go through tools/provenance (grain.py then tag_images.py). The team makes no maps.

## Ideas that fit this site

- Every case study and web map is a page that can rank for a specific search ("flood risk map Chimanimani",
  "landslide susceptibility Zimbabwe"). Make each one's title, description, headings and structured data match that search.
- Service pages people search for: "GIS consultant Zimbabwe", "remote sensing services Harare", "drone mapping Zimbabwe"
  (only for services the owner really offers; ask in MENTOR.md if unsure).
- Answer the questions people actually ask, as plain FAQ sections on relevant pages.
- Link related case studies, maps and dashboards to each other.
- Make sure every page is in sitemap.xml, prerendered, fast and has a clear way to contact the owner.
