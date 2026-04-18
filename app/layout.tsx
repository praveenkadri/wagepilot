import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

export const metadata = {
  title: "Wagepilot",
  description: "Calm payroll and employee management",
};
