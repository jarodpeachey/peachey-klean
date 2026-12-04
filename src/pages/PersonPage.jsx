import { useAppState } from '../context/AppState';
import { formatLongDate } from '../lib/dates';
import TaskSection from '../components/TaskSection';
import ProgressBar from '../components/ProgressBar';
import { usePersonProgress } from '../components/usePersonProgress';
import Reminders from '../components/Reminders';

export default function PersonPage({ person }) {
  const { now } = useAppState();
  const { sections, done, total } = usePersonProgress(person.id);

  return (
    <main className="page page--person">
      <header className="page-head">
        <p className="eyebrow">{formatLongDate(now)}</p>
        <h1 className="page-head__title">{person.label}</h1>
        <ProgressBar done={done} total={total} suffix="today" label={`${person.label} progress today`} />
        {total > 0 && done === total && <p className="page-head__done">Today's list is done. Enjoy your evening.</p>}
        <Reminders />
      </header>

      {sections.map((s) => (
        <TaskSection key={s.key} section={s} />
      ))}
    </main>
  );
}
