import { ArrowUpRight } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string;
  change: string;
  helper: string;
};

export function MetricCard({
  label,
  value,
  change,
  helper,
}: MetricCardProps) {
  const isPositive = change.startsWith("+");

  return (
    <div className="metric-soft p-4 transition-[background-color,border-color,box-shadow] duration-150 [transition-timing-function:var(--ease-premium)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:shadow-[var(--shadow-soft)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-text-muted">{label}</div>
          <div className="mt-3 text-[24px] font-semibold tracking-[-0.045em] text-text-primary sm:text-[28px]">
            {value}
          </div>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--bronze-500)] transition-colors duration-150">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
            isPositive
              ? "bg-[var(--success-50)] text-[var(--success-600)]"
              : "bg-[var(--surface-soft)] text-text-secondary"
          }`}
        >
          {change}
        </span>
        <span className="text-xs text-text-secondary">{helper}</span>
      </div>
    </div>
  );
}
