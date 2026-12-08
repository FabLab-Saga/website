// Build-time loader for the private FabLab-Saga/dagatal-data checkout.
// CI checks it out into .dagatal-data/ (git-ignored); DAGATAL_DATA overrides the path.
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(process.env.DAGATAL_DATA || '.dagatal-data');
export const buildDate = () => process.env.DAGATAL_TODAY || new Date().toISOString().slice(0, 10);
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));

/** @returns {{ events: import('./calendar').CalEvent[], cats: import('./calendar').Category[], closures: import('./calendar').Closure[] }} */
export function loadAll() {
  const events = fs.readdirSync(path.join(dir, 'events')).filter((f) => f.endsWith('.json')).sort().map((f) => read(`events/${f}`));
  const closures = fs.existsSync(path.join(dir, 'closures.json')) ? read('closures.json') : [];
  return { events, cats: read('categories.json'), closures };
}
