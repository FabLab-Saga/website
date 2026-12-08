import { firefox } from 'playwright';
const out = process.argv[2];
const base = 'http://127.0.0.1:4329';
const b = await firefox.launch({ executablePath: process.env.FF || undefined });
const errors = [];
async function shot(path, file, vp, steps = 1, agenda = false) {
  const p = await b.newPage({ viewport: vp });
  p.on('console', (m) => { if (m.type() === 'error') errors.push(`${path}: ${m.text()}`); });
  p.on('pageerror', (e) => errors.push(`${path}: ${e.message}`));
  await p.goto(base + path, { waitUntil: 'networkidle' });
  if (agenda) await p.click('[data-view="agenda"]');
  for (let i = 0; i < steps; i++) await p.click('[data-step="1"]');
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${out}/${file}`, fullPage: true });
  await p.close();
}
await shot('/dagatal/', 'public-desktop.png', { width: 1440, height: 900 });
await shot('/dagatal/', 'public-desktop-agenda.png', { width: 1440, height: 900 }, 1, true);
await shot('/dagatal/', 'public-mobile.png', { width: 390, height: 844 });
await shot('/dagatal/ritstjorn/', 'editor-desktop.png', { width: 1680, height: 1000 });
await shot('/dagatal/', 'public-desktop-april.png', { width: 1440, height: 900 }, 4);
await b.close();
console.log(errors.length ? errors.join('\n') : 'no console errors');
