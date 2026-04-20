"use client";

import { Bell, Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--background)] backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-12">
        <div className="hidden min-w-0 lg:block">
          <p className="truncate text-xs font-medium text-text-secondary">Wagepilot workspace</p>
        </div>

        <div className="ml-auto flex items-center gap-2.5">
          <label className="group relative hidden w-[300px] sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted transition-colors duration-[160ms] group-focus-within:text-[var(--bronze-500)]" />
            <Input
              type="text"
              placeholder="Search employees, payroll runs, or documents"
              className="h-9 rounded-full border-[var(--border)] bg-[var(--surface)] pl-10 pr-4 text-sm"
            />
          </label>

          <button className="hidden items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-text-secondary transition-[background-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] md:flex">
            <Sparkles className="h-4 w-4 text-[var(--bronze-500)]" strokeWidth={1.9} />
            Quick run
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent bg-[var(--surface)] text-text-secondary transition-[background-color,border-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-[var(--border)] hover:bg-[var(--surface-subtle)] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]">
            <Bell className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2 rounded-full border border-transparent px-1.5 py-1 transition-colors duration-[160ms] hover:border-[var(--border)]">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bronze-100)] text-sm font-semibold text-[var(--bronze-600)]">
              PK
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-medium text-text-primary">Praveen Kadri</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
