// Server/build only. Public routes and feeds receive only the allowlisted projection.
import { buildDate, loadAll } from './data.mjs';
import { addDays, assertEvent, diffDays, feedSlug, publicOnly } from './calendar.ts';
import { shiftMonth } from './views.ts';
export function publicCalendar() {
  const all = loadAll(),
    { events, cats } = publicOnly(all.events, all.cats),
    now = buildDate(),
    year = Number(now.slice(0, 4));
  events.forEach(assertEvent);
  const first = [`${year}-01`, ...events.map((e) => e.start.slice(0, 7))].sort()[0];
  const last = [
    `${year + 1}-12`,
    ...events.map((e) =>
      (e.repeat?.until ? addDays(e.repeat.until, diffDays(e.start, e.end)) : e.end).slice(0, 7),
    ),
  ]
    .sort()
    .at(-1)!;
  const months: string[] = [];
  for (let k = first; k <= last; k = shiftMonth(k, 1)) months.push(k);
  const slugs = new Set(['fablab-saga']);
  for (const c of cats) {
    const slug = feedSlug(c.name);
    if (!slug || slugs.has(slug)) throw Error('Ógilt eða tvítekið áskriftarheiti.');
    slugs.add(slug);
  }
  return {
    events,
    cats,
    closures: all.closures,
    months,
    now,
    horizon: shiftMonth(last, 1) + '-01',
  };
}
export const monthPaths = () => publicCalendar().months.map((month) => ({ params: { month } }));
