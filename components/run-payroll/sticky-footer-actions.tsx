import Link from "next/link";
import { cn } from "@/lib/utils";
import { StickyActionBar } from "@/components/layout/sticky-action-bar";
import { Button, buttonVariants } from "@/components/ui/button";

type StickyFooterActionsProps = {
  leftMeta?: string;
  backHref?: string;
  onSaveDraft?: () => void;
  onPrimaryClick?: () => void;
  primaryLabel: string;
  primaryDisabled?: boolean;
  primaryLoading?: boolean;
  primaryHint?: string;
};

export function StickyFooterActions({
  leftMeta,
  backHref,
  onSaveDraft,
  onPrimaryClick,
  primaryLabel,
  primaryDisabled,
  primaryLoading,
  primaryHint,
}: StickyFooterActionsProps) {
  return (
    <StickyActionBar innerClassName="sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[13px] text-text-secondary/85">{leftMeta ?? "Draft changes are saved locally."}</p>
          {primaryHint ? <p className="mt-1 text-xs text-text-muted">{primaryHint}</p> : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {backHref ? (
            <Link href={backHref} className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
              Back
            </Link>
          ) : null}
          <Button variant="secondary" size="sm" onClick={onSaveDraft}>
            Save draft
          </Button>
          <Button
            size="md"
            className="shadow-[var(--shadow-bronze)]"
            onClick={onPrimaryClick}
            disabled={primaryDisabled || primaryLoading}
          >
            {primaryLoading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" className="opacity-25" stroke="currentColor" strokeWidth="2" />
                  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2" />
                </svg>
                Processing...
              </span>
            ) : (
              primaryLabel
            )}
          </Button>
        </div>
    </StickyActionBar>
  );
}
