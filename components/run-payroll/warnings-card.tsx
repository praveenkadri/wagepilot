import { CircleAlert, CircleCheck } from "lucide-react";
import type { PayrollIssue } from "@/lib/run-payroll/types";
import { StatusBadge } from "@/components/ui/status-badge";

type WarningsCardProps = {
  warnings: PayrollIssue[];
};

export function WarningsCard({ warnings }: WarningsCardProps) {
  const blockingCount = warnings.filter((issue) => issue.severity === "blocking").length;
  const warningCount = warnings.filter((issue) => issue.severity === "warning").length;
  const infoCount = warnings.filter((issue) => issue.severity === "informational").length;

  return (
    <div className="surface-card p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Run status</h3>
        <StatusBadge tone={blockingCount > 0 ? "error" : warnings.length > 0 ? "neutral" : "success"}>
          {blockingCount > 0 ? `${blockingCount} blocking` : warnings.length > 0 ? `${warnings.length} review` : "All clear"}
        </StatusBadge>
      </div>

      <div className="mt-3 space-y-2 text-sm">
        <p className="flex items-center justify-between rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-text-secondary">
          <span className="inline-flex items-center gap-2">
            {blockingCount > 0 ? (
              <CircleAlert className="h-4 w-4 text-[var(--error-600)]" />
            ) : (
              <CircleCheck className="h-4 w-4 text-[var(--success-600)]" />
            )}
            Blocking issues
          </span>
          <span className="font-medium text-text-primary">{blockingCount}</span>
        </p>
        <p className="flex items-center justify-between rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-text-secondary">
          <span>Warnings</span>
          <span className="font-medium text-text-primary">{warningCount}</span>
        </p>
        <p className="flex items-center justify-between rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-text-secondary">
          <span>Advisory checks</span>
          <span className="font-medium text-text-primary">{infoCount}</span>
        </p>
      </div>

      <p className="mt-2.5 text-xs text-text-muted">
        {blockingCount > 0
          ? "Resolve blocking items in the table before continuing."
          : "Use row details for any non-blocking review items."}
      </p>
    </div>
  );
}
