"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressStepper } from "@/components/run-payroll/progress-stepper";
import { companyOptions, defaultPayPeriod } from "@/lib/run-payroll/mock-data";
import type { PayPeriodDraft, PaySchedule } from "@/lib/run-payroll/types";

type PayPeriodFormScenario = "default" | "no-employees" | "none-ready" | "no-company" | "first-run";

type PayPeriodFormProps = {
  scenario?: PayPeriodFormScenario;
  existingPeriodWarning?: boolean;
  hasDraftAvailable?: boolean;
};

const fieldClass =
  "input-field mt-1";

const schedules: PaySchedule[] = ["Semi-monthly", "Bi-weekly", "Monthly", "Off-cycle"];

type ValidationErrors = {
  companyId?: string;
  periodRange?: string;
  payDate?: string;
};

const todayIso = new Date().toISOString().slice(0, 10);

export function PayPeriodForm({
  scenario = "default",
  existingPeriodWarning = false,
  hasDraftAvailable = false,
}: PayPeriodFormProps) {
  const router = useRouter();
  const [draft, setDraft] = useState<PayPeriodDraft>({
    ...defaultPayPeriod,
    companyId: scenario === "no-company" ? "" : defaultPayPeriod.companyId,
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isContinuing, setIsContinuing] = useState(false);
  const [allowDuplicate, setAllowDuplicate] = useState(false);

  const offCycleNotice = draft.paySchedule === "Off-cycle";

  const workflowBlockedByScenario = scenario === "no-employees" || scenario === "none-ready" || !draft.companyId;

  const duplicatePeriod = useMemo(() => {
    if (!existingPeriodWarning) {
      return false;
    }

    return (
      draft.periodStart === "2026-04-16"
      && draft.periodEnd === "2026-04-30"
      && draft.companyId === "acme-landscaping"
    );
  }, [draft.companyId, draft.periodEnd, draft.periodStart, existingPeriodWarning]);

  const update = (field: keyof PayPeriodDraft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, periodRange: undefined, payDate: undefined }));
  };

  const validate = () => {
    const nextErrors: ValidationErrors = {};

    if (!draft.companyId) {
      nextErrors.companyId = "Select a company workspace before running payroll.";
    }

    if (!draft.periodStart || !draft.periodEnd) {
      nextErrors.periodRange = "Enter both a pay period start and end date.";
    } else if (new Date(draft.periodEnd).getTime() < new Date(draft.periodStart).getTime()) {
      nextErrors.periodRange = "Pay period end date must be on or after the start date.";
    }

    if (!draft.payDate) {
      nextErrors.payDate = "Enter a payment date for this payroll run.";
    } else if (draft.periodEnd && new Date(draft.payDate).getTime() < new Date(draft.periodEnd).getTime()) {
      nextErrors.payDate = "This pay date is earlier than the end of the pay period. Choose a payment date on or after the period end date.";
    } else if (draft.payDate < todayIso) {
      nextErrors.payDate = "Pay date is in the past. Choose today or a future date.";
    }

    return nextErrors;
  };

  const continueFlow = () => {
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0 || workflowBlockedByScenario) {
      return;
    }

    if (duplicatePeriod && !allowDuplicate) {
      return;
    }

    setIsContinuing(true);
    window.setTimeout(() => {
      router.push("/run-payroll/step-2");
    }, 120);
  };

  return (
    <div className="space-y-6 animate-[payroll-enter_200ms_ease-out]">
      <header className="page-header">
        <p className="page-eyebrow">Run payroll</p>
        <h1 className="page-title">Set your pay period</h1>
        <p className="page-description">Confirm schedule and payout dates before we calculate earnings, deductions, and remittances.</p>
      </header>

      <div className="max-w-[880px]">
        <ProgressStepper currentStep={1} />
      </div>

      {hasDraftAvailable ? (
        <Card className="surface-card p-5">
          <p className="text-sm font-medium text-text-primary">Payroll draft available</p>
          <p className="mt-1 text-sm text-text-secondary">
            A saved payroll draft is available for this company. You can resume where you left off.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button size="md" onClick={() => router.push("/run-payroll/step-2")}>
              Resume draft
            </Button>
            <Button variant="secondary" size="md">
              Start new draft
            </Button>
          </div>
        </Card>
      ) : null}

      {(scenario === "no-employees" || scenario === "none-ready" || scenario === "no-company") ? (
        <Card className="surface-card p-5">
          {scenario === "no-employees" ? (
            <div className="space-y-3">
              <p className="text-base font-semibold text-text-primary">Payroll cannot start until at least one employee is added.</p>
              <p className="text-sm text-text-secondary">Add or import employees first, then return to run payroll.</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="md" onClick={() => router.push("/employees")}>Add employee</Button>
                <Button variant="secondary" size="md">Import employees</Button>
              </div>
            </div>
          ) : null}

          {scenario === "none-ready" ? (
            <div className="space-y-3">
              <p className="text-base font-semibold text-text-primary">No employees are ready for payroll yet.</p>
              <p className="text-sm text-text-secondary">Employees with missing SIN, payment setup, or compensation details must be completed before they can be included.</p>
              <Button size="md" onClick={() => router.push("/employees")}>Review employee setup</Button>
            </div>
          ) : null}

          {scenario === "no-company" ? (
            <div className="space-y-3">
              <p className="text-base font-semibold text-text-primary">No active company is selected.</p>
              <p className="text-sm text-text-secondary">Payroll must be run inside a specific company workspace.</p>
              <Button
                size="md"
                onClick={() => update("companyId", companyOptions[0].id)}
              >
                Select company
              </Button>
            </div>
          ) : null}
        </Card>
      ) : null}

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="surface-card space-y-5 p-6 sm:p-7">
          <h2 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">Pay period setup</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-text-secondary sm:col-span-2">
              Company
              <select
                value={draft.companyId}
                onChange={(event) => update("companyId", event.target.value)}
                className={`${fieldClass} select-field`}
              >
                <option value="">Select company</option>
                {companyOptions.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
              {errors.companyId ? <span className="mt-1 block field-error">{errors.companyId}</span> : null}
            </label>

            <label className="text-sm text-text-secondary sm:col-span-2">
              Pay schedule
              <select
                value={draft.paySchedule}
                onChange={(event) => update("paySchedule", event.target.value as PaySchedule)}
                className={`${fieldClass} select-field`}
              >
                {schedules.map((schedule) => (
                  <option key={schedule} value={schedule}>
                    {schedule}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm text-text-secondary">
              Pay period start
              <input
                className={fieldClass}
                type="date"
                value={draft.periodStart}
                onChange={(event) => update("periodStart", event.target.value)}
              />
            </label>

            <label className="text-sm text-text-secondary">
              Pay period end
              <input
                className={fieldClass}
                type="date"
                value={draft.periodEnd}
                onChange={(event) => update("periodEnd", event.target.value)}
              />
            </label>

            {errors.periodRange ? <p className="-mt-1 field-error sm:col-span-2">{errors.periodRange}</p> : null}

            <label className="text-sm text-text-secondary sm:col-span-2">
              Pay date
              <input
                className={fieldClass}
                type="date"
                value={draft.payDate}
                onChange={(event) => update("payDate", event.target.value)}
              />
              {errors.payDate ? <span className="mt-1 block field-error">{errors.payDate}</span> : null}
            </label>
          </div>

          {offCycleNotice ? (
            <div className="rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-3 py-2 text-sm text-[var(--attention-600)]">
              Off-cycle run selected. We will skip normal schedule reminders for this payroll.
            </div>
          ) : null}

          {duplicatePeriod ? (
            <div className="rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-3.5 py-3">
              <p className="text-sm font-medium text-text-primary">A payroll may already exist for this pay period.</p>
              <p className="mt-1 text-sm text-text-secondary">Review existing payroll before creating another run to avoid duplicates.</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button variant="secondary" size="sm" onClick={() => router.push("/payroll")}>Review existing payroll</Button>
                <Button variant="ghost" size="sm" onClick={() => setAllowDuplicate(true)}>
                  Continue anyway
                </Button>
              </div>
            </div>
          ) : null}
        </Card>

        <Card className="surface-subtle h-fit p-6 shadow-none">
          <h3 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">
            {scenario === "first-run" ? "Your first payroll run" : "What happens next"}
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-text-secondary">
            {scenario === "first-run" ? (
              <>
                <li>Confirm the pay period and payment date.</li>
                <li>Review which employees are included.</li>
                <li>Check totals, deductions, and remittance estimates.</li>
                <li>Confirm payment timing before submission.</li>
              </>
            ) : (
              <>
                <li>We prefill employee lines based on salary and recent hours.</li>
                <li>You can edit bonuses, deductions, and one-time adjustments.</li>
                <li>Final review confirms totals before submission.</li>
              </>
            )}
          </ul>
        </Card>
      </section>

      <div className="sticky-action-bar">
        <div className="sticky-action-bar__inner sm:px-6">
          <p className="text-[13px] text-text-secondary/85">Draft saved • You can return later</p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              Cancel
            </Button>
            <Button variant="secondary" size="sm">
              Save draft
            </Button>
            <Button
              size="md"
              className="shadow-[var(--shadow-bronze)]"
              onClick={continueFlow}
              disabled={isContinuing || workflowBlockedByScenario || (duplicatePeriod && !allowDuplicate)}
            >
              {isContinuing ? "Processing..." : "Continue"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
