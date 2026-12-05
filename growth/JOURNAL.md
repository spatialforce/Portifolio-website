# Growth Team Journal

Newest entry at the bottom. growth-lead appends one entry per run: date, what the analyst and researcher reported,
what was decided and why, what shipped, what failed, what to try next.

## 2026-11-30: Team formed

The team was set up. No baseline data yet. First run should: list every page in public/sitemap.xml with its current title
and description, run PageSpeed Insights on the home page and one case study, and write the baseline into growth/data/baseline.md.

## 2026-12-05: Sitemap completed, shorter case study titles, corridor outreach draft

**Reports.** Analyst: growth/data still holds only its README, so there is no Search Console, Vercel or PageSpeed data.
From the repo, the sitemap listed 46 URLs while the build prerenders 48, and four sitemap lastmod dates were older than
their pages. The case study title tags were all full academic titles, most over 60 characters. Writer's claim that the
two placeholder project pages fall back to the home metadata was wrong: lookup() already returns their own titles.
Researcher: the strongest existing matches are Chimanimani flood and landslide susceptibility, the Hwange to Chizarira
elephant corridor and baobab habitat suitability. Missing searches for the owner are GIS consultant, GIS training and
service pages for Zimbabwe, plus Bulawayo flood risk and council ward mapping.

**Decisions.** Ship the safe technical gaps first. Added the two missing project URLs to sitemap.xml and corrected four
lastmod dates from git. Changed case study title tags to the existing short card names so they stop being truncated in
search results. Wrote one outreach draft for the corridor case study. Dropped the redundant meta-description task and
deferred per-page structured data because it needs a careful prerender test, not a rushed edit.

**Shipped.** public/sitemap.xml now has 48 unique URLs and no prerender warning. src/pages/seo.tsx case study titles use
the card name; H1s, descriptions and canonicals are unchanged. growth/outreach/2026-12-05-hwange-chizarira-corridor-linkedin.md.
QA ran the full build: 48 pages, PASS.

**Failed.** Nothing failed. The outreach figures match cs_corridor.tsx; the team posted nothing.

**Next.** Add Article or Breadcrumb structured data to case studies with a build test. Audit the two placeholder project
pages and decide whether they should stay indexable until the owner finishes them. Once the owner drops a Search Console
export, write the baseline and rank pages by clicks and impressions.

**Questions.** (1) Should the two unfinished project pages stay in the sitemap, or be noindexed until they are written?
(2) The team cannot edit CaseLayout.tsx or index.html: do you want related-map links on each case study and
ProfessionalService JSON-LD, which need your normal session? (3) Which service page should you write first: GIS
consultant Zimbabwe, GIS training Bulawayo, or municipal GIS for councils?
