# AGENTS.md

One file in `docs/apps/` is one app ([ADR 0001](docs/adr), fields in [CONTRIBUTING.md](CONTRIBUTING.md)). `kind.mjs` holds what is special here.

`kit/` makes `README.md` and apps.flisk.si. It is the same in every Flisk list and comes from [listing-template](https://github.com/flisk-sh/listing-template) ([ADR 0004](docs/adr/0004-the-look-comes-from-listing-template.md)): change it there, never here.

A merge to main writes `README.md` and deploys the site. Never edit `README.md` by hand. Before you push: `node --test` and `node kit/build.mjs --check`.
