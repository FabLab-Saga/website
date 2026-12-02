// Browser checks for interactions and accessibility features axe cannot establish.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { basename, extname } from 'node:path';
import { createRequire } from 'node:module';
import { chromium, firefox } from 'playwright';
const engine = process.env.BROWSER || 'firefox';
const args = engine === 'chromium' ? ['--enable-unsafe-swiftshader'] : [];
const browser = await ({ chromium, firefox }[engine]).launch({headless:process.env.HEADED !== '1',executablePath:process.env.BROWSER_BIN || undefined,args,firefoxUserPrefs:{'webgl.force-enabled':true,'webgl.disable-fail-if-major-performance-caveat':true,'gfx.webrender.all':true}});
const root='http://127.0.0.1:4327/website/';
const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:1280,height:800}});
page.setDefaultTimeout(5000);
const failures=[];
async function check(name,fn){try{await fn();console.log('PASS',name)}catch(e){failures.push(name);console.log('FAIL',name,String(e.message).slice(0,360))}}
const isFocused = sel=>page.locator(sel).evaluate(el=>document.activeElement===el);
const load=async route=>{await page.goto(root+route);await page.evaluate(()=>document.fonts.ready)};
try{
 await load('');
 await check('Skip over the header by keyboard',async()=>{await page.keyboard.press('Tab');assert(await isFocused('.skip'));await page.keyboard.press('Enter');await page.keyboard.press('Tab');assert(await page.locator('main').evaluate(el=>el.contains(document.activeElement)))});
 await check('Every wall photo uses its upload rather than a palette derivative',async()=>{const tiles = await page.locator('.wall .tile').evaluateAll(es => es.map(a => {
   const img = a.querySelector('img'); return {id:a.hash.slice(1), name:new URL(img.currentSrc).pathname.split('/').pop().split('.')[0], filter:getComputedStyle(img).filter};
 }));
 assert.equal(tiles.length,4);
 for (const tile of tiles) {
   const raw = await readFile(`src/content/categories/is/${tile.id}.md`, 'utf8');
   const original = parse(raw.split('---')[1]).image.src;
   assert.deepEqual([tile.name,tile.filter],[basename(original,extname(original)),'none']);
 }});
 await check('A keyboard user can turn a wall shape without dragging',async()=>{const shape=page.locator('.wall .deco').first();assert.equal(await shape.evaluate(e=>e.tagName),'BUTTON');assert(await shape.getAttribute('aria-label'));await shape.focus();const angle=()=>shape.evaluate(e=>e.style.transform);const a=await angle();await page.keyboard.press('Space');assert.notEqual(await angle(),a);const b=await angle();await page.keyboard.press('Enter');assert.notEqual(await angle(),b)});
 await check('A wall photo opens the right inventory group',async()=>{await page.locator('.wall a[href$="#prent"]').focus();await page.keyboard.press('Enter');await page.waitForURL('**/taeki/#prent');await page.locator('#prent').waitFor();assert.equal(await page.locator('#prent h3').textContent(),'Þrívíddarprentarar')});
 await page.setViewportSize({width:320,height:700});await load('');
 await check('Mobile navigation opens by keyboard and its links fit',async()=>{const s=page.locator('.mobile-menu summary');await s.focus();await page.keyboard.press('Enter');await page.keyboard.press('Tab');assert(await page.locator('.mobile-menu a').first().evaluate(e=>e===document.activeElement));assert(await page.locator('.mobile-menu a').evaluateAll(es=>es.every(e=>e.getBoundingClientRect().right<=innerWidth)))});
 const spacing='*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}';
 await check('Wall title, labels and intro reflow with WCAG text spacing',async()=>{for(const width of [320,920,1280]){await page.setViewportSize({width,height:800});await load('');await page.addStyleTag({content:spacing});assert(await page.locator('.lbl').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth+1)));assert(await page.locator('.wall-text').evaluate(e=>{const r=e.getBoundingClientRect(),p=e.lastElementChild.getBoundingClientRect();return p.bottom<=r.bottom+1 && e.firstElementChild.getBoundingClientRect().top>=r.top-1}),`intro exceeds reserved space at ${width}px`)}});
 await check('No-WebGL skip link reaches visible fallback content',async()=>{await load('thrividd/?nowebgl');await page.locator('#fallback').waitFor();await page.keyboard.press('Tab');const target=await page.evaluate(()=>document.activeElement.hash);assert(target && await page.locator(target).isVisible());await page.keyboard.press('Enter');await page.keyboard.press('Tab');assert(await page.locator('#fbGroups').evaluate(el=>el.contains(document.activeElement)))});
 await check('WebGL: camera, search, machine, tour and return focus',async()=>{
   await page.setViewportSize({width:1180,height:800});await load('thrividd/?quality=low');await page.waitForFunction(()=>window.sagaReady,null,{timeout:45000});assert(!(await page.evaluate(()=>window.saga.fallback)),'No WebGL renderer in this browser');
   const axePath=createRequire(import.meta.url).resolve('axe-core/axe.min.js');await page.addScriptTag({path:axePath});
   const axeState=async name=>{const ids=await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));assert.deepEqual(ids,[],name+': '+JSON.stringify(ids))};
   await axeState('overview');const camera=()=>page.evaluate(()=>saga.camera.position.toArray());const before=await camera();await page.locator('[data-view="left"]').focus();await page.keyboard.press('Enter');await page.waitForFunction(p=>saga.camera.position.toArray().some((x,i)=>Math.abs(x-p[i])>.001),before);
   await page.locator('#bList').focus();await page.keyboard.press('Enter');await page.locator('#q').fill('-----');assert(await page.locator('#qEmpty').innerText());await page.locator('#q').fill('ShopBot');await axeState('search');await page.keyboard.press('Enter');await page.locator('#panel').waitFor();assert.match(await page.locator('#pTitle').innerText(),/ShopBot/);await axeState('machine');await page.keyboard.press('Escape');assert(await isFocused('#bList'));
   await page.locator('#bTour').focus();await page.keyboard.press('Enter');await page.locator('#tour').waitFor();await page.locator('#tPlay').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#tPlay').getAttribute('aria-pressed'),'false');await page.locator('#tNext').focus();await page.keyboard.press('Enter');assert.match(await page.locator('#tCount').innerText(),/^2 /);await axeState('tour');
   await page.setViewportSize({width:320,height:256});
   await page.locator('#tour').evaluate(e=>{e.scrollTop=0});
   assert(await page.locator('#tTitle').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0 && e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}),'At 400% the tour heading must remain reachable');
   await page.locator('#tClose').focus();
   assert(await page.locator('#tClose').evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}),'Focused close button must be visible above the navigation');await page.keyboard.press('Enter');assert(await isFocused('#bTour'),'Closing the tour must return focus to the tour button');
 });
} finally {await browser.close()}
if(failures.length) process.exitCode=1;
