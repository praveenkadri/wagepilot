import { formatCurrency } from "@/lib/run-payroll/calculations";
import type { PayrollTotals } from "@/lib/run-payroll/types";

type PayrollSummaryCardProps = {
  totals: PayrollTotals;
};

export function PayrollSummaryCard({ totals }: PayrollSummaryCardProps) {
  return (
    <div className="surface-card p-4">
      <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-text-secondary">
        Payroll summary
      </div>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between text-text-secondary/95">
          <span>Gross pay</span>
          <span className="font-medium text-text-primary">{formatCurrency(totals.grossPay)}</span>
        </div>
        <div className="flex items-center justify-between text-text-secondary/95">
          <span>Deductions</span>
          <span className="font-medium text-text-primary">{formatCurrency(totals.deductions)}</span>
        </div>
        <div className="flex items-center justify-between text-text-secondary/95">
          <span>Employer contributions</span>
          <span className="font-medium text-text-primary">
            {formatCurrency(totals.employerContributions)}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-text-secondary/95">
          <span>Net payroll</span>
          <span className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
            {formatCurrency(totals.netPayroll)}
          </span>
        </div>
      </div>
    </div>
  );
}
