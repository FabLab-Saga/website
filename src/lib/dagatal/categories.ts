import { Conflict, type Snapshot } from './repository.ts';
import type { Change } from './edits.ts';
import { btn } from './drawer.ts';
import { feedSlug, type Category } from './calendar.ts';
import { colours, h, marker, shapes } from './views.ts';
export function manageCategories(
  root: HTMLElement,
  snapshot: Snapshot,
  save: (changes: Change[], message: string) => Promise<void>,
  onClose: () => void,
) {
  let cats = structuredClone(snapshot.cats.value),
    selected = cats[0]?.id ?? '',
    dirty = false,
    busy = false,
    blocked = false;
  const dialog = document.createElement('dialog');
  dialog.className = 'category-sheet';
  dialog.setAttribute('aria-labelledby', 'cat-head');
  root.append(dialog);
  const options = (map: Record<string, string>) =>
    Object.entries(map)
      .map(([id, name]) => `<option value="${id}">${h(name)}</option>`)
      .join('');
  dialog.innerHTML = `<h2 id="cat-head">Breyta flokkum</h2><div class="sheet-scroll"><label>Flokkar<select id="category-list"></select></label>${btn('+ Nýr flokkur', 'new')}<fieldset><legend>Flokkur</legend><label>Heiti flokks<input id="category-name" required></label><div class="pair"><label>Litur<select id="colour">${options(colours)}</select></label><label>Lögun<select id="shape">${options(shapes)}</select></label></div><label class="check"><input type="checkbox" id="internal"> Innra</label><p data-effect></p><p data-sample></p>${btn('Eyða flokki', 'delete')}</fieldset></div><footer class="sheet-foot"><p role="status"></p>${btn('Vista flokka', 'save', 'primary')} ${btn('Hætta við', 'cancel')}</footer>`;
  const q = <T extends HTMLElement = HTMLElement>(s: string) => dialog.querySelector<T>(s)!;
  const f = (s: string) => q<HTMLInputElement>('#' + s);
  const msg = (s: string) => (q('[role=status]').textContent = s);
  const current = () => cats.find((c) => c.id === selected);
  function sample(c: Category) {
    q('[data-sample]').innerHTML = marker(c) + ' ' + h(c.name) + (c.internal ? ' · innra' : '');
    q('[data-effect]').textContent = c.internal
      ? 'Viðburðir í flokknum birtast hvorki á vefnum né í áskrift.'
      : 'Viðburðir í flokknum birtast á vefnum og í áskrift.';
  }
  function render() {
    const c = current();
    f('category-list').innerHTML = cats
      .map((c) => `<option value="${h(c.id)}">${h(c.name) || 'Nýr flokkur'}</option>`)
      .join('');
    f('category-list').value = selected;
    q('fieldset').hidden = !c;
    if (!c) return;
    f('category-name').value = c.name;
    f('colour').value = c.colour;
    f('shape').value = c.shape;
    f('internal').checked = c.internal;
    sample(c);
  }
  const close = () => {
    dialog.close();
    dialog.remove();
    onClose();
  };
  const cancel = () => {
    if (!busy && (!dirty || confirm('Fleygja óvistuðum breytingum?'))) close();
  };
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    cancel();
  });
  dialog.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.id === 'category-list') {
      selected = t.value;
      render();
      return;
    }
    const c = current();
    if (!c) return;
    dirty = true;
    Object.assign(c, {
      name: f('category-name').value,
      shape: f('shape').value,
      colour: f('colour').value,
      internal: f('internal').checked,
    });
    q<HTMLSelectElement>('#category-list').selectedOptions[0].textContent = c.name;
    sample(c);
  });
  dialog.addEventListener('click', async (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-action]')?.dataset.action;
    if (!a || busy) return;
    if (a === 'cancel') return cancel();
    if (blocked) return;
    if (a === 'new') {
      selected = crypto.randomUUID();
      cats.push({ id: selected, name: '', shape: 'sq', colour: 'ink', internal: true });
      dirty = true;
      render();
      f('category-name').focus();
    }
    if (a === 'delete') {
      if ([...snapshot.events.values()].some((f) => f.value.cat === selected)) {
        msg('Ekki er hægt að eyða flokki sem er í notkun.');
        return;
      }
      cats = cats.filter((c) => c.id !== selected);
      selected = cats[0]?.id ?? '';
      dirty = true;
      render();
    }
    if (a === 'save') {
      const slugs = new Set(['fablab-saga']);
      for (const c of cats) {
        const slug = feedSlug(c.name);
        if (!c.name.trim() || (!c.internal && (!slug || slugs.has(slug)))) {
          selected = c.id;
          render();
          msg('Veldu heiti sem gefur flokknum eigið áskriftarheiti.');
          return;
        }
        if (!c.internal) slugs.add(slug);
      }
      busy = true;
      dialog.setAttribute('aria-busy', 'true');
      q('.sheet-scroll').inert = true;
      msg('Vista…');
      try {
        await save(
          [{ path: 'categories.json', sha: snapshot.cats.sha, value: cats }],
          'Vista flokka',
        );
        close();
      } catch (e) {
        blocked = e instanceof Conflict;
        msg(
          blocked
            ? 'Flokkunum var breytt annars staðar. Breytingarnar þínar eru enn hér. Opnaðu flokkana aftur til að sjá nýjustu útgáfuna.'
            : 'Vistun ekki staðfest. Breytingarnar þínar eru enn hér.',
        );
      } finally {
        busy = false;
        dialog.removeAttribute('aria-busy');
        q('.sheet-scroll').inert = false;
      }
    }
  });
  render();
  dialog.showModal();
  return { isDirty: () => dirty };
}
