# v4 roadmap

Rebuild chuangcaleb.com from scratch with about the same content, a simpler
codebase and a fresh look at the design. Plan only the current phase in detail.

## Requirements

- Content stays about 98% the same: home, notes, note archives, guestbook.
- Every existing URL and redirect keeps working.
- Dark mode stays.
- Notes logic lives in one module with a small interface.
- Code explains itself and avoids comments. Fix a workaround instead of
  explaining it in a comment.
- Docs stay short, and each fact has one home.
- Try new visual styles. Keeping or adjusting the current style is an option.
  Avoid stock AI looks, such as a cream background and small labels above
  headings.
- Keep Layout Primitives from Every Layout, applied with a better method.
- Agents, tests and CI use sample notes written for testing, never the author's
  real notes.
- A full site rebuild publishes changes to notes and the guestbook.

## Phases

1. **Repo setup** (current): tooling, CI, agent docs, empty v4 site
2. **Design direction**: compare prototypes, then choose
3. **Notes sync**: redesign the flow from Obsidian through B2
4. **Notes**: note page, index, archives
5. **Home and guestbook**
6. **Launch**: choose hosting, check URLs, move the domain, keep v3 at
   v3.chuangcaleb.com

Phases 2 to 4 may change order.

## Before clearing v3 from `main`

Production must deploy from the `v3` branch, confirmed by a successful deploy.

## Later

Ideas, not commitments. Don't design for them early.

- Search
