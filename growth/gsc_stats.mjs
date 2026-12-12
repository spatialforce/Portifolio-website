// Daily visibility statistics from Google Search Console, written to growth/STATS.md and growth/data/gsc/.
// Answers one question: is the SEO work bringing more people to the owner's case studies, web maps and dashboards?
// Needs secret GSC_CREDENTIALS: a Google service account JSON with read access to the Search Console property.
import { createSign } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';

const fail = (msg) => { console.log(`::error::${String(msg).replace(/\s+/g, ' ').slice(0, 600)}`); process.exit(1); };
process.on('unhandledRejection', (e) => fail(e?.message || e));
process.on('uncaughtException', (e) => fail(e?.message || e));

const HOST = 'portfolio.spatialforce.co.zw';
const SITES = [`sc-domain:${HOST}`, 'sc-domain:spatialforce.co.zw', `https://${HOST}/`];
const TEAM_START = '2026-12-05'; // first day the growth team shipped

const cred = (() => { try { return JSON.parse(process.env.GSC_CREDENTIALS || ''); } catch { return null; } })();
if (!cred?.client_email || !cred?.private_key) {
  console.log('GSC_CREDENTIALS is not set or not a service account JSON; no statistics written.');
  process.exit(0);
}

async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: cred.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  })}`;
  const sig = createSign('RSA-SHA256').update(unsigned).sign(cred.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error(`Google refused the service account: ${j.error_description || j.error}`);
  return j.access_token;
}

const token = await accessToken();
const day = (offset) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);
const START = day(-480); // Search Console keeps about 16 months
const END = day(-1);

async function query(site, body) {
  const rows = [];
  for (let startRow = 0; ; startRow += 25000) {
    const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ ...body, rowLimit: 25000, startRow, dataState: 'all' }),
    });
    if (!r.ok) throw Object.assign(new Error(`${r.status} ${await r.text()}`), { status: r.status });
    const batch = (await r.json()).rows || [];
    rows.push(...batch);
    if (batch.length < 25000) return rows;
  }
}

// Use the first property the service account can read.
let site = null, pageRows = null; const tried = [];
for (const s of SITES) {
  try { pageRows = await query(s, { startDate: START, endDate: END, dimensions: ['date', 'page'] }); site = s; break; }
  catch (e) {
    const why = (e.message.match(/"message":\s*"([^"]+)"/) || [])[1] || e.message.slice(0, 150);
    tried.push(`${s}: ${e.status || ''} ${why}`); console.log(`Property ${s}: ${e.status || ''} ${why}`);
  }
}
if (!site) {
  fail(`The service account ${cred.client_email} cannot read any Search Console property (${tried.join('; ')}). Add this email as a user in Search Console, and enable the Search Console API in its Google Cloud project.`);
}
const onHost = (url) => url.includes(HOST);
const section = (url) => {
  const p = new URL(url).pathname;
  if (p.startsWith('/case-studies/')) return 'Case studies';
  if (p.startsWith('/maps/') || p.startsWith('/webmaps/')) return 'Web maps';
  if (p.startsWith('/dashboards') || p.startsWith('/dash/') || p === '/projects/dashboards') return 'Dashboards';
  if (p.startsWith('/stories/')) return 'Story maps';
  if (p.startsWith('/projects')) return 'Projects';
  return 'Home and other';
};
const pages = pageRows.filter((r) => onHost(r.keys[1])).map((r) => ({
  date: r.keys[0], page: r.keys[1], section: section(r.keys[1]), clicks: r.clicks, impressions: r.impressions, position: r.position,
}));

const last28 = [day(-28), END], prev28 = [day(-56), day(-29)];
const queryRows = (await query(site, { startDate: last28[0], endDate: last28[1], dimensions: ['query', 'page'] }))
  .filter((r) => onHost(r.keys[1]));

// Raw data, rewritten whole each day so it always matches Search Console.
mkdirSync('growth/data/gsc', { recursive: true });
const csv = (rows, cols) => [cols.join(','), ...rows.map((r) => cols.map((c) => JSON.stringify(r[c] ?? '')).join(','))].join('\n') + '\n';
writeFileSync('growth/data/gsc/pages_daily.csv', csv(pages, ['date', 'section', 'page', 'clicks', 'impressions', 'position']));
writeFileSync('growth/data/gsc/queries_28d.csv', csv(queryRows.map((r) => ({
  query: r.keys[0], page: r.keys[1], clicks: r.clicks, impressions: r.impressions, position: r.position,
})), ['query', 'page', 'clicks', 'impressions', 'position']));

// Summaries
const sum = (rows) => {
  const impressions = rows.reduce((a, r) => a + r.impressions, 0);
  const clicks = rows.reduce((a, r) => a + r.clicks, 0);
  const position = impressions ? rows.reduce((a, r) => a + r.position * r.impressions, 0) / impressions : null;
  return { impressions, clicks, position, pages: new Set(rows.map((r) => r.page)).size };
};
const between = (rows, [a, b]) => rows.filter((r) => r.date >= a && r.date <= b);
const n = (x) => Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const pos = (x) => (x == null ? '-' : x.toFixed(1));
const pct = (a, b) => (b ? `${a >= b ? '+' : ''}${Math.round(((a - b) / b) * 100)} %` : a ? 'new' : '-');
const ctr = (s) => (s.impressions ? `${((s.clicks / s.impressions) * 100).toFixed(1)} %` : '-');

const now = sum(between(pages, last28)), before = sum(between(pages, prev28));
let verdict;
if (!now.impressions && !before.impressions) verdict = 'Not enough data yet: Google has shown the site too rarely to judge.';
else if (now.impressions >= before.impressions * 1.1 && (now.position ?? 99) <= (before.position ?? 99) + 2) verdict = 'Improving: more people are seeing the work in Google than in the previous 28 days.';
else if (now.impressions <= before.impressions * 0.9) verdict = 'Declining: fewer people are seeing the work than in the previous 28 days. The team should change course.';
else verdict = 'Flat: about the same visibility as the previous 28 days.';

const days = (a, b) => Math.max(1, Math.round((Date.parse(b) - Date.parse(a)) / 864e5) + 1);
const pre = between(pages, [START, prevDay(TEAM_START)]);
const post = between(pages, [TEAM_START, END]);
function prevDay(d) { return new Date(Date.parse(d) - 864e5).toISOString().slice(0, 10); }
const preDays = pre.length ? days(pre.map((r) => r.date).sort()[0], prevDay(TEAM_START)) : 1;
const postDays = days(TEAM_START, END);
const sPre = sum(pre), sPost = sum(post);

const weeks = [];
for (let w = 11; w >= 0; w--) {
  const a = day(-7 * w - 7), b = day(-7 * w - 1);
  weeks.push([a, sum(between(pages, [a, b]))]);
}
const sections = ['Case studies', 'Web maps', 'Dashboards', 'Story maps', 'Projects', 'Home and other'];
const byPage = {};
for (const r of between(pages, last28)) (byPage[r.page] ||= []).push(r);
const topPages = Object.entries(byPage).map(([p, rows]) => [p, sum(rows)]).sort((a, b) => b[1].impressions - a[1].impressions).slice(0, 15);
const topQueries = [...queryRows].sort((a, b) => b.impressions - a.impressions).slice(0, 20);
const short = (u) => new URL(u).pathname;

const md = `# Visibility Statistics

Updated ${new Date().toISOString().slice(0, 10)} from Google Search Console (${site}). Search Console runs two to three days behind.
Written by growth/gsc_stats.mjs every day; do not edit by hand.

## Verdict

${verdict}

| | Last 28 days | Previous 28 days | Change |
|---|---|---|---|
| Times shown in Google (impressions) | ${n(now.impressions)} | ${n(before.impressions)} | ${pct(now.impressions, before.impressions)} |
| Clicks to the site | ${n(now.clicks)} | ${n(before.clicks)} | ${pct(now.clicks, before.clicks)} |
| Click rate | ${ctr(now)} | ${ctr(before)} | |
| Average position (lower is better) | ${pos(now.position)} | ${pos(before.position)} | |
| Pages that appeared in Google | ${now.pages} | ${before.pages} | |

## Before and since the growth team (${TEAM_START})

| | Before, per day | Since, per day |
|---|---|---|
| Impressions | ${(sPre.impressions / preDays).toFixed(1)} | ${(sPost.impressions / postDays).toFixed(1)} |
| Clicks | ${(sPre.clicks / preDays).toFixed(2)} | ${(sPost.clicks / postDays).toFixed(2)} |
| Average position | ${pos(sPre.position)} | ${pos(sPost.position)} |

## By kind of work, last 28 days

| Section | Impressions | Change | Clicks | Average position |
|---|---|---|---|---|
${sections.map((s) => {
  const a = sum(between(pages, last28).filter((r) => r.section === s)), b = sum(between(pages, prev28).filter((r) => r.section === s));
  return `| ${s} | ${n(a.impressions)} | ${pct(a.impressions, b.impressions)} | ${n(a.clicks)} | ${pos(a.position)} |`;
}).join('\n')}

## Week by week

| Week starting | Impressions | Clicks | Click rate | Average position | Pages seen |
|---|---|---|---|---|---|
${weeks.map(([a, s]) => `| ${a} | ${n(s.impressions)} | ${n(s.clicks)} | ${ctr(s)} | ${pos(s.position)} | ${s.pages} |`).join('\n')}

## Top pages, last 28 days

| Page | Impressions | Clicks | Average position |
|---|---|---|---|
${topPages.map(([p, s]) => `| ${short(p)} | ${n(s.impressions)} | ${n(s.clicks)} | ${pos(s.position)} |`).join('\n') || '| none yet | | | |'}

## Top searches, last 28 days

| Search | Page | Impressions | Clicks | Position |
|---|---|---|---|---|
${topQueries.map((r) => `| ${r.keys[0].replace(/\|/g, '/')} | ${short(r.keys[1])} | ${n(r.impressions)} | ${n(r.clicks)} | ${pos(r.position)} |`).join('\n') || '| none yet | | | | |'}
`;
writeFileSync('growth/STATS.md', md);
console.log(`Statistics written from ${site}: ${pages.length} page-days. ${verdict}`);
