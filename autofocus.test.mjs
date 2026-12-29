// A visitor can type as soon as the page opens. One input a page, or the page would jump.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { page } from './site.mjs';

test('the search box has the cursor when the page opens, and nothing else does', () => {
  const html = page([]);
  assert.equal(html.match(/<[^>]*\sautofocus[\s>]/g)?.length, 1);
  assert.match(html, /<input id="q" type="search" autofocus /);
});
