import { CircleAlert, CircleCheck } from "lucide-react";
import type { PayrollIssue } from "@/lib/run-payroll/types";
import { StatusBadge } from "@/components/ui/status-badge";

type WarningsCardProps = {
  warnings: PayrollIssue[];
};

const severityTone: Record<PayrollIssue["severity"], string> = {
  informational: "text-text-secondary",
  warning: "text-[var(--attention-600)]",
  blocking: "text-[var(--error-600)]",
};

export function WarningsCard({ warnings }: WarningsCardProps) {
  const blockingCount = warnings.filter((issue) => issue.severity === "blocking").length;

  return (
    <div className="surface-card p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Payroll checks</h3>
        <StatusBadge tone={blockingCount > 0 ? "error" : warnings.length > 0 ? "attention" : "success"}>
          {blockingCount > 0 ? `${blockingCount} blocking` : warnings.length > 0 ? `${warnings.length} review` : "All clear"}
        </StatusBadge>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {warnings.length === 0 ? (
          <p className="flex items-center gap-2 rounded-[10px] bg-[var(--success-50)] px-2.5 py-1.5 text-sm text-[var(--success-600)]">
            <CircleCheck className="h-4 w-4" />
            No payroll blockers detected.
          </p>
        ) : (
          warnings.slice(0, 6).map((warning) => (
            <div
              key={warning.id}
              className="flex items-start gap-2 rounded-[10px] bg-transparent px-2.5 py-1.5 text-sm text-text-secondary transition-colors duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)]"
            >
              <CircleAlert className={`mt-0.5 h-4 w-4 shrink-0 opacity-60 ${severityTone[warning.severity]}`} />
              <span>{warning.message}</span>
            </div>
          ))
        )}
      </div>

      {blockingCount > 0 ? (
        <p className="mt-2.5 text-xs text-[var(--error-600)]">
          {blockingCount} blocking issue{blockingCount > 1 ? "s" : ""} must be resolved before submission.
        </p>
      ) : null}
    </div>
  );
}
