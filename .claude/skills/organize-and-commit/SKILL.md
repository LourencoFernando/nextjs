---
name: organize-and-commit
description: Organize Next.js learning examples with selective comments and design notes in key files, validate them, and commit when the user requests this workflow.
argument-hint: "[files to organize]"
disable-model-invocation: true
---

Organize the requested learning examples and create a focused local Git commit.
Follow the repository's AGENTS.md guidance.

Files to organize (empty means infer from Git status): $ARGUMENTS

- Inspect Git status and diffs, including untracked files. Use files named by the
  user; otherwise focus on new or modified `.ts` and `.tsx` files. Ask only if
  the intended scope cannot be inferred.
- Group related examples and normalize formatting. Preserve behavior,
  commented-out alternatives, and intentional error demonstrations. Avoid
  adding abstractions or dependencies.
- Choose the key files: the few that introduce the topic's main concepts or
  hold a real design decision, such as a dynamic route, a data-fetching page,
  or a Server/Client Component boundary. A concept used in several files has
  one key file, the one that shows it best. A small change may have no key
  files.
- Keep code comments selective. In any file, comment only where the code can't
  show the reason itself: a non-obvious behavior, a gotcha, or a deliberate
  choice. Use one or two lines, explain each concept once per app, and let
  self-explanatory files stay comment-free. In the files being organized,
  remove explanatory comments that restate the code or repeat another file.
- End each key file, and only those, with a concise block comment titled "Use
  cases and architectural decisions": two to four concrete notes on where the
  file's concept fits in a real application, why to choose it (for example, a
  Server Action versus a route handler), and its tradeoffs or runtime limits.
  Update an existing block instead of duplicating it. If an organized file
  isn't a key file, remove its block and move any note worth keeping to the
  topic's `README.md`.
- In each changed app's folder, run `npx tsc --noEmit` and `npm run lint`. Run
  `npm run build` as well when routing, rendering, data fetching, or
  configuration changed. Resolve unexpected failures before committing;
  preserve intentional demonstrations.
- Update the topic's `README.md` reading order and study notes when files were
  added or their concepts changed.
- Review the final diff and run `git diff --check`. Stage the intended files by
  explicit path, then inspect the staged diff and run `git diff --cached --check`.
  Keep unrelated changes out of the commit. If unrelated files were already
  staged, preserve their staged state and commit only the intended paths.
- Commit with a concise conventional message describing the actual change.
  Invoking this skill authorizes its local commit workflow; push or amend only
  when the user asks. If there are no relevant changes, report that without
  creating an empty commit.
- Report the changes, the key files chosen, validation outcome, commit hash,
  and any remaining changes.
