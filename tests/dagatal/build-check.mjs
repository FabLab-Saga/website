// Exercise the production builder with deliberately private, unknown and public records.
import assert from 'node:assert/strict';
import { readdir, readFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import ICAL from 'ical.js';
import { addDays, feedSlug } from '../../src/lib/dagatal/calendar.ts';
const fixture = resolve('tests/dagatal/fixture'),
  dist = resolve(process.env.DAGATAL_TEST_DIST || '.dagatal-test/dist');
if (!process.env.DAGATAL_TEST_DIST) {
  await rm(dist, { recursive: true, force: true });
  const p = spawnSync(
    process.execPath,
    ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', dist],
    {
      env: {
        ...process.env,
        PREVIEW_BASE: '/',
        ASTRO_TELEMETRY_DISABLED: '1',
        DAGATAL_DATA: fixture,
        DAGATAL_TODAY: '2027-01-08',
      },
      encoding: 'utf8',
    },
  );
  if (p.status !== 0) throw Error(p.stdout + p.stderr);
}
const markers = [
  'PRIVATE_CATEGORY_SENTINEL',
  'PRIVATE_EVENT_SENTINEL',
  'PRIVATE_NOTES_SENTINEL',
  'UNKNOWN_EVENT_SENTINEL',
  'UNKNOWN_LOCATION_SENTINEL',
  'Skipulagsfundur um opna smiðju og námskeið',
];
let count = 0;
async function scan(dir) {
  for (const f of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, f.name);
    if (f.isDirectory()) {
      await scan(p);
      continue;
    }
    const bytes = await readFile(p);
    count++;
    for (const m of markers) assert.ok(!bytes.includes(Buffer.from(m)), `${m} in ${p}`);
  }
}
await scan(dist);
const route = join(dist, 'dagatal'),
  events = new Map();
for (const f of await readdir(join(fixture, 'events'))) {
  const e = JSON.parse(await readFile(join(fixture, 'events', f)));
  events.set(e.id, e);
}
const shell = await readFile(join(route, 'ritstjorn/index.html'), 'utf8');
assert.ok(shell.includes('Skrá inn með GitHub'));
const main = shell.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
assert.ok(main);
for (const e of events.values()) assert.ok(!main.includes(e.title), e.id);
const cats = JSON.parse(await readFile(join(fixture, 'categories.json'))).filter(
  (c) => c.internal === false,
);
const feeds = ['fablab-saga', ...cats.map((c) => feedSlug(c.name))];
assert.deepEqual(
  (await readdir(route)).filter((f) => f.endsWith('.ics')).sort(),
  feeds.map((f) => f + '.ics').sort(),
);
const from = '2026-12-01',
  to = '2027-05-31';
const rendered = new Map();
for (const month of (await readdir(route)).filter((m) => /^\d{4}-\d\d$/.test(m))) {
  if (month < from.slice(0, 7) || month > to.slice(0, 7)) continue;
  const html = await readFile(join(route, month, 'dagskra/index.html'), 'utf8');
  for (const [, id, date, end, time, stop] of html.matchAll(
    /data-occurrence="([^"]+)" data-start="([^"]+)" data-end="([^"]+)"><span class="a-time">(.*?)(?:<span class="a-end">–([^<]*)<\/span>)?<\/span>/g,
  )) {
    const [a, b] = stop ? [time, stop] : ['', ''];
    rendered.set(id + '|' + date, [id, date, end, a, b].join('|'));
  }
}
assert.ok(rendered.size >= 10);
const expected = new Set(rendered.values());
assert.ok(expected.has('open|2027-01-04|2027-01-04|10:00|12:00'));
assert.ok(
  ![...expected].some((s) => s.startsWith('open|2027-01-11') || s.startsWith('open|2027-01-18')),
);
assert.ok(expected.has('closed|2027-01-11|2027-01-11|10:00|12:00'));
for (const slug of feeds) {
  const ics = await readFile(join(route, slug + '.ics'), 'utf8'),
    comp = new ICAL.Component(ICAL.parse(ics));
  assert.ok(comp.getFirstProperty('x-dagatal-horizon'));
  const actual = [];
  for (const ve of comp.getAllSubcomponents('vevent')) {
    const e = new ICAL.Event(ve),
      id = e.uid.split('@')[0],
      it = e.iterator();
    let n = 0;
    for (let t; (t = it.next());) {
      assert.ok(++n < 10000);
      const date = t.toString().slice(0, 10);
      if (date > to) break;
      if (date < from) continue;
      const details = e.getOccurrenceDetails(t);
      const finish = details.endDate.toString();
      actual.push(
        [
          id,
          date,
          t.isDate ? addDays(finish.slice(0, 10), -1) : finish.slice(0, 10),
          t.isDate ? '' : t.toString().slice(11, 16),
          t.isDate ? '' : finish.slice(11, 16),
        ].join('|'),
      );
    }
  }
  const cat = cats.find((c) => feedSlug(c.name) === slug);
  const page = [...expected].filter((s) => !cat || events.get(s.split('|')[0]).cat === cat.id);
  assert.deepEqual(actual.sort(), page.sort(), slug);
  console.log(`${slug}: ${actual.length} occurrences agree with built agenda`);
}
console.log(
  `${count} files scanned; ${markers.length} private markers absent; empty sign-in shell; ${feeds.length} feeds, ${from} through ${to}`,
);
