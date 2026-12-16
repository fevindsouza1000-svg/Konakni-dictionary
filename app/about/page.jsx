export default function About() {
  return (
    <div className="space-y-3 rounded-2xl bg-white/80 p-5 leading-relaxed shadow-md">
      <h1 className="text-2xl font-bold text-teal-800">About this dictionary</h1>
      <p>All translations come from <em>An English–Konkani Dictionary</em> by A. F. X. Maffei (Mangalore, 1883). Nothing is machine-translated or invented.</p>
      <p>Every entry shows the printed page it comes from. The book’s own list of corrections has been applied.</p>
      <p>Konkani is written in the book’s Roman spelling. You can type without accent marks: “padri” finds “pādri”.</p>
      <p className="text-sm text-stone-600">Known limits: some entries in the second half of the book may have small accent-mark slips (for example ā written as ă). Entries marked for checking show a note.</p>
    </div>
  );
}
