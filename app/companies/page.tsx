import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { companyWorkspaces } from "@/lib/company-workspaces";

export default function CompaniesPage() {
  return (
    <AppShell>
      <div className="page-shell gap-6">
        <PageHeader
          eyebrow="Companies"
          title="Company workspaces"
          description="Select a company account to open its payroll and invoice workspace."
        />

        <Card className="surface-card overflow-hidden p-0">
          <div className="divide-y divide-[var(--border-subtle)]">
            {companyWorkspaces.map((company) => (
              <Link
                key={company.id}
                href={`/companies/${company.id}`}
                className="flex items-center justify-between gap-4 px-5 py-4.5 transition-[background-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)]"
              >
                <div className="min-w-0">
                  <p className="truncate text-[1rem] font-semibold tracking-[-0.01em] text-text-primary">{company.name}</p>
                  <p className="mt-1 text-[0.9375rem] text-text-secondary">
                    {company.totalRevenue} revenue • {company.totalPayroll} payroll
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-text-muted" />
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
