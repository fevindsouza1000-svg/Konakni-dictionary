// Word of the day: the same word for everyone on a given date,
// chosen from entries that are not marked for checking.
export function wordOfTheDay(entries, date = new Date()) {
  const pool = entries.filter(e => !e.f && e.s.length > 0 && /^[A-Z][a-z]+$/.test(e.h));
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return pool[(day * 7919) % pool.length];
}
