export type PaySchedule = "Semi-monthly" | "Bi-weekly" | "Monthly" | "Off-cycle";

export type PayType = "Salary" | "Hourly";

export type PaymentMethod = "direct-deposit" | "manual" | "missing";

export type PayrollIssueSeverity = "informational" | "warning" | "blocking";

export type PayrollIssue = {
  id: string;
  employeeId: string;
  employeeName: string;
  severity: PayrollIssueSeverity;
  message: string;
};

export type PayPeriodDraft = {
  companyId: string;
  paySchedule: PaySchedule;
  periodStart: string;
  periodEnd: string;
  payDate: string;
};

export type EmployeePayrollLine = {
  id: string;
  name: string;
  title: string;
  payType: PayType;
  excluded: boolean;
  regularHours: number;
  overtimeHours: number;
  hourlyRate: number;
  salaryAmount: number;
  bonus: number;
  vacationPay: number;
  reimbursements: number;
  oneTimeDeductions: number;
  notes: string;
  hasDirectDeposit: boolean;
  isActive: boolean;
  hasSin: boolean;
  hasTaxSetup: boolean;
  paymentMethod: PaymentMethod;
  previousNetPay: number;
};

export type PayrollTotals = {
  grossPay: number;
  deductions: number;
  employerContributions: number;
  netPayroll: number;
  includedEmployees: number;
};

export type EmployeeComputedLine = {
  grossPay: number;
  deductions: number;
  netPay: number;
  missingHours: boolean;
  unusualPay: boolean;
  blocked: boolean;
  issues: PayrollIssue[];
};

export type CompanyOption = {
  id: string;
  name: string;
};
