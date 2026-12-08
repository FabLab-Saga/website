import {
  addDays,
  closureOn,
  daysIn,
  dayOf,
  dow,
  DOW_LONG,
  DOW_SHORT,
  holidayOn,
  isoWeek,
  MONTHS,
  occurrences,
  ymd,
  yearOf,
  monthOf,
  type Category,
  type CalEvent,
  type Closure,
  type Occurrence,
} from './calendar.ts';

export const h = (v: unknown) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
export const colours: Record<string, string> = {
  blue: 'Blár',
  green: 'Grænn',
  pink: 'Bleikur',
  orange: 'Appelsínugulur',
  yellow: 'Gulur',
  red: 'Rauður',
  ink: 'Svartur',
};
export const shapes: Record<string, string> = {
  sq: 'Ferningur',
  circle: 'Hringur',
  half: 'Hálfhringur niður',
  'half-up': 'Hálfhringur upp',
  arch: 'Bogi',
  'r-tl': 'Bogið efra vinstra horn',
  'r-tr': 'Bogið efra hægra horn',
  'r-bl': 'Bogið neðra vinstra horn',
  'r-br': 'Bogið neðra hægra horn',
};
export const marker = (c: Category) =>
  `<span class="mk ${Object.hasOwn(shapes, c.shape) ? h(c.shape) : 'sq'} c-${Object.hasOwn(colours, c.colour) ? h(c.colour) : 'ink'}${c.internal ? ' hollow' : ''}" aria-hidden="true"></span>`;
export const today = () => new Date().toISOString().slice(0, 10);
export const shortDate = (d: string) => `${dayOf(d)}. ${MONTHS[monthOf(d)]}`;
export const fullDate = (d: string) => `${shortDate(d)} ${yearOf(d)}`;
export const period = (a: string, b: string) =>
  a === b
    ? fullDate(a)
    : `${a.slice(0, 7) === b.slice(0, 7) ? dayOf(a) + '.' : fullDate(a)}–${fullDate(b)}`;
export const monthTitle = (key: string) =>
  `${MONTHS[monthOf(key)][0].toUpperCase() + MONTHS[monthOf(key)].slice(1)} ${yearOf(key)}`;
export const shiftMonth = (key: string, delta: number) =>
  new Date(Date.UTC(yearOf(key), monthOf(key) + delta, 1)).toISOString().slice(0, 7);
export const expiry = (e: CalEvent, now = today()) =>
  e.repeat?.until && e.repeat.until >= now && e.repeat.until <= addDays(now, 42);
const unknown: Category = {
  id: '',
  name: 'Óþekktur flokkur',
  shape: 'sq',
  colour: 'ink',
  internal: true,
};
type View = {
  key: string;
  events: CalEvent[];
  cats: Category[];
  closures: Closure[];
  now: string;
  editor?: boolean;
  agendaURL?: string;
  monthURL?: string;
};
export function monthData(v: View) {
  const first = v.key + '-01',
    last = ymd(yearOf(first), monthOf(first), daysIn(yearOf(first), monthOf(first)));
  const begin = addDays(first, -dow(first)),
    end = addDays(last, 6 - dow(last));
  const occ = occurrences(v.events, first, last, v.closures);
  const days = new Map<string, Occurrence[]>();
  for (const o of occ)
    for (let d = o.date < first ? first : o.date; d <= o.endDate && d <= last; d = addDays(d, 1)) {
      if (!days.has(d)) days.set(d, []);
      days.get(d)!.push(o);
    }
  const cats = new Map(v.cats.map((c) => [c.id, c]));
  const note = (d: string) =>
    [
      holidayOn(d)?.name,
      closureOn(v.closures, d)?.reason || (closureOn(v.closures, d) ? 'Lokað' : ''),
    ]
      .filter(Boolean)
      .join(' · ');
  return {
    first,
    last,
    begin,
    end,
    occ,
    days,
    cat: (o: Occurrence) => cats.get(o.ev.cat) ?? unknown,
    note,
  };
}
const eventKey = (o: Occurrence) => `e-${encodeURIComponent(o.ev.id)}-${o.date}`;
function eventLink(v: View, o: Occurrence, c: Category, body: string, cls: string, href: string) {
  const visible = cls === 'ev' && !o.ev.allDay ? `${o.ev.from}–${o.ev.to} ${o.ev.title}` : o.ev.title;
  const label = h(
    [
      visible,
      period(o.date, o.endDate),
      o.ev.allDay ? 'Allan daginn' : `${o.ev.from}–${o.ev.to}`,
      c.name,
      c.internal ? 'innra' : '',
    ]
      .filter(Boolean)
      .join(' · '),
  );
  return v.editor
    ? `<button type="button" class="${cls}" data-event="${h(o.ev.id)}" data-original="${o.date}" aria-label="${label}">${body}</button>`
    : `<a class="${cls}" aria-label="${label}" href="${h(href)}">${body}</a>`;
}
export function monthGrid(v: View, m = monthData(v)) {
  let rows = '';
  for (let w = m.begin; w <= m.end; w = addDays(w, 7)) {
    const dates = Array.from({ length: 7 }, (_, i) => addDays(w, i));
    const active = (d: string) => d >= m.first && d <= m.last;
    const lists = dates.map((d) => m.days.get(d) ?? []);
    const spans = lists.map((list) =>
      list.filter((o) => o.date !== o.endDate).slice(0, v.editor ? undefined : 2),
    );
    // Lay a continuous segment in one table cell, not seven repeated event buttons.
    const lanes: { o: Occurrence; start: number; stop: number }[][] = [];
    for (let i = 0; i < 7; i++)
      for (const o of spans[i]) {
        if (i && spans[i - 1].includes(o)) continue;
        let stop = i;
        while (stop < 6 && spans[stop + 1].includes(o)) stop++;
        let lane = lanes.find((row) => row.at(-1)!.stop < i);
        if (!lane) {
          lane = [];
          lanes.push(lane);
        }
        lane.push({ o, start: i, stop });
      }
    rows += `<tbody class="week"><tr class="date-row"><th scope="rowgroup" class="wk" rowspan="${lanes.length + 2}">${isoWeek(w)}</th>`;
    for (const d of dates) {
      const num = dayOf(d),
        valid = active(d),
        date =
          v.editor && valid
            ? `<button class="date-action" data-new="${d}" aria-label="Nýr viðburður · ${fullDate(d)}">${num}</button>`
            : `<span class="dn">${num}</span>`;
      rows += `<td class="day ${valid ? (dow(d) > 4 ? 'wkend' : '') : 'out'}" ${valid ? `data-day="${d}"` : ''}><span class="day-num" ${d === v.now ? 'aria-current="date"' : ''}>${date}</span></td>`;
    }
    rows += '</tr>';
    for (const lane of lanes) {
      rows += '<tr class="span-row">';
      for (let i = 0; i < 7; i++) {
        const seg = lane.find((s) => s.start === i);
        if (!seg) {
          rows += `<td class="day ${active(dates[i]) ? '' : 'out'}" ${active(dates[i]) ? `data-day="${dates[i]}"` : ''}></td>`;
          continue;
        }
        const { o, start, stop } = seg,
          c = m.cat(o);
        const count = stop - start + 1,
          cont = o.date < dates[start];
        const body = `${marker(c)}<span class="t">${cont ? '<span aria-hidden="true">↳ </span>' : ''}${h(o.ev.title)}</span>${o.endDate > dates[stop] ? '<span aria-hidden="true">→</span>' : ''}`;
        rows += `<td colspan="${count}" class="span-cell" data-span-start="${dates[start]}" data-days="${count}">${eventLink(v, o, c, body, 'ev multi', (v.agendaURL ?? '') + '#' + eventKey(o))}</td>`;
        i = stop;
      }
      rows += '</tr>';
    }
    rows += '<tr class="items-row">';
    for (let i = 0; i < 7; i++) {
      const d = dates[i];
      if (!active(d)) {
        rows += '<td class="day out"></td>';
        continue;
      }
      const list = lists[i],
        note = m.note(d),
        singles = list
          .filter((o) => o.date === o.endDate)
          .slice(0, v.editor ? undefined : 2 - spans[i].length);
      rows += `<td id="cell-${d}" class="day${i > 4 ? ' wkend' : ''}${note ? ' hol' : ''}" data-day="${d}">${note ? `<span class="holname">${h(note)}</span>` : ''}<ul class="evs">`;
      for (const o of singles) {
        const c = m.cat(o),
          body = `<span class="ev-clock">${marker(c)}${!o.ev.allDay ? ` <time>${h(o.ev.from)}<span class="ev-end">–${h(o.ev.to)}</span></time>` : ''}</span> <span class="t">${h(o.ev.title)}</span>`;
        rows += `<li>${eventLink(v, o, c, body, 'ev', (v.agendaURL ?? '') + '#' + eventKey(o))}</li>`;
      }
      rows += '</ul>';
      const hidden = list.length - singles.length - spans[i].length;
      if (hidden > 0)
        rows += `<a class="overflow" href="${h(v.agendaURL)}#d-${d}">+${hidden} til viðbótar</a>`;
      rows += '</td>';
    }
    rows += '</tr></tbody>';
  }
  return `<table class="grid" aria-label="${monthTitle(v.key)}"><thead><tr><th scope="col" class="wk"><abbr title="Vika">V</abbr></th>${DOW_SHORT.map((d, i) => `<th scope="col"><abbr title="${DOW_LONG[i]}">${d}</abbr></th>`).join('')}</tr></thead>${rows}</table>`;
}
export function agenda(v: View, m = monthData(v)) {
  let html = '';
  for (let d = m.first; d <= m.last; d = addDays(d, 1)) {
    const list = m.days.get(d) ?? [],
      note = m.note(d);
    const rows = list.filter((o) => o.date === d || d === m.first),
      ongoing = list.filter((o) => !rows.includes(o));
    if (!rows.length && !note && list.length <= 2) continue;
    html += `<li class="a-day${note ? ' hol' : ''}" id="d-${d}" tabindex="-1"><h3 ${d === v.now ? 'aria-current="date"' : ''}><span class="a-dow">${DOW_SHORT[dow(d)]}</span> ${shortDate(d)}</h3>${note ? `<p class="holname">${h(note)}</p>` : ''}<ul>`;
    for (const o of rows) {
      const e = o.ev,
        c = m.cat(o),
        range = o.endDate !== o.date;
      const same = e.title === c.name;
      const body = `<strong>${h(e.title)}</strong>${same ? ' ' + marker(c) : ''}`;
      html += `<li class="a-ev" id="${h(eventKey(o))}" tabindex="-1" data-occurrence="${h(e.id)}" data-start="${o.date}" data-end="${o.endDate}"><span class="a-time">${e.allDay ? (range ? `${shortDate(o.date)}–${shortDate(o.endDate)}` : 'Allan daginn') : `${h(e.from)}<span class="a-end">–${h(e.to)}</span>`}</span><div>${v.editor ? eventLink(v, o, c, body, 'ag-edit', '') : body}${same && !c.internal ? '' : `<div class="a-cat">${same ? '' : marker(c) + h(c.name)}${c.internal ? ' · innra' : ''}</div>`}${!e.allDay && range ? `<small>${period(o.date, o.endDate)}</small>` : ''}${e.location ? `<div>${h(e.location)}</div>` : ''}${e.notes ? `<p>${h(e.notes)}</p>` : ''}</div></li>`;
    }
    if (list.length > 2)
      for (const o of ongoing)
        html += `<li><a href="#${h(eventKey(o))}">↳ ${h(o.ev.title)} · ${period(o.date, o.endDate)}</a></li>`;
    html += '</ul>';
    if (!v.editor && list.length > 2)
      html += `<a class="back-grid" href="${h(v.monthURL)}#cell-${d}">Aftur í mánaðarsýn</a>`;
    html += '</li>';
  }
  return html
    ? `${m.occ.length ? '' : '<p class="empty">Engir viðburðir</p>'}<ol class="agenda">${html}</ol>`
    : '<p class="empty">Engir viðburðir</p>';
}
