import { AppShell } from "@/components/layout/app-shell";
import { PayPeriodForm } from "@/components/run-payroll/pay-period-form";

type RunPayrollStepOnePageProps = {
  searchParams?: {
    scenario?: string;
    duplicate?: string;
  };
};

export default function RunPayrollStepOnePage({ searchParams }: RunPayrollStepOnePageProps) {
  const scenario =
    searchParams?.scenario === "no-employees"
    || searchParams?.scenario === "none-ready"
    || searchParams?.scenario === "no-company"
    || searchParams?.scenario === "first-run"
      ? searchParams.scenario
      : "default";

  return (
    <AppShell>
      <div className="page-shell gap-0">
        <PayPeriodForm
          scenario={scenario}
          existingPeriodWarning={searchParams?.duplicate === "1"}
          hasDraftAvailable={searchParams?.scenario === "draft-available"}
        />
      </div>
    </AppShell>
  );
}
