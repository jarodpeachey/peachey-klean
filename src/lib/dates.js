export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_MS = 86400000;

/** Local YYYY-MM-DD */
export function dayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Monday 00:00 of the week containing date */
export function weekStart(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

/** The Saturday of the week (Mon–Sun) containing date. */
export function saturdayOf(date) {
  const d = weekStart(date);
  d.setDate(d.getDate() + 5);
  return d;
}

/**
 * Which monthly deep clean (1-4) belongs to this week, based on its Saturday:
 * 1st Saturday of the month → 1 … 4th → 4. A 5th Saturday returns null (catch-up week).
 */
export function deepCleanWeek(date) {
  const n = Math.ceil(saturdayOf(date).getDate() / 7);
  return n <= 4 ? n : null;
}

export function formatLongDate(date) {
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
}

export function daysBetween(aKey, bKey) {
  return Math.round((new Date(bKey + 'T00:00') - new Date(aKey + 'T00:00')) / DAY_MS);
}
