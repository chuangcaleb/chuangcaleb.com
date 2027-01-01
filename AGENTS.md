# Project Guidelines

Astro Docs: <https://docs.astro.build>

## Working agreement

- **Plan then execute**: propose a plan for non-trivial work before changing
  code; execute small, obvious changes directly.
- **Branches + conventional commits**: work on a feature branch, never on
  `main`/`staging`. Branch names are descriptive (e.g. `fix/notes-scroll`,
  `dark-mode-palette`). Commit messages use conventional commits.
- **Push scope**: the agent may commit and push its own **feature branch**, but
  must **never push to `main` or `staging`**. The owner opens and merges PRs.
- **Verify before committing**: run the verify loop (see Build and Test) before
  each commit.

## Real notes are off limits

Never open, search or print the author's notes in `src/content/obsidian-note/`,
whether as files or as rendered pages. Use `src/content/sample-notes/` to see
what a note looks like and to test. If the samples lack a feature, ask the
author and add an invented example.

## Development

When starting the dev server, use background mode `astro dev --background`

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

### Worktrees

When creating git worktrees, ensure `.env` is copied over from the main workspace. Agents must copy the `.env` file but **never read or access it**.

## Code Style

- XO + Prettier via `xo.config.ts` (flat config, `prettier: true`). `prettier-plugin-astro` in devDependencies.
- kebab-case filenames (`unicorn/filename-case`).
- File extensions in relative imports (`import-x/extensions`).
- Prefer named exports.

## Architecture

- **Design system**: `DESIGN.md` defines core visual identity. Modularized design specs live in `docs/design/`. CSS tokens in `src/styles/tokens/design-tokens.scss` — the single source of truth for implementation values.
- Components in `src/components/`, page sections in `src/pages/_components/`.

## Implementation Conventions

- Avoid media queries where possible. Prefer layout primitives (`docs/design/layout-primitives.md`).
- Use or override existing DESIGN.md tokens from `design-tokens.scss`.
- Don't set `var(--foo, fallback)` fallbacks — PostCSS handles this.
- Cascade layers: `global < compositions < blocks < utilities`; component
  styles unlayered and win. New shared CSS goes in a layer. See
  `docs/adr/0001-css-cascade-layers.md`; tier terms in `GLOSSARY.md`.
- Components override utilities/compositions via their custom properties
  (`--region-space`), never by redeclaring the raw property.
- No `!important` except global a11y overrides (`[hidden]`, reduced motion).

## Build and Test

**Verify loop** — run before committing:

1. `pnpm lint` — XO report (`pnpm format` auto-fixes).
2. `pnpm typecheck` — `astro check`.
3. `pnpm test` — Vitest unit suite (`vitest run`). This is no longer a lint
   alias. Use `pnpm test:watch` while iterating.
4. `pnpm dev:nosetup` smoke — offline Astro dev server (`astro dev`); load `/`,
   `/notes`, a note detail, `/guestbook`.

Add a unit test for any new pure function in `src/utils/*` or `lib/*`.

Other scripts:

- `pnpm dev` also runs B2 content sync first (`setup-external`), which needs
  network + secrets. Use `pnpm dev:nosetup` for offline work.
- `pnpm build:nosetup` (`astro check && astro build`) works when the synced
  `src/content/obsidian-note` folder is present locally; it skips the B2 sync
  and pagefind steps that `pnpm build` runs. The previously-broken archived-page
  references have been resolved. A full `pnpm build` still needs network/secrets
  for B2 + pagefind.

## Integration Points

- B2 sync via `lib/b2/index.mjs` (invoked via `pnpm b2:download` / `pnpm setup:external`).
- Pagefind indexing in build pipeline (`pnpm pagefind`).
- Obsidian notes in `src/content/obsidian-note`.

## Security

- Secrets in Astro `env.schema` in `astro.config.ts`.
- B2 credentials from env vars in `lib/b2/index.mjs`.

## Agent skills

### Issue tracker

Issues tracked in GitHub Issues via `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.
