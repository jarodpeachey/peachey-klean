import { useEffect, useId, useState } from 'react';
import { useAppState } from '../context/AppState';
import TaskItem from './TaskItem';

export default function TaskSection({ section }) {
  const { isChecked, toggle } = useAppState();
  const { eyebrow, title, note, tasks, scope, pinned, emptyText, color, collapsible, defaultOpen = true } = section;
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();
  const done = tasks.filter((t) => isChecked(scope, t.id)).length;
  const complete = tasks.length > 0 && done === tasks.length;

  // Re-apply the default when it changes (e.g. the app stays open into Saturday).
  useEffect(() => setOpen(defaultOpen), [defaultOpen]);

  const heading = (
    <>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section__title">{title}</h2>
        {note && (open || !collapsible) && <p className="section__note">{note}</p>}
      </div>
      <span className="section__meta">
        {tasks.length > 0 && (
          <span className="section__count">
            {done}/{tasks.length}
          </span>
        )}
        {collapsible && <span className={`section__chevron${open ? ' is-open' : ''}`} aria-hidden="true" />}
      </span>
    </>
  );

  return (
    <section
      className={`section${pinned ? ' section--pinned' : ''}${color ? ' section--tinted' : ''}${complete ? ' is-complete' : ''}${
        collapsible && !open ? ' is-collapsed' : ''
      }`}
      style={color ? { '--tint': color } : undefined}
    >
      {collapsible ? (
        <button type="button" className="section__head section__toggle" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen((o) => !o)}>
          {heading}
        </button>
      ) : (
        <header className="section__head">{heading}</header>
      )}

      {(open || !collapsible) && (
        <div id={bodyId}>
          {tasks.length ? (
            <ul className="task-list">
              {tasks.map((t) => (
                <TaskItem key={t.id} task={t} checked={isChecked(scope, t.id)} onToggle={() => toggle(scope, t.id)} />
              ))}
            </ul>
          ) : (
            <p className="section__empty">{emptyText}</p>
          )}
        </div>
      )}
    </section>
  );
}
