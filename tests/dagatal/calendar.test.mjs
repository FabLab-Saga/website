import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { assertEvent, holidayOn, occurrences, publicOnly } from '../../src/lib/dagatal/calendar.ts';
import { expiry } from '../../src/lib/dagatal/views.ts';
const read = (id) => JSON.parse(readFileSync(`tests/dagatal/fixture/events/${id}.json`));
const dates = (e, a, b, c = []) => occurrences([e], a, b, c).map((o) => o.date);
test('Easter dates and whole-day exclusions even at 10:00 on 24/31 December', () => {
  assert.equal(holidayOn('2027-03-28').name, 'Páskadagur');
  assert.equal(holidayOn('2028-04-17').name, 'Annar í páskum');
  assert.deepEqual(dates(read('daily'), '2026-12-23', '2027-01-02'), [
    '2026-12-23',
    '2026-12-27',
    '2026-12-28',
    '2026-12-29',
    '2026-12-30',
    '2027-01-02',
  ]);
});
test('last and second Friday; inclusive until', () => {
  const e = read('monthly');
  assert.deepEqual(dates(e, '2027-01-01', '2027-06-30'), [
    '2027-01-29',
    '2027-02-26',
    '2027-04-30',
    '2027-05-28',
  ]);
  e.end = e.start = '2027-01-08';
  e.repeat.until = '2027-02-12';
  assert.deepEqual(dates(e, e.start, '2027-03-01'), ['2027-01-08', '2027-02-12']);
});
test('closure and explicit exceptions skip repeats, not one-offs', () => {
  const c = [{ start: '2027-01-11', end: '2027-01-13' }];
  assert.deepEqual(dates(read('open'), '2027-01-01', '2027-01-31', c), [
    '2027-01-04',
    '2027-01-25',
  ]);
  assert.deepEqual(dates(read('closed'), '2027-01-01', '2027-01-31', c), ['2027-01-11']);
});
test('six weeks includes the boundary, not yesterday or day 43', () => {
  const e = read('meeting');
  assert.ok(expiry(e, '2026-12-30'));
  assert.ok(!expiry(e, '2026-12-29'));
  assert.ok(!expiry(e, '2027-02-11'));
});
test('unknown, ambiguous and non-boolean visibility fail closed', () => {
  const e = read('open');
  for (const flags of [[], [false, true], [null], ['false']])
    assert.equal(
      publicOnly(
        [e],
        flags.map((internal) => ({ id: e.cat, internal })),
      ).events.length,
      0,
    );
});
test('reject invalid calendar data before recurrence or feed serialization', () => {
  const e = read('monthly');
  for (const invalid of [
    { start: '2027-02-30' },
    { from: '24:00' },
    { repeat: { ...e.repeat, interval: 0 } },
    { exdates: ['not a date'] },
  ])
    assert.throws(() => assertEvent({ ...e, ...invalid }));
  assert.doesNotThrow(() => assertEvent(e));
});
