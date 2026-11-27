import { Badge, Button, Group, Select, Table, Text } from "@mantine/core";
import { FAILED_STATUSES, SUCCESS_STATUSES, type HistoryRecord } from "../api/history";
import { planLabel, regionLabel } from "../plans";
export function HistoryTable({items,onChanged}:{items:HistoryRecord[];onChanged:()=>void}) {
 async function update(id:string,status:string|null){if(!status)return;try { const response=await fetch("/api/history/"+encodeURIComponent(id),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});if(!response.ok){window.alert("Không thể cập nhật.");return;}onChanged(); } catch { window.alert("Lỗi kết nối khi cập nhật."); }}
 async function remove(id:string){if(!window.confirm("Xóa bản ghi này?"))return;try { const response=await fetch("/api/history/"+encodeURIComponent(id),{method:"DELETE"});if(!response.ok){window.alert("Không thể xóa.");return;}onChanged(); } catch { window.alert("Lỗi kết nối khi xóa."); }}
 if(!items.length)return <Text c="dimmed" ta="center" py="xl">Chưa có lịch sử đăng ký.</Text>;
 return <Table.ScrollContainer minWidth={520}><Table verticalSpacing="sm" highlightOnHover><Table.Thead><Table.Tr><Table.Th>Trạng thái</Table.Th><Table.Th>Gói</Table.Th><Table.Th>Khu vực</Table.Th><Table.Th>Thời gian</Table.Th><Table.Th>Thao tác</Table.Th></Table.Tr></Table.Thead><Table.Tbody>
 {items.map(item=>{
 const success=SUCCESS_STATUSES.includes(item.status),failed=FAILED_STATUSES.includes(item.status);
 return <Table.Tr key={item.id}><Table.Td><Badge color={success?"green":failed?"red":"yellow"} variant="light">{success?"Đã xác nhận thủ công":failed?"Thất bại":"Đang theo dõi"}</Badge></Table.Td><Table.Td>{planLabel(item.plan)}</Table.Td><Table.Td>{regionLabel(item.country)}</Table.Td><Table.Td>{new Date(item.at).toLocaleString("vi-VN")}</Table.Td><Table.Td><Group wrap="nowrap"><Select aria-label="Trạng thái tự khai báo" size="xs" w={165} value={item.status} data={[{value:"created",label:"Đang theo dõi"},{value:"active",label:"Đã xác nhận thủ công"},{value:"failed",label:"Thất bại"}]} onChange={value=>void update(item.id,value)}/><Button size="xs" color="red" variant="subtle" onClick={()=>void remove(item.id)}>Xóa</Button></Group></Table.Td></Table.Tr>;
 })}</Table.Tbody></Table></Table.ScrollContainer>;
}
