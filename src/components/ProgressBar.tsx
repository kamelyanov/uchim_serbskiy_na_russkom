interface Props {
  value: number;
  label: string;
  className?: string;
}

export function ProgressBar({ value, label, className = '' }: Props) {
  const safeValue = Math.min(100, Math.max(0, value));
  return (
    <div
      className={`h-2 overflow-hidden rounded-full bg-secondary ${className}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(safeValue)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full rounded-full bg-[hsl(var(--primary))] transition-all" style={{ width: `${safeValue}%` }} />
    </div>
  );
}
