import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/status-badge";
import { computeEmployee, formatCurrency, getBlockingSetupReason } from "@/lib/run-payroll/calculations";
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
    return {
      label: "Excluded",
      tone: "neutral",
    };
  }

  const computed = computeEmployee(employee);

  if (computed.issues.some((issue) => issue.severity === "blocking")) {
    return {
      label: "Blocking issue",
      tone: "error",
    };
  }

  if (computed.issues.some((issue) => issue.severity === "warning")) {
    return {
      label: "Needs review",
      tone: "attention",
    };
  }

  if (computed.issues.some((issue) => issue.severity === "informational")) {
    return {
      label: "Review note",
      tone: "info",
    };
  }

  return {
    label: "Ready",
    tone: "success",
  };
}

export function EmployeePayRow({ employee, onEdit, onToggleIncluded }: EmployeePayRowProps) {
  const computed = computeEmployee(employee);
  const status = getStatus(employee);
  const primaryIssue =
    computed.issues.find((issue) => issue.severity === "blocking")
    ?? computed.issues.find((issue) => issue.severity === "warning")
    ?? computed.issues.find((issue) => issue.severity === "informational");
  const exclusionReason = employee.excluded ? getBlockingSetupReason(employee) : null;

  return (
    <tr
      onClick={onEdit}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onEdit();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${employee.name} details`}
      className={cn(
        "group min-h-[88px] cursor-pointer border-b border-[var(--border)] bg-[var(--surface)] transition-colors duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)] focus-within:outline-none",
        employee.excluded && "opacity-65"
      )}
    >
      <td className="px-5 py-4">
        <div className="text-[15px] font-medium text-text-primary">{employee.name}</div>
        <div className="mt-1 text-xs text-text-secondary">{employee.title}</div>
        {employee.excluded && exclusionReason ? (
          <div className="mt-1 text-xs text-text-muted">{exclusionReason}</div>
        ) : null}
        {!employee.excluded && primaryIssue ? (
          <div className="mt-1 text-xs text-text-muted">{primaryIssue.message}</div>
        ) : null}
      </td>

      <td className="px-5 py-4 text-sm text-text-secondary">{employee.payType}</td>

      <td className="px-5 py-4">
        <StatusBadge tone={status.tone}>
          {status.label}
        </StatusBadge>
      </td>

      <td className="px-5 py-4 text-sm font-semibold text-text-primary">
        {formatCurrency(Math.max(computed.grossPay, 0))}
      </td>

      <td className="px-5 py-4">
        <label
          className="inline-flex items-center gap-2 text-[11px] text-text-secondary"
          onClick={(event) => event.stopPropagation()}
        >
          <input
            type="checkbox"
            checked={!employee.excluded}
            onChange={(event) => onToggleIncluded(event.target.checked)}
            onClick={(event) => event.stopPropagation()}
            className="h-4 w-4 rounded border-[var(--border-strong)] transition-colors duration-150 ease-out"
            aria-label={`Include ${employee.name} in payroll`}
          />
          Include
        </label>
      </td>
    </tr>
  );
}
