# Working on Nasin

A calm, modern app for learning Toki Pona. TypeScript and React.
Read [docs/PLAN.md](docs/PLAN.md) before you plan or write code: it holds the goal and the decisions.
If a rule here fights the task, say so and get sign-off before breaking it.

## Decisions

- A decision someone on the team states goes into `docs/PLAN.md` with the change. Nobody reverses it without asking.
- When a decision changes, rewrite its text. Never append the new state.

## Product

- Keep the design quiet and elegant. No mascots, confetti or other playful gamification.
- The app defaults to English. German is selectable in the settings. Never hard-code interface text; every string needs an English and a German version.
- Do not tie features to schools or classes.
- Do not hard-code Toki Pona as the only language being learned.
- Follow the licensing rules in the plan when importing content.

## Performance

- Measure a production build in a browser, before and after on the same machine. Dev server numbers prove nothing.
- Measure on a real phone before a stable release.
- A change to a list, gesture, animation, app start or audio playback start names its numbers before and after in the PR.
- A slower number needs a reason and sign-off.
- No long-running parsing or other heavy work on the main thread.
- No animation runs while nobody sees it. Load no more data than the screen needs.

## Code

- Most result with the least code. Prefer deletion over addition; fix the root cause.
- Flat call hierarchy. No wrappers with one caller, no layers for hypothetical needs.
- One decision in one place.
- Decisions are pure functions; I/O sits at the edges and the UI only renders.
- Let types be inferred; annotate boundaries.
- Every way in has a way out: open needs close, hide needs show.
- A failed or hanging request never blocks the next one, and the user sees a clear error.
- Check library APIs against the installed version, not from memory.
- No comments unless the code would confuse someone without one. No dead or commented-out code.
- Files copied from another project keep their copyright notice and name the upstream commit.

## Tests

- Test what can break: parsing, logic, state, races. Not what types guarantee, copy text or wiring.
- Test once, at the lowest layer that sees the fault. A logic bug gets a failing test first.
- No sleeps or retries; wait for the state.
- Tests never call external services. They use recorded responses without personal data or tokens.

## Workflow

- Work is an issue. `later` names a condition inside the project, `blocked` waits on something outside.
- Each issue gets its own branch and worktree. Code reaches `main` through a PR with `Closes #<n>`, squash merged once CI is green.
- Branch off `origin/main`, never stack on another open PR. Before opening one, `git diff --stat origin/main...HEAD` lists only files the issue needs.
- Docs and agent rules may go to `main` directly.
- Commit subject: lowercase `area: what it does`.
- `.claude/skills/` has `ship`, `auto-ship` and `review` for everyone on the team.

## Language

Everything in this repository is in English: code, comments, docs, commits, issues and PRs. The only exception is German translation files and German lesson content.
Numbers as digits. Keep docs short: only what the code cannot show.
