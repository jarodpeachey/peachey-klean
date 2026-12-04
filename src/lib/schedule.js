import { parseCsv, toCsv } from './csv';
import { DAY_NAMES, saturdayOf } from './dates';
import { PERSON_IDS } from '../data/people';
import { DAY_THEMES, DEEP_CLEAN } from '../data/days';

const emptyPerson = () => ({
  everyday: [],
  days: Object.fromEntries(DAY_NAMES.map((d) => [d, []])),
  weeks: { 1: [], 2: [], 3: [], 4: [] },
});

function normalizePeople(value) {
  const v = value.trim().toLowerCase();
  if (['alexandria', 'wife', 'her', 'she'].includes(v)) return ['alexandria'];
  if (['jarod', 'husband', 'him', 'his', 'he'].includes(v)) return ['jarod'];
  if (['both', 'all', 'us', 'everyone'].includes(v)) return [...PERSON_IDS];
  return null;
}

/** Returns { type: 'everyday' } | { type: 'day', day } | { type: 'week', week } | null */
function normalizeSection(value) {
  const v = value.trim().toLowerCase();
  if (/^(every\s*day|everyday|daily|all days)$/.test(v)) return { type: 'everyday' };
  const day = DAY_NAMES.find((d) => v.startsWith(d.slice(0, 3).toLowerCase()));
  if (day) return { type: 'day', day };
  const wk = v.match(/^(?:week(?:ly)?\s*|w)?([1-4])$/);
  if (wk) return { type: 'week', week: Number(wk[1]) };
  return null;
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * CSV columns: person, section, task
 *   person:  alexandria | jarod | both  (wife / husband also accepted)
 *            "both" rows become shared reminders: shown in a pop-up, not checkable or counted.
 *   section: Everyday | Monday…Sunday | Week 1…Week 4 (monthly deep clean)
 */
export function parseSchedule(text) {
  const rows = parseCsv(text || '');
  const schedule = Object.fromEntries(PERSON_IDS.map((id) => [id, emptyPerson()]));
  schedule.reminders = []; // { text, section: 'Everyday' | day name | 'Week n' }
  const errors = [];
  const seen = new Set();
  let count = 0;

  let cols = { person: 0, section: 1, task: 2 };
  if (rows.length) {
    const header = rows[0].map((h) => h.trim().toLowerCase());
    if (header.includes('task')) {
      cols = {
        person: header.findIndex((h) => ['person', 'who', 'owner'].includes(h)),
        section: header.findIndex((h) => ['section', 'when', 'day', 'frequency', 'type'].includes(h)),
        task: header.indexOf('task'),
      };
      rows.shift();
      if (cols.person < 0 || cols.section < 0) {
        return { schedule, count: 0, errors: ['Header needs columns: person, section, task'] };
      }
    }
  }

  rows.forEach((r, i) => {
    const line = i + 2;
    const people = normalizePeople(r[cols.person] ?? '');
    const section = normalizeSection(r[cols.section] ?? '');
    const task = (r[cols.task] ?? '').trim();
    if (!task) return errors.push(`Row ${line}: missing task`);
    if (!people) return errors.push(`Row ${line}: unknown person "${r[cols.person]}"`);
    if (!section) return errors.push(`Row ${line}: unknown section "${r[cols.section]}"`);

    if (people.length > 1) {
      const label = section.type === 'everyday' ? 'Everyday' : section.type === 'day' ? section.day : `Week ${section.week}`;
      schedule.reminders.push({ text: task, section: label });
      count++;
      return;
    }

    for (const p of people) {
      const key = section.type === 'everyday' ? 'everyday' : section.type === 'day' ? section.day : `week${section.week}`;
      let id = `${p}:${key}:${slug(task)}`;
      for (let n = 2; seen.has(id); n++) id = `${p}:${key}:${slug(task)}-${n}`;
      seen.add(id);

      const item = { id, text: task };
      const target = schedule[p];
      if (section.type === 'everyday') target.everyday.push(item);
      else if (section.type === 'day') target.days[section.day].push(item);
      else target.weeks[section.week].push(item);
      count++;
    }
  });

  return { schedule, count, errors };
}

export function scheduleToCsv(schedule) {
  const rows = [['person', 'section', 'task']];
  for (const p of PERSON_IDS) {
    const s = schedule[p];
    s.everyday.forEach((t) => rows.push([p, 'Everyday', t.text]));
    DAY_NAMES.forEach((d) => s.days[d].forEach((t) => rows.push([p, d, t.text])));
    [1, 2, 3, 4].forEach((w) => s.weeks[w].forEach((t) => rows.push([p, `Week ${w}`, t.text])));
  }
  schedule.reminders.forEach((r) => rows.push(['both', r.section, r.text]));
  return toCsv(rows);
}

/** Shared reminders that apply on this date (every day, today's weekday, this week's deep clean). */
export function remindersFor(reminders, date, week) {
  const today = DAY_NAMES[date.getDay()];
  return reminders.filter((r) => r.section === 'Everyday' || r.section === today || r.section === `Week ${week}`);
}

/** Ordered sections for one person on one date: monthly deep clean (pinned) → every day → today. */
export function buildSections(personSchedule, date, week) {
  const today = DAY_NAMES[date.getDay()];
  const theme = DAY_THEMES[today];
  const deep = week ? DEEP_CLEAN[week] : null;
  const sat = saturdayOf(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return [
    {
      key: 'deep',
      scope: 'week',
      pinned: true,
      collapsible: true,
      defaultOpen: date.getDay() === 6, // open on Saturday, collapsed otherwise
      eyebrow: deep ? `Pinned · Monthly Deep Clean · Week ${week}` : 'Pinned · Monthly Deep Clean',
      title: deep ? deep.name : 'Catch-up Week',
      note: deep
        ? `Planned for Saturday, ${sat}. Move bigger tasks to any day this week.`
        : 'Fifth Saturday this month, so no deep clean is scheduled.',
      color: deep?.color,
      tasks: week ? personSchedule.weeks[week] : [],
      emptyText: 'Finish anything you moved, or take the time off.',
    },
    {
      key: 'everyday',
      scope: 'day',
      eyebrow: 'Daily Responsibilities',
      title: 'Every Day',
      tasks: personSchedule.everyday,
      emptyText: 'Nothing here yet.',
    },
    {
      key: 'today',
      scope: 'day',
      eyebrow: today,
      title: theme?.name ?? today,
      note: theme?.time ? `Time goal: ${theme.time}` : undefined,
      color: theme?.color,
      tasks: personSchedule.days[today],
      emptyText: `Nothing extra on ${today}s.`,
    },
  ];
}
