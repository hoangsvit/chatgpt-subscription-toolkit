import { Badge, Card, Group, Paper, Stack, Text, Title, useMantineColorScheme } from "@mantine/core";
import { useMemo } from "react";
import { FAILED_STATUSES, SUCCESS_STATUSES, type HistoryRecord } from "../api/history";
function dayKey(ts:number):string {
  const d=new Date(ts);
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].join("-");
}
function TrendChart({history}:{history:HistoryRecord[]}) {
  const {colorScheme}=useMantineColorScheme();
  const line=colorScheme==="dark"?"#e3b23c":"#1f6ae6";
  const grid=colorScheme==="dark"?"#333":"#e6ecf5";
  const days=useMemo(()=>{
    const out:{label:string;key:string;count:number}[]=[];
    const now=new Date();
    for(let i=13;i>=0;i--){
      const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);
      out.push({label:(d.getDate())+"/"+(d.getMonth()+1),key:dayKey(d.getTime()),count:0});
    }
    const index=new Map(out.map((item,i)=>[item.key,i]));
    for(const item of history){const i=index.get(dayKey(item.at));if(i!==undefined)out[i].count+=1;}
    return out;
  },[history]);
  const W=720,H=180,padX=28,padY=20;
  const max=Math.max(1,...days.map(d=>d.count));
  const x=(i:number)=>padX+i*(W-padX*2)/(days.length-1);
  const y=(v:number)=>H-padY-v/max*(H-padY*2);
  return <Paper withBorder radius="md" p="md"><Group justify="space-between" mb="xs"><Text size="sm">Bản ghi trong 14 ngày</Text><Badge variant="light">Cao nhất: {Math.max(...days.map(d=>d.count))}</Badge></Group>
    <svg viewBox="0 0 720 180" style={{width:"100%",height:"auto"}} role="img" aria-label="Biểu đồ bản ghi 14 ngày">
    {[0,0.5,1].map(r=><line key={r} x1={padX} x2={W-padX} y1={padY+r*(H-padY*2)} y2={padY+r*(H-padY*2)} stroke={grid}/>)}
    <polyline fill="none" stroke={line} strokeWidth={2} points={days.map((d,i)=>x(i)+","+y(d.count)).join(" ")}/>
    {days.map((d,i)=><g key={d.key}><circle cx={x(i)} cy={y(d.count)} r={2.5} fill={line}/>{(i%2===0||i===days.length-1)&&<text x={x(i)} y={H-4} fontSize={10} fill="#99a" textAnchor="middle">{d.label}</text>}</g>)}
    </svg></Paper>;
}
function Stat({label,value,color}:{label:string;value:number;color?:string}) {
  return <Card withBorder padding="md" radius="md"><Text size="xs" c="dimmed">{label}</Text><Text fz={28} fw={700} lh={1.1} mt={6} c={color}>{value}</Text></Card>;
}
export function Overview({history}:{history:HistoryRecord[]}) {
  return <Stack gap="md"><Title order={4}>Thống kê</Title><div className="stat-grid">
    <Stat label="Hôm nay" value={history.filter(item=>dayKey(item.at)===dayKey(Date.now())).length}/>
    <Stat label="Tổng bản ghi" value={history.length}/>
    <Stat label="Đã xác nhận thủ công" value={history.filter(item=>SUCCESS_STATUSES.includes(item.status)).length} color="teal"/>
    <Stat label="Thất bại" value={history.filter(item=>FAILED_STATUSES.includes(item.status)).length} color="red"/>
  </div><TrendChart history={history}/><Paper withBorder p="md"><Text>Trạng thái do người dùng nhập, không phải xác nhận từ OpenAI.</Text></Paper></Stack>;
}
