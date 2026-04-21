"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type RangeKey = "3m" | "6m" | "12m";

const series: Record<RangeKey, number[]> = {
  "3m": [72, 75, 78, 74, 80, 82, 84, 86, 88, 91, 93, 96],
  "6m": [64, 66, 68, 70, 71, 73, 75, 77, 80, 83, 86, 89],
  "12m": [48, 51, 53, 56, 58, 61, 63, 67, 70, 74, 78, 83],
};

const ranges: Array<{ key: RangeKey; label: string }> = [
  { key: "3m", label: "3M" },
  { key: "6m", label: "6M" },
  { key: "12m", label: "12M" },
];

function pointsToPath(points: number[]) {
  const width = 680;
  const height = 180;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const spread = Math.max(max - min, 1);

  const coords = points.map((value, index) => {
    const x = (index / (points.length - 1)) * width;
    const y = height - ((value - min) / spread) * (height - 14) - 7;
    return `${x},${y}`;
  });

  return {
    line: `M ${coords.join(" L ")}`,
    area: `M 0,${height} L ${coords.join(" L ")} L ${width},${height} Z`,
  };
}

export function RevenueTrendGraph() {
  const [activeRange, setActiveRange] = React.useState<RangeKey>("6m");
  const values = series[activeRange];
  const { line, area } = React.useMemo(() => pointsToPath(values), [values]);
  const currentValue = values[values.length - 1];
  const previousValue = values[0];
  const change = Math.round(((currentValue - previousValue) / previousValue) * 100);
  const trend = change > 0 ? "up" : change < 0 ? "down" : "stable";

  const chartColors =
    trend === "up"
      ? { stroke: "rgba(37, 103, 42, 0.72)", fill: "rgba(37, 103, 42, 0.07)" }
      : trend === "down"
        ? { stroke: "rgba(166, 32, 32, 0.38)", fill: "rgba(166, 32, 32, 0.06)" }
        : { stroke: "rgba(31, 41, 55, 0.58)", fill: "rgba(31, 41, 55, 0.04)" };

  return (
    <section className="rounded-[16px] border border-[var(--border-subtle)] bg-white/85 px-5 py-4.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">Revenue trend</p>
          <p className="mt-1 text-[1.45rem] font-semibold tracking-[-0.02em] text-text-primary">$93.4K</p>
          <p className="mt-1 text-[0.9375rem] text-text-secondary">Combined payroll-linked revenue across active companies</p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-white/75 p-1">
          {ranges.map((range) => (
            <button
              key={range.key}
              type="button"
              onClick={() => setActiveRange(range.key)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[0.8125rem] font-medium transition-colors duration-[160ms]",
                activeRange === range.key ? "bg-[var(--surface-subtle)] text-text-primary" : "text-text-secondary hover:text-text-primary"
              )}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-[12px] bg-[var(--surface-tint)] px-2 py-2">
        <svg viewBox="0 0 680 172" className="h-[172px] w-full" preserveAspectRatio="none" role="img" aria-label="Revenue trend line chart">
          <path d={area} fill={chartColors.fill} />
          <path d={line} fill="none" stroke={chartColors.stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <p className="mt-3 text-[0.8125rem] text-text-secondary">
        <span className="font-medium text-text-primary">{change > 0 ? `+${change}%` : `${change}%`}</span> vs range start
      </p>
    </section>
  );
}
