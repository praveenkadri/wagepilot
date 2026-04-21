import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "success" | "attention" | "info" | "error" | "neutral";
export type BadgeSize = "sm" | "md";

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
  size?: BadgeSize;
};

const sizeClass: Record<BadgeSize, string> = {
  sm: "text-[10px] px-2.5 py-0.5",
  md: "text-[10px] px-3 py-1",
};

export function Badge({
  tone = "neutral",
  size = "sm",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span data-tone={tone} className={cn("status-badge", sizeClass[size], className)} {...props}>
      {children}
    </span>
  );
}
