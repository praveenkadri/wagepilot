import { Button } from "@/components/ui/button";

type CalmErrorStateProps = {
  title: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
};

export function CalmErrorState({
  title,
  message,
  onRetry,
  retryLabel = "Retry",
}: CalmErrorStateProps) {
  return (
    <div className="rounded-[14px] border border-[var(--error-200)] bg-[var(--error-50)] p-4 text-sm">
      <p className="font-medium text-text-primary">{title}</p>
      <p className="mt-1 text-text-secondary">{message}</p>
      {onRetry ? (
        <Button type="button" onClick={onRetry} size="sm" className="mt-4">
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}
