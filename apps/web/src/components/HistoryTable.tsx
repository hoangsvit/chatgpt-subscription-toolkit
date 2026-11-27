import { Badge, Button, Group, Select, Table, Text } from "@mantine/core";
import { FAILED_STATUSES, SUCCESS_STATUSES, type HistoryRecord } from "../api/history";
import { planLabel, regionLabel } from "../plans";
export function HistoryTable({items,onChanged}:{items:HistoryRecord[];onChanged:()=>void}) {
 async function update(id:string,status:string|null){if(!status)return;try { const response=await fetch("/api/history/"+encodeURIComponent(id),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});if(!response.ok){window.alert("Unable to update.");return;}onChanged(); } catch { window.alert("Connection error while updating."); }}
 async function remove(id:string){if(!window.confirm("Delete this record?"))return;try { const response=await fetch("/api/history/"+encodeURIComponent(id),{method:"DELETE"});if(!response.ok){window.alert("Unable to delete.");return;}onChanged(); } catch { window.alert("Connection error while deleting."); }}
 if(!items.length)return <Text c="dimmed" ta="center" py="xl">No subscription history yet.</Text>;
 return <Table.ScrollContainer minWidth={520}><Table verticalSpacing="sm" highlightOnHover><Table.Thead><Table.Tr><Table.Th>Status</Table.Th><Table.Th>Plan</Table.Th><Table.Th>Region</Table.Th><Table.Th>Date and time</Table.Th><Table.Th>Actions</Table.Th></Table.Tr></Table.Thead><Table.Tbody>
 {items.map(item=>{
 const success=SUCCESS_STATUSES.includes(item.status),failed=FAILED_STATUSES.includes(item.status);
 return <Table.Tr key={item.id}><Table.Td><Badge color={success?"green":failed?"red":"yellow"} variant="light">{success?"Manually confirmed":failed?"Failed":"Tracking"}</Badge></Table.Td><Table.Td>{planLabel(item.plan)}</Table.Td><Table.Td>{regionLabel(item.country)}</Table.Td><Table.Td>{new Date(item.at).toLocaleString("en-US")}</Table.Td><Table.Td><Group wrap="nowrap"><Select aria-label="Self-reported status" size="xs" w={165} value={item.status} data={[{value:"created",label:"Tracking"},{value:"active",label:"Manually confirmed"},{value:"failed",label:"Failed"}]} onChange={value=>void update(item.id,value)}/><Button size="xs" color="red" variant="subtle" onClick={()=>void remove(item.id)}>Delete</Button></Group></Table.Td></Table.Tr>;
 })}</Table.Tbody></Table></Table.ScrollContainer>;
}
