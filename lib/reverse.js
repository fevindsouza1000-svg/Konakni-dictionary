// Konkani -> English search.
// It only looks at the Konkani words already printed in each entry:
// in every part of a meaning (split at ";"), the text before "=" is Konkani,
// the text after "=" is the book's English explanation. Nothing is translated.
import { plain } from './normalize.js';

// Book abbreviations and small English words that appear next to Konkani words.
const SKIP = new Set(('n m f or fr vlg bet see perh rs mn c v l e g eg pl a s ad cn mr sans tul mal ' +
  'ital lat konk approx dim of the also only exact w u nc p ii ch to in is it as by and for with e.g').split(' '));

export function konkaniWords(senses) {
  const words = new Set();
  for (const s of senses) {
    for (const part of s.split(';')) {
      const k = part.split('=')[0].replace(/\([^)]*\)/g, ' ').replace(/'[^']*'/g, ' ');
      for (const w of plain(k).split(/[^a-z]+/)) {
        if (w.length >= 2 && !SKIP.has(w)) words.add(w);
      }
    }
  }
  return [...words];
}

export function makeReverseIndex(entries) {
  return entries.map(e => ({ words: konkaniWords(e.s), e }));
}

// Exact Konkani word first, then words that start with what was typed.
export function reverseSearch(index, query, limit = 30) {
  const q = plain(query).replace(/[^a-z ]/g, '').trim();
  if (q.length < 2) return [];
  const exact = [], starts = [];
  for (const it of index) {
    if (it.words.includes(q)) exact.push(it.e);
    else if (it.words.some(w => w.startsWith(q))) starts.push(it.e);
  }
  return [...exact, ...starts].slice(0, limit);
}
