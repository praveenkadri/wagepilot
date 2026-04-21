"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/components/layout/sidebar-context";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Wallet,
  Users,
  FileText,
  Building2,
  Settings,
} from "lucide-react";

const primaryNav = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { name: "Run Payroll", href: "/run-payroll", icon: Wallet },
  { name: "Employees", href: "/employees", icon: Users },
  { name: "Documents", href: "/documents", icon: FileText },
  { name: "Companies", href: "/companies", icon: Building2 },
];

const secondaryNav = [{ name: "Settings", href: "/settings", icon: Settings }];

export function Sidebar() {
  const pathname = usePathname();
  const { open, setOpen, toggle } = useSidebar();
  const sidebarRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!sidebarRef.current) return;
      if (!sidebarRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open, setOpen]);

  return (
    <aside
      ref={sidebarRef}
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden overflow-hidden bg-transparent transition-[width] duration-[200ms] [transition-timing-function:var(--ease-premium)] lg:flex lg:flex-col lg:justify-start",
        open ? "w-[236px]" : "w-[76px]"
      )}
    >
      <div className="flex h-full flex-col justify-between px-2.5 py-3.5">
        <div>
          <Link
            href="/dashboard"
            onClick={() => setOpen(true)}
            className={cn(
              "flex items-center rounded-[14px] px-2.5 py-2.5 transition-[background-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[#f1f3f5]",
              open ? "gap-3" : "justify-center"
            )}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-white">
              <Image src="/assets/nuvra-icon.svg" alt="Nuvra" width={24} height={24} className="h-6 w-6" />
            </div>

            <div
              className={cn(
                "min-w-0 overflow-hidden transition-[opacity,transform,max-width] duration-[200ms] [transition-timing-function:var(--ease-premium)]",
                open ? "max-w-[140px] translate-x-0 opacity-100" : "pointer-events-none max-w-0 -translate-x-1 opacity-0"
              )}
            >
              <Image src="/assets/nuvra-wordmark.svg" alt="Nuvra" width={110} height={24} className="h-5 w-auto" />
              <div className="text-xs text-text-secondary">Payroll</div>
            </div>
          </Link>

        <nav className="mt-5 space-y-1">
          {primaryNav.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/" || pathname === "/dashboard" || pathname.startsWith("/dashboard/")
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "pointer-events-auto flex items-center rounded-[13px] py-2.5 text-sm font-medium transition-[background-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] focus-visible:ring-offset-1 focus-visible:ring-offset-white",
                  open ? "gap-3.5 px-3.5" : "justify-center px-2.5",
                  active ? "bg-[#eef1f4] text-text-primary" : "text-text-secondary hover:bg-[#f1f3f5] hover:text-text-primary"
                )}
                title={open ? undefined : item.name}
              >
                <Icon className="h-5 w-5 shrink-0 text-current" />
                <span
                  className={cn(
                    "overflow-hidden whitespace-nowrap transition-[opacity,transform,max-width] duration-[200ms] [transition-timing-function:var(--ease-premium)]",
                    open ? "max-w-[140px] translate-x-0 opacity-100" : "pointer-events-none max-w-0 -translate-x-1 opacity-0"
                  )}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
        </div>

        <div>
          <button
            type="button"
            onClick={toggle}
            className={cn(
              "mb-1 flex h-10 items-center rounded-[13px] text-sm font-medium text-text-secondary transition-[background-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[#f1f3f5] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] focus-visible:ring-offset-1 focus-visible:ring-offset-white",
              open ? "w-full gap-3.5 px-3.5" : "w-full justify-center px-2.5"
            )}
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
            title={open ? "Collapse sidebar" : "Expand sidebar"}
          >
            {open ? <ChevronLeft className="h-4.5 w-4.5 shrink-0" /> : <ChevronRight className="h-4.5 w-4.5 shrink-0" />}
            <span
              className={cn(
                "overflow-hidden whitespace-nowrap transition-[opacity,transform,max-width] duration-[200ms] [transition-timing-function:var(--ease-premium)]",
                open ? "max-w-[140px] translate-x-0 opacity-100" : "pointer-events-none max-w-0 -translate-x-1 opacity-0"
              )}
            >
              Collapse
            </span>
          </button>

          <nav className="space-y-1">
            {secondaryNav.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "pointer-events-auto flex items-center rounded-[13px] py-2.5 text-sm font-medium text-text-secondary transition-[background-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[#f1f3f5] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] focus-visible:ring-offset-1 focus-visible:ring-offset-white",
                    open ? "gap-3.5 px-3.5" : "justify-center px-2.5"
                  )}
                  title={open ? undefined : item.name}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span
                    className={cn(
                      "overflow-hidden whitespace-nowrap transition-[opacity,transform,max-width] duration-[200ms] [transition-timing-function:var(--ease-premium)]",
                      open ? "max-w-[140px] translate-x-0 opacity-100" : "pointer-events-none max-w-0 -translate-x-1 opacity-0"
                    )}
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="mt-6 flex w-full items-center justify-center rounded-[999px] p-2 transition-[background-color] duration-[160ms] hover:bg-[var(--surface-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]"
            aria-label="Open profile"
            title="Profile"
          >
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#8e8ae6] text-sm font-semibold text-white">
              P
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-white bg-[#f4f5f7]" />
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
