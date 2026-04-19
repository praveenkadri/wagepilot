import type {
  EmployeeComputedLine,
  EmployeePayrollLine,
  PayrollIssue,
  PayrollTotals,
} from "@/lib/run-payroll/types";

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function getBlockingSetupReason(line: EmployeePayrollLine): string | null {
  if (!line.isActive) {
    return "Inactive employee record.";
  }

  if (!line.hasSin) {
    return "SIN is missing.";
  }

  if (!line.hasTaxSetup) {
    return "Tax setup is incomplete.";
  }

  if (line.paymentMethod === "missing") {
    return "Payment method is incomplete.";
  }

  if (line.payType === "Salary" && line.salaryAmount <= 0) {
    return "Compensation details are incomplete.";
  }

  if (line.payType === "Hourly" && line.hourlyRate <= 0) {
    return "Compensation details are incomplete.";
  }

  return null;
}

export function computeEmployee(line: EmployeePayrollLine): EmployeeComputedLine {
  if (line.excluded) {
    return {
      grossPay: 0,
      deductions: 0,
      netPay: 0,
      missingHours: false,
      unusualPay: false,
      blocked: false,
      issues: [],
    };
  }

  const basePay =
    line.payType === "Salary"
      ? line.salaryAmount
      : line.regularHours * line.hourlyRate + line.overtimeHours * (line.hourlyRate * 1.5);

  const grossPay = basePay + line.bonus + line.vacationPay + line.reimbursements;
  const statutoryDeductions = grossPay * 0.17;
  const deductions = statutoryDeductions + line.oneTimeDeductions;
  const netPay = grossPay - deductions;
  const issues: PayrollIssue[] = [];

  const setupBlockingReason = getBlockingSetupReason(line);
  if (setupBlockingReason) {
    issues.push({
      id: `${line.id}-setup-blocking`,
      employeeId: line.id,
      employeeName: line.name,
      severity: "blocking",
      message: setupBlockingReason,
    });
  }

  if (line.payType === "Hourly" && line.regularHours <= 0) {
    issues.push({
      id: `${line.id}-hours-missing`,
      employeeId: line.id,
      employeeName: line.name,
      severity: "blocking",
      message: "Missing regular hours for this period.",
    });
  }

  if (line.payType === "Salary" && line.salaryAmount <= 0) {
    issues.push({
      id: `${line.id}-salary-missing`,
      employeeId: line.id,
      employeeName: line.name,
      severity: "blocking",
      message: "Salary amount is missing.",
    });
  }

  if (line.oneTimeDeductions > grossPay * 0.6 && line.oneTimeDeductions > 0) {
    issues.push({
      id: `${line.id}-deduction-high`,
      employeeId: line.id,
      employeeName: line.name,
      severity: "warning",
      message: "One-time deductions are unusually high.",
    });
  }

  if (netPay === 0) {
    issues.push({
      id: `${line.id}-net-zero`,
      employeeId: line.id,
      employeeName: line.name,
      severity: "warning",
      message: "Net pay is zero. Review earnings and deductions.",
    });
  }

  if (netPay < 0) {
    issues.push({
      id: `${line.id}-net-negative`,
      employeeId: line.id,
      employeeName: line.name,
      severity: "blocking",
      message: "Net pay is negative. Payroll cannot include this line until corrected.",
    });
  }

  if (line.previousNetPay > 0) {
    const varianceRatio = Math.abs(netPay - line.previousNetPay) / line.previousNetPay;
    if (varianceRatio >= 0.35) {
      issues.push({
        id: `${line.id}-variance`,
        employeeId: line.id,
        employeeName: line.name,
        severity: "informational",
        message: "Net pay differs significantly from the previous payroll.",
      });
    }
  }

  const unusualPay = grossPay > 7000 || grossPay < 500;
  if (unusualPay) {
    issues.push({
      id: `${line.id}-gross-unusual`,
      employeeId: line.id,
      employeeName: line.name,
      severity: "warning",
      message: "Gross pay is outside the typical range for this employee.",
    });
  }

  return {
    grossPay,
    deductions,
    netPay,
    missingHours: line.payType === "Hourly" && line.regularHours <= 0,
    unusualPay,
    blocked: issues.some((issue) => issue.severity === "blocking"),
    issues,
  };
}

export function computeTotals(lines: EmployeePayrollLine[]): PayrollTotals {
  const included = lines.filter((line) => !line.excluded);

  const aggregates = included.reduce(
    (acc, line) => {
      const computed = computeEmployee(line);
      acc.grossPay += computed.grossPay;
      acc.deductions += computed.deductions;
      acc.netPayroll += Math.max(computed.netPay, 0);
      return acc;
    },
    {
      grossPay: 0,
      deductions: 0,
      netPayroll: 0,
    }
  );

  return {
    ...aggregates,
    employerContributions: aggregates.grossPay * 0.082,
    includedEmployees: included.length,
  };
}

export function getPayrollWarnings(lines: EmployeePayrollLine[]): PayrollIssue[] {
  const issues: PayrollIssue[] = [];

  lines.forEach((line) => {
    if (line.excluded) {
      return;
    }

    const computed = computeEmployee(line);
    computed.issues.forEach((issue) => {
      issues.push({
        ...issue,
        message: `${line.name}: ${issue.message}`,
      });
    });
  });

  return issues;
}
