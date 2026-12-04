export default function ProgressBar({ done, total, label, suffix }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="progress__track">
        <div className="progress__fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress__label">
        {done} of {total} done{suffix ? ` ${suffix}` : ''}
      </span>
    </div>
  );
}
