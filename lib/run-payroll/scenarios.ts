export const stepOneScenarios = [
  "default",
  "no-employees",
  "none-ready",
  "no-company",
  "first-run",
] as const;

export const stepTwoScenarios = [
  "default",
  "all-blocked",
  "none-eligible",
  "all-deselected",
  "single-issue",
  "large-run",
] as const;

export const reviewScenarios = [
  "default",
  "variance",
  "remittance-unavailable",
  "reports-pending",
] as const;

export const successScenarios = [
  "standard",
  "pending-remittance",
  "mixed-methods",
  "confirmation-delay",
  "reports-generating",
] as const;

export function resolveScenario<T extends string>(
  value: string | undefined,
  allowed: readonly T[],
  fallback: T
): T {
  if (value && allowed.includes(value as T)) {
    return value as T;
  }

  return fallback;
}
