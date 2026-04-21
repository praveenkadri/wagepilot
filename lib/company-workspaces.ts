export type CompanyActivityCategory = "payroll" | "invoice";

export type CompanyActivityItem = {
  id: string;
  category: CompanyActivityCategory;
  title: string;
  detail: string;
  timestamp: string;
};

export type CompanyWorkspace = {
  id: string;
  name: string;
  accountLabel: string;
  employees: number;
  status: string;
  nextPayDate: string;
  issues: number;
  payrollSummary: {
    gross: string;
    net: string;
    taxes: string;
  };
  revenueSnapshot: string;
  nextRun: string;
  activity: string[];
  totalRevenue: string;
  totalPayroll: string;
  accountContext: string;
  companyBin: string;
  payrollAccountRef: string;
  directDeposit: {
    institution: string;
    transit: string;
    accountMasked: string;
  };
  activityFeed: CompanyActivityItem[];
};

export const companyWorkspaces: CompanyWorkspace[] = [
  {
    id: "acme",
    name: "Acme Landscaping Inc",
    accountLabel: "Payroll • Acme",
    employees: 12,
    status: "Draft in review",
    nextPayDate: "Apr 26, 2026",
    issues: 3,
    payrollSummary: { gross: "$31,240", net: "$24,860", taxes: "$6,380" },
    revenueSnapshot: "$118.2K",
    nextRun: "Final review due by Apr 25, 5:00 PM",
    activity: [
      "2 employee records are missing tax details.",
      "1 hours mismatch flagged in the Apr 26 period.",
      "Draft updated by Praveen Kadri 18 minutes ago.",
    ],
    totalRevenue: "$118,200",
    totalPayroll: "$31,240",
    accountContext: "Primary operating entity • Monthly payroll cycle",
    companyBin: "874211",
    payrollAccountRef: "PR-40354",
    directDeposit: {
      institution: "703",
      transit: "00001",
      accountMasked: "••••••3542",
    },
    activityFeed: [
      {
        id: "acme-activity-1",
        category: "invoice",
        title: "Invoice created",
        detail: "INV-4021 for spring maintenance package.",
        timestamp: "Today, 9:12 AM",
      },
      {
        id: "acme-activity-2",
        category: "payroll",
        title: "Payroll draft updated",
        detail: "2 tax profile fields corrected before review.",
        timestamp: "Today, 8:36 AM",
      },
      {
        id: "acme-activity-3",
        category: "invoice",
        title: "Invoice paid",
        detail: "INV-4019 deposited to operating account.",
        timestamp: "Yesterday, 3:44 PM",
      },
      {
        id: "acme-activity-4",
        category: "payroll",
        title: "Payroll issue resolved",
        detail: "Hours mismatch on Maya Patel closed.",
        timestamp: "Yesterday, 11:08 AM",
      },
      {
        id: "acme-activity-remit",
        category: "payroll",
        title: "Payroll remittance filed",
        detail: "CRA source deductions submitted for Mar 2026 period.",
        timestamp: "Yesterday, 9:42 AM",
      },
      {
        id: "acme-activity-5",
        category: "payroll",
        title: "Payroll review completed",
        detail: "Manager sign-off recorded for Apr 26 run.",
        timestamp: "Apr 20, 5:26 PM",
      },
      {
        id: "acme-activity-6",
        category: "invoice",
        title: "Invoice sent",
        detail: "INV-4020 sent to Greenstone Properties.",
        timestamp: "Apr 20, 2:03 PM",
      },
    ],
  },
  {
    id: "northline",
    name: "Northline Electric Ltd",
    accountLabel: "Payroll • Northline",
    employees: 8,
    status: "Ready to run",
    nextPayDate: "Apr 27, 2026",
    issues: 0,
    payrollSummary: { gross: "$18,920", net: "$14,810", taxes: "$4,110" },
    revenueSnapshot: "$86.9K",
    nextRun: "Submission window opens Apr 26, 9:00 AM",
    activity: [
      "Timesheets synced from the scheduling system.",
      "All onboarding documents verified.",
      "Last payroll completed on Apr 12 with no issues.",
    ],
    totalRevenue: "$86,900",
    totalPayroll: "$18,920",
    accountContext: "Electrical services entity • Biweekly payroll cycle",
    companyBin: "531908",
    payrollAccountRef: "PR-27411",
    directDeposit: {
      institution: "621",
      transit: "19487",
      accountMasked: "••••••7190",
    },
    activityFeed: [
      {
        id: "northline-activity-1",
        category: "payroll",
        title: "Payroll submitted",
        detail: "Apr 27 payroll queued for processing.",
        timestamp: "Today, 10:08 AM",
      },
      {
        id: "northline-activity-2",
        category: "invoice",
        title: "Invoice sent",
        detail: "INV-913 sent for panel upgrade project.",
        timestamp: "Today, 8:52 AM",
      },
      {
        id: "northline-activity-3",
        category: "invoice",
        title: "Invoice paid",
        detail: "INV-908 settled via bank transfer.",
        timestamp: "Yesterday, 4:22 PM",
      },
      {
        id: "northline-activity-4",
        category: "payroll",
        title: "Payroll review completed",
        detail: "Supervisor approval completed with no exceptions.",
        timestamp: "Yesterday, 12:14 PM",
      },
      {
        id: "northline-activity-remit",
        category: "payroll",
        title: "Payroll remittance filed",
        detail: "Source deductions prepared for monthly filing.",
        timestamp: "Apr 20, 3:06 PM",
      },
    ],
  },
  {
    id: "harbor",
    name: "Harbor Studio Co",
    accountLabel: "Payroll • Harbor",
    employees: 5,
    status: "Needs updates",
    nextPayDate: "Apr 29, 2026",
    issues: 1,
    payrollSummary: { gross: "$11,420", net: "$8,970", taxes: "$2,450" },
    revenueSnapshot: "$49.7K",
    nextRun: "1 contractor invoice must be approved first",
    activity: [
      "Contractor invoice pending manager approval.",
      "Direct deposit verification completed for one employee.",
      "Reminder sent for missing benefit enrollment details.",
    ],
    totalRevenue: "$49,700",
    totalPayroll: "$11,420",
    accountContext: "Creative studio entity • Contractor-heavy payroll cycle",
    companyBin: "962144",
    payrollAccountRef: "PR-19087",
    directDeposit: {
      institution: "010",
      transit: "54022",
      accountMasked: "••••••0813",
    },
    activityFeed: [
      {
        id: "harbor-activity-1",
        category: "invoice",
        title: "Invoice created",
        detail: "INV-221 drafted for website redesign milestone.",
        timestamp: "Today, 11:02 AM",
      },
      {
        id: "harbor-activity-2",
        category: "payroll",
        title: "Payroll draft updated",
        detail: "Contractor payout line item adjusted.",
        timestamp: "Today, 9:48 AM",
      },
      {
        id: "harbor-activity-3",
        category: "payroll",
        title: "Payroll issue resolved",
        detail: "Direct deposit verification completed for one employee.",
        timestamp: "Yesterday, 4:10 PM",
      },
      {
        id: "harbor-activity-4",
        category: "invoice",
        title: "Invoice sent",
        detail: "INV-220 sent to Northbridge Media.",
        timestamp: "Apr 20, 1:19 PM",
      },
      {
        id: "harbor-activity-remit",
        category: "payroll",
        title: "Payroll remittance filed",
        detail: "Quarterly contractor tax remittance sent.",
        timestamp: "Apr 19, 4:51 PM",
      },
    ],
  },
];

export function getCompanyWorkspace(companyId: string) {
  return companyWorkspaces.find((company) => company.id === companyId);
}
