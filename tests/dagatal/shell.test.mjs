import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
test('editor route has no build-time private data import', () => {
  const page = readFileSync('src/pages/dagatal/ritstjorn/index.astro', 'utf8');
  assert.ok(
    !/loadAll|data\.mjs/.test(page),
    'private data must only be requested by the signed-in browser',
  );
});
