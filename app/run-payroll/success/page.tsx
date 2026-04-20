import Link from "next/link";
import { CircleAlert } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  type NextStepItem,
  type ReportItem,
} from "@/components/run-payroll/payroll-success-sections";
import { ProcessedRecordSections } from "@/components/run-payroll/processed-record-sections";
import { resolveScenario, successScenarios } from "@/lib/run-payroll/scenarios";
import { cn } from "@/lib/utils";

type PayrollSuccessData = {
  companyName: string;
  periodLabel: string;
  payDateLabel: string;
  includedEmployees: number;
  excludedEmployees: number;
  netPay: string;
  totalDeductions: string;
  totalEmployerRemittance: string;
  confirmationId: string;
  craRecorded: boolean;
  remittancePending: boolean;
  directDepositMode: "scheduled" | "mixed";
  journalExportAvailable: boolean;
  hasConfirmationDelay: boolean;
  reportsGenerating: boolean;
};

type PayrollSuccessPageProps = {
  searchParams?: {
    scenario?: string;
    confirmationId?: string;
    company?: string;
    period?: string;
    payDate?: string;
    netPay?: string;
    employees?: string;
  };
};

function buildSuccessData(searchParams?: PayrollSuccessPageProps["searchParams"]): PayrollSuccessData {
  const scenario = resolveScenario(searchParams?.scenario, successScenarios, "standard");
  const includedEmployees = searchParams?.employees ? Number.parseInt(searchParams.employees, 10) : 18;

  return {
    companyName: searchParams?.company ?? "Acme Landscaping Inc",
    periodLabel: searchParams?.period ?? "April 2026 payroll",
    payDateLabel: searchParams?.payDate ?? "May 1, 2026",
    includedEmployees: Number.isNaN(includedEmployees) ? 18 : includedEmployees,
    excludedEmployees: scenario === "standard" ? 0 : 2,
    netPay: searchParams?.netPay ?? "$24,860.42",
    totalDeductions: "$8,412.17",
    totalEmployerRemittance: "$3,104.66",
    confirmationId: searchParams?.confirmationId ?? "PR-2026-04-1182",
    craRecorded: true,
    remittancePending: scenario === "pending-remittance",
    directDepositMode: scenario === "mixed-methods" ? "mixed" : "scheduled",
    journalExportAvailable: true,
    hasConfirmationDelay: scenario === "confirmation-delay",
    reportsGenerating: scenario === "reports-generating",
  };
}

function getExceptionMessages(data: PayrollSuccessData) {
  const messages: string[] = [];

  if (data.excludedEmployees > 0) {
    messages.push(
      `${data.excludedEmployees} employees were excluded due to incomplete payment setup.`
    );
  }

  if (data.remittancePending) {
    messages.push("Remittance is pending and will be recorded on the next filing cycle.");
  }

  if (data.reportsGenerating) {
    messages.push("Report generation is in progress for this payroll record.");
  }

  if (data.hasConfirmationDelay) {
    messages.push("Payroll is recorded, but payment processor confirmation is still pending.");
  }

  return messages;
}

export default function PayrollSuccessPage({ searchParams }: PayrollSuccessPageProps) {
  const payrollRun = buildSuccessData(searchParams);
  const normalizedPeriodLabel = payrollRun.periodLabel.replace(/\s+payroll$/i, "");

  const heroMeta = [
    { label: "Total net pay", value: payrollRun.netPay, numeric: true },
    { label: "Deposit date", value: payrollRun.payDateLabel, numeric: false },
    {
      label: "CRA deductions (recorded)",
      value: payrollRun.craRecorded ? payrollRun.totalDeductions : "Pending CRA recording",
      numeric: payrollRun.craRecorded,
    },
    { label: "Employees included", value: String(payrollRun.includedEmployees), numeric: true },
  ];

  const nextSteps: NextStepItem[] = [
    {
      title: "Payroll record stored",
      description: "Record written to payroll history.",
    },
    {
      title: payrollRun.reportsGenerating ? "Reports generation started" : "Reports generated",
      description: payrollRun.reportsGenerating
        ? "Report files are generating."
        : "Report files are available.",
    },
    {
      title: payrollRun.remittancePending ? "CRA remittance status: pending" : "CRA remittance recorded",
      description: payrollRun.remittancePending
        ? "Filing sync pending."
        : "Remittance entry recorded.",
    },
  ];

  const reports: ReportItem[] = [
    {
      id: "payroll-summary",
      title: "Payroll summary report",
      description: "Authoritative summary of employee gross pay, deductions, employer costs, and totals.",
      actionLabel: "View",
      href: "/payroll",
    },
    {
      id: "pay-statements",
      title: "Employee pay statements",
      description: "Individual employee earning and deduction statements for recordkeeping and distribution.",
      actionLabel: payrollRun.reportsGenerating ? "Check later" : "Download",
      href: payrollRun.reportsGenerating ? undefined : "/documents",
      unavailableReason: payrollRun.reportsGenerating ? "Statement files are being generated by the system." : undefined,
    },
    {
      id: "remittance-summary",
      title: "Remittance summary",
      description: "CRA filing record of source deductions and employer remittance amounts.",
      actionLabel: payrollRun.remittancePending ? "Pending" : "View",
      href: payrollRun.remittancePending ? undefined : "/documents",
      unavailableReason: payrollRun.remittancePending ? "Remittance record will be posted after filing sync completes." : undefined,
    },
  ];

  const exceptions = getExceptionMessages(payrollRun);

  return (
    <AppShell>
      <div className="page-shell gap-6">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.08em] text-text-muted/90">
            <span className="uppercase">Run Payroll / Record</span>
            <span aria-hidden="true">•</span>
            <span>{payrollRun.periodLabel}</span>
            <StatusBadge tone="success">
              Processed
            </StatusBadge>
          </div>
        </header>

        <Card className="surface-card animate-[payroll-enter_220ms_var(--ease-premium)] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
            <div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-muted/90">Payroll</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <h1 className="text-[2.05rem] font-semibold tracking-[-0.03em] text-text-primary sm:text-[2.35rem]">
                    Payroll run — {normalizedPeriodLabel}
                  </h1>
                  <StatusBadge tone="success">
                    Processed
                  </StatusBadge>
                </div>
                <p className="mt-1 text-[11px] text-text-secondary/85">Confirmation ID {payrollRun.confirmationId}</p>
              </div>

              <p className="mt-3 max-w-[740px] text-sm leading-6 text-text-secondary">
                {payrollRun.companyName}
              </p>

              <h2 className="mt-5 text-base font-medium tracking-[-0.01em] text-text-primary">Summary</h2>

              <dl className="mt-2 grid max-w-[760px] gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                {heroMeta.map((item) => (
                  <div key={item.label} className="grid grid-cols-[170px_minmax(0,1fr)] items-baseline gap-3">
                    <dt className="text-[11px] tracking-[0.02em] text-text-muted">{item.label}</dt>
                    <dd className={cn("text-sm font-medium text-text-primary", item.numeric ? "text-right tabular-nums" : "")}>
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {exceptions.length > 0 ? (
                <ul className="mt-5 space-y-2">
                  {exceptions.map((message) => (
                    <li
                      key={message}
                      className="flex items-start gap-2 text-sm leading-6 text-text-secondary"
                    >
                      <CircleAlert className="mt-1 h-4 w-4 shrink-0 opacity-55" strokeWidth={1.9} aria-hidden="true" />
                      {message}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="flex flex-col self-start lg:mt-[7.5rem]">
              <div className="space-y-2">
                <Link href="/payroll" className={cn(buttonVariants({ size: "md" }))}>
                  View payroll summary
                </Link>
                <Link href="/documents" className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
                  Download reports
                </Link>
              </div>

              <div className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-3">
                <Link
                  href="/payroll"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-text-primary/90 transition-colors duration-150 hover:text-[var(--bronze-600)]"
                >
                  <span>Back to payroll history</span>
                </Link>
              </div>
            </div>
          </div>
        </Card>

        <ProcessedRecordSections
          nextSteps={nextSteps}
          reports={reports}
          reassuranceMessage="All payroll runs are stored and available for audit and reporting."
          primaryAction={{ label: "View payroll history", href: "/payroll" }}
          secondaryAction={{ label: "Contact support", href: "/settings" }}
        />
      </div>
    </AppShell>
  );
}
