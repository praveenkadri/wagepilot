import * as React from "react";
import { cn } from "@/lib/utils";

type StickyActionBarProps = React.HTMLAttributes<HTMLDivElement> & {
  innerClassName?: string;
  supportingContent?: React.ReactNode;
};

export function StickyActionBar({
  className,
  innerClassName,
  supportingContent,
  children,
  ...props
}: StickyActionBarProps) {
  return (
    <div className={cn("sticky-action-bar", className)} {...props}>
      <div className={cn("sticky-action-bar__inner", innerClassName)}>{children}</div>
      {supportingContent}
    </div>
  );
}
