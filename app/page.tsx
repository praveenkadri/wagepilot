import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { PayrollTable } from "@/components/dashboard/payroll-table";
import { AlertBanner } from "@/components/ui/alert-banner";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <AppShell>
      <div className="page-shell dashboard-section gap-6">
        <section
          data-step="1"
          className="section-enter floating-hero overflow-hidden"
        >
          <div className="px-6 py-6 sm:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="page-eyebrow">Dashboard</p>
                <h1 className="page-title mt-1">Apr 26 payroll (Draft)</h1>
                <p className="page-description mt-1">
                  Continue review to resolve open items before submitting payroll.
                </p>
              </div>
              <StatusBadge tone="attention" size="md">
                3 items to review
              </StatusBadge>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[14px] border border-[var(--attention-200)] bg-[var(--attention-50)] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--attention-600)]">
                  Items needing review
                </div>
                <div className="mt-1.5 text-[34px] leading-none font-semibold tracking-[-0.035em] text-text-primary tabular-nums">3</div>
              </div>
              <div className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                  Included employees
                </div>
                <div className="mt-1.5 text-[28px] leading-none font-semibold tracking-[-0.02em] text-text-primary tabular-nums">12</div>
              </div>
            </div>

            <p className="mt-3 text-sm text-text-secondary">
              3 items need review before submission.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/run-payroll/review"
                className={cn(buttonVariants({ variant: "primary", size: "md" }))}
              >
                Continue payroll review
              </Link>
            </div>
          </div>
        </section>

        <section data-step="2" className="section-enter">
          <AlertBanner
            tone="attention"
            title="3 items need attention"
            description="2 employees are missing required details and 1 hours mismatch was detected."
            action={
              <Link href="/employees" className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}>
                Resolve now
              </Link>
            }
          />
        </section>

        <section data-step="3" className="section-enter">
          <PayrollTable />
        </section>

        <section data-step="4" className="section-enter grid gap-3 sm:grid-cols-3">
          <div className="metric-soft flex min-h-[104px] flex-col justify-between p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              Payroll this month
            </div>
            <div className="mt-2 text-2xl leading-none font-semibold tracking-[-0.03em] tabular-nums text-text-primary">$24,860</div>
          </div>

          <div className="metric-soft flex min-h-[104px] flex-col justify-between p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              Employees in last run
            </div>
            <div className="mt-2 text-2xl leading-none font-semibold tracking-[-0.03em] tabular-nums text-text-primary">12</div>
          </div>

          <div className="metric-soft flex min-h-[104px] flex-col justify-between p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              Pending issues
            </div>
            <div className="mt-2 text-2xl leading-none font-semibold tracking-[-0.03em] tabular-nums text-text-primary">3</div>
          </div>
        </section>

        <section className="grid gap-3 xl:grid-cols-2">
          <div className="surface-subtle p-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              Employees snapshot
            </h3>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-3">
                <div className="text-[11px] text-text-muted">Full-time</div>
                <div className="mt-1 text-sm font-semibold tracking-[-0.01em] text-text-primary">6</div>
              </div>
              <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-3">
                <div className="text-[11px] text-text-muted">Hourly</div>
                <div className="mt-1 text-sm font-semibold tracking-[-0.01em] text-text-primary">4</div>
              </div>
              <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-3">
                <div className="text-[11px] text-text-muted">Contract</div>
                <div className="mt-1 text-sm font-semibold tracking-[-0.01em] text-text-primary">2</div>
              </div>
            </div>
          </div>

          <div className="surface-subtle p-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              Recent activity
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-text-secondary">
              <li className="border-l border-[var(--border)] pl-2.5">Payroll draft updated for Apr 26 run.</li>
              <li className="border-l border-[var(--border)] pl-2.5">TD1 reminder sent to 2 employees.</li>
              <li className="border-l border-[var(--border)] pl-2.5">Hours exception flagged for Maya Patel.</li>
            </ul>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
