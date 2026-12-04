import { useRef, useState } from 'react';
import { useAppState } from '../context/AppState';
import { parseSchedule, scheduleToCsv } from '../lib/schedule';

export default function ScheduleSettings() {
  const { schedule, importSchedule, isCustomSchedule, importMeta } = useAppState();
  const fileRef = useRef(null);
  const [message, setMessage] = useState(null);

  async function onFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const text = await file.text();
    const result = parseSchedule(text);
    if (result.count === 0) {
      setMessage({ kind: 'error', text: result.errors[0] || 'No tasks found in that file.' });
      return;
    }
    importSchedule(text, file.name);
    const skipped = result.errors.length;
    setMessage({
      kind: skipped ? 'warn' : 'ok',
      text: `Imported ${result.count} tasks.` + (skipped ? ` Skipped ${skipped} row(s): ${result.errors.slice(0, 3).join('; ')}` : ''),
    });
  }

  function onExport() {
    const blob = new Blob([scheduleToCsv(schedule)], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: 'peachey-klean-schedule.csv' });
    a.click();
    URL.revokeObjectURL(url);
  }

  function onReset() {
    if (window.confirm('Go back to the built-in schedule? Your imported CSV will be removed from this phone.')) {
      importSchedule(null);
      setMessage({ kind: 'ok', text: 'Back to the built-in schedule.' });
    }
  }

  return (
    <div className="settings">
      <p className="settings__source">
        Using{' '}
        {isCustomSchedule ? (
          <>
            <strong>{importMeta?.fileName || 'imported CSV'}</strong>
            {importMeta?.at && <> · {new Date(importMeta.at).toLocaleDateString()}</>}
          </>
        ) : (
          <strong>the built-in schedule</strong>
        )}
      </p>

      <div className="settings__actions">
        <input ref={fileRef} type="file" accept=".csv,text/csv" hidden onChange={onFile} />
        <button type="button" className="btn btn--primary" onClick={() => fileRef.current?.click()}>
          Import CSV
        </button>
        <button type="button" className="btn" onClick={onExport}>
          Download CSV
        </button>
        {isCustomSchedule && (
          <button type="button" className="btn btn--ghost" onClick={onReset}>
            Reset
          </button>
        )}
      </div>

      {message && <p className={`notice notice--${message.kind}`}>{message.text}</p>}

      <details className="settings__help">
        <summary>CSV format</summary>
        <p>Three columns with a header row. Tip: download the current CSV, edit it, then import it back.</p>
        <pre>{`person,section,task
alexandria,Everyday,Make the bed
jarod,Monday,Vacuum living room
both,Everyday,Hang up towels after use
alexandria,Week 1,Wash bed sheets`}</pre>
        <ul>
          <li><b>person</b>: alexandria, jarod, or both (both = a shared reminder, not a checkbox)</li>
          <li><b>section</b>: Everyday, Monday to Friday, or Week 1 to Week 4</li>
          <li><b>task</b>: the text to show (use quotes if it contains a comma)</li>
        </ul>
        <p>Check-offs stay put for any task whose wording is unchanged.</p>
      </details>
    </div>
  );
}
