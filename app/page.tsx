"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, FileText } from "lucide-react";
import { DashboardNotice } from "@/components/dashboard/dashboard-notice";
import { RevenueTrendGraph } from "@/components/dashboard/revenue-trend-graph";
import { AppShell } from "@/components/layout/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { companyWorkspaces } from "@/lib/company-workspaces";
import { cn } from "@/lib/utils";

const companies = companyWorkspaces;

export default function HomePage() {
  const [selectedCompanyId, setSelectedCompanyId] = React.useState(companies[0]?.id ?? "");
  const selectedCompany = companies.find((company) => company.id === selectedCompanyId) ?? companies[0];

  return (
    <AppShell>
      <div className="page-shell max-w-none gap-5">
        <section className="section-enter space-y-1 xl:max-w-[calc(100%-392px-1.5rem)]" data-step="1">
          <p className="page-eyebrow">Dashboard</p>
          <p className="text-base text-text-secondary">Payroll and company account overview</p>
        </section>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_392px]">
          <section className="space-y-3.5">
            <section className="section-enter space-y-2" data-step="2">
              <DashboardNotice
                tone="attention"
                title="Apr 26 payroll cutoff is approaching"
                description="Acme Landscaping Inc has unresolved details before final review."
                action={
                  <Link href="/run-payroll/review" className="text-[0.875rem] font-medium text-text-primary underline decoration-[1px] underline-offset-3">
                    Continue review
                  </Link>
                }
              />
              <DashboardNotice
                tone="info"
                title="1 company setup is incomplete"
                description="Harbor Studio Co is missing one onboarding requirement."
                action={
                  <Link href="/companies" className="text-[0.875rem] font-medium text-text-primary underline decoration-[1px] underline-offset-3">
                    Open company setup
                  </Link>
                }
                dismissible
              />
            </section>

            <div className="section-enter" data-step="3">
              <RevenueTrendGraph />
            </div>

            <div className="section-enter overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-white/85" data-step="4">
              <div className="px-5 pb-2.5 pt-0.5">
                <h2 className="text-base font-semibold tracking-[-0.01em] text-text-primary">Company accounts</h2>
              </div>

              <div className="divide-y divide-[#edf1f5] rounded-[14px] border-y border-[var(--border-subtle)]">
                {companies.map((company) => {
                  const isSelected = company.id === selectedCompany?.id;
                  return (
                    <Link
                      key={company.id}
                      href={`/companies/${company.id}`}
                      className={cn(
                        "grid w-full gap-3 px-5 py-5.5 text-left transition-[background-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] sm:grid-cols-[minmax(0,2fr)_0.95fr_0.95fr_0.95fr_0.9fr]",
                        isSelected ? "bg-[var(--surface-subtle)]" : "hover:bg-[var(--surface-subtle)]"
                      )}
                    >
                      <div>
                        <p className="text-base font-semibold tracking-[-0.01em] text-text-primary">{company.name}</p>
                        <p className="mt-1 text-[0.9375rem] text-text-secondary">{company.employees} employees</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.08em] text-text-muted">Payroll status</p>
                        <p className="mt-1 text-[0.9375rem] font-medium text-text-primary">{company.status}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-[0.08em] text-text-muted">Net pay</p>
                        <p className="mt-1 text-[0.9375rem] font-medium tabular-nums text-text-primary">{company.payrollSummary.net}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-[0.08em] text-text-muted">Revenue</p>
                        <p className="mt-1 text-[0.9375rem] tabular-nums text-text-primary">{company.revenueSnapshot}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-[0.08em] text-text-muted">Issues / next pay</p>
                        <p className="mt-1 text-[0.9375rem] tabular-nums text-text-primary">
                          {company.issues} • {company.nextPayDate}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          <aside className="section-enter self-start space-y-3.5" data-step="4">
            <div key={selectedCompany.id} className="animate-[panel-fade_180ms_var(--ease-premium)] space-y-3.5">
              <section className="rounded-[20px] border border-[var(--border-subtle)] bg-white px-5 py-4.5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">Selected account</p>
                <div className="group relative mt-2.5 rounded-[14px] border border-[#edf1f5] bg-[var(--surface-subtle)] px-3.5 py-3 transition-[background-color,border-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-[var(--border-subtle)]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">Company</p>
                  <select
                    value={selectedCompany.id}
                    onChange={(event) => setSelectedCompanyId(event.target.value)}
                    className="mt-1 h-6 w-full appearance-none bg-transparent pr-8 text-[0.9375rem] font-semibold text-text-primary focus:outline-none"
                    aria-label="Selected company"
                  >
                    {companies.map((company) => (
                      <option key={company.id} value={company.id}>
                        {company.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted transition-colors duration-[160ms] group-hover:text-text-secondary" />
                </div>

                <div className="mt-4">
                  <p className="text-[1.35rem] font-semibold tracking-[-0.02em] text-text-primary">{selectedCompany.payrollSummary.net}</p>
                  <p className="mt-1 text-[0.9375rem] text-text-secondary">Current net payroll • {selectedCompany.nextPayDate}</p>
                  <p className="mt-3 text-[0.9375rem] text-text-primary">{selectedCompany.nextRun}</p>
                </div>
              </section>

              <Link
                href="/documents"
                className="flex items-center justify-between rounded-[16px] border border-[var(--border-subtle)] bg-white px-5 py-4 text-[0.95rem] text-text-primary transition-[background-color,border-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-text-secondary" />
                  View payroll documents
                </span>
                <ChevronRight className="h-4 w-4 text-text-muted" />
              </Link>

              <section className="rounded-[20px] border border-[var(--border-subtle)] bg-white px-5 py-4.5">
                <div className="flex items-center justify-between">
                  <p className="text-[1.05rem] font-semibold tracking-[-0.01em] text-text-primary">Company details</p>
                  <Link href="/companies" className="text-[0.8125rem] font-medium text-text-secondary hover:text-text-primary">
                    Manage
                  </Link>
                </div>

                <div className="mt-3.5 divide-y divide-[var(--border-subtle)]">
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[0.9375rem] text-text-secondary">Employees</span>
                    <span className="text-[0.9375rem] font-medium text-text-primary">{selectedCompany.employees}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[0.9375rem] text-text-secondary">Payroll status</span>
                    <span className="text-[0.9375rem] font-medium text-text-primary">{selectedCompany.status}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[0.9375rem] text-text-secondary">Revenue snapshot</span>
                    <span className="text-[0.9375rem] font-medium tabular-nums text-text-primary">{selectedCompany.revenueSnapshot}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[0.9375rem] text-text-secondary">Gross payroll</span>
                    <span className="text-[0.9375rem] font-medium tabular-nums text-text-primary">{selectedCompany.payrollSummary.gross}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[0.9375rem] text-text-secondary">Payroll taxes</span>
                    <span className="text-[0.9375rem] font-medium tabular-nums text-text-primary">{selectedCompany.payrollSummary.taxes}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[0.9375rem] text-text-secondary">Open issues</span>
                    <span className="text-[0.9375rem] font-medium text-text-primary">{selectedCompany.issues}</span>
                  </div>
                </div>
              </section>

              <section className="rounded-[20px] border border-[var(--border-subtle)] bg-white px-5 py-4.5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">Recent account activity</p>
                <ul className="mt-3 space-y-2.5 text-[0.9375rem] text-text-secondary">
                  {selectedCompany.activity.map((item) => (
                    <li key={item} className="border-l border-[var(--border-subtle)] pl-2.5">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Link href="/run-payroll" className={cn(buttonVariants({ variant: "primary", size: "sm" }), "h-[36px] w-full")}>
                    Start payroll run
                  </Link>
                </div>
              </section>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
