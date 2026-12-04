import { useRef } from 'react';
import { useAppState } from '../context/AppState';
import { remindersFor } from '../lib/schedule';

/** "View reminders" button that opens the shared (both) reminders in a pop-up card. */
export default function Reminders() {
  const { schedule, now, week } = useAppState();
  const dialogRef = useRef(null);
  const items = remindersFor(schedule.reminders, now, week);
  if (!items.length) return null;

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" className="reminders-btn" onClick={() => dialogRef.current?.showModal()}>
        View reminders <span className="reminders-btn__count">{items.length}</span>
      </button>

      {/* Tapping the dimmed backdrop (the dialog element itself) closes it. */}
      <dialog ref={dialogRef} className="reminders" onClick={(e) => e.target === e.currentTarget && close()} aria-labelledby="reminders-title">
        <div className="reminders__head">
          <div>
            <p className="eyebrow">For both of you</p>
            <h2 id="reminders-title" className="section__title">Reminders</h2>
          </div>
          <button type="button" className="reminders__close" onClick={close} aria-label="Close reminders">
            ×
          </button>
        </div>
        <p className="reminders__note">Good habits to keep in mind. Nothing to check off.</p>
        <ul className="reminders__list">
          {items.map((r) => (
            <li key={r.section + r.text}>{r.text}</li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
