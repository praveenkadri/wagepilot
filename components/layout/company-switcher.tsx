"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const companies = ["Acme Landscaping Inc", "Northline Electric Ltd", "Harbor Studio Co"];

export function CompanySwitcher({ className }: { className?: string }) {
  return (
    <label
      className={cn(
        "group relative flex h-10 w-full items-center rounded-[12px] border border-[var(--border)] bg-white px-3 transition-[background-color,border-color,color] duration-[var(--motion-fast)] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)]",
        className
      )}
    >
      <span className="mr-2 shrink-0 text-xs font-medium text-text-muted">Company</span>
      <select
        defaultValue={companies[0]}
        className="h-full w-full appearance-none bg-transparent pr-7 text-sm font-medium text-text-primary focus:outline-none"
        aria-label="Select company workspace"
      >
        {companies.map((company) => (
          <option key={company} value={company}>
            {company}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted transition-colors duration-[160ms] group-hover:text-text-secondary" />
    </label>
  );
}
