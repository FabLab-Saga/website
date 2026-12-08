// Fab Lab Saga calendar: dates, Icelandic public holidays and recurrence.
// Ported from the shared Claude calendar artifact (2026-12-07) and made multi-year.
// Dates are 'YYYY-MM-DD' strings; Iceland keeps UTC all year, so no zone maths.

export type Repeat = {
  freq: 'day' | 'weekday' | 'week' | 'month' | 'monthNth';
  interval: number;
  until?: string;
  skipHolidays?: boolean;
};
export type CalEvent = {
  id: string; title: string; cat: string;
  start: string; end: string; allDay: boolean; from: string; to: string;
  createdAt?: number; updatedAt?: number;
  location: string; notes: string; repeat: Repeat | null; exdates: string[];
};
export type Category = { id: string; name: string; colour: string; shape: string; internal: boolean };
export type Occurrence = { ev: CalEvent; date: string; endDate: string };
export type Holiday = { name: string; halfDay: boolean };

const pad = (n: number) => String(n).padStart(2, '0');
export const ymd = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const iso = (dt: Date) => dt.toISOString().slice(0, 10);
export const addDays = (s: string, n: number) => { const d = parse(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
export const dow = (s: string) => (parse(s).getUTCDay() + 6) % 7; // 0 = Monday
export const diffDays = (a: string, b: string) => Math.round((+parse(b) - +parse(a)) / 864e5);
export const yearOf = (s: string) => Number(s.slice(0, 4));
export const monthOf = (s: string) => Number(s.slice(5, 7)) - 1;
export const dayOf = (s: string) => Number(s.slice(8, 10));
export const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
const validDate=(s:unknown):s is string=>typeof s==='string' && /^\d{4}-\d\d-\d\d$/.test(s) && +s.slice(0,4)>=1000 && Number.isFinite(+parse(s)) && iso(parse(s))===s;
const validTime=(s:unknown)=>typeof s==='string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s);
export function assertEvent(e:CalEvent){
  const r=e.repeat;
  if(![e.id,e.title,e.cat,e.from,e.to,e.location,e.notes].every(s=>typeof s==='string') || !/^[a-zA-Z0-9_-]+$/.test(e.id) || !validDate(e.start) || !validDate(e.end) || e.end<e.start || typeof e.allDay!=='boolean' || (!e.allDay&&(!validTime(e.from)||(e.to&&!validTime(e.to)))) || !Array.isArray(e.exdates) || !e.exdates.every(validDate) || (r&&(!['day','weekday','week','month','monthNth'].includes(r.freq)||!Number.isSafeInteger(r.interval)||r.interval<1||(r.until&&!validDate(r.until)))))throw Error('Ógild viðburðaskrá.');
}
export function isoWeek(s: string) {
  const d = parse(s); const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day + 3);
  const firstThu = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  return 1 + Math.round(((+d - +firstThu) / 864e5 - 3 + ((firstThu.getUTCDay() + 6) % 7)) / 7);
}

export const MONTHS = ['janúar', 'febrúar', 'mars', 'apríl', 'maí', 'júní', 'júlí', 'ágúst', 'september', 'október', 'nóvember', 'desember'];
export const DOW_SHORT = ['mán', 'þri', 'mið', 'fim', 'fös', 'lau', 'sun'];
export const DOW_LONG = ['mánudagur', 'þriðjudagur', 'miðvikudagur', 'fimmtudagur', 'föstudagur', 'laugardagur', 'sunnudagur'];

function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return ymd(y, month - 1, day);
}

const holidayCache = new Map<number, Map<string, Holiday>>();
export function icelandicHolidays(y: number): Map<string, Holiday> {
  const hit = holidayCache.get(y); if (hit) return hit;
  const e = easter(y);
  let summer = ymd(y, 3, 19); while (dow(summer) !== 3) summer = addDays(summer, 1);
  let commerce = ymd(y, 7, 1); while (dow(commerce) !== 0) commerce = addDays(commerce, 1);
  const list: [string, string, boolean?][] = [
    [ymd(y, 0, 1), 'Nýársdagur'], [addDays(e, -3), 'Skírdagur'], [addDays(e, -2), 'Föstudagurinn langi'],
    [e, 'Páskadagur'], [addDays(e, 1), 'Annar í páskum'], [summer, 'Sumardagurinn fyrsti'], [ymd(y, 4, 1), 'Verkalýðsdagurinn'],
    [addDays(e, 39), 'Uppstigningardagur'], [addDays(e, 49), 'Hvítasunnudagur'], [addDays(e, 50), 'Annar í hvítasunnu'],
    [ymd(y, 5, 17), 'Þjóðhátíðardagurinn'], [commerce, 'Frídagur verslunarmanna'],
    [ymd(y, 11, 24), 'Aðfangadagur', true], [ymd(y, 11, 25), 'Jóladagur'], [ymd(y, 11, 26), 'Annar í jólum'],
    [ymd(y, 11, 31), 'Gamlársdagur', true],
  ];
  const map = new Map(list.map(([d, name, half]) => [d, { name, halfDay: !!half }]));
  holidayCache.set(y, map);
  return map;
}
export const holidayOn = (d: string) => icelandicHolidays(yearOf(d)).get(d);

// A repeating occurrence is dropped on any public holiday, including the whole of
// Aðfangadagur and Gamlársdagur (Magnús 2026-12-08: "We will not open for Aðfangadagur and Gamlársdagur").
export type Closure = { start: string; end: string; reason?: string };
export const closureOn = (closures: Closure[], d: string) => closures.find((c) => c.start <= d && d <= c.end);
// Closures (closures.json) are a property of the day, like holidays: they drop repeating
// occurrences that skip holidays; one-off events stay.
export function skippedForHoliday(ev: CalEvent, d: string, closures: Closure[] = []) {
  return !!ev.repeat?.skipHolidays && (!!holidayOn(d) || !!closureOn(closures, d));
}

function nthOf(s: string) { const n = Math.ceil(dayOf(s) / 7); return n === 5 ? -1 : n; }
function nthWeekday(y: number, m: number, wd: number, n: number) {
  if (n === -1) { const last = daysIn(y, m); return ymd(y, m, last - ((dow(ymd(y, m, last)) - wd + 7) % 7)); }
  const d = 1 + ((wd - dow(ymd(y, m, 1)) + 7) % 7) + 7 * (n - 1);
  return d <= daysIn(y, m) ? ymd(y, m, d) : null;
}

// Start dates of an event's occurrences within [from, to], before holiday skipping.
export function rawStarts(ev: CalEvent, from: string, to: string): string[] {
  const r = ev.repeat;
  if (!r) return ev.start <= to && ev.end >= from ? [ev.start] : [];
  if (!Number.isSafeInteger(r.interval) || r.interval < 1) throw new Error('Ógilt bil milli endurtekninga.');
  const until = r.until && r.until < to ? r.until : to;
  const ex = new Set(ev.exdates), out: string[] = [];
  const span = diffDays(ev.start, ev.end);
  const push = (d: string | null) => { if (d && d >= ev.start && d <= until && addDays(d, span) >= from && !ex.has(d)) out.push(d); };
  const step = (n: number) => { for (let d = ev.start; d <= until; d = addDays(d, n)) push(d); };
  if (r.freq === 'day') step(r.interval);
  else if (r.freq === 'week') step(7 * r.interval);
  else if (r.freq === 'weekday') { for (let d = ev.start; d <= until; d = addDays(d, 1)) if (dow(d) < 5) push(d); }
  else {
    const day = dayOf(ev.start), wd = dow(ev.start), n = nthOf(ev.start);
    for (let k = 0; ; k += r.interval) {
      const t = monthOf(ev.start) + k, y = yearOf(ev.start) + Math.floor(t / 12), m = t % 12;
      if (ymd(y, m, 1) > until) break;
      if (r.freq === 'month') push(day <= daysIn(y, m) ? ymd(y, m, day) : null);
      else push(nthWeekday(y, m, wd, n));
    }
  }
  return out;
}

export function occurrences(events: CalEvent[], from: string, to: string, closures: Closure[] = []): Occurrence[] {
  const out: Occurrence[] = [];
  for (const ev of events) {
    const span = diffDays(ev.start, ev.end);
    for (const d of rawStarts(ev, from, to)) if (!skippedForHoliday(ev, d, closures)) out.push({ ev, date: d, endDate: addDays(d, span) });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date) || (a.ev.allDay === b.ev.allDay ? a.ev.from.localeCompare(b.ev.from) : a.ev.allDay ? -1 : 1));
}

// Public output fails closed: an event is public only if its category is known and not internal.
export function publicOnly(events: CalEvent[], cats: Category[]) {
  const ids = new Set<string>(), ambiguous = new Set<string>();
  for (const c of cats) { if (ids.has(c.id)) ambiguous.add(c.id); ids.add(c.id); }
  const pub = new Set(cats.filter((c) => c.id && c.internal === false && !ambiguous.has(c.id)).map((c) => c.id));
  return { events: events.filter((e) => pub.has(e.cat)), cats: cats.filter((c) => pub.has(c.id)) };
}

const FOLD: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ý: 'y', ð: 'd', þ: 'th', æ: 'ae', ö: 'o' };
export const feedSlug = (name: string) => name.toLowerCase().replace(/[áéíóúýðþæö]/g, (c) => FOLD[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function repeatLabel(ev: CalEvent) {
  const r = ev.repeat; if (!r) return '';
  const n = r.interval;
  if (r.freq === 'day') return n === 1 ? 'daglega' : `á ${n} daga fresti`;
  if (r.freq === 'weekday') return 'alla virka daga';
  if (r.freq === 'week') return ({ 1: `alla ${DOW_LONG[dow(ev.start)].replace(/ur$/, 'a')}`, 2: 'aðra hverja viku' } as Record<number, string>)[n] || `á ${n} vikna fresti`;
  if (r.freq === 'month') return n === 1 ? 'mánaðarlega' : `á ${n} mánaða fresti`;
  const ordinal = ({ 1:'fyrsta', 2:'annan', 3:'þriðja', 4:'fjórða', '-1':'síðasta' } as Record<number,string>)[nthOf(ev.start)];
  return `${ordinal} ${DOW_LONG[dow(ev.start)].replace(/ur$/, '')} · ${n === 1 ? 'mánaðarlega' : `á ${n} mánaða fresti`}`;
}
