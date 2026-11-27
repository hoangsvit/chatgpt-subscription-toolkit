import { Badge, Divider, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { planLabel, regionLabel } from "../plans";
export const STATUS_LABELS:Record<string,string>={created:"Đang theo dõi",active:"Đã xác nhận thủ công",failed:"Thất bại"};
export function OrderSummary({plan,country,status}:{plan:string|null;country:string|null;status:string|null}){
 return <Paper withBorder p="md" radius="md"><Stack gap="xs">
 <Group justify="space-between"><Title order={5}>Tóm tắt đăng ký</Title><Badge variant="light" color={status==="active"?"green":status==="failed"?"red":"yellow"}>{STATUS_LABELS[status??""]??"Chưa chọn"}</Badge></Group>
 <Divider/>
 <Group justify="space-between"><Text c="dimmed" size="sm">Gói</Text><Text size="sm">{plan?planLabel(plan):"Chưa chọn"}</Text></Group>
 <Group justify="space-between"><Text c="dimmed" size="sm">Khu vực</Text><Text size="sm">{country?regionLabel(country):"Chưa chọn"}</Text></Group>
 <Text c="dimmed" size="xs">Không tạo hóa đơn, không thu tiền hoặc xác nhận thanh toán. Trạng thái do bạn nhập.</Text>
 </Stack></Paper>;
}
