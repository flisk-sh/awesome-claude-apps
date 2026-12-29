# 0001: One repository for apps, one file for each app

Status: accepted, 2026-12-29

## Context

Flisk had one store, tools.flisk.si, for skills, developer tools and 13 apps. It is now one catalog for each kind of thing ([the decision](https://github.com/flisk-sh/awesome-claude-skills/blob/main/docs/adr/0001-one-repository-for-each-catalog.md)). Most of our own apps were in no catalog at all.

## Decision

1. **An app is something a person opens and uses.** A server for an AI agent goes to awesome-mcp-servers, instructions to awesome-claude-skills, and a worker that finishes a job by itself to awesome-claude-agents. A project can be in more than one.
2. **One app is one file**, `docs/apps/<id>.json`, as in [awesome-mcp-servers](https://github.com/flisk-sh/awesome-mcp-servers/blob/main/docs/adr/0001-one-file-for-each-server.md). Two people who add an app never change the same file.
3. **README.md and apps.flisk.si are both made from these files.** Nobody edits the README by hand.
4. **Our own apps come first**, by what a person wants to do. Community apps have a group of their own, and a person approves each one.
5. The 12 apps of the store moved here, all but the store itself.

## Alternatives

- **The name `awesome-ai-apps`.** Better known, and taken by a list with over 17,000 stars. No repository had the name `awesome-claude-apps`.
- **Make the list from flisk.si's catalog.** It has our apps, but not the ones of other people.

## Consequences

- A new Flisk app has to be added here and on flisk.si.
