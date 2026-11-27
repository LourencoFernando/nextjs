---
name: organize-and-commit
description: Organize Next.js learning examples with short comments and practical design notes, validate them, and commit when the user requests this workflow.
argument-hint: "[files to organize]"
disable-model-invocation: true
---

Organize the requested learning examples and create a focused local Git commit.
Follow the repository's AGENTS.md guidance.

Files to organize (empty means infer from Git status): $ARGUMENTS

- Inspect Git status and diffs, including untracked files. Use files named by the
  user; otherwise focus on new or modified `.ts` and `.tsx` files. Ask only if
  the intended scope cannot be inferred.
- Group related examples, normalize formatting, and add short comments explaining
  the concepts. Preserve behavior, commented-out alternatives, and intentional
  error demonstrations. Avoid adding abstractions or dependencies.
- At the end of each organized TypeScript file, add a concise block comment
  titled "Use cases and architectural decisions". Tie practical examples to the
  concepts actually studied in that file: where they fit in a real application,
  why to choose them (for example, a Server versus a Client Component, or a
  Server Action versus a route handler), and relevant tradeoffs or runtime
  limitations. Prefer a few concrete notes over generic advice. Update an
  existing closing block instead of duplicating it.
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
- Report the changes, validation outcome, commit hash, and any remaining changes.
