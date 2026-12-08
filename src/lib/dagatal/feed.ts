import {
  addDays,
  dayOf,
  diffDays,
  dow,
  rawStarts,
  skippedForHoliday,
  type CalEvent,
  type Closure,
} from './calendar.ts';
const text = (s: string) =>
  s
    .replaceAll('\\', '\\\\')
    .replace(/\r\n|\n|\r/g, '\\n')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,');
const date = (d: string) => d.replaceAll('-', '');
const time = (d: string, t: string) => date(d) + 'T' + t.replace(':', '') + '00Z';
const weekdays = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const utf8 = new TextEncoder();
function fold(line: string) {
  let out = '',
    n = 0;
  for (const char of line) {
    const len = utf8.encode(char).length;
    if (n + len > 75) {
      out += '\r\n ';
      n = 1;
    }
    out += char;
    n += len;
  }
  return out;
}
/** Inclusive horizon for open series. Finite series retain their own inclusive until. */
export function calendarFeed(
  name: string,
  events: CalEvent[],
  closures: Closure[],
  horizon: string,
) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Fab Lab Saga//Dagatal//IS',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:' + text(name),
    'X-DAGATAL-HORIZON;VALUE=DATE:' + date(horizon),
  ];
  for (const e of events) {
    const r = e.repeat,
      end = r?.until || horizon;
    let first = e.start;
    if (r?.freq === 'weekday') while (dow(first) > 4) first = addDays(first, 1);
    if (r && first > end) continue;
    const startValue = (d: string) => (e.allDay ? date(d) : time(d, e.from));
    const param = e.allDay ? ';VALUE=DATE:' : ':';
    const last = addDays(first, diffDays(e.start, e.end));
    lines.push(
      'BEGIN:VEVENT',
      'UID:' + text(e.id) + '@fablabsaga.hi.is',
      'DTSTAMP:' +
        new Date(e.updatedAt ?? e.createdAt ?? 0)
          .toISOString()
          .replace(/[-:]/g, '')
          .replace(/\.\d{3}/, ''),
      'DTSTART' + param + startValue(first),
    );
    if (e.allDay) lines.push('DTEND' + param + date(addDays(last, 1)));
    else if (e.to) lines.push('DTEND:' + time(last, e.to));
    lines.push('SUMMARY:' + text(e.title));
    if (e.location) lines.push('LOCATION:' + text(e.location));
    if (e.notes) lines.push('DESCRIPTION:' + text(e.notes));
    if (r) {
      const freq = {
        day: 'DAILY',
        weekday: 'WEEKLY',
        week: 'WEEKLY',
        month: 'MONTHLY',
        monthNth: 'MONTHLY',
      }[r.freq];
      const rule = [
        `FREQ=${freq}`,
        `INTERVAL=${r.freq === 'weekday' ? 1 : r.interval}`,
        'WKST=MO',
        'UNTIL=' + startValue(end),
      ];
      if (r.freq === 'weekday') rule.push('BYDAY=MO,TU,WE,TH,FR');
      if (r.freq === 'monthNth') {
        const n = Math.ceil(dayOf(first) / 7);
        rule.push(`BYDAY=${n === 5 ? -1 : n}${weekdays[dow(first)]}`);
      }
      if (r.freq === 'month') rule.push('BYMONTHDAY=' + dayOf(first));
      lines.push('RRULE:' + rule.join(';'));
      const ex = new Set(e.exdates);
      if (r.skipHolidays)
        for (const d of rawStarts(e, e.start, end))
          if (skippedForHoliday(e, d, closures)) ex.add(d);
      if (ex.size) lines.push('EXDATE' + param + [...ex].sort().map(startValue).join(','));
    }
    lines.push('END:VEVENT');
  }
  return [...lines, 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
