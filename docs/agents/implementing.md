# Implementing a ticket or spec

## Build

Before you start, run `gh pr list --json number,title,headRefName,files` and compare the
files with those you expect to change:

- **No shared files**: start.
- **Shared files, separate changes**: start, and name the other PR in yours.
- **Your work replaces or depends on code in an open PR**: stop. Ask the
  maintainer whether to wait for that PR, branch from it, or go first.

## Review

Review sub-agents read the diff and `CODING_STANDARDS.md`. They run no tests.

Review again after any substantial change, such as new behaviour or a rewrite, even if the
change fixes a review finding. Small changes, such as copy or spacing, don't run a
second review.

In the PR, list each review finding you declined, with the reason.
