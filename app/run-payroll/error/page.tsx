import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

type PayrollErrorPageProps = {
  searchParams?: {
    scenario?: string;
  };
};

function getScenarioContent(scenario?: string) {
  if (scenario === "uncertain") {
    return {
      eyebrow: "Status unconfirmed",
      title: "We couldn’t confirm whether this payroll was completed",
      body: "Check payroll history before submitting again to avoid duplicate payroll.",
      primaryLabel: "Check payroll history",
      primaryHref: "/payroll",
      secondaryLabel: "Review payroll details",
      secondaryHref: "/run-payroll/review",
      tertiaryLabel: "Contact support",
      tertiaryHref: "/settings",
    };
  }

  if (scenario === "report-export") {
    return {
      eyebrow: "Report generation issue",
      title: "Payroll was processed, but one or more reports could not be generated right now",
      body: "Payroll records and employee payments were created successfully. Retry the report download from payroll history.",
      primaryLabel: "Try report download again",
      primaryHref: "/payroll",
      secondaryLabel: "View payroll summary",
      secondaryHref: "/payroll",
      tertiaryLabel: "Contact support",
      tertiaryHref: "/settings",
    };
  }

  if (scenario === "network") {
    return {
      eyebrow: "Connection interrupted",
      title: "Connection was interrupted while payroll was being submitted",
      body: "Before retrying submission, check payroll history to confirm whether this run was recorded.",
      primaryLabel: "Check status",
      primaryHref: "/payroll",
      secondaryLabel: "Review payroll details",
      secondaryHref: "/run-payroll/review",
      tertiaryLabel: "Contact support",
      tertiaryHref: "/settings",
    };
  }

  return {
    eyebrow: "Submission failed",
    title: "Payroll could not be submitted",
    body: "Payroll was not created and no employee payments were released.",
    primaryLabel: "Try again",
    primaryHref: "/run-payroll/processing",
    secondaryLabel: "Review payroll details",
    secondaryHref: "/run-payroll/review",
    tertiaryLabel: "Contact support",
    tertiaryHref: "/settings",
  };
}

export default function PayrollErrorPage({ searchParams }: PayrollErrorPageProps) {
  const content = getScenarioContent(searchParams?.scenario);
  const tone = searchParams?.scenario === "report-export" ? "info" : "error";

  return (
    <AppShell>
      <div className="page-shell flex min-h-[70vh] items-center justify-center">
        <Card className="w-full max-w-[860px] p-8">
          <StatusBadge tone={tone} size="md">
            {content.eyebrow}
          </StatusBadge>
          <h1 className="mt-3 text-[30px] font-semibold tracking-[-0.03em] text-text-primary">{content.title}</h1>
          <p className="mt-2 max-w-[680px] text-sm leading-6 text-text-secondary">{content.body}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link href={content.primaryHref} className={cn(buttonVariants({ size: "md" }))}>
              {content.primaryLabel}
            </Link>
            <Link
              href={content.secondaryHref}
              className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
            >
              {content.secondaryLabel}
            </Link>
            <Link
              href={content.tertiaryHref}
              className={cn(buttonVariants({ variant: "ghost", size: "md" }))}
            >
              {content.tertiaryLabel}
            </Link>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
