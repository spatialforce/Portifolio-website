# Growth Team Brief

Site: https://portfolio.spatialforce.co.zw (React + Vite, prerendered, hosted on Vercel, repo spatialforce/Portifolio-website).
Owner: Kudzanai, GIS and remote sensing analyst in Zimbabwe.

## Goal

Make Kudzanai Chakavarika visible on the internet: when people search his name or the GIS and remote sensing services
he offers, this site should be what they find. Make it the most visited GIS portfolio in Zimbabwe and southern Africa
through search alone, and turn visitors into clients. No ads and no paid tools. Hold the meeting every day and improve
SEO and visibility a little each time.

Measured by: Google impressions, clicks, pages indexed, contact enquiries.

## Strategy (owner, 2026-12-12)

Push the work, with the name on it. Every case study, web map and dashboard has real numbers and real places, and each
one should rank in Google, Google Images and Bing for the searches it answers: "Chimanimani flood risk map", "landslide
susceptibility Zimbabwe", "COVID-19 dashboard Zimbabwe", "malaria map Africa", "dashboard" plus its topic. People who
find the work also find Kudzanai Chakavarika. Priorities, all inside the scope lock:
- Each work page: a title and description that match the search people type, with the place and the topic.
- Maps are images: list every map figure in the sitemap with image tags, with a caption and title, so the maps can
  appear in Google Images with a link back to the page.
- Structured data per kind of work: case studies as reports with their place and the maps as images, web maps as maps,
  dashboards as datasets or web applications, all with the owner as author.
- Link related work to each other through catalogue.ts: case study to its web map to its dashboard.
- Read growth/STATS.md every run. It is the scoreboard: if a kind of work is not gaining impressions, change the approach
  for it; keep what is working. Write one line in the journal on what the numbers say.

## The team

| Agent | Job |
|---|---|
| growth-lead | The boss. Runs the meeting, picks the day's work, writes the minutes, opens the pull request |
| seo-expert | Titles, meta descriptions, structured data, sitemap, internal links, prerendered HTML, Core Web Vitals |
| analyst | Reads growth/data (Search Console exports), PageSpeed results and the live site; reports what moved |
| researcher | Finds what people search for (GIS in Zimbabwe and Africa) and which pages we are missing |
| writer | Meta descriptions and image alt text only; no page copy, no outreach |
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
- Never post anything outside the repo (no social media, emails, forums or directory submissions), and write no
  outreach drafts at all: no LinkedIn posts, no emails. The team works on the site's SEO only. The IndexNow workflow
  notifies search engines of the sitemap after each deploy; that is automatic and is not the team's job.
- Never push to main. Never merge. Never touch .env files, api keys or vercel.json redirects without a note in the PR.
- Never change case study content, maps or web maps. SEO work on case studies is limited to page titles, meta
  descriptions, structured data, sitemap entries and internal links, all outside the case study files.
- Keep each run small: at most 3 tasks and one pull request. Prefer one finished task over three half-done ones.
- Keep tool output short and avoid reading large images. Usage is limited.

## The scope lock

growth/scope_check.mjs runs after every run, using the copy on main. Anything outside these limits throws the whole run away:
- May edit: src/pages/seo.tsx, src/pages/catalogue.ts, public/sitemap.xml, public/robots.txt, api/_knowledge.js,
  growth/JOURNAL.md, growth/BACKLOG.md, growth/data (not growth/data/gsc), growth/research.
- growth/STATS.md and growth/data/gsc are written only by the statistics workflow. The team reads them, never edits them.
- Every page title must keep the owner's name ("... | Kudzanai Chakavarika"). The lock blocks any run that removes it.
- Everything else is locked: pages, case studies, CSS, maps, web maps, images, components, routes, config, workflows,
  agents, this brief. The team cannot add pages.

## Content is not the team's job

Case studies, service pages and any page text are written by the owner with Claude in a normal session, from real
analysis and the owner's own QGIS maps. Google demotes mass-produced and AI-written pages, so the team writes no page
copy, no FAQ blocks, no new pages and no blog posts. The team's job is to make the owner's real work easy to find:
- technical SEO: titles, meta descriptions, canonical tags, structured data, sitemap, robots, prerendered HTML, speed;
- internal links between related case studies, web maps and dashboards (through catalogue.ts);
- watching Search Console data and saying which pages and searches are moving;
- finding searches the site does not answer yet and listing them in the backlog as ideas for the owner.
Unfinished project pages stay in the sitemap and stay indexable (owner's decision, 2026-12-05).
When the owner publishes a new case study, the team checks its title, description, structured data, sitemap entry
and links to and from related pages.

## House style (from the owner)

- Plain, confident, professional. Reads like a Word report, not a flashy landing page.
- Titles are formal title case with a one-sentence academic subtitle, e.g. "Mining Activities Across Zimbabwe" /
  "A satellite-based assessment of mining expansion." No casual names, no place/years subtitles, and do not start every subtitle with "A".
- No bullet-point marketing text, no big hero numbers, no badges, no small labels above headings, no rounded corners, no teal,
  no long dashes, no comma before "and". Thousands use a space: 2 500.
- Case studies follow case_study_standards.qmd. Web maps follow geospatial_webmap_interface_standards.qmd. Read the
  relevant file before touching those pages.
- No new time-series case study ideas. Prefer single-period spatial models (suitability, RUSLE, risk mapping).

## Ideas that fit this site

- Every case study and web map is a page that can rank for a specific search ("flood risk map Chimanimani",
  "landslide susceptibility Zimbabwe"). Make each one's title, description, headings and structured data match that search.
- Suggest service pages people search for ("GIS consultant Zimbabwe", "remote sensing services Harare") to the owner
  in the journal; the owner writes them.
- Note the questions people actually ask, so the owner can answer them in their own pages.
- Link related case studies, maps and dashboards to each other.
- Make sure every page is in sitemap.xml, prerendered, fast and has a clear way to contact the owner.
