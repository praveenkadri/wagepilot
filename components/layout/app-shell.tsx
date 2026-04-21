"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { SidebarProvider, useSidebar } from "@/components/layout/sidebar-context";
import { Topbar } from "@/components/layout/topbar";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <ShellFrame>{children}</ShellFrame>
    </SidebarProvider>
  );
}

function ShellFrame({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { open } = useSidebar();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Sidebar />

      <div
        className={cn(
          "min-w-0 transition-[padding-left] duration-[200ms] [transition-timing-function:var(--ease-premium)]",
          open ? "lg:pl-[244px]" : "lg:pl-[84px]"
        )}
      >
        <Topbar />
        <main className="pb-8 pt-3 px-[14px] sm:px-[18px] lg:px-[22px] xl:px-[26px]">{children}</main>
      </div>
    </div>
  );
}
