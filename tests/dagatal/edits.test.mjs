import test from 'node:test';
import assert from 'node:assert/strict';
import { occurrenceDraft, editFiles } from '../../src/lib/dagatal/edits.ts';
const source = {
  id: 'weekly',
  title: 'Fundur',
  cat: 'staff',
  start: '2027-01-06',
  end: '2027-01-06',
  allDay: false,
  from: '09:00',
  to: '10:00',
  location: '',
  notes: '',
  repeat: { freq: 'week', interval: 1, until: '2027-03-31', skipHolidays: true },
  exdates: [],
  createdAt: 1,
  updatedAt: 2,
};
const orig = '2027-01-20';
test('title-only edit from later occurrence does not move the series or change its rule', () => {
  const draft = occurrenceDraft(source, orig);
  assert.equal(draft.start, orig);
  draft.title = 'Nýtt heiti';
  const [change] = editFiles({ source, sha: 'old', original: orig, draft, scope: 'all', now: 3 });
  assert.deepEqual(change, {
    path: 'events/weekly.json',
    sha: 'old',
    value: { ...source, title: 'Nýtt heiti', updatedAt: 3 },
  });
});
test('moving the whole series shifts its exceptions with the anchor', () => {
  const master = { ...source, exdates: ['2027-01-27'] };
  const draft = { ...occurrenceDraft(master, orig), start: '2027-01-21', end: '2027-01-21' };
  const [{ value }] = editFiles({
    source: master,
    sha: 'old',
    original: orig,
    draft,
    scope: 'all',
    now: 3,
  });
  assert.equal(value.start, '2027-01-07');
  assert.deepEqual(value.exdates, ['2027-01-28']);
});
