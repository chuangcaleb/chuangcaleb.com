---
slug: embeds-and-code
created: 2026-04-01
modified: 2026-04-02
status: stub
words: 40
up:
  - harbour
---

# Embeds and Code

![A plain Markdown image](https://example.com/boat.jpg)

![|300](https://example.com/boat.jpg)

An inline embed: ![[anchor.png]] within a sentence.<br>A line after a break tag.

<iframe src="https://example.com" title="An embedded page"></iframe>

```ts
const boats: number = 3;
```

```md
[[Not a link]] because it is code.
```

```mermaid
graph LR
  Boat --> Harbour
```

Inline `[[code]]` stays as written.
