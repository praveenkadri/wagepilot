import * as React from "react";
import { cn } from "@/lib/utils";

type Padding = "default" | "compact";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  padding?: Padding;
};

const paddingMap: Record<Padding, string> = {
  default: "p-6",
  compact: "p-4",
};

export function Card({ className, padding = "default", ...props }: CardProps) {
  return (
    <div
      className={cn("rounded-xl bg-white shadow-sm", paddingMap[padding], className)}
      {...props}
    />
  );
}

export function CardHeader({ className, padding = "default", ...props }: CardProps) {
  return (
    <div className={cn("flex flex-col gap-2", paddingMap[padding], className)} {...props} />
  );
}

export function CardContent({ className, padding = "default", ...props }: CardProps) {
  return <div className={cn(paddingMap[padding], "pt-0", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-medium tracking-[-0.01em] text-[#1F1F1F]", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-[#6B6B6B]", className)} {...props} />;
}
