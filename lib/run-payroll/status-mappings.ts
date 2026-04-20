import type { PayrollIssueSeverity } from "@/lib/run-payroll/types";

export type PayrollStatusTone = "success" | "attention" | "info" | "error" | "neutral";

export const issueSeverityTextTone: Record<PayrollIssueSeverity, string> = {
  informational: "text-text-secondary",
  warning: "text-[var(--attention-600)]",
  blocking: "text-[var(--error-600)]",
};

export const issueSeverityBadgeTone: Record<PayrollIssueSeverity, PayrollStatusTone> = {
  informational: "info",
  warning: "attention",
  blocking: "error",
};

export const employeeRowStatus = {
  excluded: {
    label: "Excluded",
    tone: "neutral",
  },
  blocking: {
    label: "Blocking issue",
    tone: "error",
  },
  warning: {
    label: "Needs review",
    tone: "attention",
  },
  informational: {
    label: "Review note",
    tone: "info",
  },
  ready: {
    label: "Ready",
    tone: "success",
  },
} as const;
