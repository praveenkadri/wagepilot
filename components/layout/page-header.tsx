import { Button } from "@/components/ui/button";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionClick?: () => void;
};

export function PageHeader({
  title,
  subtitle,
  actionLabel,
  onActionClick,
}: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-6 px-8 py-8">
      <div className="min-w-0">
        <h1 className="text-[2.25rem] font-semibold tracking-[-0.02em] text-[#1F1F1F]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 text-sm text-[#6B6B6B]">{subtitle}</p>
        ) : null}
      </div>

      {actionLabel ? (
        <Button size="lg" onClick={onActionClick}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
