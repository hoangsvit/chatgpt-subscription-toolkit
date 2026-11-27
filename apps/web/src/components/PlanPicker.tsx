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
  <Select label="Subscription plan" data={plans} value={plan} onChange={onPlan} allowDeselect={false}/>
  <Select label="Actual region" searchable data={REGIONS.map(x=>({value:x.code,label:x.label}))} value={country} onChange={onCountry} allowDeselect={false}/>
  <Text size="xs" c="dimmed">This list is for record classification only. Check actual plans, pricing and eligibility in your ChatGPT account.</Text>
 </Stack>;
}
