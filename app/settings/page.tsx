import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="page-shell gap-6">
        <PageHeader
          eyebrow="Settings"
          title="Support and account settings"
          description="Manage payroll account settings and contact support for submission or processing questions."
        />

        <Card className="surface-card p-6">
          <p className="text-sm font-medium text-text-primary">Need help with a payroll run?</p>
          <p className="mt-2 text-sm text-text-secondary">
            Include your payroll confirmation ID in support requests so the team can review your run quickly.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
