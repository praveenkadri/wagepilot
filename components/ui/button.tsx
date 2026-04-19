import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-[12px] text-sm font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-[160ms] [transition-timing-function:var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bronze-300)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--bronze-500)] !text-[var(--text-on-brand)] hover:!text-[var(--text-on-brand)] shadow-[var(--shadow-soft)] hover:bg-[var(--bronze-600)] hover:shadow-[var(--shadow-bronze)] active:translate-y-px active:shadow-[var(--shadow-soft)]",
        secondary:
          "border border-[var(--border)] bg-[var(--surface)] text-text-primary hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]",
        ghost:
          "bg-transparent text-text-secondary hover:bg-[var(--surface-subtle)] hover:text-text-primary",
      },
      size: {
        sm: "h-9 px-3.5",
        md: "h-10 px-4",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
