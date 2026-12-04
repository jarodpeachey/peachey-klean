import { useAppState } from '../context/AppState';
import TaskItem from './TaskItem';

export default function TaskSection({ section }) {
  const { isChecked, toggle } = useAppState();
  const { eyebrow, title, note, tasks, scope, pinned, emptyText, color } = section;
  const done = tasks.filter((t) => isChecked(scope, t.id)).length;
  const complete = tasks.length > 0 && done === tasks.length;

  return (
    <section
      className={`section${pinned ? ' section--pinned' : ''}${color ? ' section--tinted' : ''}${complete ? ' is-complete' : ''}`}
      style={color ? { '--tint': color } : undefined}
    >
      <header className="section__head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section__title">{title}</h2>
          {note && <p className="section__note">{note}</p>}
        </div>
        {tasks.length > 0 && (
          <span className="section__count">
            {done}/{tasks.length}
          </span>
        )}
      </header>

      {tasks.length ? (
        <ul className="task-list">
          {tasks.map((t) => (
            <TaskItem key={t.id} task={t} checked={isChecked(scope, t.id)} onToggle={() => toggle(scope, t.id)} />
          ))}
        </ul>
      ) : (
        <p className="section__empty">{emptyText}</p>
      )}
    </section>
  );
}
