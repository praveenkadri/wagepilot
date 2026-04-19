import * as React from "react";
import { AlertTriangle, CircleAlert, CircleX, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type AlertTone = "attention" | "info" | "error";

type AlertBannerProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: AlertTone;
  title: string;
  description?: string;
  action?: React.ReactNode;
};

const toneIcon: Record<AlertTone, React.ComponentType<{ className?: string }>> = {
  attention: AlertTriangle,
  info: Info,
  error: CircleX,
};

const toneIconColor: Record<AlertTone, string> = {
  attention: "text-[var(--attention-600)]",
  info: "text-[var(--info-600)]",
  error: "text-[var(--error-600)]",
};

export function AlertBanner({
  tone = "attention",
  title,
  description,
  action,
  className,
  ...props
}: AlertBannerProps) {
  const Icon = toneIcon[tone] ?? CircleAlert;

  return (
    <div data-tone={tone} className={cn("alert-banner", className)} {...props}>
      <div className="flex min-w-0 items-start gap-3">
        <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", toneIconColor[tone])} />
        <div className="min-w-0">
          <p className="text-sm font-medium text-text-primary">{title}</p>
          {description ? <p className="mt-1 text-sm text-text-secondary">{description}</p> : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
