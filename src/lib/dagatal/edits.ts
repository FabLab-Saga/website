import { addDays, diffDays, type CalEvent } from './calendar.ts';

export type Change = { path: string; sha: string | null; value: unknown }; // null value deletes the file
export const eventPath = (id: string) => {
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error('Ógilt auðkenni viðburðar.');
  return `events/${id}.json`;
};
export function occurrenceDraft(ev: CalEvent, original: string): CalEvent {
  return {
    ...structuredClone(ev),
    start: original,
    end: addDays(original, diffDays(ev.start, ev.end)),
  };
}
export function editFiles({
  source,
  sha,
  original,
  draft,
  scope,
  remove = false,
  now = Date.now(),
  newId = () => crypto.randomUUID(),
}: {
  source: CalEvent | null;
  sha: string | null;
  original: string;
  draft: CalEvent;
  scope: 'one' | 'all';
  remove?: boolean;
  now?: number;
  newId?: () => string;
}): Change[] {
  const path = eventPath(source?.id ?? draft.id);
  if (source?.repeat && scope === 'one') {
    const master = {
      ...source,
      exdates: [...new Set([...source.exdates, original])].sort(),
      updatedAt: now,
    };
    const changes: Change[] = [{ path, sha, value: master }];
    if (!remove) {
      const id = newId();
      changes.push({
        path: eventPath(id),
        sha: null,
        value: { ...draft, id, repeat: null, exdates: [], createdAt: now, updatedAt: now },
      });
    }
    return changes;
  }
  if (remove) return [{ path, sha, value: null }];
  const delta = source?.repeat ? diffDays(original, draft.start) : 0;
  const start = source?.repeat ? addDays(source.start, delta) : draft.start;
  const exdates = draft.repeat ? (source?.exdates ?? []).map((d) => addDays(d, delta)) : [];
  return [
    {
      path,
      sha,
      value: {
        ...draft,
        exdates,
        start,
        end: addDays(start, diffDays(draft.start, draft.end)),
        createdAt: source?.createdAt ?? now,
        updatedAt: now,
      },
    },
  ];
}
