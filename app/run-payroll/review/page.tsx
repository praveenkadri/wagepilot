import { AppShell } from "@/components/layout/app-shell";
import { ReviewScreen } from "@/components/run-payroll/review-screen";
import { resolveScenario, reviewScenarios } from "@/lib/run-payroll/scenarios";

type RunPayrollReviewPageProps = {
  searchParams?: {
    scenario?: string;
    state?: string;
  };
};

export default function RunPayrollReviewPage({ searchParams }: RunPayrollReviewPageProps) {
  const forceZeroPayroll = searchParams?.scenario === "zero-payroll";
  const reviewScenario = resolveScenario(searchParams?.scenario, reviewScenarios, "default");

  const initialState =
    searchParams?.state === "loading" || searchParams?.state === "error"
      ? searchParams.state
      : "ready";

  return (
    <AppShell>
      <div className="page-shell gap-0 animate-[payroll-step-transition_240ms_var(--ease-premium)]">
        <ReviewScreen forceZeroPayroll={forceZeroPayroll} scenario={reviewScenario} initialState={initialState} />
      </div>
    </AppShell>
  );
}
