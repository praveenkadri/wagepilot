import { Card, CardContent } from "@/components/ui/card";

type SummaryCardProps = {
  label: string;
  value: string;
  meta?: string;
};

export function SummaryCard({ label, value, meta }: SummaryCardProps) {
  return (
    <Card className="h-[120px]">
      <CardContent padding="compact" className="flex h-full flex-col justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A9A9A]">
          {label}
        </div>
        <div>
          <div className="text-2xl font-semibold tracking-[-0.02em] text-[#1F1F1F]">
            {value}
          </div>
          {meta ? <div className="mt-1 text-sm text-[#6B6B6B]">{meta}</div> : null}
        </div>
      </CardContent>
    </Card>
  );
}
