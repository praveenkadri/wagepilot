import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatCurrency } from "@/lib/run-payroll/calculations";
import { reviewSummaryMeta } from "@/lib/run-payroll/mock-data";
import type { PayrollTotals } from "@/lib/run-payroll/types";

type ReviewSummaryProps = {
  totals: PayrollTotals;
  warningCount: number;
  excludedEmployeesCount: number;
};

export function ReviewSummary({ totals, warningCount, excludedEmployeesCount }: ReviewSummaryProps) {
  return (
    <Card className="surface-card mt-6 px-6 pb-6 pt-6 sm:px-7">
      <h2 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">Payroll overview</h2>
      <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 xl:grid-cols-4">
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Company</dt>
          <dd className="mt-1.5 text-sm font-medium text-text-primary">{reviewSummaryMeta.companyName}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Pay period</dt>
          <dd className="mt-1.5 text-sm font-medium text-text-primary">{reviewSummaryMeta.periodLabel}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Pay date</dt>
          <dd className="mt-1.5 text-sm font-medium text-text-primary">{reviewSummaryMeta.payDateLabel}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Employees</dt>
          <dd className="mt-1.5 text-sm font-medium text-text-primary">{totals.includedEmployees}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Total gross pay</dt>
          <dd className="mt-1.5 text-sm font-medium text-text-primary">
            {formatCurrency(totals.grossPay)}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Total deductions</dt>
          <dd className="mt-1.5 text-sm font-medium text-text-primary">{formatCurrency(totals.deductions)}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Employer contributions</dt>
          <dd className="mt-1.5 text-sm font-medium text-text-primary">
            {formatCurrency(totals.employerContributions)}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Total net payroll</dt>
          <dd className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-text-primary">
            {formatCurrency(totals.netPayroll)}
          </dd>
        </div>
      </dl>

      {excludedEmployeesCount > 0 ? (
        <div className="mt-4 rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-3.5 py-3 text-sm">
          <p className="font-medium text-text-primary">
            {excludedEmployeesCount} employee{excludedEmployeesCount > 1 ? "s are" : " is"} excluded from this payroll.
          </p>
          <p className="mt-1 text-text-secondary">Excluded records are saved and can be corrected for a future run.</p>
        </div>
      ) : null}

      <div className="mt-3 flex items-center gap-2 text-xs text-text-secondary">
        <StatusBadge tone={warningCount > 0 ? "attention" : "success"}>
          {warningCount > 0
            ? `${warningCount} item${warningCount > 1 ? "s" : ""} need review`
            : "All calculations verified"}
        </StatusBadge>
      </div>
    </Card>
  );
}
