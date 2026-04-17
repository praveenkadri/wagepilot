import { Bell } from "lucide-react";

export function Topbar() {
  return (
    <div className="sticky top-0 z-10 flex h-16 items-center justify-end border-b border-[#E8DFD8] bg-[#FAF7F4]/95 px-8 backdrop-blur supports-[backdrop-filter]:bg-[#FAF7F4]/80">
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
  );
}
