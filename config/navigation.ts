import type { LucideIcon } from "lucide-react";
import {
  LayoutGrid,
  Wallet,
  Users,
  FileText,
  Building2,
  Settings,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const primaryNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutGrid },
  { label: "Run payroll", href: "/run-payroll", icon: Wallet },
  { label: "Payroll", href: "/payroll", icon: Wallet },
  { label: "Employees", href: "/employees", icon: Users },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Companies", href: "/companies", icon: Building2 },
];

export const secondaryNavigation: NavigationItem[] = [
  { label: "Settings", href: "/settings", icon: Settings },
];
