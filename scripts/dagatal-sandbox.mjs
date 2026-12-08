// Local editor sandbox: a visible Firefox on the dev server's /dagatal/ritstjorn/, with the
// GitHub sign-in and API answered by tests/dagatal/fake-github.mjs, seeded from a copy of the
// real data (.dagatal-data). Nothing leaves this machine; closing the window discards it all.
// Usage: npm run dev -- --port 4331 & DAGATAL_SANDBOX_URL=http://127.0.0.1:4331 npm run dagatal:sandbox
import { firefox } from 'playwright';
import { resolve } from 'node:path';
process.env.DAGATAL_FAKE_DATA ??= resolve('.dagatal-data');
const { fakeGithub } = await import('../tests/dagatal/fake-github.mjs');
const origin = process.env.DAGATAL_SANDBOX_URL || 'http://127.0.0.1:4331';
const browser = await firefox.launch({ headless: false, executablePath: process.env.FF || undefined });
const context = await browser.newContext({ viewport: null, locale: 'is-IS' });
const fake = await fakeGithub(context, origin);
let shown = 0;
setInterval(() => {
  for (; shown < fake.published.length; shown++)
    console.log(`[sandbox] commit ${shown + 1}: ${fake.published[shown].join(', ')}`);
}, 500);
const page = await context.newPage();
await page.goto(origin + '/dagatal/ritstjorn/');
console.log(`[sandbox] seeded from ${process.env.DAGATAL_FAKE_DATA}; ${fake.files.size} files. Close the window to end.`);
await new Promise((r) => browser.on('disconnected', r));
console.log(`[sandbox] ended; ${fake.published.length} fake commits discarded, real data untouched.`);
process.exit(0);
