import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export default function DocumentsPage() {
  return (
    <AppShell>
      <div className="page-shell gap-6">
        <PageHeader
          eyebrow="Documents"
          title="Payroll documents"
          description="Access payroll reports, employee statements, and remittance documents."
        />

        <Card className="surface-card p-6">
          <p className="text-sm font-medium text-text-primary">Reports are still being prepared.</p>
          <p className="mt-2 text-sm text-text-secondary">
            If payroll was just submitted, documents can take a few minutes to appear.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
