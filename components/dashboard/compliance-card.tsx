import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ComplianceCard() {
  return (
    <div className="surface-card border-[var(--border)] p-4 shadow-none transition-[background-color,border-color,box-shadow,transform] duration-150 [transition-timing-function:var(--ease-premium)] hover:-translate-y-px hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:shadow-[var(--shadow-soft)]">
      <div className="inline-flex rounded-full bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-text-muted">
        Review
      </div>

      <h3 className="mt-3 text-base font-medium tracking-[-0.01em] text-text-primary">
        A few items need attention
      </h3>

      <p className="mt-2 text-sm leading-6 text-text-muted">
        Two employees are missing tax details and one payroll line has an hours
        mismatch before submission.
      </p>

      <div className="mt-5 space-y-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 transition-[background-color,border-color] duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]">
          <div className="text-sm font-medium text-text-primary">Missing TD1 details</div>
          <div className="mt-1 text-xs text-text-muted">2 employees require updated tax forms</div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 transition-[background-color,border-color] duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]">
          <div className="text-sm font-medium text-text-primary">Hours variance detected</div>
          <div className="mt-1 text-xs text-text-muted">Maya Patel exceeds typical period hours by 9%</div>
        </div>
      </div>

      <button className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-5 w-full")}>
        Resolve issues
      </button>
    </div>
  );
}
