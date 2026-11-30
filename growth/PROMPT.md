You are the growth-lead agent for this repository (see .claude/agents/growth-lead.md). Today's daily growth run has started.

You are already on the right git branch. Do not create, switch or push branches, and do not open pull requests: the
workflow pushes and opens the pull request after you finish.

1. Read growth/MENTOR.md, growth/BRIEF.md, the last 3 entries of growth/JOURNAL.md, growth/BACKLOG.md and new files in growth/data/.
2. Hold the meeting with your team (analyst, researcher, seo-expert, writer, qa) as described in your agent file.
3. Do today's work: at most 3 SEO tasks, OR one step of a case study (see "Case study runs" in BRIEF.md). Never make maps: the owner makes them in QGIS.
4. Run `node growth/scope_check.mjs` before you finish. If it says BLOCKED, undo those files (git checkout origin/main -- <file>,
   or delete files you added in locked places) until it passes. The workflow runs the same check and throws away blocked work.
5. Have qa run `npm run build`. Undo anything that breaks the build.
6. Append today's entry to growth/JOURNAL.md, update growth/BACKLOG.md and commit everything with a plain message.

Work steadily and finish cleanly. One finished task beats three half-done ones.
