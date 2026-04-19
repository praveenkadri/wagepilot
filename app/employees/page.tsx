import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/utils";

const setupGaps = [
  "2 employees are missing payment method setup.",
  "1 employee is missing SIN details.",
  "1 employee has incomplete compensation details.",
];

export default function EmployeesPage() {
  return (
    <AppShell>
      <div className="page-shell gap-6">
        <PageHeader
          eyebrow="Employees"
          title="Employee setup"
          description="Complete employee payroll setup to include records in upcoming payroll runs."
        />

        <Card className="surface-card p-6">
          <h2 className="text-base font-semibold text-text-primary">Payroll readiness</h2>
          <ul className="mt-3 space-y-2 text-sm text-text-secondary">
            {setupGaps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Link href="/run-payroll/step-2" className={cn(buttonVariants({ size: "md" }))}>
              Complete payroll setup
            </Link>
            <Link href="/run-payroll" className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
              Back to run payroll
            </Link>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
