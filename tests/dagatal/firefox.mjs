import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { createRequire } from 'node:module';
import { fakeGithub } from './fake-github.mjs';
const dist = resolve('.dagatal-test/dist'),
  out = process.env.DAGATAL_SHOTS || '.dagatal-test/shots';
await mkdir(out, { recursive: true });
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.ics': 'text/calendar',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};
const server = createServer(async (req, res) => {
  try {
    let p = resolve(dist, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (!p.startsWith(dist + sep)) throw Error();
    if ((await stat(p)).isDirectory()) p += '/index.html';
    const b = await readFile(p);
    res.writeHead(200, { 'Content-Type': mime[extname(p)] || 'application/octet-stream' });
    res.end(b);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = 'http://127.0.0.1:' + server.address().port;
const browser = await firefox.launch({ executablePath: process.env.FF || undefined });
let axeChecks = 0,
  shots = 0;
const errors = [];
async function run(width) {
  const context = await browser.newContext({
    viewport: { width, height: width === 1440 ? 900 : 844 },
    timezoneId: 'Atlantic/Reykjavik',
    locale: 'is-IS',
    reducedMotion: 'reduce',
  });
  const fake = await fakeGithub(context, origin),
    p = await context.newPage();
  p.setDefaultTimeout(6000);
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  p.on('pageerror', (e) => errors.push(e.message));
  await p.clock.setFixedTime(new Date('2027-01-08T11:00:00Z'));
  const l = (s) => p.locator(s);
  const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
  async function check(name, { shot = true } = {}) {
    await p.evaluate(() => document.fonts.ready);
    await p.addScriptTag({ path: axePath });
    const result = await p.evaluate(async () => {
      const r = await window.axe.run(document, { reporter: 'v2' });
      return r.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]);
    });
    assert.deepEqual(result, [], name + ' axe');
    axeChecks++;
    const overflow = await p.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth
        ? []
        : [...document.querySelectorAll('main *')]
            .filter((el) => el.getBoundingClientRect().right > innerWidth + 0.5)
            .map((el) => [
              el.tagName,
              el.className,
              el.getBoundingClientRect().right,
              el.textContent.slice(0, 30),
            ])
            .slice(0, 20),
    );
    assert.deepEqual(overflow, [], name + ' overflow');
    if (shot) {
      await p.screenshot({ path: `${out}/${width}-${name}.png`, animations: 'disabled' });
      shots++;
    }
  }
  const goto = (path) => p.goto(origin + path, { waitUntil: 'networkidle' });
  const current = () => p.locator('[data-status]');
  const title = () => p.getByLabel('Heiti', { exact: true });
  const save = () => p.getByRole('button', { name: 'Vista', exact: true }).click();
  const noSheet = () => l('dialog[open]').waitFor({ state: 'detached' });
  const dialog = () => l('dialog[open]');
  const event = (id, date) => l(`[data-event="${id}"][data-original="${date}"]`).first();
  await goto('/dagatal/');
  await l('#dagatal').scrollIntoViewIfNeeded();
  await p.evaluate(() => document.querySelector('#dagatal').scrollIntoView());
  assert.equal(await l('[data-part="agenda"]').isVisible(), width === 390);
  await check(width === 390 ? 'public-agenda' : 'public-month');
  await p.screenshot({ path: `${out}/${width}-public-page.png`, fullPage: true });
  shots++;
  await l('[data-view=month]').click();
  await p.waitForURL('**/2027-01/#dagatal');
  if (width === 390) await check('public-month');
  assert.equal(await l('.span-cell[colspan="3"] a').count(), 1);
  await l('#cell-2027-01-04 .overflow').click();
  await l('#d-2027-01-04').waitFor();
  assert.ok(p.url().endsWith('/2027-01/dagskra/#d-2027-01-04'));
  assert.equal(await l('#d-2027-01-04 .a-ev').count(), 3);
  await check('public-overflow-agenda');
  if (width === 390) {
    // Exercise the calendar at 2× CSS magnification without changing the shared browser.
    await l('#dagatal').evaluate((el) => {
      el.style.zoom = '2';
    });
    const clipped = await l('#dagatal').evaluate((cal) =>
      [...cal.querySelectorAll('.btn,.a-time,.a-ev strong')]
        .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
        .map((el) => el.textContent),
    );
    assert.deepEqual(clipped, [], '2× agenda reflow');
    await l('#dagatal').evaluate((el) => el.style.removeProperty('zoom'));
    await p.emulateMedia({ forcedColors: 'active' });
    await check('public-forced-colors');
    await p.emulateMedia({ forcedColors: 'none' });
  }
  await l('#d-2027-01-04 .back-grid').click();
  await l('#cell-2027-01-04:target').waitFor();
  await l('[data-view=agenda]').click();
  await p.waitForURL('**/2027-01/dagskra/#dagatal');
  await l('[data-step="1"]').click();
  await p.waitForURL('**/2027-02/dagskra/#dagatal');
  await l('[data-occurrence=span]').waitFor();
  assert.equal(await l('[data-occurrence=span]').count(), 1);
  assert.ok(p.url().includes('/2027-02/dagskra/'));
  await goto('/dagatal/ritstjorn/');
  assert.equal(fake.apiCalls, 0);
  await check('editor-signed-out');
  await l('[data-login]').click();
  await l('[data-add]').waitFor();
  assert.equal(fake.handshakes, 1);
  await l('[data-view=month]').click();
  await check('editor-month');
  await event('meeting', '2027-01-13').click();
  assert.equal(await title().inputValue(), 'Skipulagsfundur um opna smiðju og námskeið');
  assert.ok(await dialog().locator('[data-marker] .hollow').isVisible());
  assert.ok(await dialog().locator('[data-expiry]').isVisible());
  assert.equal(await dialog().locator('details[open]').count(), 0);
  await check('editor-drawer');
  if (width === 1440)
    assert.ok(
      await l('td[data-day]')
        .first()
        .evaluate((td) => td.getBoundingClientRect().width >= 120),
    );
  await title().fill('Breytt heiti');
  await save();
  await check('editor-scope');
  await p.getByRole('button', { name: 'Öllum skiptum' }).click();
  await noSheet();
  assert.equal(fake.files.get('events/meeting.json').value.start, '2027-01-06');
  assert.equal(fake.files.get('events/meeting.json').value.title, 'Breytt heiti');
  assert.equal(fake.published.length, 1);
  await l('[data-new="2027-01-14"]').focus();
  await p.keyboard.press('n');
  assert.equal(await title().evaluate((e) => e === document.activeElement), true);
  assert.equal(await l('#start').inputValue(), '2027-01-14');
  await title().fill('Nýr tími');
  await l('#cat').selectOption('course');
  await check('editor-new');
  assert.equal(fake.published.length, 1);
  let release;
  fake.gate = new Promise((r) => (release = r));
  await save();
  await l('dialog[aria-busy=true]').waitFor();
  assert.ok(!(await dialog().innerText()).includes('Vistað'));
  assert.ok(!(await current().innerText()).includes('Vistað'));
  assert.equal(fake.published.length, 1);
  release();
  await noSheet();
  fake.gate = null;
  assert.equal(fake.published.length, 2);
  const created = fake.files.get(fake.published.at(-1)[0]).value;
  assert.equal(created.from, '10:00');
  assert.equal(created.to, '12:00');
  assert.equal(created.repeat, null);
  const drag = async (a, b) => {
    await a.scrollIntoViewIfNeeded();
    const ab = await a.boundingBox(),
      bb = await b.boundingBox();
    const sx = ab.x + ab.width / 2,
      sy = ab.y + Math.min(ab.height / 2, 12),
      ex = bb.x + bb.width / 2,
      ey = bb.y + Math.min(bb.height / 2, 12);
    await p.mouse.move(sx, sy);
    await p.mouse.down();
    await p.mouse.move(ex, ey, { steps: 12 });
    await p.mouse.up();
    await dialog().waitFor();
  };
  await drag(l('[data-new="2027-01-18"]'), l('[data-new="2027-01-20"]'));
  assert.equal(await l('#allDay').isChecked(), true);
  assert.equal(await l('#end').inputValue(), '2027-01-20');
  await title().fill('Þriggja daga vinnustofa');
  await l('#cat').selectOption('course');
  await save();
  await noSheet();
  await drag(event('meeting', '2027-01-13'), l('[data-new="2027-01-14"]'));
  assert.match(await l('[data-move]').innerText(), /13.*→.*14/);
  await check('editor-move');
  const countBeforeMove = fake.published.length,
    filesBeforeMove = fake.files.size;
  fake.failRef = true;
  await save();
  await p.getByRole('button', { name: 'Aðeins þessu skipti' }).click();
  await dialog()
    .getByText(/Árekstur/)
    .waitFor();
  assert.equal(fake.published.length, countBeforeMove);
  assert.equal(fake.files.size, filesBeforeMove);
  assert.deepEqual(fake.files.get('events/meeting.json').value.exdates, []);
  assert.equal(await l('#start').inputValue(), '2027-01-14');
  assert.equal(await event('meeting', '2027-01-13').count(), 1);
  fake.failRef = false;
  await p.getByRole('button', { name: 'Nota mínar breytingar' }).click();
  await save();
  await p.getByRole('button', { name: 'Aðeins þessu skipti' }).click();
  await noSheet();
  assert.equal(fake.published.at(-1).length, 2);
  assert.deepEqual(fake.files.get('events/meeting.json').value.exdates, ['2027-01-13']);
  assert.ok(await event('meeting', '2027-01-20').isVisible());
  assert.ok(!(await event('meeting', '2027-01-13').count()));
  assert.equal(fake.files.get(fake.published.at(-1)[1]).value.start, '2027-01-14');
  await event(created.id, created.start).click();
  await title().fill('Mín breyting');
  fake.replace(`events/${created.id}.json`, { ...created, title: 'Breytt annars staðar' });
  const before = fake.published.length;
  await save();
  await dialog()
    .getByText(/Árekstur.*Breytt annars staðar/)
    .waitFor();
  assert.equal(await title().inputValue(), 'Mín breyting');
  assert.equal(fake.published.length, before);
  await check('editor-conflict');
  await p.getByRole('button', { name: 'Opna nýjustu útgáfu' }).click();
  assert.equal(await title().inputValue(), 'Breytt annars staðar');
  await p.keyboard.press('Escape');
  await noSheet();
  assert.equal(await p.evaluate(() => document.activeElement.dataset.event), created.id);
  // Keyboard alternative to dragging: activate the date, extend an all-day range,
  // then move a repeated occurrence using the focused native date input.
  const keyDate = async (id, expected) => {
    const f = l('#' + id);
    await f.focus();
    for (let part = 0; part < 3; part++) {
      await p.keyboard.press('ArrowUp');
      if ((await f.inputValue()) === expected) return;
      await p.keyboard.press('ArrowDown');
      await p.keyboard.press('ArrowRight');
    }
    assert.fail('native date picker: ' + expected);
  };
  const keyActivate = async (el) => {
    await el.focus();
    await p.keyboard.press('Enter');
  };
  await keyActivate(l('[data-new="2027-01-21"]'));
  await p.keyboard.type('Dagar');
  await l('#cat').focus();
  await p.keyboard.press('Home');
  await p.keyboard.press('ArrowDown');
  await keyActivate(dialog().locator('summary').filter({ hasText: 'Dagsetning og tími' }));
  await keyDate('end', '2027-01-22');
  await l('#allDay').focus();
  await p.keyboard.press('Space');
  await keyActivate(p.getByRole('button', { name: 'Vista', exact: true }));
  await noSheet();
  assert.equal(fake.files.get(fake.published.at(-1)[0]).value.allDay, true);
  await keyActivate(event('meeting', '2027-01-20'));
  await keyActivate(dialog().locator('summary').filter({ hasText: 'Dagsetning og tími' }));
  await keyDate('start', '2027-01-21');
  await keyActivate(p.getByRole('button', { name: 'Vista', exact: true }));
  await keyActivate(p.getByRole('button', { name: 'Aðeins þessu skipti' }));
  await noSheet();
  assert.equal(fake.files.get(fake.published.at(-1)[1]).value.start, '2027-01-21');
  assert.equal(await event('meeting', '2027-01-20').count(), 0);
  await event('meeting', '2027-01-27').click();
  await dialog().getByText('Meira', { exact: true }).click();
  await p.getByRole('button', { name: 'Eyða…' }).click();
  await p.getByRole('button', { name: 'Aðeins þessu skipti' }).click();
  await noSheet();
  assert.ok(fake.files.has('events/meeting.json'));
  assert.equal(await event('meeting', '2027-01-27').count(), 0);
  await event('meeting', '2027-01-06').click();
  await dialog().getByText('Meira', { exact: true }).click();
  await p.getByRole('button', { name: 'Eyða…' }).click();
  await check('editor-delete');
  await p.getByRole('button', { name: 'Allri röðinni' }).click();
  await noSheet();
  assert.ok(!fake.files.has('events/meeting.json'));
  assert.ok(
    [...fake.files.values()].some((f) => f.value.title === 'Breytt heiti' && !f.value.repeat),
  );
  await l('[data-add]').click();
  await title().fill('Óvistaður viðburður');
  await dialog().locator('summary').filter({ hasText: 'Endurtekning' }).click();
  await l('#freq').selectOption('week:2');
  assert.ok(await l('#skip').isChecked());
  assert.equal(await l('#interval').inputValue(), '2');
  await l('#until').fill('2027-06-15');
  await check('editor-repeat');
  await p.keyboard.press('Escape');
  await p.getByRole('button', { name: 'Halda áfram' }).click();
  assert.equal(await title().inputValue(), 'Óvistaður viðburður');
  await p.keyboard.press('Escape');
  await p.getByRole('button', { name: 'Fleygja breytingum' }).click();
  await noSheet();
  assert.ok(![...fake.files.values()].some((f) => f.value.title === 'Óvistaður viðburður'));
  await l('[data-filters] summary').click();
  await check('editor-filters');
  await l('[data-filter=course]').uncheck();
  assert.equal(await event('course', '2027-01-04').count(), 0);
  await p.getByRole('button', { name: 'Sýna alla' }).click();
  await p.getByRole('button', { name: 'Breyta flokkum' }).click();
  await check('editor-categories');
  await l('#category-list').selectOption('lab');
  await l('#internal').check();
  assert.match(await l('[data-effect]').innerText(), /hvorki.*áskrift/);
  await p.getByRole('button', { name: 'Vista flokka' }).click();
  await noSheet();
  assert.ok(fake.files.get('categories.json').value.find((c) => c.id === 'lab').internal);
  await l('[data-add]').focus();
  await p.keyboard.press('1');
  await l('.year-grid').waitFor();
  await check('editor-year');
  await p.keyboard.press('3');
  await l('.agenda').waitFor();
  await check('editor-agenda');
  await p.keyboard.press('/');
  assert.ok(await l('[data-search]').evaluate((e) => e === document.activeElement));
  await p.keyboard.type('N');
  assert.equal(await dialog().count(), 0);
  await l('[data-search]').fill('');
  await l('[data-tools] summary').click();
  const dl = p.waitForEvent('download');
  await p.getByRole('button', { name: 'Flytja út CSV' }).click();
  const download = await dl;
  assert.equal(download.suggestedFilename(), 'dagatal.csv');
  const csv = await readFile(await download.path(), 'utf8');
  assert.match(csv, /"Allan daginn"/);
  assert.match(csv, /Smiðjan/);
  assert.match(csv, /"Endurtekning"/);
  await l('[data-logout]').click();
  await l('[data-login]').waitFor();
  assert.equal(await l('[data-event]').count(), 0);
  console.log(
    `${width}px: sign-in shell, month/agenda, scope, create, range sweep, single move, conflict recovery, delete series, categories, shortcuts, CSV passed`,
  );
  await context.close();
}
try {
  for (const width of process.env.DAGATAL_WIDTH ? [Number(process.env.DAGATAL_WIDTH)] : [1440, 390])
    await run(width);
  const bare = await browser.newContext({ javaScriptEnabled: false });
  const page = await bare.newPage();
  await page.goto(origin + '/dagatal/2027-01/');
  await page.locator('#cell-2027-01-04 .overflow').click();
  await page.locator('#d-2027-01-04:target').waitFor();
  assert.equal(await page.locator('#d-2027-01-04 .a-ev').count(), 3);
  await bare.close();
  assert.deepEqual(errors, []);
  console.log(
    `Firefox ${browser.version()}: ${axeChecks} clean axe scans; ${shots} screenshots; no console or page errors.`,
  );
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
