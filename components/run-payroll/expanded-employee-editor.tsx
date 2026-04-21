import type { EmployeePayrollLine } from "@/lib/run-payroll/types";

type ExpandedEmployeeEditorProps = {
  employee: EmployeePayrollLine;
  onChange: (field: keyof EmployeePayrollLine, value: string | number | boolean) => void;
};

const inputClass =
  "mt-1 h-8 w-full rounded-md border border-transparent bg-[var(--surface)] px-2.5 text-sm text-text-primary outline-none transition-[border-color,box-shadow] duration-[var(--motion-fast)] focus:border-[var(--bronze-300)] focus:shadow-[var(--focus-ring-soft)]";

export function ExpandedEmployeeEditor({ employee, onChange }: ExpandedEmployeeEditorProps) {
  return (
    <div className="mx-4 mb-2 bg-[var(--surface-subtle)] px-3 py-2 sm:mx-6 sm:px-4">
      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-xs text-text-secondary">
          Regular pay
          <input
            className={inputClass}
            type="number"
            min={0}
            value={
              employee.payType === "Salary"
                ? employee.salaryAmount
                : employee.regularHours * employee.hourlyRate
            }
            onChange={(event) => {
              if (employee.payType === "Salary") {
                onChange("salaryAmount", Number(event.target.value));
              } else {
                const pay = Number(event.target.value);
                const hours = employee.hourlyRate > 0 ? pay / employee.hourlyRate : 0;
                onChange("regularHours", Number(hours.toFixed(2)));
              }
            }}
          />
        </label>

        <label className="text-xs text-text-secondary">
          Overtime
          <input
            className={inputClass}
            type="number"
            min={0}
            value={employee.overtimeHours}
            onChange={(event) => onChange("overtimeHours", Number(event.target.value))}
          />
        </label>

        <label className="text-xs text-text-secondary">
          Bonus
          <input
            className={inputClass}
            type="number"
            min={0}
            value={employee.bonus}
            onChange={(event) => onChange("bonus", Number(event.target.value))}
          />
        </label>

        <label className="text-xs text-text-secondary">
          Vacation pay
          <input
            className={inputClass}
            type="number"
            min={0}
            value={employee.vacationPay}
            onChange={(event) => onChange("vacationPay", Number(event.target.value))}
          />
        </label>

        <label className="text-xs text-text-secondary">
          Reimbursements
          <input
            className={inputClass}
            type="number"
            min={0}
            value={employee.reimbursements}
            onChange={(event) => onChange("reimbursements", Number(event.target.value))}
          />
        </label>

        <label className="text-xs text-text-secondary">
          One-time deductions
          <input
            className={inputClass}
            type="number"
            min={0}
            value={employee.oneTimeDeductions}
            onChange={(event) => onChange("oneTimeDeductions", Number(event.target.value))}
          />
        </label>

        <label className="text-xs text-text-secondary xl:col-span-2">
          Notes
          <textarea
            className="mt-1 min-h-8 w-full rounded-md border border-transparent bg-[var(--surface)] px-2.5 py-1.5 text-sm text-text-primary outline-none transition-[border-color,box-shadow] duration-[var(--motion-fast)] focus:border-[var(--bronze-300)] focus:shadow-[var(--focus-ring-soft)]"
            value={employee.notes}
            onChange={(event) => onChange("notes", event.target.value)}
            placeholder="Optional payroll note"
          />
        </label>
      </div>
    </div>
  );
}
