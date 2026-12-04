export default function TaskItem({ task, checked, onToggle }) {
  return (
    <li className={`task${checked ? ' is-done' : ''}`}>
      <label className="task__label">
        <input type="checkbox" className="task__input" checked={checked} onChange={onToggle} />
        <span className="task__box" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
        <span className="task__text">{task.text}</span>
        {task.shared && <span className="task__tag">Both</span>}
      </label>
    </li>
  );
}
