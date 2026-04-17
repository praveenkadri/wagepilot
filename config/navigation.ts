import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Wallet,
  Users,
  FileText,
  Receipt,
  Settings,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const primaryNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Payroll", href: "/payroll", icon: Wallet },
  { label: "Employees", href: "/employees", icon: Users },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Invoices", href: "/invoices", icon: Receipt },
];

export const secondaryNavigation: NavigationItem[] = [
  { label: "Settings", href: "/settings", icon: Settings },
];
