import { Badge, Divider, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { planLabel, regionLabel } from "../plans";
export const STATUS_LABELS:Record<string,string>={created:"Tracking",active:"Manually confirmed",failed:"Failed"};
export function OrderSummary({plan,country,status}:{plan:string|null;country:string|null;status:string|null}){
 return <Paper withBorder p="md" radius="md"><Stack gap="xs">
 <Group justify="space-between"><Title order={5}>Subscription summary</Title><Badge variant="light" color={status==="active"?"green":status==="failed"?"red":"yellow"}>{STATUS_LABELS[status??""]??"Not selected"}</Badge></Group>
 <Divider/>
 <Group justify="space-between"><Text c="dimmed" size="sm">Plan</Text><Text size="sm">{plan?planLabel(plan):"Not selected"}</Text></Group>
 <Group justify="space-between"><Text c="dimmed" size="sm">Region</Text><Text size="sm">{country?regionLabel(country):"Not selected"}</Text></Group>
 <Text c="dimmed" size="xs">This tool does not issue invoices, collect money or verify payments. Status is self-reported.</Text>
 </Stack></Paper>;
}
