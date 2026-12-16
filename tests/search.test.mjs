// Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeIndex, search } from '../lib/search.js';

const raw = JSON.parse(fs.readFileSync('data/entries.json', 'utf8'));
const entries = raw.map(e => ({ i: e.id, h: e.headword, s: e.senses.map(s => s.text) }));
const index = makeIndex(entries);
const heads = q => search(index, q).results.map(e => e.h);

test('exact word comes first', () => assert.equal(heads('good')[0], 'Good'));
test('capitals ignored', () => assert.equal(heads('GOOD')[0], 'Good'));
test('starts-with matches', () => assert.ok(heads('gove').includes('Government')));
test('typo finds the word', () => {
  const r = search(index, 'goverment');
  assert.ok(r.fuzzy);
  assert.ok(r.results.some(e => e.h === 'Government'));
});
test('nonsense gives nothing', () => assert.equal(search(index, 'xqzzv').results.length, 0));
test('empty query gives nothing', () => assert.equal(search(index, '  ').results.length, 0));
test('every headword can be found exactly', () => {
  const missed = entries.filter(e => !search(index, e.h, 1000).results.includes(e));
  assert.equal(missed.length, 0, missed.slice(0, 5).map(e => e.h).join(', '));
});
test('search is fast', () => {
  const t = performance.now();
  for (const q of ['a', 'go', 'goverment', 'zz', 'water']) search(index, q);
  assert.ok(performance.now() - t < 500);
});
