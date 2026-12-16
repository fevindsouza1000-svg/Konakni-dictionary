// Shows one dictionary entry exactly as printed, with its source page.
export default function EntryCard({ e, onSee }) {
  return (
    <article className="rounded-2xl border-l-4 border-teal-500 bg-white p-4 shadow-md">
      <h2 className="text-xl font-bold text-teal-800">
        {e.h} {e.p && <span className="ml-1 rounded-full bg-orange-100 px-2 py-0.5 align-middle text-sm font-medium italic text-orange-700">{e.p}</span>}
      </h2>
      <ol className="mt-2 space-y-1">
        {e.s.map((s, k) => (
          <li key={k} className="leading-relaxed">
            {e.s.length > 1 && <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-100 text-sm font-semibold text-teal-700">{k + 1}</span>}{s}
          </li>
        ))}
      </ol>
      {e.x.length > 0 && (
        <p className="mt-2 text-sm text-stone-600">See also:{' '}
          {e.x.map((w, k) => (
            <button key={k} onClick={() => onSee?.(w)} className="mr-2 rounded-full bg-violet-100 px-2 py-0.5 text-violet-700 hover:bg-violet-200">{w}</button>
          ))}
        </p>
      )}
      {e.f === 1 && (
        <p className="mt-2 rounded bg-amber-50 px-2 py-1 text-xs text-amber-800">
          This entry is marked for checking against the printed page.
        </p>
      )}
      <p className="mt-3 text-xs text-stone-500">📄 Source: printed page {e.pp}, column {e.c} (PDF page {e.pg})</p>
    </article>
  );
}
