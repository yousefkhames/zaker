const test = require('node:test'), assert = require('node:assert');
const Z = require('../core.js');
const T0 = new Date(2026, 5, 10, 10, 0, 0).getTime();

test('new card: good twice graduates to 1 day', () => {
  let c = Z.newCard('d', 'a', 'b', T0);
  c = Z.grade(c, 2, T0); assert.equal(c.state, 'learn'); assert.equal(c.due, T0 + 10 * Z.MIN);
  c = Z.grade(c, 2, T0 + 10 * Z.MIN); assert.equal(c.state, 'review'); assert.equal(c.ivl, 1);
});
test('new card: easy graduates to 4 days', () => {
  const c = Z.grade(Z.newCard('d', 'a', 'b', T0), 3, T0);
  assert.equal(c.state, 'review'); assert.equal(c.ivl, 4);
});
test('again resets learning step', () => {
  let c = Z.grade(Z.newCard('d', 'a', 'b', T0), 2, T0);
  c = Z.grade(c, 0, T0); assert.equal(c.step, 0); assert.equal(c.due, T0 + Z.MIN);
});
test('review intervals grow and lapse shrinks', () => {
  let c = Z.grade(Z.newCard('d', 'a', 'b', T0), 3, T0); // ivl 4
  const g = Z.grade(c, 2, T0); assert.equal(g.ivl, 10);
  const e = Z.grade(c, 3, T0); assert.ok(e.ivl > g.ivl); assert.ok(e.ease > c.ease);
  const h = Z.grade(c, 1, T0); assert.ok(h.ivl >= 5 && h.ivl < g.ivl);
  const l = Z.grade(c, 0, T0); assert.equal(l.state, 'learn'); assert.equal(l.lapses, 1); assert.ok(l.ease < c.ease);
});
test('ease never below 1.3', () => {
  let c = Z.grade(Z.newCard('d', 'a', 'b', T0), 3, T0);
  for (let i = 0; i < 30; i++) c = Z.grade(Z.grade(c, 0, T0), 3, T0);
  assert.ok(c.ease >= 1.3);
  let d = Object.assign({}, c, { state: 'review', ease: 1.3, ivl: 3 });
  assert.equal(Z.grade(d, 0, T0).ease, 1.3);
});
test('grade does not mutate', () => {
  const c = Z.newCard('d', 'a', 'b', T0); const s = JSON.stringify(c);
  Z.grade(c, 2, T0); assert.equal(JSON.stringify(c), s);
});
test('nextInterval labels', () => {
  const c = Z.newCard('d', 'a', 'b', T0);
  assert.deepEqual(Z.nextInterval(c, 0, T0), { n: 1, unit: 'm' });
  assert.deepEqual(Z.nextInterval(c, 3, T0), { n: 4, unit: 'd' });
});
test('queue order and limits', () => {
  const mk = (s, due, created) => Object.assign(Z.newCard('d', 'x' + created, 'y', created), { state: s, due, ivl: 3 });
  const cards = [mk('new', 0, 1), mk('new', 0, 2), mk('new', 0, 3), mk('review', T0 - Z.DAY, 4),
    mk('review', T0 + 5 * Z.DAY, 5), mk('learn', T0 - 1000, 6), mk('learn', T0 + 60 * Z.MIN, 7)];
  const q = Z.buildQueue(cards, T0, 2, 100);
  assert.deepEqual(q.map(c => c.created), [6, 4, 1, 2]);
  const n = Z.counts(cards, T0, 2); assert.deepEqual([n.learn, n.due, n.fresh, n.newTotal], [1, 1, 2, 3]);
});
test('import: tab, dash, semicolon, csv quotes, comments', () => {
  assert.deepEqual(Z.parseImport('hello\tمرحبا\nbye\tوداعا').cards.length, 2);
  const a = Z.parseImport('كتاب - book\nقلم - pen\n# note\n\n'); assert.equal(a.delimiter, ' - '); assert.equal(a.cards[1].back, 'pen');
  const b = Z.parseImport('a;b\nc;d'); assert.equal(b.delimiter, ';');
  const c = Z.parseImport('"hi, there","a, b"\nx,y'); assert.equal(c.delimiter, ','); assert.equal(c.cards[0].front, 'hi, there'); assert.equal(c.cards[0].back, 'a, b');
  const d = Z.parseImport('q :: a - b\nz :: w'); assert.equal(d.delimiter, ' :: '); assert.equal(d.cards[0].back, 'a - b');
});
test('import: dupes (diacritics-insensitive), bad lines, manual delimiter', () => {
  const r = Z.parseImport('كَتَبَ\twrote\nكتب\tdup\nonly front\nok\tfine', { existing: ['ok'] });
  assert.equal(r.cards.length, 1); assert.equal(r.dup, 2); assert.equal(r.bad, 1);
  const m = Z.parseImport('a=b', { delimiter: '=' }); assert.equal(m.cards.length, 1);
  const n = Z.parseImport('no delimiter here\nat all'); assert.equal(n.cards.length, 0);
});
test('export then import round trip incl. newlines', () => {
  const cards = [{ front: 'a', back: 'line1\nline2' }, { front: 'ب', back: 'x' }];
  const r = Z.parseImport(Z.exportText(cards)); assert.equal(r.cards[0].back, 'line1\nline2'); assert.equal(r.cards.length, 2);
});
test('streak and stats', () => {
  const log = {}; const day = i => T0 - i * Z.DAY;
  [0, 1, 2, 4].forEach(i => Z.addLog(log, day(i), 2, false));
  assert.equal(Z.streak(log, T0), 3);
  const l2 = {}; Z.addLog(l2, day(1), 2); Z.addLog(l2, day(2), 0);
  assert.equal(Z.streak(l2, T0), 2); // today empty does not break
  assert.equal(Z.retention(l2), 50);
  assert.equal(Z.lastDays(log, T0, 7).length, 7);
  assert.equal(Z.lastDays(log, T0, 7)[6].n, 1);
});
test('maturity and forecast', () => {
  const mk = (s, ivl, due) => Object.assign(Z.newCard('d', 'x', 'y', T0), { state: s, ivl, due });
  const cards = [mk('new', 0, 0), mk('learn', 0, T0), mk('review', 5, T0 + 2 * Z.DAY), mk('review', 30, T0 + 40 * Z.DAY)];
  assert.deepEqual(Z.maturity(cards), { fresh: 1, learn: 1, young: 1, mature: 1 });
  const f = Z.forecast(cards, T0, 7); assert.equal(f[2], 1); assert.equal(f.reduce((a, b) => a + b), 1);
});
test('import: arabic comma and en/em dash', () => {
  assert.equal(Z.parseImport('كتاب،book\nقلم،pen').delimiter, '،');
  assert.equal(Z.parseImport('a – b\nc – d').cards.length, 2);
});
