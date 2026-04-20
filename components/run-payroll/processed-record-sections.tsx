import {
  NextStepsSection,
  ReassuranceStrip,
  ReportsAndActions,
  type NextStepItem,
  type RecommendedAction,
  type ReportItem,
} from "@/components/run-payroll/payroll-success-sections";

type ProcessedRecordSectionsProps = {
  nextSteps: NextStepItem[];
  reports: ReportItem[];
  recommendedActions?: RecommendedAction[];
  reassuranceMessage: string;
  primaryAction: RecommendedAction;
  secondaryAction: RecommendedAction;
};

export function ProcessedRecordSections({
  nextSteps,
  reports,
  recommendedActions = [],
  reassuranceMessage,
  primaryAction,
  secondaryAction,
}: ProcessedRecordSectionsProps) {
  return (
    <>
      <NextStepsSection title="System events" items={nextSteps} />
      <ReportsAndActions reports={reports} recommendedActions={recommendedActions} />
      <ReassuranceStrip
        message={reassuranceMessage}
        primaryAction={primaryAction}
        secondaryAction={secondaryAction}
      />
    </>
  );
}
