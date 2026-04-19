import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ActionCardProps = {
  title: string;
  description: string;
  tag?: string;
  muted?: boolean;
};

export function ActionCard({
  title,
  description,
  tag,
  muted = false,
}: ActionCardProps) {
  return (
    <button
      className={cn(
        "group w-full rounded-[28px] p-4 text-left transition-[background-color,border-color,transform,box-shadow] duration-150 [transition-timing-function:var(--ease-premium)] active:scale-[0.99] active:duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]",
        muted
          ? "border border-[var(--border)] bg-[var(--surface)] hover:-translate-y-px hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
          : "border border-[var(--border)] bg-[var(--surface)] hover:-translate-y-px hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:shadow-[var(--shadow-soft)]"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="max-w-[340px]">
          {tag ? (
            <div className="mb-4 inline-flex rounded-full bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-secondary">
              {tag}
            </div>
          ) : null}

          <div
            className={cn(
              "tracking-[-0.025em] text-text-primary",
              muted ? "text-[15px] font-semibold" : "text-[18px] font-semibold"
            )}
          >
            {title}
          </div>

          <p
            className={cn(
              "mt-3 leading-6 text-text-secondary",
              muted ? "text-sm" : "text-[15px]"
            )}
          >
            {description}
          </p>
        </div>

        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--bronze-500)] transition-transform duration-150 [transition-timing-function:var(--ease-premium)] group-hover:translate-x-px"
          )}
        >
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </button>
  );
}
