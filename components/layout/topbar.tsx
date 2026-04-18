"use client";

import { Bell, Menu } from "lucide-react";
import { useSidebar } from "@/components/layout/sidebar-context";

export function Topbar() {
  const { toggle } = useSidebar();

  return (
    <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#E8DFD8] bg-[#FAF7F4]/95 px-4 md:px-8 backdrop-blur supports-[backdrop-filter]:bg-[#FAF7F4]/80">
      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DFD8] bg-white text-[#6B6B6B] transition-colors hover:bg-[#FBF7F3]"
          aria-label="Open sidebar"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center">
        <button
          type="button"
          className="mr-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DFD8] bg-white text-[#6B6B6B] transition-colors hover:bg-[#FBF7F3]"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F1F1F] text-sm font-medium text-white">
          P
        </div>
      </div>
    </div>
  );
}
