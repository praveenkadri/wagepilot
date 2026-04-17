import { EmployeesCard } from "@/components/dashboard/employees-card";
import { InvoicesCard } from "@/components/dashboard/invoices-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { UpcomingPayrollCard } from "@/components/dashboard/upcoming-payroll-card";
import { PageHeader } from "@/components/layout/page-header";

export default function DashboardPage() {
  return (
    <div className="px-8">
      <PageHeader
        title="Acme Inc"
        subtitle="Payroll due in 3 days"
        actionLabel="Run Payroll"
      />

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Next payroll" value="Apr 30" meta="In 3 days" />
        <SummaryCard label="Employees" value="8 employees" meta="All active" />
        <SummaryCard label="Invoices" value="3 unpaid" meta="$6,830 outstanding" />
        <SummaryCard label="Documents" value="5 this month" meta="Recently generated" />
      </section>

      <section className="mt-10">
        <UpcomingPayrollCard />
      </section>

      <section className="mt-10 grid gap-6 xl:grid-cols-2">
        <InvoicesCard />
        <EmployeesCard />
      </section>

      <section className="mt-10">
        <div className="mb-4 text-sm font-medium text-[#1F1F1F]">Quick actions</div>
        <QuickActions />
      </section>
    </div>
  );
}
