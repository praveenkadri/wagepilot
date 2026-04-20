import type { CompanyOption, EmployeePayrollLine, PayPeriodDraft } from "@/lib/run-payroll/types";

export const companyOptions: CompanyOption[] = [
  { id: "acme-landscaping", name: "Acme Landscaping Inc" },
  { id: "river-studio", name: "River Studio Co." },
];

export const defaultPayPeriod: PayPeriodDraft = {
  companyId: companyOptions[0].id,
  paySchedule: "Semi-monthly",
  periodStart: "2026-04-16",
  periodEnd: "2026-04-30",
  payDate: "2026-05-01",
};

export const payScheduleOptions = ["Semi-monthly", "Bi-weekly", "Monthly", "Off-cycle"] as const;

export const payrollWorkflowSteps = [
  { label: "Pay period", href: "/run-payroll" },
  { label: "Pay details", href: "/run-payroll/step-2" },
  { label: "Review", href: "/run-payroll/review" },
  { label: "Submitted", href: "/run-payroll/processing" },
] as const;

export const payrollProcessingChecklist = [
  "Preparing employee payments",
  "Generating pay statements",
  "Recording payroll reporting entries",
  "Finalizing remittance records",
];

export const reviewSummaryMeta = {
  companyName: "Acme Landscaping Inc",
  periodLabel: "Apr 16, 2026 - Apr 30, 2026",
  payDateLabel: "May 1, 2026",
};

export const defaultPayrollEmployees: EmployeePayrollLine[] = [
  {
    id: "ava-thompson",
    name: "Ava Thompson",
    title: "Operations Coordinator",
    payType: "Hourly",
    excluded: false,
    regularHours: 76,
    overtimeHours: 4,
    hourlyRate: 28,
    salaryAmount: 0,
    bonus: 0,
    vacationPay: 92,
    reimbursements: 35,
    oneTimeDeductions: 20,
    notes: "Mileage reimbursement approved.",
    hasDirectDeposit: true,
    isActive: true,
    hasSin: true,
    hasTaxSetup: true,
    paymentMethod: "direct-deposit",
    previousNetPay: 2128,
  },
  {
    id: "liam-chen",
    name: "Liam Chen",
    title: "Project Manager",
    payType: "Salary",
    excluded: false,
    regularHours: 0,
    overtimeHours: 0,
    hourlyRate: 0,
    salaryAmount: 3250,
    bonus: 350,
    vacationPay: 0,
    reimbursements: 0,
    oneTimeDeductions: 0,
    notes: "Quarterly performance bonus.",
    hasDirectDeposit: true,
    isActive: true,
    hasSin: true,
    hasTaxSetup: true,
    paymentMethod: "direct-deposit",
    previousNetPay: 2980,
  },
  {
    id: "maya-patel",
    name: "Maya Patel",
    title: "Field Supervisor",
    payType: "Hourly",
    excluded: false,
    regularHours: 0,
    overtimeHours: 6,
    hourlyRate: 31,
    salaryAmount: 0,
    bonus: 120,
    vacationPay: 0,
    reimbursements: 60,
    oneTimeDeductions: 0,
    notes: "Waiting on timesheet approval.",
    hasDirectDeposit: true,
    isActive: true,
    hasSin: true,
    hasTaxSetup: true,
    paymentMethod: "direct-deposit",
    previousNetPay: 2364,
  },
  {
    id: "noah-martin",
    name: "Noah Martin",
    title: "Customer Support",
    payType: "Salary",
    excluded: true,
    regularHours: 0,
    overtimeHours: 0,
    hourlyRate: 0,
    salaryAmount: 2450,
    bonus: 0,
    vacationPay: 0,
    reimbursements: 0,
    oneTimeDeductions: 80,
    notes: "",
    hasDirectDeposit: false,
    isActive: true,
    hasSin: true,
    hasTaxSetup: true,
    paymentMethod: "missing",
    previousNetPay: 1960,
  },
];

export const emptyPayrollEmployees: EmployeePayrollLine[] = [];
