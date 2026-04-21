import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const employees = [
  { name: "John Doe", role: "Operations Manager" },
  { name: "Sara Khan", role: "Payroll Specialist" },
  { name: "Mina Lee", role: "Designer" },
  { name: "Alex Chen", role: "Coordinator" },
];

export function EmployeesCard() {
  return (
    <Card className="surface-card">
      <CardHeader className="pb-4">
        <CardTitle>Employees</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        <div>
          <div className="text-2xl font-semibold tracking-[-0.02em]">8 employees</div>
          <div className="mt-1 text-sm text-text-secondary">2 recently updated</div>
        </div>

        <div className="space-y-3">
          {employees.map((employee) => (
            <div
              key={employee.name}
              className="flex items-start justify-between gap-4 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-text-primary">
                  {employee.name}
                </div>
                <div className="text-xs text-text-secondary">{employee.role}</div>
              </div>
            </div>
          ))}
        </div>

        <Button variant="ghost" className="px-0">
          View employees
        </Button>
      </CardContent>
    </Card>
  );
}
