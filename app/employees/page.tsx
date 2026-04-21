import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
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
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-text-primary">Payroll readiness</h2>
              <p className="mt-1 text-sm text-text-secondary">Complete setup items to include employees in upcoming payroll runs.</p>
            </div>
            <StatusBadge tone="attention" size="md">4 setup items open</StatusBadge>
          </div>

          <ul className="mt-4 space-y-2 text-sm text-text-secondary">
            {setupGaps.map((item) => (
              <li key={item} className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2">{item}</li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-2">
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
