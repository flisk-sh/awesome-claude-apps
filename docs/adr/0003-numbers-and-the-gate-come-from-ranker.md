# 0003: Numbers and the safety gate come from Flisk Ranker

Status: accepted, 2026-12-29

## Context

Every Flisk catalog should show which projects grow. [Flisk Ranker](https://ranker.flisk.si) counts GitHub stars each day, and marks what is blocked for all of Flisk. Counting again in each catalog would give other numbers and use up GitHub's limits.

## Decision

1. **The catalogs read Ranker's `catalog.json`** and count nothing themselves. It is the file on the branch `catalog` of flisk-sh/awesome-github-repos, because ranker.flisk.si answers 403 to a GitHub runner.
2. **The README shows Ranker's live badges**, so a new number needs no commit. **The website shows the stars gained this week** and is built once a day.
3. **What Ranker blocks is left out** of the README and the website, within a day.
4. A project that Ranker does not follow is listed without numbers. A catalog older than three days gives no numbers either.
5. **When the catalog cannot be read, the build fails** and the last version stays online. Building without it would show what is blocked.

## Alternatives

- **Ask GitHub for the stars.** One call for each project in each build, and no weekly gain without keeping a history.
- **Order the README by stars.** It would change every day, and our own small apps would be at the bottom of our own list.

## Consequences

- Projects from outside should also be on Ranker. Anyone can add one there with its GitHub link.
- A mistake in Ranker's block list shows here too.
