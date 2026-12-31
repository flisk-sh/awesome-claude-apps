// docs/gel.json says what a visitor came for. Analytics counts it by name, so the page has to carry that name.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readEntries } from '../kit/list.mjs';
import { page } from '../kit/site.mjs';

const { finished } = JSON.parse(readFileSync(new URL('../docs/gel.json', import.meta.url), 'utf8'));

test('the front page carries the event that says somebody is finished', () => {
  const html = page(readEntries());
  for (const name of finished.event) assert.ok(html.includes(`data-flisk-event="${name}"`), name);
});
