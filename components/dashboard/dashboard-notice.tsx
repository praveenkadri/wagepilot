"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type NoticeTone = "attention" | "info" | "error";

const toneStyles: Record<NoticeTone, string> = {
  attention: "border border-[#ebe3da] bg-[#faf8f5] text-text-primary",
  info: "border border-[#dee6ef] bg-[#f7fafd] text-text-primary",
  error: "border border-[#e6d7d7] bg-[#faf5f5] text-text-primary",
};

export function DashboardNotice({
  tone,
  title,
  description,
  action,
  dismissible,
}: {
  tone: NoticeTone;
  title: string;
  description?: string;
  action?: React.ReactNode;
  dismissible?: boolean;
}) {
  const [dismissed, setDismissed] = React.useState(false);
  if (dismissed) return null;

  return (
    <div className={cn("rounded-[14px] px-4.5 py-3", toneStyles[tone])}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[0.90625rem] font-semibold tracking-[-0.01em] text-text-primary">{title}</p>
          {description ? <p className="mt-0.5 text-[0.84375rem] text-text-secondary">{description}</p> : null}
          {action ? <div className="mt-1.5">{action}</div> : null}
        </div>

        {dismissible ? (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="inline-flex h-6.5 w-6.5 items-center justify-center rounded-full text-text-muted transition-colors duration-[160ms] hover:bg-white/45 hover:text-text-secondary"
            aria-label="Dismiss notice"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
