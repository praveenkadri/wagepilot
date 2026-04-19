import { AppShell } from "@/components/layout/app-shell";
import { ProgressStepper } from "@/components/run-payroll/progress-stepper";
import { PayDetailsWorkspace } from "@/components/run-payroll/pay-details-workspace";
import { PageHeader } from "@/components/ui/page-header";

export default function RunPayrollEmptyStatePage() {
  return (
    <AppShell>
      <div className="page-shell">
        <PageHeader eyebrow="Run payroll" title="Pay details" description="This company has no employees yet." />
        <ProgressStepper currentStep={2} />
        <PayDetailsWorkspace showEmpty />
      </div>
    </AppShell>
  );
}
