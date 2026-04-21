"use client";

import { Fragment, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/status-badge";

type EmployeeLine = {
  id: string;
  name: string;
  role: string;
  payType: "Hourly" | "Salary" | "Contract";
  hours: string;
  earnings: string;
  deductions: string;
  netPay: string;
  status: "Ready" | "Needs Review";
  details: {
    regularPay: string;
    overtime: string;
    reimbursement: string;
    federalTax: string;
    cppEi: string;
    benefits: string;
    depositAccount: string;
    payDate: string;
  };
};

const employeeLines: EmployeeLine[] = [
  {
    id: "ava",
    name: "Ava Thompson",
    role: "Operations Coordinator",
    payType: "Hourly",
    hours: "78.0",
    earnings: "$2,184.00",
    deductions: "$482.12",
    netPay: "$1,701.88",
    status: "Ready",
    details: {
      regularPay: "$2,028.00",
      overtime: "$96.00",
      reimbursement: "$60.00",
      federalTax: "$278.41",
      cppEi: "$143.71",
      benefits: "$60.00",
      depositAccount: "RBC •••• 1872",
      payDate: "Apr 30, 2026",
    },
  },
  {
    id: "liam",
    name: "Liam Chen",
    role: "Project Manager",
    payType: "Salary",
    hours: "—",
    earnings: "$3,250.00",
    deductions: "$922.64",
    netPay: "$2,327.36",
    status: "Ready",
    details: {
      regularPay: "$3,250.00",
      overtime: "$0.00",
      reimbursement: "$0.00",
      federalTax: "$561.22",
      cppEi: "$241.42",
      benefits: "$120.00",
      depositAccount: "TD •••• 4481",
      payDate: "Apr 30, 2026",
    },
  },
  {
    id: "maya",
    name: "Maya Patel",
    role: "Field Supervisor",
    payType: "Hourly",
    hours: "81.5",
    earnings: "$2,486.00",
    deductions: "$580.84",
    netPay: "$1,905.16",
    status: "Needs Review",
    details: {
      regularPay: "$2,178.00",
      overtime: "$248.00",
      reimbursement: "$60.00",
      federalTax: "$331.18",
      cppEi: "$169.66",
      benefits: "$80.00",
      depositAccount: "Scotia •••• 2270",
      payDate: "Apr 30, 2026",
    },
  },
  {
    id: "noah",
    name: "Noah Martin",
    role: "Contract Designer",
    payType: "Contract",
    hours: "—",
    earnings: "$1,850.00",
    deductions: "$0.00",
    netPay: "$1,850.00",
    status: "Ready",
    details: {
      regularPay: "$1,850.00",
      overtime: "$0.00",
      reimbursement: "$0.00",
      federalTax: "$0.00",
      cppEi: "$0.00",
      benefits: "$0.00",
      depositAccount: "External payout",
      payDate: "Apr 30, 2026",
    },
  },
];

export function StepTwoEmployeeTable() {
  const [expandedRowId, setExpandedRowId] = useState<string | null>("maya");

  return (
    <div className="data-table-shell">
      <div className="flex flex-col gap-4 border-b border-[var(--border)] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-text-primary">
            Employee payroll lines
          </h3>
          <p className="mt-2 text-sm text-text-secondary">
            Expand rows to review line-by-line details and resolve exceptions.
          </p>
        </div>

        <StatusBadge tone="attention" size="md">
          1 row needs attention
        </StatusBadge>
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="data-table">
          <thead>
            <tr>
              <th className="w-[64px]">
                Expand
              </th>
              <th>
                Employee
              </th>
              <th>
                Type
              </th>
              <th>
                Hours
              </th>
              <th>
                Earnings
              </th>
              <th>
                Deductions
              </th>
              <th>
                Net pay
              </th>
              <th>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {employeeLines.map((row) => {
              const isExpanded = expandedRowId === row.id;

              return (
                <Fragment key={row.id}>
                  <tr
                    className="group bg-[var(--surface)] transition-colors duration-[var(--motion-fast)] [transition-timing-function:var(--ease-premium)] hover:bg-[var(--surface-subtle)]"
                  >
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedRowId((current) =>
                            current === row.id ? null : row.id
                          )
                        }
                        aria-expanded={isExpanded}
                        aria-controls={`employee-row-${row.id}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-text-secondary transition-[color,border-color,transform,background-color] duration-[var(--motion-fast)] [transition-timing-function:var(--ease-premium)] hover:-translate-y-px hover:border-[var(--border)] hover:bg-[var(--surface-subtle)] hover:text-text-primary"
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-[var(--motion-fast)]",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-medium text-text-primary">{row.name}</div>
                      <div className="mt-1 text-xs text-text-secondary">{row.role}</div>
                    </td>
                    <td className="px-4 py-4 text-sm text-text-secondary">
                      {row.payType}
                    </td>
                    <td className="px-4 py-4 text-sm text-text-secondary">
                      {row.hours}
                    </td>
                    <td className="px-4 py-4 text-sm text-text-primary">
                      {row.earnings}
                    </td>
                    <td className="px-4 py-4 text-sm text-text-primary">
                      {row.deductions}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium text-text-primary">
                      {row.netPay}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge tone={row.status === "Ready" ? "success" : "attention"}>
                        {row.status}
                      </StatusBadge>
                    </td>
                  </tr>

                  {isExpanded ? (
                    <tr id={`employee-row-${row.id}`}>
                    <td colSpan={8} className="border-b border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-5">
                      <div className="grid gap-4 md:grid-cols-3">
                          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                            <div className="text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">
                              Earnings
                            </div>
                            <div className="mt-3 space-y-2 text-sm">
                              <div className="flex items-center justify-between text-text-secondary">
                                <span>Regular pay</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.regularPay}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-text-secondary">
                                <span>Overtime</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.overtime}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-text-secondary">
                                <span>Reimbursement</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.reimbursement}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                            <div className="text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">
                              Deductions
                            </div>
                            <div className="mt-3 space-y-2 text-sm">
                              <div className="flex items-center justify-between text-text-secondary">
                                <span>Federal tax</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.federalTax}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-text-secondary">
                                <span>CPP + EI</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.cppEi}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-text-secondary">
                                <span>Benefits</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.benefits}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                            <div className="text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">
                              Payout
                            </div>
                            <div className="mt-3 space-y-2 text-sm text-text-secondary">
                              <div className="flex items-center justify-between">
                                <span>Account</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.depositAccount}
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span>Pay date</span>
                                <span className="font-medium text-text-primary">
                                  {row.details.payDate}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 p-4 lg:hidden">
        {employeeLines.map((row) => {
          const isExpanded = expandedRowId === row.id;

          return (
            <div key={row.id} className="rounded-[16px] border border-[var(--border)] bg-[var(--surface)]">
              <button
                type="button"
                onClick={() =>
                  setExpandedRowId((current) => (current === row.id ? null : row.id))
                }
                className="flex w-full items-start justify-between gap-4 p-4 text-left"
              >
                <div>
                  <div className="font-medium text-text-primary">{row.name}</div>
                  <div className="mt-1 text-xs text-text-secondary">
                    {row.role} · {row.payType}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <StatusBadge tone={row.status === "Ready" ? "success" : "attention"}>
                    {row.status}
                  </StatusBadge>

                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-text-secondary transition-transform duration-[var(--motion-fast)]",
                      isExpanded && "rotate-180"
                    )}
                  />
                </div>
              </button>

              {isExpanded ? (
                <div className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                      <div className="text-xs text-text-muted">Earnings</div>
                      <div className="mt-1 text-sm font-medium text-text-primary">
                        {row.earnings}
                      </div>
                    </div>
                    <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                      <div className="text-xs text-text-muted">Deductions</div>
                      <div className="mt-1 text-sm font-medium text-text-primary">
                        {row.deductions}
                      </div>
                    </div>
                    <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                      <div className="text-xs text-text-muted">Net pay</div>
                      <div className="mt-1 text-sm font-medium text-text-primary">
                        {row.netPay}
                      </div>
                    </div>
                    <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                      <div className="text-xs text-text-muted">Pay date</div>
                      <div className="mt-1 text-sm font-medium text-text-primary">
                        {row.details.payDate}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
