// Scope lock for the growth team. The workflow runs the copy from main, so agents cannot weaken it.
// Usage: node scope_check.mjs [base]   (base defaults to origin/main). Exit 1 = blocked.
import { execSync } from 'node:child_process';
import { statSync } from 'node:fs';

const base = process.argv[2] || 'origin/main';
const sh = (c) => execSync(c, { encoding: 'utf8' }).trim();

// Existing files the team may edit (SEO text, routes, sitemap, its own notes).
const EDIT = [
  /^growth\/(JOURNAL|BACKLOG)\.md$/,
  /^growth\/(data|outreach|research)\//,
  /^public\/sitemap\.xml$/,
  /^public\/robots\.txt$/,
  /^src\/pages\/seo\.tsx$/,
  /^src\/pages\/catalogue\.ts$/,
  /^src\/App\.tsx$/,
  /^api\/_knowledge\.js$/,
  /^tools\/provenance\/tag_images\.py$/,
];
// Paths where the team may only ADD brand-new files (new case studies). Existing files there stay locked.
const ADD = [
  /^src\/pages\/cs_[a-z0-9_]+\.tsx$/,
  /^src\/assets\/casestudies\/[a-z0-9-]+\/[^/]+\.(webp|png|jpg|svg)$/,
  /^tools\/casestudies\/[a-z0-9_]+\/[^/]+$/,
  /^tools\/casestudies\/[a-z0-9_]+\/[a-z0-9_]+\/[^/]+$/,
];
// Files that may only gain lines, never lose them.
const ADD_LINES_ONLY = [/^src\/App\.tsx$/];
const MAX_BYTES = 5 * 1024 * 1024;

const rows = sh(`git diff --name-status --no-renames ${base}...HEAD`).split('\n').filter(Boolean);
const bad = [];
for (const row of rows) {
  const [status, file] = row.split('\t');
  if (status === 'A' && ADD.some((r) => r.test(file))) {
    if (statSync(file).size > MAX_BYTES) bad.push(`${file}: larger than 5 MB`);
    continue;
  }
  if ((status === 'M' || status === 'A') && EDIT.some((r) => r.test(file))) {
    if (ADD_LINES_ONLY.some((r) => r.test(file))) {
      const removed = sh(`git diff ${base}...HEAD --numstat -- "${file}"`).split('\t')[1];
      if (removed && removed !== '0') bad.push(`${file}: lines removed (only additions allowed)`);
    }
    continue;
  }
  bad.push(`${file}: ${status === 'A' ? 'new file outside allowed folders' : status === 'D' ? 'deleted' : 'locked file changed'}`);
}

if (bad.length) {
  console.log('BLOCKED by scope lock:\n' + bad.map((b) => '  ' + b).join('\n'));
  process.exit(1);
}
console.log(`Scope lock: PASS (${rows.length} files)`);
