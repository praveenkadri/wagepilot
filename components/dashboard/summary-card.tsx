import { Card, CardContent } from "@/components/ui/card";

type SummaryCardProps = {
  label: string;
  value: string;
  meta?: string;
};

export function SummaryCard({ label, value, meta }: SummaryCardProps) {
  return (
    <Card className="surface-card h-[120px]">
      <CardContent padding="compact" className="flex h-full flex-col justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
          {label}
        </div>
        <div>
          <div className="text-2xl font-semibold tracking-[-0.02em] text-text-primary">
            {value}
          </div>
          {meta ? <div className="mt-1 text-sm text-text-secondary">{meta}</div> : null}
        </div>
      </CardContent>
    </Card>
  );
}
