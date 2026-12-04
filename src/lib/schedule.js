import { parseCsv, toCsv } from './csv';
import { DAY_NAMES } from './dates';
import { PERSON_IDS } from '../data/people';

const emptyPerson = () => ({
  everyday: [],
  days: Object.fromEntries(DAY_NAMES.map((d) => [d, []])),
  weeks: { 1: [], 2: [], 3: [], 4: [] },
});

function normalizePeople(value) {
  const v = value.trim().toLowerCase();
  if (['wife', 'her', 'she', 'w'].includes(v)) return ['wife'];
  if (['husband', 'him', 'his', 'he', 'h'].includes(v)) return ['husband'];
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
 *   person:  wife | husband | both
 *   section: Everyday | Monday…Friday | Week 1…Week 4
 */
export function parseSchedule(text) {
  const rows = parseCsv(text || '');
  const schedule = Object.fromEntries(PERSON_IDS.map((id) => [id, emptyPerson()]));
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
  return toCsv(rows);
}

/** Ordered sections for one person on one date: weekly (pinned) → every day → today. */
export function buildSections(personSchedule, date, week) {
  const today = DAY_NAMES[date.getDay()];
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  return [
    {
      key: 'weekly',
      scope: 'week',
      pinned: true,
      eyebrow: `Pinned · Week ${week} of 4`,
      title: 'This Week',
      note: 'Whenever it suits you before Sunday.',
      tasks: personSchedule.weeks[week],
      emptyText: 'No weekly project this week.',
    },
    {
      key: 'everyday',
      scope: 'day',
      eyebrow: 'The Daily Ritual',
      title: 'Every Day',
      tasks: personSchedule.everyday,
      emptyText: 'Nothing here yet.',
    },
    {
      key: 'today',
      scope: 'day',
      eyebrow: 'On the Agenda',
      title: today,
      tasks: personSchedule.days[today],
      emptyText: weekend ? 'The weekend is yours. Rest well.' : `Nothing extra on ${today}s.`,
    },
  ];
}
