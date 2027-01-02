# Coding standards

Judgement calls for reviewers. Anything a tool can check belongs in that tool instead.

## Code

- Use an established library, with its defaults, before writing custom code. If you depart from either, say why in the PR.
- Fix the cause of a lint or type error instead of silencing it. If you must silence it, disable one rule on one line and say why.

## Comments

- Prefer smooth-reading, self-explanatory code to comments. If a comment excuses a workaround, first check whether the workaround can be resolved neatly.
- Keep a comment only to explain a cause outside this repo: a browser or library bug, a specification or a tool directive. Shorten every kept comment. Delete all other comments, or rename or refactor the code to replace them.
- Review lists every added comment, doc comments included, with a verdict: keep, delete or replace.

## Tests

- Each test catches a bug that no other test would. Merge tests that catch the same bug, and delete ones that would pass even if the feature broke.
- Review lists every added test with a verdict: keep, merge or delete.

## Interface

- Avoid media queries on width. Prefer layouts that adapt by themselves, such as wrapping, `auto-fit` grids and `clamp()`. If only a width query works, say why in the PR.

## Writing

These apply to docs, comments, test names and interface text.

- Use the active voice and lead with the actor: "tests cannot drive the print dialog", not "the print dialog, which no test can drive".
- Give each sentence one clause where you can. Replace a "that" or "which" clause with an adjective or a new sentence: "delete every failing comment", not "delete every comment that fails".
- Repeat the noun when "one", "it" or "any other" could be unclear: "delete all other comments", not "delete any other".
