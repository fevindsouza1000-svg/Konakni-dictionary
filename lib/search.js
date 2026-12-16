// The dictionary's search rules.
// 1. Exact headword match first.
// 2. Then headwords that start with what was typed.
// 3. If there are few results, close spellings (typos), nearest first.
// Accent marks and capital letters are ignored. Nothing is ever invented:
// an empty list means "No translation found in this dictionary."
import { plain } from './normalize.js';

// Build once: a plain-text key for every entry.
export function makeIndex(entries) {
  return entries.map(e => ({ key: plain(e.h), e }));
}

// Edit distance between two words, stopping early once it passes max.
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

export function search(index, query, limit = 30) {
  const q = plain(query);
  if (!q) return { results: [], fuzzy: false };
  const exact = [], starts = [];
  for (const it of index) {
    if (it.key === q) exact.push(it.e);
    else if (it.key.startsWith(q)) starts.push(it.e);
  }
  starts.sort((a, b) => a.h.length - b.h.length);
  let results = [...exact, ...starts];
  let fuzzy = false;
  if (results.length < 3 && q.length >= 3) {
    const max = q.length <= 5 ? 1 : 2;
    const near = [];
    for (const it of index) {
      if (it.key === q || it.key.startsWith(q)) continue;
      const d = distance(q, it.key, max);
      if (d <= max) near.push([d, it.e]);
    }
    near.sort((a, b) => a[0] - b[0]);
    if (near.length) fuzzy = results.length === 0;
    results = results.concat(near.map(n => n[1]));
  }
  return { results: results.slice(0, limit), fuzzy };
}
