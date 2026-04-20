import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;
export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return <input ref={ref} className={cn("input-field", className)} {...props} />;
});

Input.displayName = "Input";

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ className, ...props }, ref) => {
  return <select ref={ref} className={cn("select-field", className)} {...props} />;
});

Select.displayName = "Select";

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return <textarea ref={ref} className={cn("textarea-field", className)} {...props} />;
});

Textarea.displayName = "Textarea";

export const CheckboxInput = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type="checkbox"
      className={cn(
        "h-4 w-4 rounded border-[var(--border-strong)] transition-colors duration-[160ms] [transition-timing-function:var(--ease-premium)]",
        className
      )}
      {...props}
    />
  );
});

CheckboxInput.displayName = "CheckboxInput";
