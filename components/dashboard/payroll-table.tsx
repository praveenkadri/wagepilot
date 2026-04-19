"use client";

import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const reviewCount = rows.filter((row) => row.status === "Review").length;

  const goToReview = () => {
    router.push("/run-payroll/review");
  };

  return (
    <section className="data-table-shell">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-text-primary">Current payroll review</h2>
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
                <th className="sticky left-0 z-[1] bg-[var(--surface-subtle)]">
                  Employee
                </th>
                <th>
                  Type
                </th>
                <th>
                  Hours
                </th>
                <th className="text-right">
                  Gross pay
                </th>
                <th>
                  Status
                </th>
                <th>
                  Issue
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.name}
                  role="link"
                  tabIndex={0}
                  onClick={goToReview}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      goToReview();
                    }
                  }}
                  className={`group/table-row cursor-pointer focus-visible:outline-none ${row.status === "Review" ? "bg-[var(--attention-50)]" : ""}`}
                >
                  <td className="sticky left-0 z-[1] bg-inherit cell-primary">
                    <div className="font-medium text-text-primary">{row.name}</div>
                  </td>
                  <td>{row.type}</td>
                  <td>{row.hours}</td>
                  <td className="cell-number">{row.gross}</td>
                  <td>
                    <StatusBadge tone={row.status === "Ready" ? "success" : "attention"}>
                      {row.status}
                    </StatusBadge>
                  </td>
                  <td className="text-sm text-text-primary">{row.issue || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-3 p-4 md:hidden">
        {rows.map((row) => (
          <div
            key={row.name}
            role="link"
            tabIndex={0}
            onClick={goToReview}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                goToReview();
              }
            }}
            className={`rounded-[14px] border p-4 transition-[background-color,border-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] ${
              row.status === "Review"
                ? "cursor-pointer border-[var(--attention-200)] bg-[var(--attention-50)]"
                : "cursor-pointer border-[var(--border)] bg-[var(--surface)]"
            }`}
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
              <div className="rounded-[12px] bg-[var(--surface-subtle)] p-3">
                <div className="text-xs text-text-muted">Hours</div>
                <div className="mt-1 font-medium text-text-primary">{row.hours}</div>
              </div>
              <div className="rounded-[12px] bg-[var(--surface-subtle)] p-3">
                <div className="text-xs text-text-muted">Gross pay</div>
                <div className="mt-1 font-medium text-text-primary">{row.gross}</div>
              </div>
            </div>

            {row.issue ? (
              <div className="mt-3 rounded-[12px] border border-[var(--attention-200)] bg-[var(--attention-50)] px-3 py-2 text-xs text-text-primary">
                {row.issue}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
