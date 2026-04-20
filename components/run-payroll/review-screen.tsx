"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckboxInput } from "@/components/ui/input";
import { DataTable, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { PageHeader } from "@/components/ui/page-header";
import { StickyActionBar } from "@/components/layout/sticky-action-bar";
import { CalmErrorState } from "@/components/run-payroll/calm-error-state";
import { ProgressStepper } from "@/components/run-payroll/progress-stepper";
import { ReviewSummary } from "@/components/run-payroll/review-summary";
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
        <PageHeader eyebrow="Run payroll" title="Final review before submission" />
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
        <PageHeader eyebrow="Run payroll" title="Final review before submission" />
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
      <PageHeader
        eyebrow="Run payroll"
        title="Final review before submission"
        description="Confirm payroll totals, remittances, and funding details before final submission."
      />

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

      <ReviewSummary
        totals={totals}
        warningCount={warnings.length}
        excludedEmployeesCount={excludedEmployees.length}
      />

      <Card className="surface-card mt-6 px-6 pb-6 pt-6 sm:px-7">
        <h3 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">Employee payment review</h3>
        <p className="mt-1 text-sm leading-6 text-text-secondary">
          Each amount reflects finalized earnings, deductions, and employer contributions.
          Payroll reports and employee statements are generated after submission.
        </p>
        {hasPayrollToSubmit ? (
          <div className="mt-5 overflow-x-auto">
            <DataTable className="text-sm">
              <TableHead>
                <TableRow>
                  <TableHeaderCell>Employee</TableHeaderCell>
                  <TableHeaderCell className="text-right">Gross</TableHeaderCell>
                  <TableHeaderCell className="text-right">Deductions</TableHeaderCell>
                  <TableHeaderCell className="text-right">Net</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {includedEmployees.map((employee) => {
                  const computed = computeEmployee(employee);
                  return (
                    <TableRow key={employee.id}>
                      <TableCell className="cell-primary">
                        {employee.name}
                      </TableCell>
                      <TableCell className="cell-number">
                        {formatCurrency(computed.grossPay)}
                      </TableCell>
                      <TableCell className="cell-number">
                        {formatCurrency(computed.deductions)}
                      </TableCell>
                      <TableCell className="cell-number text-base font-semibold tracking-[-0.02em]">
                        {formatCurrency(Math.max(computed.netPay, 0))}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </DataTable>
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
          <CheckboxInput
            checked={confirmed}
            onChange={(event) => {
              setConfirmed(event.target.checked);
            }}
            className="mt-0.5"
          />
          <span>I confirm payroll totals, employee changes, and funding details are correct.</span>
        </label>
      </Card>

      <p className="mt-2 text-xs text-text-secondary">
        Payroll records, remittance summaries, and employee statements will be automatically generated
        and stored.
      </p>

      <StickyActionBar
        className="mt-6"
        innerClassName="sm:px-6"
        supportingContent={(
          <>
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
          </>
        )}
      >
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
      </StickyActionBar>
    </div>
  );
}
