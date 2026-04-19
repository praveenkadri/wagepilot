"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { CalmErrorState } from "@/components/run-payroll/calm-error-state";
import { EmployeeEditPanel } from "@/components/run-payroll/employee-edit-panel";
import { EmployeePayRow } from "@/components/run-payroll/employee-pay-row";
import { PayrollSummaryCard } from "@/components/run-payroll/payroll-summary-card";
import { StickyFooterActions } from "@/components/run-payroll/sticky-footer-actions";
import { TrustCard } from "@/components/run-payroll/trust-card";
import { WarningsCard } from "@/components/run-payroll/warnings-card";
import {
  computeEmployee,
  computeTotals,
  getBlockingSetupReason,
  getPayrollWarnings,
} from "@/lib/run-payroll/calculations";
import {
  companyOptions,
  defaultPayPeriod,
  defaultPayrollEmployees,
  emptyPayrollEmployees,
} from "@/lib/run-payroll/mock-data";
import type { EmployeePayrollLine } from "@/lib/run-payroll/types";
import { cn } from "@/lib/utils";

type PayDetailsWorkspaceProps = {
  showEmpty?: boolean;
  initialState?: "ready" | "loading" | "error";
  scenario?: "default" | "all-blocked" | "none-eligible" | "all-deselected" | "single-issue" | "large-run";
};

function buildScenarioEmployees(scenario: PayDetailsWorkspaceProps["scenario"]): EmployeePayrollLine[] {
  if (scenario === "none-eligible") {
    return defaultPayrollEmployees.map((employee) => ({
      ...employee,
      isActive: false,
      excluded: true,
    }));
  }

  if (scenario === "all-blocked") {
    return defaultPayrollEmployees.map((employee) => ({
      ...employee,
      paymentMethod: "missing",
      hasDirectDeposit: false,
      excluded: true,
    }));
  }

  if (scenario === "all-deselected") {
    return defaultPayrollEmployees.map((employee) => ({
      ...employee,
      excluded: true,
    }));
  }

  if (scenario === "single-issue") {
    return defaultPayrollEmployees.map((employee) =>
      employee.id === "liam-chen"
        ? {
            ...employee,
            oneTimeDeductions: 6200,
            excluded: false,
          }
        : employee
    );
  }

  if (scenario === "large-run") {
    return Array.from({ length: 28 }).map((_, index) => {
      const source = defaultPayrollEmployees[index % defaultPayrollEmployees.length];
      return {
        ...source,
        id: `${source.id}-${index + 1}`,
        name: `${source.name} ${index + 1}`,
        excluded: source.id === "noah-martin",
      };
    });
  }

  return defaultPayrollEmployees;
}

export function PayDetailsWorkspace({
  showEmpty = false,
  initialState = "ready",
  scenario = "default",
}: PayDetailsWorkspaceProps) {
  const router = useRouter();

  const initialEmployees = showEmpty ? emptyPayrollEmployees : buildScenarioEmployees(scenario);

  const [employees, setEmployees] = useState<EmployeePayrollLine[]>(initialEmployees);
  const [viewState, setViewState] = useState<"ready" | "loading" | "error">(initialState);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [panelDirty, setPanelDirty] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const [includeGuardMessage, setIncludeGuardMessage] = useState<string | null>(null);
  const [lastSavedLabel, setLastSavedLabel] = useState("Draft saved");
  const toastTimeoutRef = useRef<number | null>(null);
  const continueTimeoutRef = useRef<number | null>(null);

  const totals = useMemo(() => computeTotals(employees), [employees]);
  const warnings = useMemo(() => getPayrollWarnings(employees), [employees]);
  const setupExcludedEmployees = useMemo(
    () => employees.filter((employee) => employee.excluded && getBlockingSetupReason(employee)),
    [employees]
  );
  const eligibleEmployees = useMemo(
    () => employees.filter((employee) => !getBlockingSetupReason(employee)),
    [employees]
  );
  const includedEmployees = useMemo(() => employees.filter((employee) => !employee.excluded), [employees]);
  const includedBlockingEmployees = useMemo(
    () =>
      includedEmployees.filter((employee) => {
        const computed = computeEmployee(employee);
        return computed.issues.some((issue) => issue.severity === "blocking");
      }),
    [includedEmployees]
  );

  const hasNoEligibleEmployees = employees.length > 0 && eligibleEmployees.length === 0;
  const hasZeroSelectedState = eligibleEmployees.length > 0 && includedEmployees.length === 0;
  const canContinueToReview = includedEmployees.length > 0 && includedBlockingEmployees.length === 0;

  const selectedEmployee = useMemo(
    () => employees.find((employee) => employee.id === selectedEmployeeId) ?? null,
    [employees, selectedEmployeeId]
  );

  const selectedEmployeeIssue = selectedEmployee
    ? computeEmployee(selectedEmployee).issues.find((issue) => issue.severity !== "informational")
    : null;

  useEffect(
    () => () => {
      if (toastTimeoutRef.current) {
        window.clearTimeout(toastTimeoutRef.current);
      }

      if (continueTimeoutRef.current) {
        window.clearTimeout(continueTimeoutRef.current);
      }
    },
    []
  );

  const shouldDiscardUnsavedChanges = () => {
    if (!panelDirty) {
      return true;
    }

    return window.confirm("Discard unsaved changes for this employee?");
  };

  const openEmployeePanel = (employeeId: string) => {
    if (employeeId !== selectedEmployeeId && !shouldDiscardUnsavedChanges()) {
      return;
    }

    setSelectedEmployeeId(employeeId);
    setPanelDirty(false);
  };

  const closeEmployeePanel = () => {
    setSelectedEmployeeId(null);
    setPanelDirty(false);
  };

  const handleSavedToast = () => {
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }

    setShowSavedToast(true);
    setLastSavedLabel("Changes saved a few seconds ago");
    toastTimeoutRef.current = window.setTimeout(() => {
      setShowSavedToast(false);
      setLastSavedLabel("Draft saved");
      toastTimeoutRef.current = null;
    }, 1800);
  };

  const updateEmployee = (employeeId: string, patch: Partial<EmployeePayrollLine>) => {
    setEmployees((current) =>
      current.map((employee) =>
        employee.id === employeeId
          ? {
              ...employee,
              ...patch,
            }
          : employee
      )
    );
    setLastSavedLabel("Changes saved a few seconds ago");
  };

  const handleIncludeToggle = (employeeId: string, included: boolean) => {
    const isSameOpenEmployee = selectedEmployeeId === employeeId;
    if (isSameOpenEmployee && panelDirty && !shouldDiscardUnsavedChanges()) {
      return;
    }

    const employee = employees.find((line) => line.id === employeeId);
    if (!employee) {
      return;
    }

    const setupReason = getBlockingSetupReason(employee);
    if (included && setupReason) {
      setIncludeGuardMessage(`${employee.name} cannot be included yet. ${setupReason}`);
      return;
    }

    setIncludeGuardMessage(null);
    updateEmployee(employeeId, { excluded: !included });

    if (isSameOpenEmployee && panelDirty) {
      setPanelDirty(false);
    }
  };

  const continueToReview = () => {
    if (!canContinueToReview || isContinuing) {
      return;
    }

    setIsContinuing(true);
    continueTimeoutRef.current = window.setTimeout(() => {
      router.push("/run-payroll/review");
    }, 420);
  };

  if (viewState === "loading") {
    return (
      <Card className="surface-card p-6">
        <div className="space-y-3 animate-pulse">
          <div className="h-12 rounded-[12px] bg-[var(--surface-soft)]" />
          <div className="h-12 rounded-[12px] bg-[var(--surface-soft)]" />
          <div className="h-12 rounded-[12px] bg-[var(--surface-soft)]" />
        </div>
      </Card>
    );
  }

  if (viewState === "error") {
    return (
      <CalmErrorState
        title="Unable to load payroll data"
        message="Please refresh or try again."
        onRetry={() => setViewState("ready")}
      />
    );
  }

  if (employees.length === 0) {
    return (
      <Card className="surface-card p-8">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <h3 className="text-sm font-medium text-text-primary">No employees added yet</h3>
          <p className="mt-1 max-w-[520px] text-sm text-text-secondary">
            Payroll cannot start until at least one employee exists for this company.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button type="button" onClick={() => router.push("/employees")} className={cn(buttonVariants({ size: "md" }))}>
              Add employee
            </button>
            <button type="button" className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
              Import employees
            </button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4 animate-[payroll-enter_200ms_ease-out]">
      <div className="grid gap-6 xl:grid-cols-[880px_320px]">
        <div className="space-y-4">
          <div className="grid gap-3 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.1em] text-text-muted">Pay period</div>
              <div className="mt-1.5 text-sm font-medium text-text-primary">
                {defaultPayPeriod.periodStart} to {defaultPayPeriod.periodEnd}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.1em] text-text-muted">Pay date</div>
              <div className="mt-1.5 text-sm font-medium text-text-primary">{defaultPayPeriod.payDate}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.1em] text-text-muted">Employees</div>
              <div className="mt-1.5 text-sm font-medium text-text-primary">
                {totals.includedEmployees} included
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.1em] text-text-muted">Draft status</div>
              <div className="mt-1.5 inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-text-secondary">
                {lastSavedLabel}
              </div>
            </div>
          </div>

          {setupExcludedEmployees.length > 0 ? (
            <div className="rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-4 py-3 text-sm">
              <p className="font-medium text-text-primary">
                {setupExcludedEmployees.length} employee{setupExcludedEmployees.length > 1 ? "s were" : " was"} excluded due to incomplete payroll setup.
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-text-secondary">
                <button type="button" className="font-medium text-text-primary" onClick={() => setSelectedEmployeeId(setupExcludedEmployees[0]?.id ?? null)}>
                  View excluded employees
                </button>
                <button type="button" className="text-text-secondary" onClick={() => router.push("/employees")}>Review details</button>
              </div>
            </div>
          ) : null}

          {hasNoEligibleEmployees ? (
            <div className="rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-4 py-4 text-sm">
              <p className="font-medium text-text-primary">No employees are eligible for this payroll.</p>
              <p className="mt-1 text-text-secondary">Employee records are inactive or missing required setup details.</p>
              <Button type="button" size="md" className="mt-3" onClick={() => router.push("/employees")}>
                Review employee records
              </Button>
            </div>
          ) : null}

          <div className="data-table-shell">
            <div className="border-b border-[var(--border)] px-5 py-3.5 sm:px-6">
              <h2 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">
                Employee pay details
              </h2>
              <p className="mt-1 text-sm leading-6 text-text-secondary">
                Review each employee line, then open details to adjust earnings and deductions.
              </p>
              {employees.length > 12 ? (
                <p className="mt-2 text-xs text-text-muted">Large payroll run detected. Headers remain visible while scrolling.</p>
              ) : null}
            </div>

            {hasZeroSelectedState ? (
              <div className="border-b border-[var(--border)] px-5 py-5 sm:px-6">
                <p className="text-sm font-medium text-text-primary">No employees are currently selected for this payroll.</p>
                <p className="mt-1 text-sm text-text-secondary">Select at least one eligible employee to continue to review.</p>
                <Button
                  type="button"
                  size="md"
                  className="mt-3"
                  onClick={() => {
                    setEmployees((current) =>
                      current.map((employee) => ({
                        ...employee,
                        excluded: Boolean(getBlockingSetupReason(employee)),
                      }))
                    );
                  }}
                >
                  Select employees
                </Button>
              </div>
            ) : null}

            <div className="max-h-[560px] overflow-auto">
              <table className="data-table">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th className="px-5 py-2">Employee</th>
                    <th className="px-5 py-2">Pay type</th>
                    <th className="px-5 py-2">Status</th>
                    <th className="px-5 py-2">Estimated gross</th>
                    <th className="px-5 py-2">Include</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => (
                    <EmployeePayRow
                      key={employee.id}
                      employee={employee}
                      onEdit={() => openEmployeePanel(employee.id)}
                      onToggleIncluded={(included) => handleIncludeToggle(employee.id, included)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selectedEmployee && selectedEmployeeIssue ? (
            <div className="rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-4 py-3 text-sm">
              <p className="font-medium text-text-primary">{selectedEmployee.name}: {selectedEmployeeIssue.message}</p>
              <p className="mt-1 text-text-secondary">You can resolve this now, exclude this employee, or come back later.</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button type="button" className={cn(buttonVariants({ variant: "secondary", size: "sm" }))} onClick={() => closeEmployeePanel()}>
                  Fix later
                </button>
                <button type="button" className={cn(buttonVariants({ variant: "secondary", size: "sm" }))} onClick={() => handleIncludeToggle(selectedEmployee.id, false)}>
                  Exclude employee
                </button>
                <button type="button" className={cn(buttonVariants({ size: "sm" }))} onClick={() => openEmployeePanel(selectedEmployee.id)}>
                  Review issue
                </button>
              </div>
            </div>
          ) : null}

          {includeGuardMessage ? (
            <p className="text-xs text-[var(--attention-600)]">{includeGuardMessage}</p>
          ) : null}
        </div>

        <aside className="space-y-3 animate-[payroll-rail-in_200ms_ease-out] xl:sticky xl:top-24 xl:self-start">
          <PayrollSummaryCard totals={totals} />
          <WarningsCard warnings={warnings} />
          <TrustCard />
        </aside>
      </div>

      <StickyFooterActions
        leftMeta={`${totals.includedEmployees} employees${warnings.length ? ` • ${warnings.length} checks` : " • all clear"}`}
        backHref="/run-payroll"
        onSaveDraft={() => setLastSavedLabel("Changes saved a few seconds ago")}
        onPrimaryClick={continueToReview}
        primaryLabel="Continue to review"
        primaryDisabled={!canContinueToReview}
        primaryLoading={isContinuing}
        primaryHint={
          !canContinueToReview
            ? hasNoEligibleEmployees
              ? "Payroll is blocked until at least one employee is payroll-ready."
              : hasZeroSelectedState
                ? "Include at least one employee to continue."
                : "Resolve blocking employee issues before continuing."
            : undefined
        }
      />

      <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-text-secondary">
            <svg className="h-4 w-4 opacity-70" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <span>Encrypted • CRA compliant • Audit-ready records generated</span>
          </div>
          <span className="text-text-secondary">{lastSavedLabel}</span>
        </div>
      </div>

      <p className="text-xs text-text-muted">Company: {companyOptions[0].name}</p>

      <EmployeeEditPanel
        employee={selectedEmployee}
        open={selectedEmployeeId !== null}
        onClose={closeEmployeePanel}
        onSave={updateEmployee}
        onDirtyChange={setPanelDirty}
        onSaved={handleSavedToast}
      />

      {showSavedToast ? (
        <div className="fixed bottom-6 right-6 z-[70] rounded-[12px] border border-[var(--border)] bg-[var(--surface-backdrop-strong)] px-3.5 py-2 text-sm font-medium text-text-primary shadow-[var(--shadow-medium)] backdrop-blur-lg">
          Changes saved
        </div>
      ) : null}
    </div>
  );
}
