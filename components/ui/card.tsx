import * as React from "react";
import { cn } from "@/lib/utils";

type CardPadding = "default" | "compact" | "none";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  compact?: boolean;
  padding?: CardPadding;
};

function getPaddingClass(compact?: boolean, padding?: CardPadding) {
  if (padding === "none") {
    return "";
  }

  if (padding === "compact" || compact) {
    return "p-4";
  }

  return "p-6";
}

export function Card({ className, compact = false, padding = "default", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface)] shadow-none",
        getPaddingClass(compact, padding),
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 pb-3 pt-6", className)} {...props} />;
}

type CardContentProps = React.HTMLAttributes<HTMLDivElement> & {
  padding?: CardPadding;
};

export function CardContent({ className, padding = "default", ...props }: CardContentProps) {
  const paddingClass =
    padding === "none" ? "" : padding === "compact" ? "p-4" : "px-6 pb-6";
  return <div className={cn(paddingClass, className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-semibold tracking-[-0.02em] text-text-primary", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("mt-1 text-sm text-text-secondary", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 pb-6", className)} {...props} />;
}
