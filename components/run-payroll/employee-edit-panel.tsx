import { useEffect, useMemo, useState } from "react";
import { CircleAlert, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { StatusBadge } from "@/components/ui/status-badge";
import { computeEmployee, formatCurrency } from "@/lib/run-payroll/calculations";
import type { EmployeePayrollLine } from "@/lib/run-payroll/types";
import { cn } from "@/lib/utils";

type EmployeeEditPanelProps = {
  employee: EmployeePayrollLine | null;
  open: boolean;
  onClose: () => void;
  onSave: (employeeId: string, patch: Partial<EmployeePayrollLine>) => void;
  onDirtyChange: (dirty: boolean) => void;
  onSaved: () => void;
};

const inputClass =
  "mt-1";

const textareaClass =
  "mt-1";

function toNumber(value: string): number {
  const parsed = Number(value);
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0;
  }
  return parsed;
}

function getEmployeeWarnings(employee: EmployeePayrollLine): string[] {
  const warnings: string[] = [];
  const computed = computeEmployee(employee);

  if (employee.excluded) {
    return warnings;
  }

  if (computed.missingHours) {
    warnings.push("Regular hours are missing for this hourly employee.");
  }

  if (computed.unusualPay) {
    warnings.push("Gross pay appears outside the expected range.");
  }

  if (computed.blocked) {
    warnings.push("Direct deposit is missing for this employee.");
  }

  return warnings;
}

export function EmployeeEditPanel({
  employee,
  open,
  onClose,
  onSave,
  onDirtyChange,
  onSaved,
}: EmployeeEditPanelProps) {
  const [draft, setDraft] = useState<EmployeePayrollLine | null>(employee);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (employee) {
      setDraft(employee);
      setDirty(false);
      onDirtyChange(false);
    }
  }, [employee, onDirtyChange]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (dirty) {
          const confirmed = window.confirm("Discard unsaved changes for this employee?");
          if (!confirmed) {
            return;
          }
        }
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, dirty, onClose]);

  const computed = useMemo(() => (draft ? computeEmployee(draft) : null), [draft]);
  const warnings = useMemo(() => (draft ? getEmployeeWarnings(draft) : []), [draft]);

  if (!open || !draft || !employee) {
    return null;
  }

  const updateDraft = <K extends keyof EmployeePayrollLine>(field: K, value: EmployeePayrollLine[K]) => {
    setDraft((current) => {
      if (!current) {
        return current;
      }
      return {
        ...current,
        [field]: value,
      };
    });
    setDirty(true);
    onDirtyChange(true);
  };

  const handleClose = () => {
    if (dirty) {
      const confirmed = window.confirm("Discard unsaved changes for this employee?");
      if (!confirmed) {
        return;
      }
    }

    onClose();
  };

  const handleSave = () => {
    onSave(employee.id, {
      regularHours: draft.regularHours,
      overtimeHours: draft.overtimeHours,
      salaryAmount: draft.salaryAmount,
      bonus: draft.bonus,
      vacationPay: draft.vacationPay,
      reimbursements: draft.reimbursements,
      oneTimeDeductions: draft.oneTimeDeductions,
      notes: draft.notes,
    });
    onSaved();
    onDirtyChange(false);
    onClose();
  };

  return (
    <>
      <button
        type="button"
        aria-label="Close employee edit panel"
        className="fixed inset-0 z-40 bg-[var(--overlay-scrim)]"
        onClick={handleClose}
      />

      <aside
        className="fixed inset-y-0 right-0 z-50 w-[520px] max-w-full border-l border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-medium)] animate-[slide-in-from-right_190ms_var(--ease-premium)]"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex h-full flex-col">
          <header className="border-b border-[var(--border)] px-6 pb-6 pt-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Employee details</p>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.028em] text-text-primary">
                    {draft.name}
                  </h3>
                  <StatusBadge
                    tone={draft.excluded ? "neutral" : warnings.length > 0 ? "attention" : "success"}
                    className="mt-0.5"
                  >
                    {draft.excluded ? "Excluded" : warnings.length > 0 ? "Needs review" : "Ready"}
                  </StatusBadge>
                </div>
                <p className="mt-1.5 text-sm text-text-secondary/95">
                  {draft.title} · {draft.payType}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-[var(--surface-subtle)] hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-3.5">
              <div className="flex items-center justify-between text-[11px] text-text-secondary">
                <span>Status</span>
                <span>{draft.excluded ? "Excluded" : warnings.length > 0 ? "Needs review" : "Ready"}</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-text-secondary">
                <span>Gross preview</span>
                <span className="text-sm font-semibold text-text-primary">
                  {formatCurrency(computed?.grossPay ?? 0)}
                </span>
              </div>
            </div>
          </header>

          <div className="flex-1 space-y-9 overflow-y-auto px-7 py-7">
            <section className="space-y-3.5">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Earnings</h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {draft.payType === "Hourly" ? (
                  <label className="text-xs text-text-secondary">
                    Regular hours
                    <Input
                      type="number"
                      min={0}
                      className={inputClass}
                      value={draft.regularHours}
                      onChange={(event) => updateDraft("regularHours", toNumber(event.target.value))}
                    />
                  </label>
                ) : (
                  <label className="text-xs text-text-secondary sm:col-span-2">
                    Salary amount
                    <Input
                      type="number"
                      min={0}
                      className={inputClass}
                      value={draft.salaryAmount}
                      onChange={(event) => updateDraft("salaryAmount", toNumber(event.target.value))}
                    />
                  </label>
                )}

                <label className="text-xs text-text-secondary">
                  Overtime hours
                  <Input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={draft.overtimeHours}
                    onChange={(event) => updateDraft("overtimeHours", toNumber(event.target.value))}
                  />
                </label>

                <label className="text-xs text-text-secondary">
                  Bonus
                  <Input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={draft.bonus}
                    onChange={(event) => updateDraft("bonus", toNumber(event.target.value))}
                  />
                </label>
              </div>
            </section>

            <section className="space-y-3.5">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Adjustments</h4>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs text-text-secondary">
                  Vacation pay
                  <Input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={draft.vacationPay}
                    onChange={(event) => updateDraft("vacationPay", toNumber(event.target.value))}
                  />
                </label>

                <label className="text-xs text-text-secondary">
                  Reimbursements
                  <Input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={draft.reimbursements}
                    onChange={(event) => updateDraft("reimbursements", toNumber(event.target.value))}
                  />
                </label>

                <label className="text-xs text-text-secondary sm:col-span-2">
                  One-time deductions
                  <Input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={draft.oneTimeDeductions}
                    onChange={(event) => updateDraft("oneTimeDeductions", toNumber(event.target.value))}
                  />
                </label>
              </div>
            </section>

            <section className="space-y-3.5">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Notes</h4>
              <label className="text-xs text-text-secondary">
                Payroll notes
                <Textarea
                  className={textareaClass}
                  value={draft.notes}
                  onChange={(event) => updateDraft("notes", event.target.value)}
                  placeholder="Optional payroll note"
                />
              </label>
            </section>

            {warnings.length > 0 ? (
              <section className="space-y-3">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.11em] text-text-muted/90">Warnings</h4>
                <div className="space-y-2">
                  {warnings.map((warning) => (
                    <div
                      key={warning}
                      className="flex items-start gap-2 rounded-[10px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-3 py-2 text-sm text-[var(--attention-600)]"
                    >
                      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{warning}</span>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <footer className="sticky bottom-0 border-t border-[var(--border)] bg-[var(--surface-backdrop-strong)] px-6 py-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[11px] text-text-secondary">Gross preview</span>
              <span className="text-base font-semibold text-text-primary">
                {formatCurrency(computed?.grossPay ?? 0)}
              </span>
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                size="sm"
                className={cn(!dirty && "opacity-70")}
                onClick={handleSave}
                disabled={!dirty}
              >
                Save changes
              </Button>
            </div>
          </footer>
        </div>
      </aside>
    </>
  );
}
