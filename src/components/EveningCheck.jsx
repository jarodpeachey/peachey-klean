import { useId, useState } from 'react';
import { useAppState } from '../context/AppState';
import { PEOPLE } from '../data/people';
import { href } from '../lib/useRoute';
import TaskItem from './TaskItem';
import { usePersonProgress } from './usePersonProgress';

export const EVENING_HOUR = 19; // 7:00 PM

function PersonRemaining({ person }) {
  const { isChecked, toggle } = useAppState();
  const { remaining } = usePersonProgress(person.id);
  const [open, setOpen] = useState(false);
  const bodyId = useId();

  return (
    <div className={`evening__person section${open ? '' : ' is-collapsed'}`} data-theme={person.theme}>
      <button
        type="button"
        className="section__head section__toggle evening__head"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((o) => !o)}
      >
        <h3 className="section__title">{person.label}</h3>
        <span className="section__meta">
          <span className="section__count">{remaining.length ? `${remaining.length} left` : 'Done'}</span>
          <span className={`section__chevron${open ? ' is-open' : ''}`} aria-hidden="true" />
        </span>
      </button>
      {open && (
        <div id={bodyId}>
          {remaining.length ? (
            <ul className="task-list">
              {remaining.map((t) => (
                <TaskItem key={t.id} task={t} checked={isChecked(t.scope, t.id)} onToggle={() => toggle(t.scope, t.id)} />
              ))}
            </ul>
          ) : (
            <p className="section__empty">All caught up. Enjoy your evening.</p>
          )}
          <a className="evening__link" href={href(person.id)}>
            Open {person.label}'s full list →
          </a>
        </div>
      )}
    </div>
  );
}

/** Shown at the top of Home from 7 PM until midnight. */
export default function EveningCheck() {
  const { now } = useAppState();
  if (now.getHours() < EVENING_HOUR) return null;

  return (
    <section className="evening" aria-labelledby="evening-title">
      <p className="eyebrow">Evening check-in</p>
      <h2 id="evening-title" className="home-block__title">Still to Do Tonight</h2>
      {Object.values(PEOPLE).map((p) => (
        <PersonRemaining key={p.id} person={p} />
      ))}
    </section>
  );
}
