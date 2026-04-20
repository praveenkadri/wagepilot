import Link from "next/link";
import { cn } from "@/lib/utils";
import { payrollWorkflowSteps } from "@/lib/run-payroll/mock-data";

type WorkflowStep = 1 | 2 | 3 | 4;

type ProgressStepperProps = {
  currentStep: WorkflowStep;
};

export function WorkflowStepper({ currentStep }: ProgressStepperProps) {
  return (
    <ol className="grid gap-2.5 sm:grid-cols-4">
      {payrollWorkflowSteps.map((step, index) => {
        const stepNumber = index + 1;
        const complete = stepNumber < currentStep;
        const active = stepNumber === currentStep;
        const clickable = complete;

        const content = (
          <div
            className={cn(
              "rounded-[12px] bg-transparent px-2 py-2 transition-[background-color] duration-[160ms] [transition-timing-function:var(--ease-premium)]",
              clickable ? "cursor-pointer hover:bg-[var(--surface-subtle)]" : "cursor-default"
            )}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold",
                  complete
                    ? "border-[var(--attention-200)] bg-[var(--attention-50)] text-[var(--bronze-600)]"
                    : active
                      ? "border-[var(--bronze-500)] bg-[var(--bronze-500)] text-[var(--text-on-brand)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-text-muted"
                )}
              >
                {stepNumber}
              </span>
              <span
                className={cn(
                  "text-sm",
                  active
                    ? "font-medium text-text-primary"
                    : complete
                      ? "text-text-primary/75"
                      : "text-text-secondary"
                )}
              >
                {step.label}
              </span>
            </div>
          </div>
        );

        return (
          <li key={step.label}>
            {clickable ? (
              <Link href={step.href} aria-label={`Go to ${step.label}`}>
                {content}
              </Link>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ol>
  );
}

export { WorkflowStepper as ProgressStepper };
