import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeReverseIndex, reverseSearch, konkaniWords } from '../lib/reverse.js';
import { wordOfTheDay } from '../lib/daily.js';

const raw = JSON.parse(fs.readFileSync('data/entries.json', 'utf8'));
const entries = raw.map(e => ({ i: e.id, h: e.headword, s: e.senses.map(s => s.text), f: e.review.flags.length ? 1 : 0 }));
const rindex = makeReverseIndex(entries);
const heads = q => reverseSearch(rindex, q).map(e => e.h);

test('Konkani word finds its English entry', () => assert.ok(heads('kāzụlo').includes('Glow-worm')));
test('Konkani search ignores accents', () => assert.ok(heads('kazulo').includes('Glow-worm')));
test('English explanation is not treated as Konkani', () => {
  assert.ok(!konkaniWords(['lāgiñ pāu = l. reach close.']).includes('reach'));
});
test('unknown Konkani word gives nothing', () => assert.equal(heads('qqxz').length, 0));
test('word of the day is the same all day and changes next day', () => {
  const a = wordOfTheDay(entries, new Date(2026, 11, 16, 1));
  const b = wordOfTheDay(entries, new Date(2026, 11, 16, 23));
  const c = wordOfTheDay(entries, new Date(2026, 11, 17, 1));
  assert.equal(a, b); assert.notEqual(a, c); assert.ok(a.s.length > 0);
});
