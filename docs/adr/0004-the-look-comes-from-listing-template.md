# 0004: The code and the look come from listing-template

Status: accepted, 2026-12-29. Replaces [0002](0002-the-catalogs-share-their-code.md). The owner asked for the look of Ranker on the lists of agents, apps, skills and developer tools.

## Context

awesome-claude-apps and awesome-claude-agents had the same files, copied by hand. The owner wants the lists to look like [ranker.flisk.si](https://ranker.flisk.si), and one place to change that.

## Decision

1. `kit/` comes from [flisk-sh/listing-template](https://github.com/flisk-sh/listing-template) and is never changed here. A test compares it with its fingerprint.
2. The page is one numbered list, the apps that gained the most stars this week first. The groups are filters, and "A to Z" is the other order.
3. The address, `/apps.json`, `/llms.txt`, the links to one entry (`/#id`) and the files in `docs/apps/` stay as they were.

![Before and after](0004-before-and-after.jpg)

## Consequences

- The site opens dark for everyone. Before, it followed the setting of the visitor. A button switches to light, and the browser remembers it.
- Projects with many stars come first. Most of ours have no number yet and are further down, or behind their filter.
