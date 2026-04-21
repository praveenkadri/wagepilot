import { StatusBadge } from "@/components/ui/status-badge";

export function StepTwoSummaryRail() {
  return (
    <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
      <div className="surface-card p-4">
        <div>
          <StatusBadge tone="attention" size="md">
            Payroll summary
          </StatusBadge>
        </div>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex items-center justify-between text-text-secondary">
            <span>Employees included</span>
            <span className="font-medium text-text-primary">4</span>
          </div>
          <div className="flex items-center justify-between text-text-secondary">
            <span>Total earnings</span>
            <span className="font-medium text-text-primary">$9,770.00</span>
          </div>
          <div className="flex items-center justify-between text-text-secondary">
            <span>Total deductions</span>
            <span className="font-medium text-text-primary">$1,985.60</span>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-text-secondary">
            <span>Estimated payout</span>
            <span className="text-base font-semibold text-text-primary">
              $7,784.40
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
            Pay period
          </div>
          <div className="mt-2 text-sm font-medium text-text-primary">
            Apr 15 - Apr 28, 2026
          </div>
          <div className="mt-1 text-sm text-text-secondary">Pay date: Apr 30, 2026</div>
        </div>
      </div>

      <div className="surface-card p-4">
        <h3 className="text-base font-semibold tracking-[-0.01em] text-text-primary">
          Review checks
        </h3>

        <ul className="mt-4 space-y-3 text-sm text-text-secondary">
          <li className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2">
            Overtime spikes verified
          </li>
          <li className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2">
            Reimbursements attached to receipts
          </li>
          <li className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2">
            Bank accounts still valid
          </li>
        </ul>
      </div>
    </aside>
  );
}
