import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type SuccessMetric = {
  label: string;
  value: string;
  subline?: string;
};

export type NextStepItem = {
  title: string;
  description: string;
};

export type ReportItem = {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  href?: string;
  unavailableReason?: string;
};

export type RecommendedAction = {
  label: string;
  href: string;
};

type SuccessMetricGridProps = {
  title: string;
  metrics: SuccessMetric[];
};

export function SuccessMetricGrid({ title, metrics }: SuccessMetricGridProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-medium tracking-[-0.01em] text-text-primary">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card
            key={metric.label}
            className="surface-card p-5"
          >
            <p className="text-xs uppercase tracking-[0.1em] text-text-muted/90">{metric.label}</p>
            <p className="mt-2 text-[1.5rem] font-semibold leading-none tracking-[-0.02em] text-text-primary">{metric.value}</p>
            {metric.subline ? <p className="mt-1.5 text-xs text-text-muted">{metric.subline}</p> : null}
          </Card>
        ))}
      </div>
    </section>
  );
}

type NextStepsSectionProps = {
  title: string;
  items: NextStepItem[];
};

export function NextStepsSection({ title, items }: NextStepsSectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-medium tracking-[-0.01em] text-text-primary">{title}</h2>
      <Card className="surface-card p-4">
        <ol className="space-y-3">
          {items.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[18px_minmax(0,1fr)] gap-3">
              <div className="relative flex justify-center">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--bronze-300)]" />
                {index < items.length - 1 ? (
                  <span
                    className="absolute top-4 h-[calc(100%-0.5rem)] w-px bg-[var(--border-subtle)]"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <div className="pb-2.5">
                <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-text-secondary/90">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </section>
  );
}

type ReportsAndActionsProps = {
  reports: ReportItem[];
  recommendedActions: RecommendedAction[];
};

export function ReportsAndActions({ reports, recommendedActions }: ReportsAndActionsProps) {
  const hasRecommendedActions = recommendedActions.length > 0;

  return (
    <section className="space-y-3">
      <h2 className="text-base font-medium tracking-[-0.01em] text-text-primary">Reports and documents</h2>
      <div className={cn("grid gap-4", hasRecommendedActions ? "xl:grid-cols-[minmax(0,1fr)_320px]" : "xl:grid-cols-1")}>
        <Card className="surface-card p-3 sm:p-4">
          <ul className="space-y-1">
            {reports.map((report) => (
              <li
                key={report.id}
                className="group flex flex-col gap-2.5 rounded-lg px-2 py-2.5 transition-colors duration-[var(--motion-fast)] hover:bg-[var(--surface-subtle)] sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">{report.title}</p>
                  <p className="mt-0.5 text-sm text-text-secondary">{report.description}</p>
                  {report.unavailableReason ? (
                    <p className="mt-1 text-xs text-text-muted">{report.unavailableReason}</p>
                  ) : null}
                </div>
                {report.href ? (
                  <Link
                    href={report.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary transition-colors duration-[var(--motion-fast)] hover:text-[var(--bronze-600)] sm:mt-0.5"
                  >
                    <span>{report.actionLabel}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 opacity-60 transition-transform duration-[var(--motion-fast)] group-hover:translate-x-0.5"
                      strokeWidth={1.9}
                    />
                  </Link>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-sm text-text-muted"
                    disabled={Boolean(report.unavailableReason)}
                  >
                    {report.actionLabel}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </Card>

        {hasRecommendedActions ? (
          <Card className="surface-card p-4">
            <h3 className="text-sm font-semibold text-text-primary">Record actions</h3>
            <ul className="mt-3 space-y-2">
              {recommendedActions.map((action) => (
                <li key={action.label}>
                  <Link
                    href={action.href}
                    className="group flex items-center justify-between rounded-md px-1.5 py-1 text-sm text-text-secondary transition-[color,background-color] duration-[var(--motion-fast)] hover:bg-[var(--surface-subtle)] hover:text-text-primary"
                  >
                    <span>{action.label}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 opacity-55 transition-transform duration-[var(--motion-fast)] group-hover:translate-x-0.5"
                      strokeWidth={1.9}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>
    </section>
  );
}

type ReassuranceStripProps = {
  message: string;
  primaryAction: RecommendedAction;
  secondaryAction: RecommendedAction;
};

export function ReassuranceStrip({
  message,
  primaryAction,
  secondaryAction,
}: ReassuranceStripProps) {
  return (
    <section className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-2.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary">{message}</p>
        <div className="flex items-center gap-3">
          <Link
            href={primaryAction.href}
            className="text-sm font-medium text-text-primary transition-colors duration-[var(--motion-fast)] hover:text-[var(--bronze-600)]"
          >
            {primaryAction.label}
          </Link>
          <Link
            href={secondaryAction.href}
            className="text-sm text-text-muted transition-colors duration-[var(--motion-fast)] hover:text-text-secondary"
          >
            {secondaryAction.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
