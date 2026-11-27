import { Alert, Group, Stack, Text } from "@mantine/core";
import { IconAlertTriangle, IconCheck, IconX } from "@tabler/icons-react";
import type { ReactNode } from "react";
export type OutcomeTone = "success" | "error" | "warning" | "pending";
export interface OutcomeDetail { label: string; value: ReactNode }
export function OutcomeCard({tone,title,subtitle,details=[],actions,children}:{
 tone:OutcomeTone;title:string;subtitle?:ReactNode;details?:OutcomeDetail[];actions?:ReactNode;children?:ReactNode;
}) {
 const icon=tone==="success"?<IconCheck/>:tone==="error"?<IconX/>:<IconAlertTriangle/>;
 const color=tone==="success"?"green":tone==="error"?"red":tone==="warning"?"yellow":"blue";
 return <Alert role="status" title={title} color={color} icon={icon}><Stack gap="xs">
 {subtitle}<dl>{details.filter(d=>d.value!==undefined&&d.value!==null&&d.value!=="").map(d=><Group key={d.label} justify="space-between"><Text component="dt">{d.label}</Text><Text component="dd">{d.value}</Text></Group>)}</dl>
 {children}{actions&&<Group>{actions}</Group>}</Stack></Alert>;
}
