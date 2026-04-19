"use client";

import { ChevronDown } from "lucide-react";

export function CompanySwitcher() {
  return (
    <button
      type="button"
      className="flex h-11 w-full items-center justify-between rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-text-primary transition-[background-color,border-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
    >
      <div className="flex flex-col items-start">
        <span className="text-xs text-text-muted">Current company</span>
        <span>Acme Inc</span>
      </div>
      <ChevronDown className="h-4 w-4 text-text-muted" />
    </button>
  );
}
