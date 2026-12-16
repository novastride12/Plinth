export function ProgressRing({ value, label }: { value: number; label: string }) {
  const percentage = Math.round(Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0)));
  return (
    <span className="progress-ring" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}
      style={{ background: `conic-gradient(var(--accent-brass) ${percentage}%, var(--outline) 0)` }}>
      <span aria-hidden="true">{percentage}%</span>
    </span>
  );
}
