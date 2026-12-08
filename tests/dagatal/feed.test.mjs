import test from 'node:test';
import assert from 'node:assert/strict';
import ICAL from 'ical.js';
import { readFileSync } from 'node:fs';
import { calendarFeed } from '../../src/lib/dagatal/feed.ts';
const event = JSON.parse(readFileSync('tests/dagatal/fixture/events/monthly.json'));
test('independent iCalendar iterator: last Friday, holiday EXDATE, text round trip, stable UID', () => {
  const e = { ...event, title: 'Röð; \u00e6, '.repeat(26) + '\nNæsta lína' };
  const text = calendarFeed('Dagatal', [e], [], '2027-12-31');
  assert.ok(text.split('\r\n').every((l) => Buffer.byteLength(l) <= 75));
  const v = new ICAL.Event(new ICAL.Component(ICAL.parse(text)).getFirstSubcomponent('vevent'));
  assert.equal(v.summary, e.title);
  assert.equal(v.uid, 'monthly@fablabsaga.hi.is');
  const it = v.iterator(),
    dates = [];
  for (let t; (t = it.next());) dates.push(t.toString());
  assert.deepEqual(dates, [
    '2027-01-29T10:00:00Z',
    '2027-02-26T10:00:00Z',
    '2027-04-30T10:00:00Z',
    '2027-05-28T10:00:00Z',
  ]);
});
test('an open series has an inclusive feed horizon; a finite series keeps its own end', () => {
  const horizon = '2027-02-26';
  function until(repeat) {
    const feed = calendarFeed('Dagatal', [{ ...event, repeat }], [], horizon);
    const cal = new ICAL.Component(ICAL.parse(feed));
    assert.equal(cal.getFirstPropertyValue('x-dagatal-horizon').toString(), horizon);
    return cal.getFirstSubcomponent('vevent').getFirstPropertyValue('rrule').until.toString();
  }
  assert.equal(until({ freq: 'week', interval: 1, skipHolidays: true }), '2027-02-26T10:00:00Z');
  assert.equal(until(event.repeat), '2027-05-31T10:00:00Z');
});
