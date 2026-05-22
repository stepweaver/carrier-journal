type StatCardProps = {
  label: string;
  value: string | number;
  hint?: string;
};

export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="cj-panel rounded-xl p-3">
      <p className="cj-kicker">{label}</p>
      <p className="mt-1 font-mono text-xl font-bold text-[var(--cj-text)]">
        {value}
      </p>
      {hint && (
        <p className="mt-0.5 font-mono text-xs text-[var(--cj-muted)]">{hint}</p>
      )}
    </div>
  );
}
