# AGENTS.md

One file in `docs/apps/` is one app ([ADR 0001](docs/adr), fields in [CONTRIBUTING.md](CONTRIBUTING.md)). `list.mjs` reads and checks them, `ranker.mjs` adds the numbers and leaves out what is blocked, `build.mjs` makes `README.md` and `site.mjs` makes apps.flisk.si.

`kind.mjs` holds what is special here. The other code is the same in awesome-claude-apps and awesome-claude-agents: change it in both.

A merge to main writes `README.md` and deploys the site. Never edit `README.md` by hand. Before you push: `node --test` and `node build.mjs --check`.
