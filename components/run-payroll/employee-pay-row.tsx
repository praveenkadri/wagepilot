import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { CheckboxInput } from "@/components/ui/input";
import { StatusBadge } from "@/components/ui/status-badge";
import { computeEmployee, formatCurrency, getBlockingSetupReason } from "@/lib/run-payroll/calculations";
import { employeeRowStatus } from "@/lib/run-payroll/status-mappings";
import type { EmployeePayrollLine } from "@/lib/run-payroll/types";

type EmployeePayRowProps = {
  employee: EmployeePayrollLine;
  onEdit: () => void;
  onToggleIncluded: (included: boolean) => void;
};

function getStatus(employee: EmployeePayrollLine): {
  label: string;
  tone: "success" | "attention" | "info" | "error" | "neutral";
} {
  if (employee.excluded) {
    return employeeRowStatus.excluded;
  }

  const computed = computeEmployee(employee);

  if (computed.issues.some((issue) => issue.severity === "blocking")) {
    return employeeRowStatus.blocking;
  }

  if (computed.issues.some((issue) => issue.severity === "warning")) {
    return employeeRowStatus.warning;
  }

  if (computed.issues.some((issue) => issue.severity === "informational")) {
    return employeeRowStatus.informational;
  }

  return employeeRowStatus.ready;
}

export function EmployeePayRow({ employee, onEdit, onToggleIncluded }: EmployeePayRowProps) {
  const computed = computeEmployee(employee);
  const status = getStatus(employee);
  const hasBlockingIssue = computed.issues.some((issue) => issue.severity === "blocking");
  const hasWarningIssue = !hasBlockingIssue && computed.issues.some((issue) => issue.severity === "warning");
  const primaryIssue =
    computed.issues.find((issue) => issue.severity === "blocking")
    ?? computed.issues.find((issue) => issue.severity === "warning")
    ?? computed.issues.find((issue) => issue.severity === "informational");
  const exclusionReason = employee.excluded ? getBlockingSetupReason(employee) : null;

  return (
    <tr
      className={cn(
        "group min-h-[88px] border-b border-[var(--border)] bg-[var(--surface)] transition-colors duration-[var(--motion-fast)] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)]",
        employee.excluded && "opacity-65"
      )}
    >
      <td className="px-5 py-4">
        <div className="flex items-start gap-3">
          {hasBlockingIssue ? (
            <span aria-hidden="true" className="mt-1.5 h-6 w-1 rounded-full bg-[var(--error-200)]" />
          ) : null}
          <div className="min-w-0">
            <button
              type="button"
              onClick={onEdit}
              className="text-left text-[15px] font-medium text-text-primary transition-colors duration-[var(--motion-fast)] [transition-timing-function:var(--ease-premium)] hover:text-[var(--bronze-600)]"
              aria-label={`Open ${employee.name} details`}
            >
              {employee.name}
            </button>
            <div className="mt-1 text-xs text-text-secondary">{employee.title}</div>
            {employee.excluded && exclusionReason ? (
              <div className="mt-1 text-xs text-text-muted">{exclusionReason}</div>
            ) : null}
            {!employee.excluded && primaryIssue ? (
              <div className="mt-1 inline-flex items-start gap-1.5 text-xs text-text-muted">
                {(hasBlockingIssue || hasWarningIssue) ? (
                  <CircleAlert
                    aria-hidden="true"
                    className={cn(
                      "mt-px h-3.5 w-3.5 shrink-0",
                      hasBlockingIssue ? "text-[var(--error-600)]" : "text-text-secondary"
                    )}
                  />
                ) : null}
                <span>{primaryIssue.message}</span>
              </div>
            ) : null}
          </div>
        </div>
      </td>

      <td className="px-5 py-4 text-sm text-text-secondary">{employee.payType}</td>

      <td className="px-5 py-4">
        <StatusBadge tone={status.tone}>
          {status.label}
        </StatusBadge>
      </td>

      <td className="px-5 py-4 text-right text-sm font-semibold tabular-nums text-text-primary">
        {formatCurrency(Math.max(computed.grossPay, 0))}
      </td>

      <td className="px-5 py-4">
        <label className="inline-flex w-full items-center justify-end" onClick={(event) => event.stopPropagation()}>
          <CheckboxInput
            checked={!employee.excluded}
            onChange={(event) => onToggleIncluded(event.target.checked)}
            onClick={(event) => event.stopPropagation()}
            className="duration-[var(--motion-fast)]"
            aria-label={`Include ${employee.name} in payroll`}
          />
          <span className="sr-only">Include</span>
        </label>
      </td>
    </tr>
  );
}
