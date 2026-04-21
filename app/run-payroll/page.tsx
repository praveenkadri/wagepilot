import { AppShell } from "@/components/layout/app-shell";
import { PayPeriodForm } from "@/components/run-payroll/pay-period-form";
import { resolveScenario, stepOneScenarios } from "@/lib/run-payroll/scenarios";

type RunPayrollStepOnePageProps = {
  searchParams?: {
    scenario?: string;
    duplicate?: string;
  };
};

export default function RunPayrollStepOnePage({ searchParams }: RunPayrollStepOnePageProps) {
  const scenario = resolveScenario(searchParams?.scenario, stepOneScenarios, "default");

  return (
    <AppShell>
      <div className="page-shell gap-6">
        <PayPeriodForm
          scenario={scenario}
          existingPeriodWarning={searchParams?.duplicate === "1"}
          hasDraftAvailable={searchParams?.scenario === "draft-available"}
        />
      </div>
    </AppShell>
  );
}
