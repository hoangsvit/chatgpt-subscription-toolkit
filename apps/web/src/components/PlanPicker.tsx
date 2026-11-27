import { Select, Stack, Text } from "@mantine/core";
import { REGIONS } from "../plans";

const plans = [
 {value:"go",label:"ChatGPT Go"},
 {value:"plus",label:"ChatGPT Plus"},
 {value:"pro",label:"ChatGPT Pro"},
 {value:"team",label:"ChatGPT Business"},
];
export function PlanPicker({plan,country,onPlan,onCountry}:{plan:string|null;country:string|null;onPlan:(value:string|null)=>void;onCountry:(value:string|null)=>void}){
 return <Stack gap="xs">
  <Select label="Gói đăng ký" data={plans} value={plan} onChange={onPlan} allowDeselect={false}/>
  <Select label="Khu vực thực tế" searchable data={REGIONS.map(x=>({value:x.code,label:x.label}))} value={country} onChange={onCountry} allowDeselect={false}/>
  <Text size="xs" c="dimmed">Danh sách chỉ dùng để phân loại bản ghi. Kiểm tra gói, giá và điều kiện thực tế trong tài khoản ChatGPT.</Text>
 </Stack>;
}
