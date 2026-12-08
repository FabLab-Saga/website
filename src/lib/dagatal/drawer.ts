import {
  addDays,
  diffDays,
  repeatLabel,
  type CalEvent,
  type Category,
  type Repeat,
} from './calendar.ts';
import { editFiles, occurrenceDraft, type Change } from './edits.ts';
import { Conflict, type File } from './repository.ts';
import { expiry, fullDate, h, marker, period, today } from './views.ts';

export const btn = (label: string, action: string, cls = '') =>
  `<button type="button" class="btn ${cls}" data-action="${action}">${label}</button>`;
export function newDraft(start: string, end: string, cat: string): CalEvent {
  return {
    id: crypto.randomUUID(),
    title: '',
    cat,
    start,
    end,
    allDay: start !== end,
    from: '10:00',
    to: '12:00',
    location: '',
    notes: '',
    repeat: null,
    exdates: [],
  };
}
export type DrawerHost = {
  root: HTMLElement;
  cats: Category[];
  save: (c: Change[], msg: string) => Promise<void>;
  latest: (id: string) => File<CalEvent> | undefined;
  onClose: () => void;
};
export function openEvent(
  host: DrawerHost,
  entry: File<CalEvent> | undefined,
  original: string,
  initial: CalEvent,
  move = false,
) {
  const dialog = document.createElement('dialog');
  dialog.className = 'event-sheet';
  dialog.setAttribute('aria-labelledby', 'sheet-title');
  let source = entry?.value,
    sha = entry?.sha ?? null,
    draft = structuredClone(initial),
    dirty = move,
    busy = false,
    blocked = false;
  const dayOptions = [
    ['', 'Einu sinni'],
    ['day', 'Daglega'],
    ['weekday', 'Alla virka daga'],
    ['week', 'Vikulega'],
    ['week:2', 'Aðra hverja viku'],
    ['week:3', 'Þriðju hverja viku'],
    ['week:4', 'Fjórðu hverja viku'],
    ['month', 'Mánaðarlega á sama mánaðardegi'],
    ['month:2', 'Annan hvern mánuð'],
    ['month:3', 'Ársfjórðungslega'],
    ['monthNth', 'Mánaðarlega á sama vikudegi'],
  ];
  dialog.innerHTML = `<h2 id="sheet-title"></h2><div class="sheet-scroll">
    <p data-move hidden></p><label>Heiti<textarea id="title" rows="2" required></textarea></label>
    <label>Flokkur<span class="cat-field"><span data-marker></span><select id="cat"><option value="">Veldu flokk</option>${host.cats.map((c) => `<option value="${h(c.id)}">${h(c.name)}${c.internal ? ' (innra)' : ''}</option>`).join('')}</select></span></label>
    <details><summary>Dagsetning og tími <span data-summary="date"></span></summary><div class="pair"><label>Upphafsdagur<input id="start" type="date" required></label><label>Lokadagur<input id="end" type="date" required></label></div><label class="check"><input id="allDay" type="checkbox"> Allan daginn</label><div class="pair" data-times><label>Frá<input id="from" type="time"></label><label>Til<input id="to" type="time"></label></div></details>
    <details><summary>Endurtekning <span data-summary="repeat"></span></summary><label>Tíðni<select id="freq">${dayOptions.map(([i, l]) => `<option value="${i}">${l}</option>`).join('')}</select></label><div data-rule><label data-interval>Bil milli endurtekninga<input id="interval" type="number" min="1" step="1"></label><label>Til og með<input id="until" type="date"></label><label class="check"><input id="skip" type="checkbox"> Sleppa frídögum og lokunardögum</label></div></details><p class="expiry" data-expiry hidden></p>
    <details><summary>Staðsetning og athugasemd <span data-summary="notes"></span></summary><label>Staðsetning<input id="location"></label><label>Athugasemd<textarea id="notes" rows="3"></textarea></label></details>
    <details data-more><summary>Meira</summary><p data-meta></p><p><a data-history target="_blank" rel="noopener noreferrer">Breytingasaga á GitHub</a></p>${btn('Afrita viðburð', 'duplicate')} ${btn('Eyða…', 'delete')}</details>
    </div><footer class="sheet-foot"><p data-msg role="status" aria-live="polite"></p><div data-choices></div><div data-normal>${btn('Vista', 'save', 'primary')} ${btn('Hætta við', 'cancel')}</div></footer>`;
  host.root.append(dialog);
  host.root.classList.add('sheet-open');
  const q = <T extends HTMLElement = HTMLElement>(s: string) => dialog.querySelector<T>(s)!;
  const field = (id: string) => q<HTMLInputElement>('#' + id);
  const msg = (s: string) => (q('[data-msg]').textContent = s);
  const buttons = (s: string) => {
    q('[data-choices]').innerHTML = s;
    q('[data-normal]').hidden = !!s;
  };
  const close = () => {
    dialog.close();
    dialog.remove();
    host.root.classList.remove('sheet-open');
    host.onClose();
  };
  function paint() {
    q('h2').textContent = move ? 'Færa viðburð' : source ? 'Breyta viðburði' : 'Nýr viðburður';
    for (const k of ['title', 'cat', 'start', 'end', 'from', 'to', 'location', 'notes'] as const)
      field(k).value = draft[k];
    field('allDay').checked = draft.allDay;
    field('freq').value = draft.repeat?.freq ?? '';
    field('interval').value = String(draft.repeat?.interval ?? 1);
    field('until').value = draft.repeat?.until ?? '';
    field('skip').checked = draft.repeat ? !!draft.repeat.skipHolidays : true;
    for (const id of ['freq', 'interval', 'until', 'skip']) field(id).disabled = move;
    q('[data-more]').hidden = !source;
    if (source)
      q<HTMLAnchorElement>('[data-history]').href =
        `https://github.com/FabLab-Saga/dagatal-data/commits/main/events/${encodeURIComponent(source.id)}.json`;
    if (
      draft.repeat &&
      dayOptions.some(([v]) => v === `${draft.repeat!.freq}:${draft.repeat!.interval}`)
    )
      field('freq').value = `${draft.repeat.freq}:${draft.repeat.interval}`;
    q('[data-meta]').textContent = source?.updatedAt
      ? 'Síðast breytt: ' + new Date(source.updatedAt).toLocaleString('is-IS', { timeZone: 'UTC' })
      : '';
    q('[data-move]').hidden = !move;
    q('[data-move]').textContent = move
      ? `${fullDate(original)} → ${fullDate(draft.start)} · aðeins þessu skipti`
      : '';
    buttons('');
    summaries();
  }
  function summaries() {
    const c = host.cats.find((c) => c.id === draft.cat);
    q('[data-marker]').innerHTML = c ? marker(c) : '';
    q('[data-times]').hidden = draft.allDay;
    q('[data-rule]').hidden = !draft.repeat;
    q('[data-interval]').hidden = draft.repeat?.freq === 'weekday';
    q('[data-summary=date]').textContent =
      draft.start && draft.end
        ? `${period(draft.start, draft.end)} · ${draft.allDay ? 'Allan daginn' : `${draft.from}–${draft.to}`}`
        : '';
    q('[data-summary=repeat]').textContent =
      draft.repeat && draft.start
        ? `${repeatLabel(source?.repeat ? { ...draft, start: addDays(source.start, diffDays(original, draft.start)) } : draft)}${draft.repeat.until ? ' · til ' + fullDate(draft.repeat.until) : ''}`
        : 'Einu sinni';
    q('[data-summary=notes]').textContent = [draft.location, draft.notes]
      .filter(Boolean)
      .join(' · ');
    q('[data-expiry]').hidden = !expiry(draft, today());
    q('[data-expiry]').textContent = 'Röðinni lýkur innan sex vikna.';
  }
  dialog.addEventListener('input', (ev) => {
    const t = ev.target as HTMLInputElement,
      oldStart = draft.start;
    if (t.id === 'start' && t.value && oldStart && draft.end) {
      field('end').value = addDays(t.value, Math.max(0, diffDays(oldStart, draft.end)));
    }
    for (const k of ['title', 'cat', 'start', 'end', 'location', 'notes', 'from', 'to'] as const)
      draft[k] = field(k).value;
    draft.allDay = field('allDay').checked;
    const [kind, preset] = field('freq').value.split(':');
    const freq = kind as Repeat['freq'];
    if (t.id === 'freq') field('interval').value = preset || '1';
    if (t.id === 'interval') {
      const v = `${kind}:${t.value}`;
      field('freq').value = dayOptions.some(([k]) => k === v) ? v : kind;
    }
    if (['freq', 'interval', 'until', 'skip'].includes(t.id))
      draft.repeat = freq
        ? {
            freq,
            interval: freq === 'weekday' ? 1 : Number(field('interval').value),
            ...(field('until').value ? { until: field('until').value } : {}),
            skipHolidays: field('skip').checked,
          }
        : null;
    dirty = true;
    if (!blocked) {
      buttons('');
      msg('');
    }
    summaries();
  });
  let intent: 'save' | 'delete' = 'save';
  const invalid = () =>
    !draft.title.trim()
      ? ['title', 'Gefðu viðburðinum heiti.']
      : !host.cats.some((c) => c.id === draft.cat)
        ? ['cat', 'Veldu flokk.']
        : !draft.start || !draft.end || draft.end < draft.start
          ? ['start', 'Athugaðu upphafsdag og lokadag.']
          : !draft.allDay &&
              (!draft.from || !draft.to || (draft.start === draft.end && draft.from >= draft.to))
            ? ['from', 'Athugaðu upphafstíma og lokatíma.']
            : draft.repeat &&
                (!Number.isSafeInteger(draft.repeat.interval) ||
                  draft.repeat.interval < 1 ||
                  (draft.repeat.until && draft.repeat.until < draft.start))
              ? ['freq', 'Athugaðu endurtekninguna.']
              : null;
  const ruleChanged = () => !sameRule(draft.repeat, source?.repeat ?? null);
  function conflictChoices() {
    const latest = host.latest(source?.id ?? draft.id);
    msg(
      `Árekstur. Breytingarnar þínar eru enn hér. ${latest ? 'Nýjasta útgáfa: ' + latest.value.title : 'Viðburðurinn fannst ekki.'}`,
    );
    const reapply = latest && source && (source.repeat ? latest.sha === sha : !latest.value.repeat);
    buttons(
      `${latest ? btn('Opna nýjustu útgáfu', 'reload') : ''} ${reapply ? btn('Nota mínar breytingar', 'reapply') : ''} ${btn('Afrita sem nýjan viðburð', 'duplicate')} ${btn('Hætta við', 'cancel')}`,
    );
  }
  async function commit(scope: 'one' | 'all') {
    if (busy || blocked) return;
    busy = true;
    dialog.setAttribute('aria-busy', 'true');
    q('.sheet-scroll').inert = true;
    q('[data-choices]').inert = true;
    q('[data-normal]').inert = true;
    msg('Vista…');
    try {
      const clean = {
        ...draft,
        title: draft.title.trim(),
        ...(draft.allDay ? { from: '', to: '' } : {}),
      };
      const changes = editFiles({
        source: source ?? null,
        sha,
        original,
        draft: clean,
        scope,
        remove: intent === 'delete',
      });
      await host.save(changes, intent === 'delete' ? 'Eyða viðburði' : 'Vista viðburð');
      close();
    } catch (e) {
      if (e instanceof Conflict) {
        blocked = true;
        conflictChoices();
      } else {
        msg(
          'Vistun ekki staðfest. Breytingarnar þínar eru enn hér. ' +
            (e instanceof Error ? e.message : ''),
        );
        buttons('');
      }
    } finally {
      busy = false;
      dialog.removeAttribute('aria-busy');
      q('.sheet-scroll').inert = false;
      q('[data-choices]').inert = false;
      q('[data-normal]').inert = false;
    }
  }
  const cancel = () => {
    if (busy) return;
    if (dirty || blocked) {
      msg('Fleygja óvistuðum breytingum?');
      buttons(`${btn('Halda áfram', 'back')} ${btn('Fleygja breytingum', 'discard')}`);
      q('[data-action=back]').focus();
    } else close();
  };
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    cancel();
  });
  dialog.addEventListener('click', (ev) => {
    const action = (ev.target as HTMLElement).closest<HTMLElement>('[data-action]')?.dataset.action;
    if (!action || busy) return;
    if (action === 'cancel') return cancel();
    if (action === 'discard') return close();
    if (action === 'back') {
      if (blocked) {
        conflictChoices();
      } else {
        buttons('');
        msg('');
        q('[data-action=save]').focus();
      }
      return;
    }
    if (action === 'reapply' && source) {
      const f = host.latest(source.id);
      if (!f) return;
      const old = occurrenceDraft(source, original);
      const modified = Object.fromEntries(
        Object.entries(draft).filter(
          ([k, v]) => JSON.stringify(v) !== JSON.stringify(old[k as keyof CalEvent]),
        ),
      );
      source = f.value;
      sha = f.sha;
      original = source.repeat ? original : source.start;
      draft = { ...occurrenceDraft(source, original), ...modified };
      blocked = false;
      dirty = true;
      paint();
      msg('Þínar breytingar á nýjustu útgáfu. Yfirfarðu viðburðinn áður en þú vistar.');
      field('title').focus();
      return;
    }
    if (action === 'reload') {
      const f = host.latest(source?.id ?? draft.id);
      if (!f) return;
      source = f.value;
      sha = f.sha;
      original = source.start;
      draft = occurrenceDraft(source, original);
      move = dirty = blocked = false;
      msg('Nýjasta útgáfa.');
      paint();
      return;
    }
    if (action === 'duplicate') {
      source = undefined;
      sha = null;
      draft = {
        ...draft,
        id: crypto.randomUUID(),
        exdates: [],
        ...(blocked
          ? { repeat: null }
          : { start: addDays(draft.start, 7), end: addDays(draft.end, 7) }),
      };
      move = blocked = false;
      dirty = true;
      msg('');
      paint();
      field('title').focus();
      return;
    }
    if (action === 'one' || action === 'all') return void commit(action);
    if ((action !== 'save' && action !== 'delete') || blocked) return;
    intent = action;
    if (action === 'save') {
      const bad = invalid();
      if (bad) {
        const f = field(bad[0]);
        const det = f.closest('details');
        if (det) det.open = true;
        msg(bad[1]);
        f.focus();
        return;
      }
    }
    if (source?.repeat) {
      const seriesOnly = action === 'save' && ruleChanged();
      msg(
        `${action === 'delete' ? 'Eyða' : 'Vista breytingar'} · ${fullDate(original)}${seriesOnly ? ' · Breyting á endurtekningu gildir um alla röðina.' : ''}`,
      );
      buttons(
        `${btn('Til baka', 'back')} ${seriesOnly ? '' : btn('Aðeins þessu skipti', 'one')} ${move ? '' : btn(action === 'delete' ? 'Allri röðinni' : 'Öllum skiptum', 'all')}`,
      );
      q('[data-action=back]').focus();
    } else if (action === 'delete') {
      msg('Eyða viðburðinum?');
      buttons(`${btn('Til baka', 'back')} ${btn('Eyða viðburði', 'all')}`);
      q('[data-action=back]').focus();
    } else void commit('all');
  });
  paint();
  dialog.showModal();
  field('title').focus();
  return { isDirty: () => dirty };
}
function sameRule(a: Repeat | null, b: Repeat | null) {
  return (
    a?.freq === b?.freq &&
    a?.interval === b?.interval &&
    (a?.until || '') === (b?.until || '') &&
    !!a?.skipHolidays === !!b?.skipHolidays
  );
}
