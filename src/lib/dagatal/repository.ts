import { eventPath, type Change } from './edits.ts';
import { assertEvent, type CalEvent, type Category, type Closure } from './calendar.ts';
export type File<T> = { value: T; sha: string };
export type Snapshot = {
  events: Map<string, File<CalEvent>>;
  cats: File<Category[]>;
  closures: Closure[];
};
export interface Repository {
  load(previous?: Snapshot): Promise<Snapshot>;
  save(changes: Change[], message: string): Promise<void>;
}
export class Conflict extends Error {}
class HttpError extends Error {
  status: number;
  constructor(status: number) {
    super(`GitHub: ${status}`);
    this.status = status;
  }
}
const base = 'https://api.github.com/repos/FabLab-Saga/dagatal-data';
const branch = 'main';
const json = (data: unknown) => JSON.stringify(data, null, 2) + '\n';
const encode = (s: string) =>
  btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join(''));
function decode<T>(file: { encoding: string; content: string; sha: string }): File<T> {
  if (file.encoding !== 'base64' || !file.sha) throw Error('Ógilt svar frá GitHub.');
  return {
    sha: file.sha,
    value: JSON.parse(
      new TextDecoder().decode(Uint8Array.from(atob(file.content), (c) => c.charCodeAt(0))),
    ),
  };
}
export function github(token: string, fetcher: typeof fetch = fetch): Repository {
  async function api(path: string, method = 'GET', body?: unknown) {
    const r = await fetcher(base + path, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!r.ok) throw new HttpError(r.status);
    return r.json();
  }
  const get = (path: string, ref: string) =>
    api(`/contents/${path}?ref=${encodeURIComponent(ref)}`);
  async function load(previous?: Snapshot): Promise<Snapshot> {
    const ref = (await api('/git/ref/heads/' + branch)).object.sha as string;
    const [categoryFile, closed, listing] = await Promise.all([
      get('categories.json', ref),
      get('closures.json', ref),
      get('events', ref).catch((e) => {
        if (e instanceof HttpError && e.status === 404) return [];
        throw e;
      }),
    ]);
    // Contents directory listings are capped at 1,000; never silently drop records.
    if (!Array.isArray(listing) || listing.length >= 1000)
      throw Error('Ekki tókst að lesa allan viðburðalistann.');
    const events = new Map<string, File<CalEvent>>();
    for (const f of listing) {
      if (f.type !== 'file' || !f.name.endsWith('.json')) continue;
      const id = f.name.slice(0, -5),
        path = eventPath(id),
        cached = previous?.events.get(id);
      const entry =
        cached?.sha === f.sha && cached ? cached : decode<CalEvent>(await get(path, ref));
      assertEvent(entry.value);
      if (entry.value.id !== id) throw Error('Auðkenni viðburðar passar ekki við skráarheiti.');
      events.set(id, entry);
    }
    return {
      events,
      cats: decode<Category[]>(categoryFile),
      closures: decode<Closure[]>(closed).value,
    };
  }
  async function save(changes: Change[], message: string) {
    if (
      !changes.length ||
      changes.some(
        (c) => c.path !== 'categories.json' && !/^events\/[a-zA-Z0-9_-]+\.json$/.test(c.path),
      )
    )
      throw Error('Ógild breyting.');
    try {
      if (changes.length === 1) {
        const c = changes[0],
          deleted = c.value === null;
        const result = await api('/contents/' + c.path, deleted ? 'DELETE' : 'PUT', {
          message,
          branch,
          ...(c.sha ? { sha: c.sha } : {}),
          ...(!deleted ? { content: encode(json(c.value)) } : {}),
        });
        if (!result.commit?.sha) throw Error('GitHub staðfesti ekki vistun.');
        return;
      }
      // The Contents endpoint cannot change two files in one commit. For a detached
      // occurrence only, compare blobs at a pinned parent, then publish one tree/commit.
      const head = (await api('/git/ref/heads/' + branch)).object.sha;
      const parent = await api('/git/commits/' + head);
      for (const c of changes) {
        let current = null;
        try {
          current = (await get(c.path, head)).sha;
        } catch (e) {
          if (!(e instanceof HttpError && e.status === 404)) throw e;
        }
        if (current !== c.sha) throw new Conflict();
      }
      const tree = await api('/git/trees', 'POST', {
        base_tree: parent.tree.sha,
        // A null value deletes: GitHub's tree API needs `sha: null`, not the content "null".
        tree: changes.map((c) =>
          c.value === null
            ? { path: c.path, mode: '100644', type: 'blob', sha: null }
            : { path: c.path, mode: '100644', type: 'blob', content: json(c.value) },
        ),
      });
      const commit = await api('/git/commits', 'POST', {
        message,
        parents: [head],
        tree: tree.sha,
      });
      const ref = await api('/git/refs/heads/' + branch, 'PATCH', {
        sha: commit.sha,
        force: false,
      });
      if (!commit.sha || ref.object?.sha !== commit.sha)
        throw Error('GitHub staðfesti ekki vistun.');
    } catch (e) {
      if (e instanceof HttpError && [404, 409, 422].includes(e.status)) throw new Conflict();
      throw e;
    }
  }
  return { load, save };
}
