// Makes text easy to compare: lower case, accent marks removed.
// "Pādri" and "padri" both become "padri".
export function plain(text) {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}
