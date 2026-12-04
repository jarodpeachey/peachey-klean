import { useAppState } from '../context/AppState';
import { buildSections } from '../lib/schedule';

/** Sections for a person right now, plus today's totals (every day + today's reset). */
export function usePersonProgress(personId) {
  const { schedule, now, week, isChecked } = useAppState();
  const sections = buildSections(schedule[personId], now, week);
  const count = (list) => {
    const tasks = list.flatMap((s) => s.tasks.map((t) => [s.scope, t.id]));
    return { done: tasks.filter(([scope, id]) => isChecked(scope, id)).length, total: tasks.length };
  };
  const today = count(sections.filter((s) => s.scope === 'day'));
  const deep = count(sections.filter((s) => s.key === 'deep'));
  return { sections, ...today, deep };
}
