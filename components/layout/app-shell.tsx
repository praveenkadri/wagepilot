import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="shell-grid">
      <Sidebar />

      <div className="min-w-0">
        <Topbar />
        <main className="px-4 py-6 sm:px-8 lg:px-12 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
