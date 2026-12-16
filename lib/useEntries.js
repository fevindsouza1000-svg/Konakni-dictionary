'use client';
import { useEffect, useState } from 'react';

// Loads the dictionary file once and keeps it in memory.
let cache = null;
export function useEntries() {
  const [entries, setEntries] = useState(cache);
  useEffect(() => {
    if (cache) return;
    // Relative path, so it works both on the live site and in a preview folder.
    fetch('data/entries.json').then(r => r.json()).then(d => { cache = d; setEntries(d); });
  }, []);
  return entries;
}
