import { Stepper } from "@mantine/core";

export type StepTone = "success" | "error" | "processing";
export function OrderSteps({ active, tone }: { active: number; tone?: StepTone }) {
  return <Stepper active={Math.max(0, Math.min(active, 3))} color={tone === "error" ? "red" : undefined} allowNextStepsSelect={false}>
    <Stepper.Step label="Select plan" description="Plan and actual region" />
    <Stepper.Step label="Official website" description="Complete manually" />
    <Stepper.Step label="Record" description="Update status manually" />
  </Stepper>;
}
