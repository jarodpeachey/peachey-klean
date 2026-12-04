import { useAppState } from '../context/AppState';
import { offsetFor } from '../lib/dates';

export default function WeekPicker() {
  const { week, now, setWeekOffset } = useAppState();
  return (
    <div className="week-picker">
      <span className="week-picker__label">This week is</span>
      <div className="week-picker__options" role="radiogroup" aria-label="Current rotation week">
        {[1, 2, 3, 4].map((w) => (
          <button
            key={w}
            type="button"
            role="radio"
            aria-checked={week === w}
            className={`chip${week === w ? ' is-active' : ''}`}
            onClick={() => setWeekOffset(offsetFor(now, w))}
          >
            Week {w}
          </button>
        ))}
      </div>
    </div>
  );
}
