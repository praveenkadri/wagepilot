import { AppShell } from "@/components/layout/app-shell";
import { ReviewScreen } from "@/components/run-payroll/review-screen";

type RunPayrollReviewPageProps = {
  searchParams?: {
    scenario?: string;
    state?: string;
  };
};

export default function RunPayrollReviewPage({ searchParams }: RunPayrollReviewPageProps) {
  const forceZeroPayroll = searchParams?.scenario === "zero-payroll";
  const reviewScenario =
    searchParams?.scenario === "variance"
    || searchParams?.scenario === "remittance-unavailable"
    || searchParams?.scenario === "reports-pending"
      ? searchParams.scenario
      : "default";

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
