import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function UpcomingPayrollCard() {
  return (
    <Card className="surface-card">
      <CardHeader className="pb-4">
        <CardTitle>Upcoming Payroll</CardTitle>
        <CardDescription>
          Calculated based on your last payroll and current employee data.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-6 pt-0 md:grid-cols-[1.8fr_1fr]">
        <div className="space-y-3">
          <div className="grid gap-3 text-sm text-text-primary md:grid-cols-3">
            <div>
              <div className="text-text-secondary">Pay date</div>
              <div className="mt-1 font-medium">Apr 30</div>
            </div>
            <div>
              <div className="text-text-secondary">Employees</div>
              <div className="mt-1 font-medium">8 included</div>
            </div>
            <div>
              <div className="text-text-secondary">Estimated payout</div>
              <div className="mt-1 font-medium">$18,800</div>
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm text-text-secondary">Included employees</div>
            <div className="flex flex-wrap items-center gap-2">
              {["John Doe", "Sara Khan", "Mina Lee"].map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-sm text-text-primary"
                >
                  {name}
                </span>
              ))}
              <span className="text-sm text-text-secondary">+5 more</span>
            </div>
          </div>
        </div>

        <Card padding="compact" className="border-[var(--border)] bg-[var(--surface-subtle)] shadow-none">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Gross</span>
              <span className="font-medium">$24,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Taxes</span>
              <span className="font-medium">$5,200</span>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
              <span className="text-text-secondary">Net</span>
              <span className="font-medium">$18,800</span>
            </div>
          </div>

          <Button variant="ghost" className="mt-5 px-0">
            Review Payroll
          </Button>
        </Card>
      </CardContent>
    </Card>
  );
}
