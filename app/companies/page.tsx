import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export default function CompaniesPage() {
  return (
    <AppShell>
      <div className="page-shell gap-6">
        <PageHeader
          eyebrow="Companies"
          title="Company workspaces"
          description="Manage legal entities, payroll settings, and active company context."
        />

        <Card className="surface-card p-6">
          <p className="text-sm font-medium text-text-primary">Company profile management is available in this workspace.</p>
          <p className="mt-2 text-sm text-text-secondary">
            Switch active company from the sidebar to run payroll in the correct entity.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
