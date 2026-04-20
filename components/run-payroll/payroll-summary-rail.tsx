import type { PayrollIssue, PayrollTotals } from "@/lib/run-payroll/types";
import { PayrollSummaryCard } from "@/components/run-payroll/payroll-summary-card";
import { TrustCard } from "@/components/run-payroll/trust-card";
import { WarningsCard } from "@/components/run-payroll/warnings-card";

type PayrollSummaryRailProps = {
  totals: PayrollTotals;
  warnings: PayrollIssue[];
};

export function PayrollSummaryRail({ totals, warnings }: PayrollSummaryRailProps) {
  return (
    <aside className="space-y-3 animate-[payroll-rail-in_200ms_ease-out] xl:sticky xl:top-24 xl:self-start">
      <PayrollSummaryCard totals={totals} />
      <WarningsCard warnings={warnings} />
      <TrustCard />
    </aside>
  );
}
