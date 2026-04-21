import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, ChevronDown, FileText, Landmark, Plus, Receipt, Settings, Users, Wallet } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { getCompanyWorkspace } from "@/lib/company-workspaces";

type CompanyDetailPageProps = {
  params: Promise<{
    companyId: string;
  }>;
};

const utilityActions = [
  { label: "View payroll documents", href: "/documents", icon: FileText },
  { label: "View invoices", href: "/documents", icon: Receipt },
  { label: "Payroll remittance summary", href: "/payroll", icon: Landmark },
  { label: "Manage employees", href: "/employees", icon: Users },
  { label: "Company settings", href: "/settings", icon: Settings },
  { label: "Bank and payout details", href: "/settings", icon: Building2 },
];

export default async function CompanyDetailPage({ params }: CompanyDetailPageProps) {
  const { companyId } = await params;
  const company = getCompanyWorkspace(companyId);

  if (!company) notFound();

  const groupedActivity = company.activityFeed.reduce(
    (acc, item) => {
      let dateLabel = item.timestamp;
      if (item.timestamp.startsWith("Today")) dateLabel = "Today";
      else if (item.timestamp.startsWith("Yesterday")) dateLabel = "Yesterday";
      else if (item.timestamp.includes(",")) dateLabel = item.timestamp.split(",")[0] ?? item.timestamp;

      const existingGroup = acc.find((group) => group.label === dateLabel);
      if (existingGroup) {
        existingGroup.items.push(item);
      } else {
        acc.push({ label: dateLabel, items: [item] });
      }
      return acc;
    },
    [] as Array<{ label: string; items: typeof company.activityFeed }>
  );

  return (
    <AppShell>
      <div className="page-shell max-w-none gap-7">
        <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_420px]">
          <section className="space-y-7">
            <section className="px-1 pt-1">
              <div>
                <p className="text-[0.9375rem] font-medium text-text-secondary">Total revenue</p>
                <p className="mt-1 text-[3.2rem] font-semibold leading-none tracking-[-0.03em] tabular-nums text-text-primary">{company.totalRevenue}</p>
              </div>
              <div className="mt-4">
                <p className="text-[1.875rem] font-semibold leading-tight tracking-[-0.02em] tabular-nums text-text-primary">{company.totalPayroll}</p>
                <p className="mt-1 text-[0.9375rem] text-text-secondary">Total payroll</p>
              </div>
              <p className="mt-4 text-[0.9375rem] text-text-secondary/95">{company.accountContext}</p>
            </section>

            <section className="px-1">
              <h2 className="text-[2rem] font-semibold tracking-[-0.02em] text-text-primary">Recent activity</h2>

              <div className="mt-5 space-y-8">
                {groupedActivity.map((group) => (
                  <div key={group.label} className="space-y-3">
                    <p className="text-[1.28rem] font-semibold text-text-secondary">{group.label}</p>
                    <div className="space-y-3">
                      {group.items.map((item) => {
                        const ActivityIcon =
                          item.title.toLowerCase().includes("remittance") ? Landmark : item.category === "invoice" ? Receipt : Wallet;

                        return (
                          <article key={item.id} className="flex items-center justify-between gap-4 rounded-[18px] bg-[#eaebed] px-5 py-4">
                            <div className="flex min-w-0 items-center gap-4">
                              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[13px] bg-[#dfe1e4] text-text-secondary">
                                <ActivityIcon className="h-5 w-5 stroke-[2.1]" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[1.04rem] font-semibold tracking-[-0.01em] text-text-primary">{item.title}</p>
                                <p className="truncate text-[0.98rem] text-text-secondary">{item.detail}</p>
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              <p className="text-[0.95rem] font-medium text-text-secondary">{item.timestamp}</p>
                              <ChevronDown className="h-4 w-4 text-text-muted" />
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </section>

          <aside className="space-y-4.5">
            <section className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                className="inline-flex h-[90px] flex-col items-center justify-center rounded-[18px] border border-white/70 bg-white/80 text-center text-[1.02rem] font-semibold text-text-primary backdrop-blur-[6px] transition-[background-color,border-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-white hover:bg-white/92"
              >
                <Plus className="mb-1 h-5 w-5 text-text-primary" />
                <span>Add invoice</span>
              </button>
              <Link
                href="/run-payroll"
                className="inline-flex h-[90px] flex-col items-center justify-center rounded-[18px] border border-white/70 bg-white/80 text-center text-[1.02rem] font-semibold text-text-primary backdrop-blur-[6px] transition-[background-color,border-color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:border-white hover:bg-white/92"
              >
                <Wallet className="mb-1 h-5 w-5 text-text-primary" />
                <span>Run payroll</span>
              </Link>
            </section>

            <section className="rounded-[20px] border border-white/70 bg-white/78 px-5 py-4.5 backdrop-blur-[6px]">
              <nav className="space-y-1.5">
                {utilityActions.map((action) => {
                  const Icon = action.icon;
                  const isNew = action.label === "Payroll remittance summary";
                  return (
                    <Link
                      key={action.label}
                      href={action.href}
                      className="flex items-center justify-between gap-3 rounded-[12px] px-2 py-2 text-[0.99rem] font-semibold text-text-primary transition-[background-color,color] duration-[160ms] [transition-timing-function:var(--ease-premium)] hover:bg-white/55"
                    >
                      <span className="inline-flex min-w-0 items-center gap-2.5">
                        <Icon className="h-5 w-5 shrink-0 text-text-secondary" />
                        <span className="truncate">{action.label}</span>
                      </span>
                      {isNew ? (
                        <span className="rounded-full bg-[#d9e4f6] px-2.5 py-0.5 text-[0.8125rem] font-semibold text-[#3b5f9a]">New</span>
                      ) : null}
                    </Link>
                  );
                })}
              </nav>
            </section>

            <section className="rounded-[22px] bg-[linear-gradient(145deg,#8f5c42,#5c3526)] p-5 text-[var(--text-on-brand)] shadow-[0_10px_22px_rgba(73,38,22,0.26)]">
              <p className="text-[0.8125rem] uppercase tracking-[0.08em] text-white/75">Payroll account card</p>
              <p className="mt-3 text-[1.1rem] font-semibold tracking-[-0.01em]">{company.accountLabel}</p>
              <p className="mt-5 text-[0.9375rem] text-white/80">Company BIN</p>
              <p className="mt-1 text-[1.2rem] font-semibold tracking-[0.08em]">{company.companyBin}</p>
              <div className="mt-5 flex items-end justify-between">
                <p className="text-[0.875rem] text-white/70">Payroll ref {company.payrollAccountRef}</p>
                <p className="text-[0.875rem] text-white/70">••54</p>
              </div>
            </section>

            <section className="rounded-[20px] border border-white/70 bg-white/78 px-5 py-4.5 backdrop-blur-[6px]">
              <p className="text-[1.25rem] font-semibold tracking-[-0.02em] text-text-primary">Direct deposit info</p>
              <div className="mt-3.5 space-y-2.5">
                <div className="flex items-center justify-between border-b border-[#e6e9ee] pb-2.5">
                  <span className="text-[0.9375rem] text-text-secondary">Institution number</span>
                  <span className="text-[1rem] font-medium text-text-primary">{company.directDeposit.institution}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#e6e9ee] pb-2.5">
                  <span className="text-[0.9375rem] text-text-secondary">Transit / branch number</span>
                  <span className="text-[1rem] font-medium text-text-primary">{company.directDeposit.transit}</span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="text-[0.9375rem] text-text-secondary">Account number</span>
                  <span className="text-[1rem] font-medium text-text-primary">{company.directDeposit.accountMasked}</span>
                </div>
              </div>
              <p className="mt-3 text-[0.875rem] text-text-secondary">
                Use these details for payroll direct deposit and pre-authorized debit setup.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
