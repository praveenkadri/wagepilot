import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const invoices = [
  { client: "Northline Studio", amount: "$2,100", status: "Due in 4 days" },
  { client: "Horizon Dental", amount: "$1,250", status: "Overdue" },
  { client: "Maple Builds", amount: "$3,480", status: "Due tomorrow" },
];

export function InvoicesCard() {
  return (
    <Card className="surface-card">
      <CardHeader className="pb-4">
        <CardTitle>Invoices</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        <div>
          <div className="text-2xl font-semibold tracking-[-0.02em]">3 unpaid</div>
          <div className="mt-1 text-sm text-text-secondary">$6,830 outstanding</div>
        </div>

        <div className="space-y-3">
          {invoices.map((invoice) => (
            <div
              key={invoice.client}
              className="flex items-start justify-between gap-4 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-text-primary">
                  {invoice.client}
                </div>
                <div className="text-xs text-text-secondary">{invoice.status}</div>
              </div>
              <div className="shrink-0 text-sm font-medium text-text-primary">
                {invoice.amount}
              </div>
            </div>
          ))}
        </div>

        <Button variant="ghost" className="px-0">
          View all invoices
        </Button>
      </CardContent>
    </Card>
  );
}
