import { useAppState } from '../context/AppState';
import { buildSections } from '../lib/schedule';

/** Sections + totals for a person right now. */
export function usePersonProgress(personId) {
  const { schedule, now, week, isChecked } = useAppState();
  const sections = buildSections(schedule[personId], now, week);
  let done = 0;
  let total = 0;
  for (const s of sections) {
    total += s.tasks.length;
    done += s.tasks.filter((t) => isChecked(s.scope, t.id)).length;
  }
  return { sections, done, total };
}
