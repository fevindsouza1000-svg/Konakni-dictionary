// Turns data/entries.json (from Phase 2) into the small file the app loads.
// Nothing is added or changed: only fields are renamed to keep the file small.
// Set SAMPLE=1 to build only a sample (used while designing the screens).
import fs from 'node:fs';
const all = JSON.parse(fs.readFileSync('data/entries.json', 'utf8'));
let list = all;
if (process.env.SAMPLE) list = all.filter(e => /^(Go|Gr|Gl)/.test(e.headword));
const out = list.map(e => ({
  i: e.id, h: e.headword, p: e.part_of_speech,
  s: e.senses.map(s => s.text), x: e.see_also,
  pg: e.source.pdf_page, pp: e.source.printed_page, c: e.source.column,
  f: e.review.flags.length > 0 ? 1 : 0,
}));
fs.mkdirSync('public/data', { recursive: true });
fs.writeFileSync('public/data/entries.json', JSON.stringify(out));
console.log(`Wrote ${out.length} entries to public/data/entries.json`);
