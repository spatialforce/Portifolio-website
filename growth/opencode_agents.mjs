// Turns the growth team in .claude/agents into OpenCode agents, so both engines share one copy of each agent.
// Usage: node growth/opencode_agents.mjs <output folder>   (the workflow writes to ~/.config/opencode/agents)
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
if (!out) { console.error('Give the output folder.'); process.exit(1); }
mkdirSync(out, { recursive: true });

const src = '.claude/agents';
const made = [];
for (const file of readdirSync(src).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(join(src, file), 'utf8').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) continue;
  const field = (k) => (m[1].match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1]?.trim();
  const name = field('name') || file.replace(/\.md$/, '');
  const description = (field('description') || name).replace(/"/g, "'");
  // The lead runs the meeting; the rest are workers it hands tasks to. Claude-only fields (model, tools) are dropped.
  const mode = name === 'growth-lead' ? 'primary' : 'subagent';
  writeFileSync(join(out, `${name}.md`), `---\ndescription: "${description}"\nmode: ${mode}\n---\n\n${m[2].trim()}\n`);
  made.push(`${name} (${mode})`);
}
console.log(`OpenCode agents: ${made.join(', ')}`);
