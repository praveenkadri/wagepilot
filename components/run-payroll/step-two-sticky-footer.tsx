import { buttonVariants } from "@/components/ui/button";
import { StickyActionBar } from "@/components/layout/sticky-action-bar";
import { cn } from "@/lib/utils";

export function StepTwoStickyFooter() {
  return (
    <StickyActionBar innerClassName="sm:px-6">
        <div>
          <div className="text-sm font-medium text-text-primary">
            4 employees included · 1 item still needs review
          </div>
          <p className="mt-1 text-sm text-text-secondary">
            Resolve flagged rows before moving to final review.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
            Back to pay period
          </button>

          <button className={cn(buttonVariants({ variant: "primary", size: "md" }), "shadow-[var(--shadow-bronze)]")}>
            Continue to review
          </button>
        </div>
    </StickyActionBar>
  );
}
