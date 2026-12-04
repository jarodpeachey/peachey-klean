import { useAppState } from '../context/AppState';
import { buildSections } from '../lib/schedule';

/** Sections for a person right now, today's totals (every day + today's reset), and what's still left. */
export function usePersonProgress(personId) {
  const { schedule, now, week, isChecked } = useAppState();
  const sections = buildSections(schedule[personId], now, week);
  const count = (list) => {
    const tasks = list.flatMap((s) => s.tasks.map((t) => [s.scope, t.id]));
    return { done: tasks.filter(([scope, id]) => isChecked(scope, id)).length, total: tasks.length };
  };
  const today = count(sections.filter((s) => s.scope === 'day'));
  const deep = count(sections.filter((s) => s.key === 'deep'));

  // Unchecked tasks due today: daily ones, plus the deep clean on the day it's open (Saturday).
  const remaining = sections
    .filter((s) => s.scope === 'day' || (s.key === 'deep' && s.defaultOpen))
    .flatMap((s) => s.tasks.filter((t) => !isChecked(s.scope, t.id)).map((t) => ({ ...t, scope: s.scope })));

  return { sections, ...today, deep, remaining };
}
