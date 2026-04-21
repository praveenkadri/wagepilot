import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

type PayrollRunStatus = "Processed" | "Pending" | "Failed";

type PayrollRun = {
  runId: string;
  period: string;
  periodStart: string;
  periodEnd: string;
  paymentDate: string;
  paymentDateLabel: string;
  totalNetPay: string;
  employees: number;
  status: PayrollRunStatus;
  confirmationId: string;
  createdDateLabel: string;
  company: string;
};

type PayrollHistoryPageProps = {
  searchParams?: {
    scenario?: string;
    from?: string;
    to?: string;
    status?: string;
    company?: string;
  };
};

const sampleRuns: PayrollRun[] = [
  {
    runId: "run-2026-04-1182",
    period: "Apr 16, 2026 - Apr 30, 2026",
    periodStart: "2026-04-16",
    periodEnd: "2026-04-30",
    paymentDate: "2026-05-01",
    paymentDateLabel: "May 1, 2026",
    totalNetPay: "$24,860.42",
    employees: 18,
    status: "Processed",
    confirmationId: "PR-2026-04-1182",
    createdDateLabel: "Apr 30, 2026",
    company: "Acme Landscaping Inc",
  },
  {
    runId: "run-2026-04-1134",
    period: "Apr 1, 2026 - Apr 15, 2026",
    periodStart: "2026-04-01",
    periodEnd: "2026-04-15",
    paymentDate: "2026-04-16",
    paymentDateLabel: "Apr 16, 2026",
    totalNetPay: "$22,101.18",
    employees: 17,
    status: "Processed",
    confirmationId: "PR-2026-04-1134",
    createdDateLabel: "Apr 15, 2026",
    company: "Acme Landscaping Inc",
  },
  {
    runId: "run-2026-03-2910",
    period: "Mar 16, 2026 - Mar 31, 2026",
    periodStart: "2026-03-16",
    periodEnd: "2026-03-31",
    paymentDate: "2026-04-01",
    paymentDateLabel: "Apr 1, 2026",
    totalNetPay: "$13,482.00",
    employees: 11,
    status: "Pending",
    confirmationId: "PR-2026-03-2910",
    createdDateLabel: "Mar 31, 2026",
    company: "Northline Electric Ltd",
  },
  {
    runId: "run-2026-03-2848",
    period: "Mar 1, 2026 - Mar 15, 2026",
    periodStart: "2026-03-01",
    periodEnd: "2026-03-15",
    paymentDate: "2026-03-16",
    paymentDateLabel: "Mar 16, 2026",
    totalNetPay: "$8,047.66",
    employees: 6,
    status: "Failed",
    confirmationId: "PR-2026-03-2848",
    createdDateLabel: "Mar 15, 2026",
    company: "Harbor Studio Co",
  },
];

function statusTone(status: PayrollRunStatus) {
  if (status === "Processed") {
    return "success" as const;
  }

  if (status === "Pending") {
    return "info" as const;
  }

  return "error" as const;
}

function statusLabel(status: PayrollRunStatus) {
  if (status === "Pending") {
    return "Pending confirmation";
  }

  return status;
}

function withinDateRange(run: PayrollRun, from?: string, to?: string) {
  if (from && run.paymentDate < from) {
    return false;
  }

  if (to && run.paymentDate > to) {
    return false;
  }

  return true;
}

export default function PayrollHistoryPage({ searchParams }: PayrollHistoryPageProps) {
  const scenario = searchParams?.scenario ?? "default";
  const forceEmpty = scenario === "empty";
  const selectedStatus = searchParams?.status && searchParams.status !== "all" ? searchParams.status : "all";
  const selectedCompany = searchParams?.company && searchParams.company !== "all" ? searchParams.company : "all";
  const fromDate = searchParams?.from;
  const toDate = searchParams?.to;

  const companyOptions = [...new Set(sampleRuns.map((run) => run.company))];

  const filteredRuns = sampleRuns
    .filter((run) => (selectedStatus === "all" ? true : run.status.toLowerCase() === selectedStatus.toLowerCase()))
    .filter((run) => (selectedCompany === "all" ? true : run.company === selectedCompany))
    .filter((run) => withinDateRange(run, fromDate, toDate));

  const runs = forceEmpty ? [] : filteredRuns;

  return (
    <AppShell>
      <div className="page-shell gap-6">
        <PageHeader
          eyebrow="Payroll"
          title="Payroll history"
          description="Ledger of prior payroll activity for verification, reporting, and audit review."
        />

        <section className="surface-card p-4 sm:p-5">
          <form className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" method="get">
            <label className="space-y-1.5">
              <span className="field-label">From date</span>
              <input type="date" name="from" defaultValue={fromDate} className="input-field" />
            </label>

            <label className="space-y-1.5">
              <span className="field-label">To date</span>
              <input type="date" name="to" defaultValue={toDate} className="input-field" />
            </label>

            <label className="space-y-1.5">
              <span className="field-label">Status</span>
              <select name="status" defaultValue={selectedStatus} className="select-field">
                <option value="all">All statuses</option>
                <option value="processed">Processed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="field-label">Company</span>
              <select name="company" defaultValue={selectedCompany} className="select-field">
                <option value="all">All companies</option>
                {companyOptions.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </label>

            <input type="hidden" name="scenario" value={scenario} />

            <div className="col-span-full flex flex-wrap items-center gap-2">
              <button className={cn(buttonVariants({ variant: "secondary", size: "sm" }))} type="submit">
                Apply filters
              </button>
              <Link
                href={scenario === "default" ? "/payroll" : `/payroll?scenario=${scenario}`}
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
              >
                Clear
              </Link>
            </div>
          </form>
        </section>

        {runs.length === 0 ? (
          <section className="surface-card p-8 text-center">
            <p className="text-base font-semibold text-text-primary">No payroll runs yet.</p>
            <p className="mt-2 text-sm text-text-secondary">This is where completed payroll runs will appear.</p>
            <Link href="/run-payroll" className={cn(buttonVariants({ size: "md" }), "mt-4 inline-flex")}>
              Start your first payroll
            </Link>
          </section>
        ) : (
          <section className="data-table-shell">
            <div className="border-b border-[var(--border)] px-5 py-3.5">
              <h2 className="text-base font-semibold tracking-[-0.01em] text-text-primary">Payroll runs</h2>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Pay period</th>
                    <th>Status</th>
                    <th>Payment date</th>
                    <th className="text-right">Total net pay</th>
                    <th className="text-right">Employees</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {runs.map((run) => (
                    <tr key={run.runId}>
                      <td>
                        <p className="cell-primary">{run.period}</p>
                        <p className="mt-0.5 text-xs text-text-muted">
                          {run.company} • Confirmation ID {run.confirmationId}
                        </p>
                      </td>
                      <td>
                        <StatusBadge tone={statusTone(run.status)}>{statusLabel(run.status)}</StatusBadge>
                        {run.status === "Pending" ? (
                          <p className="mt-1 text-xs text-text-muted">Awaiting processor confirmation.</p>
                        ) : null}
                        {run.status === "Failed" ? (
                          <p className="mt-1 text-xs text-[var(--error-600)]">
                            Payroll was not completed. Review details to retry.
                          </p>
                        ) : null}
                      </td>
                      <td>
                        <p className="cell-primary">{run.paymentDateLabel}</p>
                        <p className="mt-0.5 text-xs text-text-muted">Created {run.createdDateLabel}</p>
                      </td>
                      <td className="cell-number">{run.totalNetPay}</td>
                      <td className="cell-number">{run.employees}</td>
                      <td className="text-right">
                        <Link
                          href={`/run-payroll/success?scenario=standard&confirmationId=${encodeURIComponent(run.confirmationId)}&company=${encodeURIComponent(run.company)}&period=${encodeURIComponent(run.period)}&payDate=${encodeURIComponent(run.paymentDateLabel)}&netPay=${encodeURIComponent(run.totalNetPay)}&employees=${run.employees}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-text-secondary transition-colors duration-[var(--motion-fast)] hover:text-text-primary"
                        >
                          View
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-3 p-3 md:hidden">
              {runs.map((run) => (
                <Link
                  key={run.runId}
                  href={`/run-payroll/success?scenario=standard&confirmationId=${encodeURIComponent(run.confirmationId)}&company=${encodeURIComponent(run.company)}&period=${encodeURIComponent(run.period)}&payDate=${encodeURIComponent(run.paymentDateLabel)}&netPay=${encodeURIComponent(run.totalNetPay)}&employees=${run.employees}`}
                  className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-[var(--motion-fast)] hover:bg-[var(--surface-subtle)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{run.period}</p>
                      <p className="mt-0.5 text-xs text-text-muted">{run.company}</p>
                    </div>
                    <StatusBadge tone={statusTone(run.status)}>{statusLabel(run.status)}</StatusBadge>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-text-muted">Payment date</p>
                      <p className="mt-0.5 font-medium text-text-primary">{run.paymentDateLabel}</p>
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Total net pay</p>
                      <p className="mt-0.5 font-medium text-text-primary">{run.totalNetPay}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
