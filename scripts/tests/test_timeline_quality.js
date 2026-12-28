#!/usr/bin/env node

const assert = require('node:assert/strict');
const {
  parseEvent,
  normalizeStructuredEvent,
  deduplicateEvents,
  updateTimelineSpan,
  compareEventDates,
  checkTimelineConsistency
} = require('../checks/timeline_variance');

function report() {
  return {
    issues: { hard: [], soft: [] },
    summary: { timeline_span: null, duplicate_event_count: 0, event_conflicts: 0 }
  };
}

function event(id, timestamp, relationships = [], source = 'stories/novella/WORK/manuscript.md') {
  return normalizeStructuredEvent({ id, timestamp, summary: id, relationships }, source, 'WORK');
}

const twoHours = parseEvent('T0+2h', 'Two hours', 'fixture');
const halfHour = parseEvent('T0+0.5h', 'Half hour', 'fixture');
const twoDays = parseEvent('T0+2 days', 'Two days', 'fixture');
assert.equal(twoHours.date, '2000-01-01T02:00:00.000Z');
assert.equal(halfHour.date, '2000-01-01T00:30:00.000Z');
assert.equal(twoDays.date, '2000-01-03T00:00:00.000Z');
assert.equal(parseEvent('T0+2 pulls', 'Unknown unit', 'fixture').date, null);
assert.equal(parseEvent(new Date('2025-01-01T00:00:00.000Z'), 'YAML date', 'fixture').is_relative, false);
assert.equal(compareEventDates(twoHours, halfHour), 1);
console.log('Relative subperiod offsets parse without assigning unknown units.');

{
  const result = report();
  const canonical = event('event-one', 'T0+1h', [], 'data/timeline/events.yaml');
  const manuscript = event('event-one', 'T0+1h', [{ type: 'before', target: 'event-two' }]);
  const unique = deduplicateEvents([canonical, manuscript], result);
  assert.equal(unique.length, 1);
  assert.equal(result.summary.duplicate_event_count, 1);
  assert.equal(result.summary.event_conflicts, 0);
  assert.deepEqual(unique[0].sources, ['data/timeline/events.yaml', 'stories/novella/WORK/manuscript.md']);
  assert.deepEqual(unique[0].relationships, [{ type: 'before', target: 'event-two' }]);

  const conflict = event('event-one', 'T0+2h', [], 'stories/novella/OTHER/manuscript.md');
  deduplicateEvents([canonical, manuscript, conflict], result);
  assert.equal(result.summary.event_conflicts, 1);
  assert.equal(result.issues.soft.length, 1);
  assert.deepEqual(result.issues.soft[0].fields, ['original_date']);
}
console.log('Repeated event IDs retain provenance and report one conflict per ID.');

{
  const result = report();
  const first = event('first', 'T0+2h', [{ type: 'before', target: 'second' }]);
  const second = event('second', 'T0+1h');
  const third = event('third', 'T0+9h');
  checkTimelineConsistency([], [{ name: 'WORK', file: 'manuscript.md', events: [first, second, third] }], result);
  assert.equal(result.issues.hard.length, 1, 'one invalid relation must produce one finding');
  assert.match(result.issues.hard[0].issue, /supposed to be before/);

  const valid = report();
  checkTimelineConsistency([], [{ name: 'WORK', file: 'manuscript.md',
    events: [event('first', 'T0+1h', [{ type: 'before', target: 'second' }]), event('second', 'T0+2h')] }], valid);
  assert.equal(valid.issues.hard.length, 0);
}
console.log('Before relationships use local offsets and emit one finding per defect.');

{
  const result = report();
  const absolute = [
    parseEvent('2025-01-01', 'Start', 'fixture'),
    parseEvent('2025-01-03', 'End', 'fixture'),
    parseEvent('T0+9 days', 'Unrelated local time', 'fixture')
  ];
  updateTimelineSpan(absolute, result);
  assert.equal(result.summary.timeline_span.end, '2025-01-03T00:00:00.000Z');
  checkTimelineConsistency(absolute, [{ name: 'LATER', file: 'later.md', date: '2025-01-04', events: [] }], result);
  assert.equal(result.issues.soft.length, 1, 'out-of-span story must be reported once');

  const localOnly = report();
  updateTimelineSpan([parseEvent('T0+9 days', 'Local', 'fixture')], localOnly);
  assert.equal(localOnly.summary.timeline_span, null, 'local T0 values do not establish a global calendar span');
}
console.log('Absolute span checks do not multiply warnings or assign a cross-story T0 anchor.');

{
  const result = report();
  const first = event('one', null, [{ type: 'after', target: 'two' }], 'one.md');
  const second = event('two', null, [{ type: 'before', target: 'three' }], 'two.md');
  const third = event('three', null, [{ type: 'before', target: 'two' }], 'data/timeline/events.yaml');
  const manuscripts = [{ file: 'one.md', events: [first] }, { file: 'two.md', events: [second] }];
  checkTimelineConsistency([third, first], manuscripts, result);
  assert.deepEqual(result.issues.hard.map(item => item.cycle), [['two', 'three', 'two']]);
  third.relationships = [{ type: 'before', target: 'one' }];
  const converging = report();
  checkTimelineConsistency([third], manuscripts, converging);
  assert.deepEqual(converging.issues, { hard: [], soft: [] });

  const loop = report();
  checkTimelineConsistency([event('self', null, [{ type: 'after', target: 'self' }])], [], loop);
  assert.deepEqual(loop.issues.hard[0].cycle, ['self', 'self']);
}
console.log('Undated draft cycles fail across sources, including self-references.');

{
  const first = event('left', 'T0+2h', [{ type: 'before', target: 'right' }], 'left.md');
  const second = event('right', 'T0+1h', [], 'right.md');
  const local = report();
  checkTimelineConsistency([], [{ file: 'left.md', events: [first] }, { file: 'right.md', events: [second] }], local);
  assert.deepEqual(local.issues, { hard: [], soft: [] });
  const absolute = report();
  const later = event('left', '2450-01-02', first.relationships, 'left.md');
  const earlier = event('right', '2450-01-01', [], 'right.md');
  checkTimelineConsistency([later, earlier], [], absolute);
  assert.equal(absolute.issues.hard.length, 1);
  assert.match(absolute.issues.hard[0].issue, /before right/);
}
console.log('Different stories share calendar dates and keep separate local clocks.');

{
  const unresolved = event('here', null, [{ type: 'after', target: 'there' }], 'work.md');
  const story = { file: 'work.md', events: [unresolved] };
  for (const tier of ['draft', 'working_canon', 'primary_canon']) {
    const result = report();
    checkTimelineConsistency([unresolved], [{ ...story, canon_tier: tier }], result);
    assert.equal(result.issues.soft.length, tier === 'draft' ? 1 : 0);
    assert.equal(result.issues.hard.length, tier === 'draft' ? 0 : 1);
    assert.match([...result.issues.hard, ...result.issues.soft][0].issue, /here.*missing event there/);
  }
}
console.log('Missing event targets are reported once at the owning manuscript tier.');
