import { Badge, Table, Text } from "@mantine/core";
import { FAILED_STATUSES, SUCCESS_STATUSES, type HistoryRecord } from "../api/history";
import { planLabel, regionLabel } from "../plans";
export function HistoryTable({items}:{items:HistoryRecord[]}) {
 if(!items.length)return <Text c="dimmed" ta="center" py="xl">Chưa có lịch sử đăng ký.</Text>;
 return <Table.ScrollContainer minWidth={520}><Table verticalSpacing="sm" highlightOnHover><Table.Thead><Table.Tr><Table.Th>Trạng thái</Table.Th><Table.Th>Gói</Table.Th><Table.Th>Khu vực</Table.Th><Table.Th>Thời gian</Table.Th></Table.Tr></Table.Thead><Table.Tbody>
 {items.map(item=>{
 const success=SUCCESS_STATUSES.includes(item.status),failed=FAILED_STATUSES.includes(item.status);
 return <Table.Tr key={item.id}><Table.Td><Badge color={success?"green":failed?"red":"yellow"} variant="light">{success?"Đã xác nhận thủ công":failed?"Thất bại":"Đang theo dõi"}</Badge></Table.Td><Table.Td>{planLabel(item.plan)}</Table.Td><Table.Td>{regionLabel(item.country)}</Table.Td><Table.Td>{new Date(item.at).toLocaleString("vi-VN")}</Table.Td></Table.Tr>;
 })}</Table.Tbody></Table></Table.ScrollContainer>;
}
