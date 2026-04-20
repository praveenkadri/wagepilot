import { Alert, type AlertProps } from "@/components/ui/alert";

export type AlertBannerProps = AlertProps;

export function AlertBanner(props: AlertBannerProps) {
  return <Alert {...props} />;
}
