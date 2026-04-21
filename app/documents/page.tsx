import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ChevronDown, CircleAlert, ExternalLink, Info, Search } from "lucide-react";

type DocumentRow = {
  id: string;
  title: string;
  type: string;
  date: string;
  account: string;
  managed?: boolean;
  accountClosed?: boolean;
};

const documentsByMonth: Array<{ month: string; items: DocumentRow[] }> = [
  {
    month: "February 2026",
    items: [
      {
        id: "feb-1",
        title: "TFSA Contribution and Withdrawal Summary",
        type: "Tax document",
        date: "February 25, 2026",
        account: "TFSA",
      },
    ],
  },
  {
    month: "January 2026",
    items: [
      {
        id: "jan-1",
        title: "CRM2 Annual Charges and Compensation Report",
        type: "Tax document",
        date: "January 17, 2026",
        account: "RESP",
        managed: true,
      },
      {
        id: "jan-2",
        title: "CRM2 Annual Charges and Compensation Report",
        type: "Tax document",
        date: "January 17, 2026",
        account: "TFSA",
        managed: true,
        accountClosed: true,
      },
      {
        id: "jan-3",
        title: "CRM2 Annual Charges and Compensation Report",
        type: "Tax document",
        date: "January 17, 2026",
        account: "TFSA",
        managed: true,
        accountClosed: true,
      },
      {
        id: "jan-4",
        title: "CRM2 Annual Charges and Compensation Report",
        type: "Tax document",
        date: "January 17, 2026",
        account: "Non-registered margin",
        accountClosed: true,
      },
    ],
  },
];

export default function DocumentsPage() {
  return (
    <AppShell>
      <div className="page-shell gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="page-title">Documents</h1>
          <div className="flex flex-wrap items-center gap-2">
            <button className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
              Request documents
            </button>
            <button className={cn(buttonVariants({ variant: "primary", size: "md" }))}>
              Upload documents
            </button>
            <button className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
              Download 2025 tax documents
            </button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_396px]">
          <div className="space-y-8">
            <Card className="surface-card px-5 py-4 sm:px-6">
              <div className="flex items-start gap-3 text-text-secondary">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" />
                <p className="text-[1.02rem] leading-7 text-text-primary">
                  If you previously held a USD TFSA or FHSA account, it was closed during the 2025 tax year.
                  You will receive a tax slip for that account, and it will be reported to the CRA as closed in 2025.
                </p>
              </div>
            </Card>

            {documentsByMonth.map((group) => (
              <section key={group.month} className="space-y-4">
                <h2 className="text-[2rem] font-semibold tracking-[-0.02em] text-text-secondary">{group.month}</h2>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <Card key={item.id} className="surface-card px-5 py-4 sm:px-6">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-[2rem] font-semibold tracking-[-0.02em] text-text-primary">{item.title}</p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[0.99rem] text-text-secondary">
                            <span>{item.type}</span>
                            <span className="text-text-muted">|</span>
                            <span>{item.date}</span>
                            <span className="text-text-muted">|</span>
                            <span>{item.account}</span>
                            {item.managed ? (
                              <span className="rounded-full bg-[var(--surface-soft)] px-2 py-0.5 text-xs font-semibold text-text-secondary">
                                Managed
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 sm:pl-4">
                          {item.accountClosed ? (
                            <span className="inline-flex items-center gap-1 text-sm text-text-secondary">
                              Account closed
                              <CircleAlert className="h-4 w-4 text-text-muted" />
                            </span>
                          ) : null}
                          <Link href="/payroll" className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
                            Open
                          </Link>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
            <Card className="surface-card overflow-hidden bg-[#d7e4ea] p-0">
              <div className="p-5">
                <h3 className="text-[2rem] font-semibold leading-tight text-text-primary">The smartest place to file your taxes</h3>
                <p className="mt-2 text-[1.02rem] leading-7 text-text-secondary">
                  Start your return and learn why Nuvra Tax is trusted by over 2 million Canadians.
                </p>
                <button className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "mt-4")}>
                  <ExternalLink className="mr-1 h-3.5 w-3.5" />
                  Open tax experience
                </button>
              </div>
            </Card>

            <Card className="surface-card p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-text-primary">Filters</h3>
                <button className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}>Clear</button>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                <h4 className="text-[1rem] font-semibold text-text-primary">Quick filters</h4>
                <p className="mt-1 text-[0.99rem] text-text-secondary">
                  Find what you need quickly and easily by filtering your documents.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["2025 taxes", "Account documents", "Performance statements", "2024 taxes", "My uploads"].map((chip, idx) => (
                    <button
                      key={chip}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm font-medium transition-[color,border-color,background-color] duration-[var(--motion-fast)] [transition-timing-function:var(--ease-premium)]",
                        idx === 0
                          ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-white"
                          : "border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-text-secondary hover:border-[var(--border)] hover:text-text-primary"
                      )}
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <label className="group relative mt-4 block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                  <input className="input-field h-10 rounded-full pl-10" placeholder="Search filters..." />
                </label>
              </div>

              <div className="mt-4 space-y-1 border-t border-[var(--border-subtle)] pt-4">
                {["Account", "Account status", "Document type", "Date range"].map((row, idx) => (
                  <button
                    key={row}
                    className="flex w-full items-center justify-between rounded-[10px] px-2 py-2 text-left text-[1.02rem] font-medium text-text-primary hover:bg-[var(--surface-subtle)]"
                  >
                    <span>{row}</span>
                    <span className="inline-flex items-center gap-2 text-xs text-text-secondary">
                      {idx === 2 ? <span className="rounded-full bg-[var(--surface-soft)] px-2 py-0.5">1</span> : null}
                      {idx === 3 ? <span className="rounded-full bg-[var(--surface-soft)] px-2 py-0.5">Custom</span> : null}
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                {["Tax documents", "Performance statements", "My uploads", "Other documents"].map((label, idx) => (
                  <label key={label} className="flex items-center justify-between rounded-[10px] px-2 py-2 hover:bg-[var(--surface-subtle)]">
                    <span className="text-[1rem] text-text-primary">{label}</span>
                    <input
                      type="checkbox"
                      defaultChecked={idx === 0}
                      className="h-5 w-5 rounded-[6px] border border-[var(--border)]"
                    />
                  </label>
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
