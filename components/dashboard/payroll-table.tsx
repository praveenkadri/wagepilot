"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/ui/status-badge";

const rows = [
  {
    name: "Ava Thompson",
    type: "Hourly",
    hours: "78.0",
    gross: "$2,184.00",
    status: "Review",
    issue: "TD1 form missing",
  },
  {
    name: "Liam Chen",
    type: "Salary",
    hours: "—",
    gross: "$3,250.00",
    status: "Ready",
    issue: "",
  },
  {
    name: "Maya Patel",
    type: "Hourly",
    hours: "81.5",
    gross: "$2,486.00",
    status: "Review",
    issue: "Hours variance (+9%)",
  },
  {
    name: "Noah Martin",
    type: "Contract",
    hours: "—",
    gross: "$1,850.00",
    status: "Review",
    issue: "Bank details unverified",
  },
];

export function PayrollTable() {
  const reviewCount = rows.filter((row) => row.status === "Review").length;

  return (
    <section className="data-table-shell">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] px-6 py-4">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-text-primary">Current payroll review</h2>
          <p className="mt-1 text-sm text-text-secondary">
            {reviewCount} employees require review before submission.
          </p>
        </div>
        <StatusBadge tone={reviewCount > 0 ? "attention" : "success"} size="md">
          {reviewCount > 0 ? `${reviewCount} need review` : "All clear"}
        </StatusBadge>
      </div>

      <div className="hidden md:block">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="sticky left-0 z-[1] bg-[var(--surface-subtle)]">Employee</th>
                <th>Type</th>
                <th className="text-right">Hours</th>
                <th className="text-right">Gross pay</th>
                <th>Status</th>
                <th>Issue</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.name}
                  className="group/table-row transition-[background-color] duration-[var(--motion-fast)] [transition-timing-function:var(--ease-premium)]"
                >
                  <td className="sticky left-0 z-[1] bg-inherit cell-primary">
                    <Link
                      href="/run-payroll/review"
                      className="inline-flex rounded-[8px] font-medium text-text-primary ui-transition hover:text-[var(--bronze-600)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]"
                    >
                      {row.name}
                    </Link>
                  </td>
                  <td>{row.type}</td>
                  <td className="cell-number">{row.hours}</td>
                  <td className="cell-number">{row.gross}</td>
                  <td>
                    <StatusBadge tone={row.status === "Ready" ? "success" : "attention"}>
                      {row.status}
                    </StatusBadge>
                  </td>
                  <td>
                    {row.issue ? (
                      <StatusBadge tone="attention" size="sm">
                        {row.issue}
                      </StatusBadge>
                    ) : (
                      <span className="text-sm text-text-muted">—</span>
                    )}
                  </td>
                  <td className="text-right">
                    <Link
                      href="/run-payroll/review"
                      className="inline-flex rounded-[8px] px-2 py-1 text-sm text-text-secondary ui-transition hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]"
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-3 p-4 md:hidden">
        {rows.map((row) => (
          <Link
            key={row.name}
            href="/run-payroll/review"
            className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-4 ui-transition hover:bg-[var(--surface-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-text-primary">{row.name}</div>
                <div className="mt-1 text-xs text-text-secondary">{row.type}</div>
              </div>

              <StatusBadge tone={row.status === "Ready" ? "success" : "attention"}>
                {row.status}
              </StatusBadge>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
                <div className="text-xs text-text-muted">Hours</div>
                <div className="mt-1 font-medium text-text-primary">{row.hours}</div>
              </div>
              <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
                <div className="text-xs text-text-muted">Gross pay</div>
                <div className="mt-1 font-medium text-text-primary">{row.gross}</div>
              </div>
            </div>

            {row.issue ? (
              <StatusBadge tone="attention" size="sm" className="mt-3 inline-flex">
                {row.issue}
              </StatusBadge>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  );
}
