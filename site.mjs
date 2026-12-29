// Makes the website in dist/ from the list: bun site.mjs. Static files only, so a visit costs no Worker request.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { KIND } from './kind.mjs';
import { ADD_URL, groupsOf, readEntries } from './list.mjs';
import { loadCatalog, withNumbers } from './ranker.mjs';

const ICONS = 'https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/apps/small/';
const HOST = KIND.site.replace('https://', '');
const REPO = `https://github.com/${KIND.repo}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const aboutOf = (n) => `${KIND.lede} ${n} to choose from, with the GitHub stars each one gained this week.`;

const card = (e) => `<li class="card" id="${e.id}" data-week="${e.week ?? 0}" data-search="${esc([e.name, e.text, e.group, ...KIND.facts(e)].join(' ').toLowerCase())}">
<div class="who"><span class="logo">${e.icon ? `<img src="/icons/${e.icon}.svg" width="28" height="28" alt="" loading="lazy">` : `<span aria-hidden="true">${esc(e.name[0])}</span>`}</span><h3><a href="${esc(e.site)}">${esc(e.name)}</a></h3></div>
<p>${esc(e.text)}</p>
<p class="facts">${[...KIND.facts(e).map((f) => `<span>${esc(f)}</span>`), e.week && `<a href="https://ranker.flisk.si/p/${e.slug}">+${e.week.toLocaleString('en-US')} stars this week</a>`, e.repo && `<a href="https://github.com/${e.repo}">Code</a>`].filter(Boolean).join('')}</p>
</li>`;

function shell({ title, about, path = '/', index = true, body, facts = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">${index ? `\n<link rel="canonical" href="${KIND.site}${path}">` : '\n<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(KIND.title)}">
<meta property="og:description" content="${esc(about)}">
<meta property="og:url" content="${KIND.site}${path}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=2">
<link rel="stylesheet" href="/site.css" data-flisk-bar-font>${facts}
<script defer data-domain="${HOST}" src="https://analytics.flisk.si/a.js"></script>
<script src="https://flisk.si/assets/bar.js" data-product="${esc(KIND.title)}" data-icon="/icon.svg" data-text="${esc(KIND.lede)}" defer></script>
<script src="https://flisk.si/assets/footer.js" defer></script>
<script src="/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<main id="main">
${body}
</main>
</body>
</html>
`;
}

export function page(entries) {
  const groups = groupsOf(entries);
  const facts = { '@context': 'https://schema.org', '@type': 'ItemList', name: KIND.title, numberOfItems: entries.length, itemListElement: entries.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.name, url: `${KIND.site}/#${e.id}` })) };
  return shell({
    title: `${KIND.title}: ${KIND.lede.split('. ')[0].replace(/\.$/, '')}`, about: aboutOf(entries.length),
    facts: `\n<script type="application/ld+json">${JSON.stringify(facts).replace(/</g, '\\u003c')}</script>`,
    body: `<header class="top"><h1>${esc(KIND.title)}</h1>
<p class="lede">${esc(KIND.lede)} ${esc(KIND.about)}</p>
<form class="find" role="search"><label class="hidden" for="q">Search the list</label><input id="q" type="search" autofocus placeholder="Search ${entries.length} ${KIND.id}" autocomplete="off">
<label class="sort"><input id="rising" type="checkbox"> Most stars this week first</label></form>
<p id="count" role="status" class="note"></p></header>
<ol class="cards" id="ranked" hidden></ol>
${groups.map((g) => `<section class="group"><h2>${esc(g.title)}</h2>${g.about ? `<p class="note">${esc(g.about)}</p>` : ''}
<ol class="cards">
${g.items.map(card).join('\n')}
</ol></section>`).join('\n')}
<section class="end"><h2>Add yours</h2>
<p>One small file on GitHub, and nothing to install. After we merge it, it is on this page.</p>
<p><a class="b" href="${esc(ADD_URL)}">Add yours</a> <a href="${REPO}/blob/main/CONTRIBUTING.md">What we accept</a></p>
<h2>More lists</h2>
<ul>${KIND.more.map(([name, url, what]) => `<li><a href="${url}">${name}</a>: ${what}</li>`).join('')}</ul>
<p class="note">${esc(KIND.care)}</p>
<p class="note">Stars are counted by <a href="https://ranker.flisk.si/">Flisk Ranker</a>, once a day here. The same list for a program: <a href="/${KIND.id}.json">${KIND.id}.json</a>. The typeface, Flisk Sans, loads from GitHub (raw.githubusercontent.com), which receives your IP address.</p></section>`,
  });
}

export const llms = (entries) => `# ${KIND.title}

> ${aboutOf(entries.length)}

${KIND.about} The whole list as JSON: ${KIND.site}/${KIND.id}.json

${groupsOf(entries).map((g) => `## ${g.title}\n\n${g.items.map((e) => `- [${e.name}](${e.site}): ${e.text}`).join('\n')}`).join('\n\n')}

## Links

- Source: ${REPO}
- All Flisk products: https://flisk.si
`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const here = (p) => new URL(p, import.meta.url);
  const entries = withNumbers(readEntries(), await loadCatalog());
  rmSync(here('dist'), { recursive: true, force: true });
  mkdirSync(here('dist/icons'), { recursive: true });
  cpSync(here('docs/site'), here('dist'), { recursive: true });
  const write = (name, body) => writeFileSync(here(`dist/${name}`), body);
  const icon = async (n) => {
    const res = await fetch(`${ICONS}${n}.svg`, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`the icon ${n}: GitHub answered ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  };
  await Promise.all([...new Set(entries.flatMap((e) => e.icon ?? []))].map(async (n) => write(`icons/${n}.svg`, await icon(n))));
  write('icon.svg', await icon(KIND.icon));
  write('index.html', page(entries));
  write('404.html', shell({ title: `Page not found: ${KIND.title}`, about: 'There is no page at this address.', index: false, body: '<header class="top"><h1>No page here</h1><p class="lede">The address may be old or mistyped.</p><p><a class="b" href="/">See the list</a></p></header>' }));
  write('llms.txt', llms(entries));
  write(`${KIND.id}.json`, JSON.stringify({ [KIND.id]: entries }, null, 1));
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${KIND.site}/sitemap.xml\n`);
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${KIND.site}/</loc></url></urlset>\n`);
  write('_headers', `/*
  Content-Security-Policy: default-src 'none'; script-src 'self' https://flisk.si https://analytics.flisk.si; connect-src https://analytics.flisk.si; style-src 'self' 'unsafe-inline' https://flisk.si; font-src https://raw.githubusercontent.com; img-src 'self' https://flisk.si; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://analytics.flisk.si
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/llms.txt
  Content-Type: text/plain; charset=utf-8

/${KIND.id}.json
  Access-Control-Allow-Origin: *
`);
  console.log(`dist/: ${entries.length} entries`);
}
