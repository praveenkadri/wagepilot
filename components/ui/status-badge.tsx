import { Badge, type BadgeProps } from "@/components/ui/badge";

type StatusBadgeProps = BadgeProps;

export function StatusBadge(props: StatusBadgeProps) {
  return <Badge {...props} />;
}
