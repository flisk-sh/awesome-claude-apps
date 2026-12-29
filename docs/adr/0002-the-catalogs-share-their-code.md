# 0002: The apps and agents catalogs share their code

Status: replaced by [0004](0004-the-look-comes-from-listing-template.md), 2026-12-29

## Context

awesome-claude-apps and awesome-claude-agents do the same: read a folder of small files, check them, make a README and a website. More catalogs may follow, such as rules or programs.

## Decision

1. `list.mjs`, `ranker.mjs`, `build.mjs`, `site.mjs`, `list.test.mjs` and `docs/site/` are **the same files in both repositories**. What differs is in `kind.mjs`: the name, the address, the groups and the extra fields.
2. A new catalog starts as a copy with its own `kind.mjs`, `wrangler.toml` and `deploy.yml`.
3. There are no packages to install, only Node.js or Bun.

awesome-mcp-servers and awesome-claude-skills keep their own code. The first also tests servers and keeps a cabinet, and the second has an API and an MCP server.

## Alternatives

- **One repository for all catalogs.** No copies, but then no catalog has a name of its own, which is the point of having them.
- **A shared package.** It needs releases and updates for about 400 lines.

## Consequences

- A fix in one has to be copied to the other by hand. When there is a third, that should become a job.
