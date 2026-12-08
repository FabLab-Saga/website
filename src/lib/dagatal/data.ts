// Build-time loader for the private FabLab-Saga/dagatal-data checkout.
// CI checks it out into .dagatal-data/ (git-ignored); DAGATAL_DATA overrides the path.
import fs from 'node:fs';
import path from 'node:path';
import type { CalEvent, Category } from './calendar';

const dir = path.resolve(process.env.DAGATAL_DATA || '.dagatal-data');

export function loadAll(): { events: CalEvent[]; cats: Category[] } {
  const cats: Category[] = JSON.parse(fs.readFileSync(path.join(dir, 'categories.json'), 'utf8'));
  const evDir = path.join(dir, 'events');
  const events: CalEvent[] = fs.readdirSync(evDir).filter((f) => f.endsWith('.json')).sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(evDir, f), 'utf8')));
  return { events, cats };
}
