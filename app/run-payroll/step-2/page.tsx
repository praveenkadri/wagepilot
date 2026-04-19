import { AppShell } from "@/components/layout/app-shell";
import { ProgressStepper } from "@/components/run-payroll/progress-stepper";
import { PayDetailsWorkspace } from "@/components/run-payroll/pay-details-workspace";
import { PageHeader } from "@/components/ui/page-header";

type RunPayrollStepTwoPageProps = {
  searchParams?: {
    state?: string;
    scenario?: string;
  };
};

export default function RunPayrollStepTwoPage({ searchParams }: RunPayrollStepTwoPageProps) {
  const initialState =
    searchParams?.state === "loading" || searchParams?.state === "error"
      ? searchParams.state
      : "ready";

  const scenario =
    searchParams?.scenario === "all-blocked"
    || searchParams?.scenario === "none-eligible"
    || searchParams?.scenario === "all-deselected"
    || searchParams?.scenario === "single-issue"
    || searchParams?.scenario === "large-run"
      ? searchParams.scenario
      : "default";

  return (
    <AppShell>
      <div className="page-shell animate-[payroll-step-transition_240ms_var(--ease-premium)]">
        <PageHeader
          eyebrow="Run payroll"
          title="Pay details"
          description="Review and adjust each employee line. This is where earnings, deductions, and payroll quality checks come together."
        />

        <div className="max-w-[880px]">
          <ProgressStepper currentStep={2} />
        </div>

        <PayDetailsWorkspace initialState={initialState} scenario={scenario} />
      </div>
    </AppShell>
  );
}
