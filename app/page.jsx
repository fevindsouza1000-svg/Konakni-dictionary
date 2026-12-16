'use client';
import { useMemo, useState } from 'react';
import EntryCard from '../components/EntryCard';
import { useEntries } from '../lib/useEntries';
import { makeIndex, search } from '../lib/search';
import { makeReverseIndex, reverseSearch } from '../lib/reverse';
import { wordOfTheDay } from '../lib/daily';

export default function Home() {
  const entries = useEntries();
  const [q, setQ] = useState('');
  const [mode, setMode] = useState('en'); // 'en' = English→Konkani, 'kn' = Konkani→English

  // Search rules live in lib/search.js (exact, starts-with, then close spellings).
  const index = useMemo(() => (entries ? makeIndex(entries) : null), [entries]);
  const rindex = useMemo(() => (entries && mode === 'kn' ? makeReverseIndex(entries) : null), [entries, mode]);
  const { results, fuzzy } = useMemo(() => {
    if (mode === 'kn') return { results: rindex ? reverseSearch(rindex, q) : [], fuzzy: false };
    return index ? search(index, q) : { results: [], fuzzy: false };
  }, [index, rindex, mode, q]);
  const daily = useMemo(() => (entries ? wordOfTheDay(entries) : null), [entries]);
  const tab = on => 'flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ' +
    (on ? 'bg-teal-600 text-white shadow' : 'text-teal-800 hover:bg-white/60');

  return (
    <div>
      <div className="mb-3 flex gap-1 rounded-2xl bg-teal-100/70 p-1">
        <button className={tab(mode === 'en')} onClick={() => setMode('en')}>English → Konkani</button>
        <button className={tab(mode === 'kn')} onClick={() => setMode('kn')}>Konkani → English</button>
      </div>
      <label htmlFor="q" className="sr-only">Search</label>
      <input
        id="q" type="search" autoFocus value={q} onChange={ev => setQ(ev.target.value)}
        placeholder={mode === 'en' ? 'Type an English word…' : 'Type a Konkani word, e.g. ghar…'}
        className="w-full rounded-2xl border-2 border-orange-200 bg-white px-5 py-3 text-lg shadow-md outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
      />
      <div className="mt-4 space-y-3">
        {!entries && <p className="text-stone-500">Loading dictionary…</p>}
        {entries && !q && (
          <>
            <p className="rounded-2xl bg-white/70 p-4 text-teal-900">Search <b className="text-orange-600">{entries.length.toLocaleString()}</b> entries from Maffei’s English–Konkani Dictionary (1883).</p>
            {daily && (
              <div>
                <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-orange-600">🌟 Word of the day</h2>
                <EntryCard e={daily} onSee={w => { setMode('en'); setQ(w); }} />
              </div>
            )}
          </>
        )}
        {mode === 'kn' && q && results.length > 0 && (
          <p className="text-sm text-teal-800">English entries whose Konkani text contains “{q}”:</p>
        )}
        {entries && q && results.length === 0 && (
          <p className="rounded-2xl border-l-4 border-rose-400 bg-rose-50 p-4 text-rose-800">No translation found in this dictionary.</p>
        )}
        {fuzzy && (
          <p className="rounded-2xl bg-amber-50 px-4 py-2 text-amber-800">Exact word not found. Did you mean:</p>
        )}
        {results.map(e => <EntryCard key={e.i} e={e} onSee={w => { setMode('en'); setQ(w); }} />)}
      </div>
    </div>
  );
}
