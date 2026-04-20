import { Button } from "@/components/ui/button";
import { DataTable, TableBody, TableHead, TableHeaderCell, TableRow, TableShell } from "@/components/ui/table";
import { EmployeePayRow } from "@/components/run-payroll/employee-pay-row";
import type { EmployeePayrollLine } from "@/lib/run-payroll/types";

type EmployeePayTableProps = {
  employees: EmployeePayrollLine[];
  hasZeroSelectedState: boolean;
  onOpenEmployee: (employeeId: string) => void;
  onToggleIncluded: (employeeId: string, included: boolean) => void;
  onSelectEmployees: () => void;
};

export function EmployeePayTable({
  employees,
  hasZeroSelectedState,
  onOpenEmployee,
  onToggleIncluded,
  onSelectEmployees,
}: EmployeePayTableProps) {
  return (
    <TableShell>
      <div className="border-b border-[var(--border)] px-5 py-3.5 sm:px-6">
        <h2 className="text-[1.05rem] font-semibold tracking-[-0.018em] text-text-primary">
          Employee pay details
        </h2>
        <p className="mt-1 text-sm leading-6 text-text-secondary">
          Review each employee line, then open details to adjust earnings and deductions.
        </p>
        {employees.length > 12 ? (
          <p className="mt-2 text-xs text-text-muted">Large payroll run detected. Headers remain visible while scrolling.</p>
        ) : null}
      </div>

      {hasZeroSelectedState ? (
        <div className="border-b border-[var(--border)] px-5 py-5 sm:px-6">
          <p className="text-sm font-medium text-text-primary">No employees are currently selected for this payroll.</p>
          <p className="mt-1 text-sm text-text-secondary">Select at least one eligible employee to continue to review.</p>
          <Button
            type="button"
            size="md"
            className="mt-3"
            onClick={onSelectEmployees}
          >
            Select employees
          </Button>
        </div>
      ) : null}

      <div className="max-h-[560px] overflow-auto">
        <DataTable>
          <TableHead className="sticky top-0 z-10">
            <TableRow>
              <TableHeaderCell className="px-5 py-2">Employee</TableHeaderCell>
              <TableHeaderCell className="px-5 py-2">Pay type</TableHeaderCell>
              <TableHeaderCell className="px-5 py-2">Status</TableHeaderCell>
              <TableHeaderCell className="px-5 py-2">Estimated gross</TableHeaderCell>
              <TableHeaderCell className="px-5 py-2">Include</TableHeaderCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {employees.map((employee) => (
              <EmployeePayRow
                key={employee.id}
                employee={employee}
                onEdit={() => onOpenEmployee(employee.id)}
                onToggleIncluded={(included) => onToggleIncluded(employee.id, included)}
              />
            ))}
          </TableBody>
        </DataTable>
      </div>
    </TableShell>
  );
}
