"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { secondaryNavigation, primaryNavigation } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { CompanySwitcher, type CompanySwitcherItem } from "@/components/layout/company-switcher";
import { useSidebar } from "@/components/layout/sidebar-context";

type SidebarProps = {
  companies: CompanySwitcherItem[];
  currentCompanyId: string;
};

export function Sidebar({ companies, currentCompanyId }: SidebarProps) {
  const pathname = usePathname();

  const { open, setOpen } = useSidebar();

  const inner = (
    <div className="flex h-full flex-col p-5">
      <div className="mb-6">
        <div className="mb-4 px-1">
          <div className="text-base font-semibold tracking-[-0.02em] text-[#1F1F1F]">
            Wagepilot
          </div>
          <div className="text-xs text-[#6B6B6B]">Business operating system</div>
        </div>

        <CompanySwitcher companies={companies} currentCompanyId={currentCompanyId} />
      </div>

      <nav className="space-y-1">
        {primaryNavigation.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex h-10 items-center gap-3 rounded-[10px] px-3 text-sm font-medium text-[#1F1F1F] transition-colors hover:bg-[#FBF7F3]",
                active && "bg-[#F6EFE8]"
              )}
            >
              <span
                className={cn(
                  "h-4 w-0.5 rounded-full bg-transparent",
                  active && "bg-[#8C5A3C]"
                )}
              />
              <Icon className="h-4 w-4 text-[#6B6B6B]" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="mb-3 mt-6 h-px bg-[#E8DFD8]" />
        <nav className="space-y-1">
          {secondaryNavigation.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-[10px] px-3 text-sm font-medium text-[#1F1F1F] transition-colors hover:bg-[#FBF7F3]",
                  active && "bg-[#F6EFE8]"
                )}
              >
                <span
                  className={cn(
                    "h-4 w-0.5 rounded-full bg-transparent",
                    active && "bg-[#8C5A3C]"
                  )}
                />
                <Icon className="h-4 w-4 text-[#6B6B6B]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 rounded-xl border border-[#E8DFD8] bg-[#FAF7F4] px-3 py-3">
          <div className="text-sm font-medium text-[#1F1F1F]">Praveen</div>
          <div className="text-xs text-[#6B6B6B]">Owner</div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 z-20 h-screen w-[240px] flex-col border-r border-[#E8DFD8] bg-white">
        {inner}
      </aside>

      {/* Mobile overlay */}
      {open ? (
        <div className="md:hidden fixed inset-0 z-40 flex" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="relative z-50 w-[240px] bg-white border-r border-[#E8DFD8]" tabIndex={-1}>
            {inner}
          </div>
        </div>
      ) : null}
    </>
  );
    }
