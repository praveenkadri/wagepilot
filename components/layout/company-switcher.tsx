"use client";

import * as React from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type CompanySwitcherItem = {
  id: string;
  name: string;
  status?: string;
};

type CompanySwitcherProps = {
  companies: CompanySwitcherItem[];
  currentCompanyId: string;
  onSelect?: (companyId: string) => void;
  onAddCompany?: () => void;
};

export function CompanySwitcher({
  companies,
  currentCompanyId,
  onSelect,
  onAddCompany,
}: CompanySwitcherProps) {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const menuRef = React.useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const currentCompany =
    companies.find((company) => company.id === currentCompanyId) ?? companies[0];

  React.useEffect(() => {
    if (!open) return;

    function onDocClick(e: MouseEvent) {
      if (!containerRef.current) return;
      if (e.target instanceof Node && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);

    // Focus first menuitem when opened
    const t = setTimeout(() => {
      const items = menuRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]");
      if (items && items.length) {
        items[0].focus();
        setActiveIndex(0);
      }
    }, 0);

    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
      setActiveIndex(-1);
    };
  }, [open]);

  function onMenuKeyDown(e: React.KeyboardEvent) {
    const items = menuRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]");
    if (!items || items.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (activeIndex + 1) % items.length;
      setActiveIndex(next);
      items[next].focus();
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (activeIndex - 1 + items.length) % items.length;
      setActiveIndex(prev);
      items[prev].focus();
    }

    if (e.key === "Enter") {
      const el = items[activeIndex];
      el?.click();
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-12 w-full items-center justify-between rounded-xl border border-[#E8DFD8] bg-[#FBF7F3] px-4 text-left transition-colors hover:bg-[#F6EFE8]"
      >
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-[#1F1F1F]">
            {currentCompany?.name}
          </div>
          <div className="truncate text-xs text-[#6B6B6B]">
            Current company context
          </div>
        </div>
        <ChevronDown className="h-4 w-4 shrink-0 text-[#6B6B6B]" />
      </button>

      {open ? (
        <div
          role="menu"
          ref={menuRef}
          onKeyDown={onMenuKeyDown}
          tabIndex={-1}
          className="absolute left-0 top-[56px] z-20 w-full rounded-2xl border border-[#E8DFD8] bg-white p-2 shadow-sm"
        >
          <div className="mb-2 px-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A9A9A]">
            Switch company
          </div>

          <div className="space-y-1">
            {companies.map((company, idx) => {
              const active = company.id === currentCompanyId;
              return (
                <button
                  key={company.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelect?.(company.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-start justify-between rounded-xl px-3 py-3 text-left transition-colors hover:bg-[#FBF7F3]",
                    active && "bg-[#FBF7F3]"
                  )}
                  tabIndex={-1}
                  data-index={idx}
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[#1F1F1F]">
                      {company.name}
                    </div>
                    {company.status ? (
                      <div className="truncate text-xs text-[#6B6B6B]">
                        {company.status}
                      </div>
                    ) : null}
                  </div>
                  {active ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5A3C]" />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="my-2 h-px bg-[#E8DFD8]" />

          <button
            type="button"
            onClick={() => {
              onAddCompany?.();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-[#1F1F1F] transition-colors hover:bg-[#FBF7F3]"
          >
            <Plus className="h-4 w-4" />
            Add company
          </button>
        </div>
      ) : null}
    </div>
  );
}
