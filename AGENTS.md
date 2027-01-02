# Project Guidelines

`main` holds v4, a rebuild in progress. See `ROADMAP.md`. Production runs v3,
from the `v3` branch.

Astro Docs: <https://docs.astro.build>

## Working agreement

- **Plan then execute**: propose a plan for non-trivial work before changing
  code; execute small, obvious changes directly.
- **Branches**: work on a feature branch and push only that. Never push to
  `main`. The owner opens and merges PRs.
- **Commits**: use conventional commits.
- **Verify before committing**: run `pnpm check`, then `pnpm build`.

Before implementing a ticket or spec, read `docs/agents/implementing.md`.

Follow `CODING_STANDARDS.md` when you write or review.

## Real notes are off limits

Never open, search or print the author's notes in `src/content/obsidian-note/`,
whether as files or as rendered pages. Use `src/content/sample-notes/` to see
what a note looks like and to test. If the samples lack a feature, ask the
author and add an invented example.

## Development

- When starting the dev server, use background mode `pnpm astro dev --background`.
  Manage it with `pnpm astro dev stop`, `pnpm astro dev status`, and
  `pnpm astro dev logs`.
- `pnpm check` runs Biome, the typecheck and unit tests. `pnpm format` fixes
  formatting.
- Never read or access `.env`. Nothing in v4 needs it yet.

## Agent skills

- **Issue tracker**: GitHub Issues via `gh` CLI. See `docs/agents/issue-tracker.md`.
- **Triage labels**: see `docs/agents/triage-labels.md`.
- **Domain docs**: none yet. See `docs/agents/domain.md`.
