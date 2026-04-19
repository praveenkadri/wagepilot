"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { CalmErrorState } from "@/components/run-payroll/calm-error-state";
import { ProgressStepper } from "@/components/run-payroll/progress-stepper";
import { defaultPayrollEmployees } from "@/lib/run-payroll/mock-data";
import {
  computeEmployee,
  computeTotals,
  formatCurrency,
  getBlockingSetupReason,
  getPayrollWarnings,
} from "@/lib/run-payroll/calculations";

type ReviewScreenScenario = "default" | "variance" | "remittance-unavailable" | "reports-pending";

type ReviewScreenProps = {
  forceZeroPayroll?: boolean;
  initialState?: "ready" | "loading" | "error";
  scenario?: ReviewScreenScenario;
};

export function ReviewScreen({
  forceZeroPayroll = false,
  initialState = "ready",
  scenario = "default",
}: ReviewScreenProps) {
  const router = useRouter();
  const [viewState, setViewState] = useState<"ready" | "loading" | "error">(initialState);
  const [confirmed, setConfirmed] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "loading">("idle");
  const submitTimerRef = useRef<number | null>(null);

  const excludedEmployees = defaultPayrollEmployees.filter((line) => line.excluded || getBlockingSetupReason(line));
  const includedEmployees = forceZeroPayroll
    ? []
    : defaultPayrollEmployees.filter((line) => !line.excluded && !getBlockingSetupReason(line));

  const totals = useMemo(() => computeTotals(includedEmployees), [includedEmployees]);
  const warnings = useMemo(() => getPayrollWarnings(includedEmployees), [includedEmployees]);
  const hasBlockingWarnings = warnings.some((warning) => warning.severity === "blocking");
  const hasPayrollToSubmit = totals.includedEmployees > 0 && totals.netPayroll > 0;
  const submitDisabled = !confirmed || !hasPayrollToSubmit || hasBlockingWarnings || submitState === "loading";

  const previousNetPayroll = 7680;
  const variancePercent = previousNetPayroll > 0
    ? Math.round(((totals.netPayroll - previousNetPayroll) / previousNetPayroll) * 100)
    : 0;

  useEffect(
    () => () => {
      if (submitTimerRef.current) {
        window.clearTimeout(submitTimerRef.current);
      }
    },
    []
  );

  const submit = () => {
    if (submitDisabled) {
      return;
    }

    setSubmitState("loading");
    submitTimerRef.current = window.setTimeout(() => {
      router.push("/run-payroll/processing");
    }, 560);
  };

  if (viewState === "loading") {
    return (
      <div className="animate-[payroll-enter_220ms_var(--ease-premium)]">
        <header className="page-header">
          <p className="page-eyebrow">Run payroll</p>
          <h1 className="page-title">Final review before submission</h1>
        </header>
        <div className="mt-8 max-w-[880px]">
          <ProgressStepper currentStep={3} />
        </div>
        <Card className="surface-card mt-6 p-6">
          <div className="space-y-3 animate-pulse">
            <div className="h-12 rounded-[12px] bg-[var(--surface-soft)]" />
            <div className="h-12 rounded-[12px] bg-[var(--surface-soft)]" />
            <div className="h-12 rounded-[12px] bg-[var(--surface-soft)]" />
          </div>
        </Card>
      </div>
    );
  }

  if (viewState === "error") {
    return (
      <div className="animate-[payroll-enter_220ms_var(--ease-premium)]">
        <header className="page-header">
          <p className="page-eyebrow">Run payroll</p>
          <h1 className="page-title">Final review before submission</h1>
        </header>
        <div className="mt-8 max-w-[880px]">
          <ProgressStepper currentStep={3} />
        </div>
        <div className="mt-6">
          <CalmErrorState
            title="Unable to load payroll data"
            message="Please refresh or try again."
            onRetry={() => setViewState("ready")}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-[payroll-enter_220ms_var(--ease-premium)]">
      <header className="page-header">
        <p className="page-eyebrow">Run payroll</p>
        <h1 className="page-title">Final review before submission</h1>
        <p className="page-description">Confirm payroll totals, remittances, and funding details before final submission.</p>
      </header>

      <div className="mt-8 max-w-[880px]">
        <ProgressStepper currentStep={3} />
      </div>

      {(scenario === "variance" || Math.abs(variancePercent) >= 24) ? (
        <Card className="mt-5 border-[var(--attention-200)] bg-[var(--attention-50)] px-5 py-4">
          <p className="text-sm font-medium text-text-primary">
            Total net pay is {Math.abs(variancePercent)}% {variancePercent >= 0 ? "higher" : "lower"} than the previous payroll run.
          </p>
          <p className="mt-1 text-sm text-text-secondary">Review major earning and deduction changes before submitting.</p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => router.push("/run-payroll/step-2")}
          >
            Review changes
          </Button>
        </Card>
      ) : null}

      <Card className="surface-card mt-6 px-6 pb-6 pt-6 sm:px-7">
        <h2 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">Payroll overview</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Company</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-primary">Acme Landscaping Inc</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Pay period</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-primary">Apr 16, 2026 - Apr 30, 2026</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Pay date</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-primary">May 1, 2026</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Employees</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-primary">{totals.includedEmployees}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Total gross pay</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-primary">
              {formatCurrency(totals.grossPay)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Total deductions</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-primary">{formatCurrency(totals.deductions)}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Employer contributions</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-primary">
              {formatCurrency(totals.employerContributions)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Total net payroll</dt>
            <dd className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-text-primary">
              {formatCurrency(totals.netPayroll)}
            </dd>
          </div>
        </dl>

        {excludedEmployees.length > 0 ? (
          <div className="mt-4 rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-3.5 py-3 text-sm">
            <p className="font-medium text-text-primary">
              {excludedEmployees.length} employee{excludedEmployees.length > 1 ? "s are" : " is"} excluded from this payroll.
            </p>
            <p className="mt-1 text-text-secondary">Excluded records are saved and can be corrected for a future run.</p>
          </div>
        ) : null}

        <div className="mt-3 flex items-center gap-2 text-xs text-text-secondary">
          <StatusBadge tone={warnings.length ? "attention" : "success"}>
            {warnings.length
              ? `${warnings.length} item${warnings.length > 1 ? "s" : ""} need review`
              : "All calculations verified"}
          </StatusBadge>
        </div>
      </Card>

      <Card className="surface-card mt-6 px-6 pb-6 pt-6 sm:px-7">
        <h3 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">Employee payment review</h3>
        <p className="mt-1 text-sm leading-6 text-text-secondary">
          Each amount reflects finalized earnings, deductions, and employer contributions.
          Payroll reports and employee statements are generated after submission.
        </p>
        {hasPayrollToSubmit ? (
          <div className="mt-5 overflow-x-auto">
            <table className="data-table text-sm">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th className="text-right">Gross</th>
                  <th className="text-right">Deductions</th>
                  <th className="text-right">Net</th>
                </tr>
              </thead>
              <tbody>
                {includedEmployees.map((employee) => {
                  const computed = computeEmployee(employee);
                  return (
                    <tr
                      key={employee.id}
                    >
                      <td className="cell-primary">
                        {employee.name}
                      </td>
                      <td className="cell-number">
                        {formatCurrency(computed.grossPay)}
                      </td>
                      <td className="cell-number">
                        {formatCurrency(computed.deductions)}
                      </td>
                      <td className="cell-number text-base font-semibold tracking-[-0.02em]">
                        {formatCurrency(Math.max(computed.netPay, 0))}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-5 rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-4 py-4 text-sm">
            <p className="font-medium text-text-primary">Payroll cannot be submitted until at least one employee is included.</p>
            <p className="mt-1 text-text-secondary">
              Return to pay details to include eligible employees for this period.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={() => router.push("/run-payroll/step-2")}
            >
              Back to pay details
            </Button>
          </div>
        )}
      </Card>

      <section className="mt-7 divide-y divide-[var(--border)] rounded-[22px] bg-transparent ring-0 shadow-none">
        <div className="pb-4">
          <h3 className="text-base font-medium tracking-[-0.01em] text-text-primary">
            Remittance and filing summary
          </h3>
          <p className="mt-1 text-sm leading-6 text-text-secondary">
            {scenario === "remittance-unavailable"
              ? "Remittance estimate is not available yet for this run. A full remittance summary will appear after submission."
              : "Source deductions and payroll taxes will be remitted on your usual filing schedule. Year-to-date balances update immediately after submission."}
          </p>
        </div>

        <div className="pt-4">
          <h3 className="text-base font-medium tracking-[-0.01em] text-text-primary">
            Payment method and funding
          </h3>
          <p className="mt-1 text-sm leading-6 text-text-secondary">
            Funds will be securely debited from RBC Business Chequing •••• 2214 one business day
            before payday.
          </p>
          <span className="text-xs text-text-secondary">Verified account</span>
        </div>
      </section>

      {scenario === "reports-pending" ? (
        <p className="mt-3 text-xs text-text-secondary">Some reports are generated after payroll submission and may take a few minutes to appear.</p>
      ) : null}

      <Card className="surface-subtle mt-6 px-6 py-5 shadow-none">
        <label className="flex items-start gap-3 text-sm text-text-secondary">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => {
              setConfirmed(event.target.checked);
            }}
            className="mt-0.5 h-4 w-4 rounded border-[var(--border-strong)] transition-colors duration-[160ms] [transition-timing-function:var(--ease-premium)]"
          />
          <span>I confirm payroll totals, employee changes, and funding details are correct.</span>
        </label>
      </Card>

      <p className="mt-2 text-xs text-text-secondary">
        Payroll records, remittance summaries, and employee statements will be automatically generated
        and stored.
      </p>

      <div className="sticky-action-bar mt-6">
        <div className="sticky-action-bar__inner sm:px-6">
          <div>
            <p className="text-[13px] text-text-secondary/85">Payroll ready - final review complete</p>
            <p className="mt-0.5 text-sm font-medium text-text-primary">
              You&apos;ll pay {formatCurrency(totals.netPayroll)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/run-payroll/step-2")}
            >
              Back
            </Button>
            <Button
              variant="secondary"
              size="sm"
            >
              Save draft
            </Button>
            <Button
              size="md"
              className="shadow-[var(--shadow-bronze)]"
              onClick={submit}
              disabled={submitDisabled}
            >
              {submitState === "loading" ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" className="opacity-25" stroke="currentColor" strokeWidth="2" />
                    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  Processing payroll...
                </span>
              ) : (
                "Submit payroll"
              )}
            </Button>
          </div>
        </div>
        {!confirmed ? (
          <p className="mt-2 text-xs text-text-muted">Confirm payroll details to continue.</p>
        ) : null}
        {!hasPayrollToSubmit ? (
          <p className="mt-2 text-xs text-text-muted">
            Payroll is blocked until at least one employee is included.
          </p>
        ) : null}
        {hasBlockingWarnings ? (
          <p className="mt-2 text-xs text-text-muted">
            Resolve blocking employee issues before submitting payroll.
          </p>
        ) : null}
      </div>
    </div>
  );
}
