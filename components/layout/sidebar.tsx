"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutGrid,
  Wallet,
  Users,
  FileText,
  Building2,
  Settings,
  ChevronDown,
  Plus,
} from "lucide-react";

const primaryNav = [
  { name: "Dashboard", href: "/", icon: LayoutGrid },
  { name: "Run Payroll", href: "/run-payroll", icon: Wallet },
  { name: "Employees", href: "/employees", icon: Users },
  { name: "Documents", href: "/documents", icon: FileText },
  { name: "Companies", href: "/companies", icon: Building2 },
];

const secondaryNav = [{ name: "Settings", href: "/settings", icon: Settings }];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-[240px] border-r border-[var(--border)] bg-[var(--surface-subtle)] lg:flex lg:min-h-screen lg:flex-col lg:justify-between">
      <div className="px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-[14px] px-3 py-2 transition-[background-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[var(--bronze-500)] text-sm font-semibold text-[var(--text-on-brand)]">
            W
          </div>

          <div className="min-w-0">
            <div className="text-sm font-semibold tracking-[-0.02em] text-text-primary">Wagepilot</div>
            <div className="text-xs text-text-secondary">Payroll workspace</div>
          </div>
        </Link>

        <div className="mt-6 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">Current company</div>
              <div className="mt-1 truncate text-sm font-medium text-text-primary">Acme Landscaping Inc</div>
              <div className="mt-0.5 text-xs text-text-secondary">12 employees</div>
            </div>

            <ChevronDown className="mt-1 h-4 w-4 text-text-muted" />
          </div>

          <div className="mt-3 flex items-center gap-2.5">
            <button className="inline-flex h-7 w-7 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] text-text-secondary transition-[background-color,border-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]">
              <Plus className="h-3 w-3" />
            </button>

            <Link
              href="/companies"
              className="text-xs font-medium text-text-secondary transition-colors duration-[160ms] hover:text-text-primary"
            >
              Manage companies
            </Link>
          </div>
        </div>

        <nav className="mt-6 space-y-1">
          {primaryNav.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-[12px] border px-3 py-2 text-sm font-medium transition-[background-color,border-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface-subtle)]",
                  active
                    ? "border-[var(--attention-200)] bg-[var(--attention-50)] text-[var(--bronze-600)]"
                    : "border-transparent text-text-secondary hover:border-[var(--border)] hover:bg-[var(--surface-subtle)] hover:text-text-primary"
                )}
              >
                <Icon className="h-4 w-4 shrink-0 text-current" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="px-4 pb-4">
        <nav className="space-y-1">
          {secondaryNav.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 rounded-[12px] border border-transparent px-3 py-2 text-sm font-medium text-text-secondary transition-[background-color,border-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-[var(--border)] hover:bg-[var(--surface-subtle)] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface-subtle)]"
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3 text-sm text-text-secondary">
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">Account</div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bronze-100)] text-sm font-semibold text-[var(--bronze-600)]">
              PK
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">Praveen Kadri</div>
              <div className="text-xs text-text-muted">Admin</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
