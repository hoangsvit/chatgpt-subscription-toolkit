import { Stepper } from "@mantine/core";

export type StepTone = "success" | "error" | "processing";
export function OrderSteps({ active, tone }: { active: number; tone?: StepTone }) {
  return <Stepper active={Math.max(0, Math.min(active, 3))} color={tone === "error" ? "red" : undefined} allowNextStepsSelect={false}>
    <Stepper.Step label="Chọn gói" description="Gói và khu vực thực tế" />
    <Stepper.Step label="Trang chính thức" description="Người dùng tự thực hiện" />
    <Stepper.Step label="Ghi nhận" description="Cập nhật trạng thái thủ công" />
  </Stepper>;
}
