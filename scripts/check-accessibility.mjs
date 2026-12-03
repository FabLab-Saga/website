// Run against the local Pages build served by scripts/serve-built.mjs (see README).
import { readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium, firefox } from 'playwright';
const engine = process.env.BROWSER || 'firefox';
const base = 'http://127.0.0.1:4327/website/';
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const browser = await ({ firefox, chromium }[engine]).launch({ executablePath: process.env.BROWSER_BIN || undefined });
const files = await readdir('dist', { recursive: true });
const routes = files.filter(f => f.endsWith('.html') && !f.startsWith('admin/')).sort().map(f => f.replace(/index\.html$/, ''));
if (!routes.includes('') || !routes.includes('thrividd/')) throw Error('Missing built routes');
const context = await browser.newContext({ reducedMotion: 'reduce' });
await context.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
const page = await context.newPage();
const checks = [];
try {
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 800 });
    for (const route of routes) {
      const fallback = route === 'thrividd/';
      const response = await page.goto(base + route + (fallback ? '?nowebgl' : ''));
      if (!response.ok()) throw Error(`${response.status()} ${route}`);
      if (fallback) await page.locator('#fallback').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.addScriptTag({path: axe});
      const result = await page.evaluate(async () => {
        const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa'];
        const {violations,incomplete} = await window.axe.run(document, {runOnly:{type:'tag',values:tags}});
        const reduce = list => list.map(r => ({id:r.id, targets:r.nodes.map(n=>n.target)}));
        return {title:document.title, overflow:document.documentElement.scrollWidth > innerWidth + 1, violations:reduce(violations), incomplete:reduce(incomplete)};
      });
      checks.push({width, route, ...result});
    }
  }
  const issues = checks.filter(r => r.violations.length || r.overflow || /^\s*\[/.test(r.title));
  const uniqueTitles = new Map();
  for (const r of checks.filter(r=>r.width===1280)) uniqueTitles.set(r.title,[...(uniqueTitles.get(r.title)||[]),r.route]);
  const duplicates = [...uniqueTitles].filter(([,urls])=>urls.length>1);
  if (process.env.AUDIT_JSON) await writeFile(process.env.AUDIT_JSON, JSON.stringify(checks,null,2));
  console.log(JSON.stringify({engine,version:browser.version(),routes:routes.length,checks:checks.length,issues,duplicates,manualRules:[...new Set(checks.flatMap(r=>r.incomplete.map(i=>i.id)))]}));
  if (issues.length || duplicates.length) process.exitCode=1;
} finally { await browser.close(); }
