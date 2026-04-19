const activity = [
  {
    title: "Payroll draft created",
    body: "April 26 payroll was prepared for Acme Landscaping Inc.",
    time: "12 min ago",
  },
  {
    title: "Employment letter generated",
    body: "A confirmation letter was created for Ava Thompson.",
    time: "1 hour ago",
  },
  {
    title: "Employee details updated",
    body: "Banking information was edited for Liam Chen.",
    time: "Yesterday",
  },
];

export function ActivityList() {
  return (
    <div className="surface-card p-6 transition-[background-color,border-color,box-shadow] duration-150 [transition-timing-function:var(--ease-premium)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
            Recent activity
          </h3>
          <p className="mt-1 text-sm text-text-secondary">
            A simple feed of the changes that matter.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {activity.map((item) => (
          <div
            key={item.title}
            className="-mx-2 flex gap-4 rounded-xl px-2 py-1 transition-[background-color,transform] duration-150 [transition-timing-function:var(--ease-premium)] hover:-translate-y-px hover:bg-[var(--surface-subtle)]"
          >
            <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--bronze-500)]" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <div className="text-sm font-medium text-text-primary">
                  {item.title}
                </div>
                <span className="text-xs text-text-muted">{item.time}</span>
              </div>
              <p className="mt-1 text-sm leading-6 text-text-secondary">
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
