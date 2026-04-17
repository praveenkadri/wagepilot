import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { SidebarProvider } from "@/components/layout/sidebar-context";
import type { CompanySwitcherItem } from "@/components/layout/company-switcher";

type AppShellProps = {
  children: ReactNode;
  pageHeader?: ReactNode;
};

const companies: CompanySwitcherItem[] = [
  { id: "acme", name: "Acme Inc", status: "Payroll due in 3 days" },
  { id: "beta", name: "Beta Logistics", status: "2 unpaid invoices" },
  { id: "sunrise", name: "Sunrise Salon", status: "All caught up" },
];

export function AppShell({ children, pageHeader }: AppShellProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-[#FAF7F4] text-[#1F1F1F]">
        <Sidebar companies={companies} currentCompanyId="acme" />

        <div className="md:ml-[240px] min-w-0">
          <Topbar />

          {pageHeader ? (
            <div className="mx-auto w-full max-w-[1200px] pb-6">{pageHeader}</div>
          ) : null}

          <main className="mx-auto w-full max-w-[1200px] pb-10">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
