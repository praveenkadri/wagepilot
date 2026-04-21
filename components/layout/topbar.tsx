"use client";

import Link from "next/link";
import { Bell, ChevronDown, Plus, Settings, Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";
import { CompanySwitcher } from "@/components/layout/company-switcher";
import { buttonVariants } from "@/components/ui/button";
import { companyWorkspaces } from "@/lib/company-workspaces";
import { cn } from "@/lib/utils";

export function Topbar() {
  const pathname = usePathname();
  const isDashboard = pathname === "/" || pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const isCompanyDetail = pathname.startsWith("/companies/") && pathname.split("/").filter(Boolean).length === 2;
  const companyId = isCompanyDetail ? pathname.split("/")[2] : "";
  const company = companyWorkspaces.find((item) => item.id === companyId);
  const userFirstName = "Praveen";
  return (
    <header className="sticky top-0 z-20 bg-[var(--background)] px-[14px] pb-1.5 pt-3 sm:px-[18px] lg:px-[22px] xl:px-[26px]">
      <div className="flex items-center justify-between gap-3 px-0 py-1">
        <div className="min-w-0">
          {isDashboard ? (
            <p className="truncate text-[1.0625rem] font-medium tracking-[-0.01em] text-text-primary">Good morning, {userFirstName}</p>
          ) : isCompanyDetail && company ? (
            <button
              type="button"
              className="inline-flex h-9 items-center gap-1.5 px-0 text-[1.03rem] font-semibold tracking-[-0.01em] text-text-primary transition-colors duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:text-text-secondary"
            >
              <span>{company.name}</span>
              <ChevronDown className="h-4 w-4 text-text-muted" />
            </button>
          ) : (
            <CompanySwitcher className="w-[240px] max-w-full" />
          )}
        </div>

        <div className="ml-auto flex items-center gap-2">
          {isDashboard ? (
            <Link
              href="/companies"
              className={cn(
                buttonVariants({ variant: "secondary", size: "sm" }),
                "h-9 gap-1.5 border-[var(--border)] bg-white px-3 text-text-primary hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
              )}
            >
              <Plus className="h-3.5 w-3.5" />
              Add company
            </Link>
          ) : null}

          {!isDashboard && !isCompanyDetail ? (
            <button className="hidden items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-text-secondary transition-[background-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] md:flex">
              <Sparkles className="h-4 w-4 text-text-secondary" strokeWidth={1.9} />
              Quick run
            </button>
          ) : null}

          {isCompanyDetail ? null : (
            <button className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent bg-white text-text-secondary transition-[background-color,border-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-[var(--border)] hover:bg-[var(--surface-subtle)] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]">
              <Bell className="h-4 w-4" />
            </button>
          )}

          {isCompanyDetail ? (
            <button className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent bg-white text-text-secondary transition-[background-color,border-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-[var(--border)] hover:bg-[var(--surface-subtle)] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]">
              <Settings className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
