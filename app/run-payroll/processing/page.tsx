"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { ProgressStepper } from "@/components/run-payroll/progress-stepper";

const checklist = [
  "Preparing employee payments",
  "Generating pay statements",
  "Recording payroll reporting entries",
  "Finalizing remittance records",
];

export default function PayrollProcessingPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/run-payroll/success");
    }, 2600);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <AppShell>
      <div className="page-shell flex min-h-[70vh] items-center justify-center">
        <Card className="w-full max-w-[900px] p-8 text-center">
          <ProgressStepper currentStep={4} />
          <h1 className="mt-8 text-[30px] font-semibold tracking-[-0.03em] text-text-primary">Processing payroll</h1>
          <p className="mx-auto mt-3 max-w-[560px] text-sm text-text-secondary">
            Please wait while payroll details, employee payments, and reporting records are being prepared.
          </p>

          <p className="mx-auto mt-2 max-w-[560px] text-xs text-text-secondary">
            This can take a moment for larger payroll runs.
          </p>

          <ul className="mx-auto mt-6 max-w-[480px] space-y-2 text-left text-sm text-text-secondary">
            {checklist.map((item) => (
              <li key={item} className="rounded-[12px] border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2">
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-xs text-text-secondary">
            You can leave this page and return to payroll history once processing is complete.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
