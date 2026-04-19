import * as React from "react";
import { cn } from "@/lib/utils";

type StatusTone = "success" | "attention" | "info" | "error" | "neutral";
type StatusSize = "sm" | "md";

type StatusBadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: StatusTone;
  size?: StatusSize;
};

const sizeClass: Record<StatusSize, string> = {
  sm: "text-[11px] px-2 py-0.5",
  md: "text-xs px-2.5 py-1",
};

export function StatusBadge({
  tone = "neutral",
  size = "sm",
  className,
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span
      data-tone={tone}
      className={cn("status-badge", sizeClass[size], className)}
      {...props}
    >
      {children}
    </span>
  );
}
