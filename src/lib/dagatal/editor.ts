import {
  addDays,
  diffDays,
  daysIn,
  dow,
  DOW_SHORT,
  repeatLabel,
  MONTHS,
  occurrences,
  yearOf,
  ymd,
  type Category,
  type CalEvent,
} from './calendar.ts';
import { occurrenceDraft, type Change } from './edits.ts';
import { signIn } from './auth.ts';
import { github, Conflict, type Repository, type Snapshot } from './repository.ts';
import { openEvent, newDraft, btn } from './drawer.ts';
import { manageCategories } from './categories.ts';
import {
  agenda,
  monthGrid,
  expiry,
  fullDate,
  h,
  marker,
  monthTitle,
  shiftMonth,
  today,
} from './views.ts';

function csv(events: CalEvent[], cats: Category[]) {
  const rows = [
    [
      'Titill',
      'Upphafsdagur',
      'Lokadagur',
      'Allan daginn',
      'Frá',
      'Til',
      'Flokkur',
      'Staðsetning',
      'Athugasemdir',
      'Endurtekning',
    ],
    ...events.map((e) => [
      e.title,
      e.start,
      e.end,
      e.allDay ? 'já' : 'nei',
      e.from,
      e.to,
      cats.find((c) => c.id === e.cat)?.name ?? '',
      e.location,
      e.notes,
      e.repeat ? repeatLabel(e) + (e.repeat.until ? ' · til ' + fullDate(e.repeat.until) : '') : '',
    ]),
  ];
  const cell = (s: string) =>
    '"' + (/^[\s]*[=+@-]/.test(s) ? "'" : '') + s.replaceAll('"', '""') + '"';
  const link = document.createElement('a'),
    url = URL.createObjectURL(
      new Blob(['\uFEFF' + rows.map((row) => row.map(cell).join(',')).join('\r\n')], {
        type: 'text/csv;charset=utf-8',
      }),
    );
  link.href = url;
  link.download = 'dagatal.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function mountEditor(root: HTMLElement) {
  root.dataset.ready = '1';
  const life = new AbortController(),
    signal = life.signal;
  const q = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const login = q<HTMLButtonElement>('[data-login]'),
    logout = q<HTMLButtonElement>('[data-logout]'),
    work = q('[data-work]');
  const status = (text: string) => (q('[data-status]').textContent = text);
  let repo: Repository | null = null,
    snap: Snapshot | null = null,
    key = today().slice(0, 7),
    view = matchMedia('(width < 700px)').matches ? 'agenda' : 'month',
    query = '',
    excluded = new Set<string>(),
    focusDay = '',
    version = 0,
    writing = false;
  let open: { isDirty: () => boolean } | null = null,
    restore = '[data-add]';
  const visible = () =>
    [...(snap?.events.values() ?? [])]
      .map((f) => f.value)
      .filter(
        (e) =>
          !excluded.has(e.cat) &&
          [e.title, e.location, e.notes]
            .join(' ')
            .toLocaleLowerCase('is')
            .includes(query.toLocaleLowerCase('is')),
      );
  function signOut() {
    version++;
    repo = snap = null;
    work.replaceChildren();
    work.hidden = logout.hidden = true;
    login.hidden = false;
    login.disabled = false;
    excluded.clear();
    query = '';
    status('');
  }
  function toolbar() {
    work.innerHTML = `<div class="ed-actions"><button data-add class="btn primary">+ Nýr viðburður</button><label class="ed-search">Leita<input type="search" data-search></label><details data-filters><summary class="btn">Flokkar</summary><div class="pop"><div data-list></div>${btn('Sýna alla', 'reset')} ${btn('Breyta flokkum', 'manage')}</div></details><details data-tools><summary class="btn">Meira</summary><div class="pop">${btn('Flytja út CSV', 'csv')}<p>CSV tekur mið af leit og völdum flokkum.</p><p>1 Ár · 2 Mánuður · 3 Dagskrá<br>N Nýr viðburður · / Leita<br>← Fyrra tímabil · → Næsta tímabil</p></div></details></div><div class="ed-main"><div class="cal-bar"><h2 class="cal-title" tabindex="-1"></h2><div class="cal-nav"><button class="btn" data-step="-1" aria-label="Fyrra tímabil">←</button><button class="btn" data-step="1" aria-label="Næsta tímabil">→</button>${btn('Í dag', 'today')}</div><div class="cal-views" role="group" aria-label="Sýn">${['Ár', 'Mánuður', 'Dagskrá'].map((l, i) => `<button class="btn" data-view="${['year', 'month', 'agenda'][i]}">${l}</button>`).join('')}</div></div><div data-calendar></div><div data-expiries></div></div>`;
  }
  function render() {
    if (!snap || !work.isConnected) return;
    const cats = snap.cats.value,
      events = visible(),
      now = today();
    const opts = { key, events, cats, closures: snap.closures, now, editor: true };
    q('[data-filters] summary').textContent =
      'Flokkar' +
      (excluded.size ? ` · ${cats.filter((c) => !excluded.has(c.id)).length}/${cats.length}` : '');
    q('[data-list]').innerHTML = cats
      .map(
        (c) =>
          `<label class="check"><input type="checkbox" data-filter="${h(c.id)}" ${excluded.has(c.id) ? '' : 'checked'}>${marker(c)} ${h(c.name)}${c.internal ? ' · innra' : ''}</label>`,
      )
      .join('');
    q('.cal-title').textContent = view === 'year' ? String(yearOf(key)) : monthTitle(key);
    work
      .querySelectorAll<HTMLElement>('[data-view]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    q('[data-calendar]').innerHTML =
      view === 'agenda' ? agenda(opts) : view === 'month' ? monthGrid(opts) : yearGrid(events);
    const exp = events.filter((e) => expiry(e, now));
    q('[data-expiries]').innerHTML = exp.length
      ? `<details class="expiry-list"><summary>Raðir sem ljúka innan sex vikna · ${exp.length}</summary>${exp.map((e) => `<button class="ag-edit" data-event="${h(e.id)}" data-original="${h(e.start)}">${h(e.title)} · ${fullDate(e.repeat!.until!)}</button>`).join('')}</details>`
      : '';
  }
  function yearGrid(events: CalEvent[]) {
    const year = yearOf(key);
    const occ = occurrences(events, `${year}-01-01`, `${year}-12-31`, snap!.closures);
    const occupied = new Set<string>();
    for (const o of occ) for (let d = o.date; d <= o.endDate; d = addDays(d, 1)) occupied.add(d);
    return `<div class="year-grid">${MONTHS.map((m, i) => {
      const first = ymd(year, i, 1);
      return `<section><h3><button data-month="${first.slice(0, 7)}">${m}</button></h3><div class="mini-days">${DOW_SHORT.map((d) => `<small>${d[0]}</small>`).join('')}${'<span></span>'.repeat(dow(first))}${Array.from(
        { length: daysIn(year, i) },
        (_, j) => {
          const d = ymd(year, i, j + 1);
          return `<button data-pick="${d}" class="${occupied.has(d) ? 'occupied' : ''}" aria-label="${fullDate(d)}${occupied.has(d) ? ' · viðburðir' : ''}">${j + 1}</button>`;
        },
      ).join('')}</div></section>`;
    }).join('')}</div>`;
  }
  async function refresh() {
    const current = repo,
      n = ++version;
    if (!current) return;
    const next = await current.load(snap ?? undefined);
    if (n !== version || current !== repo) return;
    snap = next;
    render();
  }
  async function save(changes: Change[], message: string) {
    if (!repo || writing) throw Error('Vistun stendur yfir.');
    writing = true;
    version++;
    try {
      await repo.save(changes, message);
    } catch (e) {
      if (e instanceof Conflict) {
        try {
          await refresh();
        } catch {
          throw Error('Árekstur. Ekki tókst að sækja nýjustu útgáfu.');
        }
      }
      throw e;
    } finally {
      writing = false;
    }
    try {
      await refresh();
      status('Vistað í GitHub. Vefurinn uppfærist eftir næstu birtingu.');
    } catch {
      status('Vistað í GitHub. Ekki tókst að sækja uppfært dagatal.');
    }
  }
  const after = () => {
    open = null;
    render();
    (root.querySelector<HTMLElement>(restore) || q<HTMLElement>('[data-add]')).focus({
      preventScroll: true,
    });
  };
  function launch(id?: string, original?: string, start?: string, end?: string) {
    if (open || !snap) return;
    status('');
    work.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
    const entry = id ? snap.events.get(id) : undefined;
    if (id && !entry) return;
    const date =
      start ??
      (focusDay.startsWith(key) ? focusDay : today().startsWith(key) ? today() : key + '-01');
    const selected = snap.cats.value.filter((c) => !excluded.has(c.id));
    const draft = entry
      ? occurrenceDraft(entry.value, original ?? entry.value.start)
      : newDraft(date, end ?? date, selected.length === 1 ? selected[0].id : '');
    const moving = !!(entry && start && original !== start);
    if (moving) {
      draft.end = addDays(date, diffDays(draft.start, draft.end));
      draft.start = date;
    }
    restore = id
      ? `[data-event="${CSS.escape(id)}"][data-original="${CSS.escape(original ?? '')}"]`
      : focusDay
        ? `[data-new="${CSS.escape(focusDay)}"]`
        : '[data-add]';
    if (id) root.querySelector(restore)?.classList.add('selected-event');
    open = openEvent(
      { root, cats: snap.cats.value, save, latest: (id) => snap?.events.get(id), onClose: after },
      entry,
      original ?? date,
      draft,
      moving,
    );
  }
  login.onclick = async () => {
    login.disabled = true;
    status('Skrái inn…');
    try {
      const token = await signIn(signal);
      if (signal.aborted) return;
      repo = github(token);
      toolbar();
      await refresh();
      if (!snap) return;
      login.hidden = true;
      work.hidden = logout.hidden = false;
      status('');
      q('[data-add]').focus();
    } catch (e) {
      signOut();
      status(e instanceof Error ? e.message : 'Innskráning tókst ekki.');
    }
  };
  logout.onclick = () => {
    if (!open) {
      signOut();
      login.focus();
    }
  };
  window.addEventListener(
    'focus',
    () => {
      if (repo && !writing && !work.hidden)
        void refresh().catch(() => status('Ekki tókst að uppfæra dagatalið.'));
    },
    { signal },
  );
  window.addEventListener(
    'beforeunload',
    (e) => {
      if (open?.isDirty()) {
        e.preventDefault();
      }
    },
    { signal },
  );
  document.addEventListener(
    'astro:before-swap',
    () => {
      life.abort();
      signOut();
    },
    { once: true, signal },
  );
  work.addEventListener('focusin', (e) => {
    const d = (e.target as HTMLElement).closest<HTMLElement>('[data-day]')?.dataset.day;
    if (d) focusDay = d;
  });
  work.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.matches('[data-search]')) {
      query = el.value;
      render();
    } else if (el.dataset.filter) {
      const id = el.dataset.filter;
      if (el.checked) excluded.delete(id);
      else excluded.add(id);
      render();
      root.querySelector<HTMLElement>(`[data-filter="${CSS.escape(id)}"]`)?.focus();
    }
  });
  const navigate = (step: number) => {
    key = shiftMonth(key, (view === 'year' ? 12 : 1) * step);
    render();
  };
  let suppressClick = false;
  work.addEventListener('click', (e) => {
    if (suppressClick) {
      e.preventDefault();
      return;
    }
    if (open || !snap) return;
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    const { event, original, step, view: v, action, month, pick } = b.dataset;
    if (event) return launch(event, original);
    if (b.hasAttribute('data-add') || b.dataset.new)
      return launch(undefined, undefined, b.dataset.new);
    if (step) return navigate(+step);
    if (v) view = v;
    if (month || pick) {
      key = (month || pick!).slice(0, 7);
      view = pick && occurrences(visible(), pick, pick, snap.closures).length ? 'agenda' : 'month';
      if (pick) focusDay = pick;
    }
    if (action === 'today') key = today().slice(0, 7);
    if (action === 'reset') excluded.clear();
    if (action === 'csv') {
      csv(visible(), snap.cats.value);
    }
    if (action === 'manage') {
      status('');
      q<HTMLDetailsElement>('[data-filters]').open = false;
      restore = '[data-filters] summary';
      open = manageCategories(root, snap, save, after);
      return;
    }
    render();
    if (pick) {
      const day = work.querySelector<HTMLElement>(`#d-${pick},[data-new="${pick}"]`);
      const ongoing = Array.from(work.querySelectorAll<HTMLElement>('[data-occurrence]')).find(
        (el) => el.dataset.start! <= pick && el.dataset.end! >= pick,
      );
      (day ?? ongoing)?.focus();
    }
  });
  // Track a genuine sweep, leaving native click/Enter activation and touch scrolling intact.
  let drag: { day: string; last: string; id?: string; original?: string; pointer: number } | null =
    null;
  const pointerDay = (el: HTMLElement | null, x: number) => {
    const span = el?.closest<HTMLElement>('[data-span-start]');
    if (span) {
      const box = span.getBoundingClientRect(),
        n = Number(span.dataset.days);
      return addDays(
        span.dataset.spanStart!,
        Math.min(n - 1, Math.max(0, Math.floor(((x - box.left) / box.width) * n))),
      );
    }
    return el?.closest<HTMLElement>('[data-day]')?.dataset.day;
  };
  const clear = () => {
    work.querySelectorAll('.drag-target').forEach((e) => e.classList.remove('drag-target'));
    drag = null;
  };
  work.addEventListener('pointerdown', (e) => {
    if (open || e.button !== 0 || !e.isPrimary) return;
    const t = e.target as HTMLElement,
      day = pointerDay(t, e.clientX);
    if (!day) return;
    const b = t.closest<HTMLElement>('[data-event]');
    drag = {
      day,
      last: day,
      id: b?.dataset.event,
      original: b?.dataset.original,
      pointer: e.pointerId,
    };
  });
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!drag || e.pointerId !== drag.pointer) return;
      const d = pointerDay(
        document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null,
        e.clientX,
      );
      if (!d || d === drag.last) return;
      drag.last = d;
      for (const cell of work.querySelectorAll<HTMLElement>('[data-day]')) {
        const day = cell.dataset.day!;
        cell.classList.toggle(
          'drag-target',
          drag.id
            ? day === d
            : day >= (d < drag.day ? d : drag.day) && day <= (d > drag.day ? d : drag.day),
        );
      }
    },
    { signal },
  );
  window.addEventListener(
    'pointerup',
    (e) => {
      if (!drag || drag.pointer !== e.pointerId) return;
      const a = drag,
        d = pointerDay(
          document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null,
          e.clientX,
        );
      clear();
      if (!d || d === a.day) return;
      suppressClick = true;
      setTimeout(() => {
        suppressClick = false;
      }, 0);
      if (a.id) launch(a.id, a.original, addDays(a.original!, diffDays(a.day, d)));
      else launch(undefined, undefined, d < a.day ? d : a.day, d > a.day ? d : a.day);
    },
    { signal },
  );
  window.addEventListener('pointercancel', clear, { signal });
  window.addEventListener('blur', clear, { signal });
  root.addEventListener('keydown', (e) => {
    if (
      !snap ||
      open ||
      e.isComposing ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.shiftKey ||
      (e.target as HTMLElement).closest(
        'input,select,textarea,[contenteditable=true],details[open]',
      )
    )
      return;
    const k = e.key.toLowerCase();
    if (!['1', '2', '3', 'n', '/', 'arrowleft', 'arrowright'].includes(k)) return;
    e.preventDefault();
    if (k === 'n') return launch();
    if (k === '/') return q('[data-search]').focus();
    if (k.startsWith('arrow')) navigate(k === 'arrowleft' ? -1 : 1);
    else {
      view = ['year', 'month', 'agenda'][Number(k) - 1];
      render();
    }
    q('.cal-title').focus();
  });
}
