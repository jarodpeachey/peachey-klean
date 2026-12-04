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

// A fixed Monday everything rotates from.
const ROTATION_EPOCH = new Date(2024, 0, 1);

function weeksSinceEpoch(date) {
  return Math.round((weekStart(date) - ROTATION_EPOCH) / (7 * DAY_MS));
}

/** Which of the 4 weekly chores is active (1-4). offset lets the user re-align it. */
export function rotationWeek(date, offset = 0) {
  return ((((weeksSinceEpoch(date) + offset) % 4) + 4) % 4) + 1;
}

/** The offset that makes `wanted` (1-4) the current week. */
export function offsetFor(date, wanted) {
  return ((((wanted - 1 - weeksSinceEpoch(date)) % 4) + 4) % 4);
}

export function formatLongDate(date) {
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
}

export function daysBetween(aKey, bKey) {
  return Math.round((new Date(bKey + 'T00:00') - new Date(aKey + 'T00:00')) / DAY_MS);
}
