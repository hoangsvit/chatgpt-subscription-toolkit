import { Alert, AppShell, Button, Container, Group, NavLink, Paper, Select, Stack, Text, Title, useMantineColorScheme } from "@mantine/core";
import { useEffect, useState } from "react";
import { subscribeHistory } from "./api/events";
import { OrderSteps } from "./components/OrderSteps";
import { CheckoutLinkCard } from "./components/CheckoutLinkCard";
import { Overview } from "./components/Overview";
import { HistoryTable } from "./components/HistoryTable";
import { fetchHistory, historyToCsv, recordOrder, type HistoryRecord } from "./api/history";
import { PlanPicker } from "./components/PlanPicker";
import { OrderSummary } from "./components/OrderSummary";
export function App(){
 const [page,setPage]=useState("overview");
 const [history,setHistory]=useState<HistoryRecord[]>([]);
 const [plan,setPlan]=useState<string|null>("plus");
 const [country,setCountry]=useState<string|null>("VN");
 const [status,setStatus]=useState<string|null>("created");
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
 const [filter,setFilter]=useState<string|null>("all");
 const visibleHistory=history.filter(item=>!filter||filter==="all"||item.status===filter);
 const {toggleColorScheme}=useMantineColorScheme();
 const reload=async()=>{try{setHistory(await fetchHistory());setError("");}catch(e){setError(e instanceof Error?e.message:"Lỗi kết nối.");}};
 useEffect(()=>{void reload();return subscribeHistory(setHistory);},[]);
 async function save(){if(!plan||!country||!status)return;setBusy(true);try{await recordOrder({plan,country,status});await reload();setPage("history");}catch(e){setError(e instanceof Error?e.message:"Không thể lưu.");}finally{setBusy(false);}}
 function download(){const url=URL.createObjectURL(new Blob(["\ufeff"+historyToCsv(visibleHistory)],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="lich-su.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <AppShell header={{height:60}} navbar={{width:220,breakpoint:"sm",collapsed:{mobile:true}}} padding="md">
 <AppShell.Header><Group h="100%" px="md" justify="space-between"><Group><span className="app-brand-mark">TG</span><Title order={4}>Công cụ đăng ký ChatGPT</Title></Group><Button variant="default" onClick={()=>toggleColorScheme()}>Đổi giao diện</Button></Group></AppShell.Header>
 <AppShell.Navbar p="md"><Stack gap={4}>{[["overview","Tổng quan"],["new","Ghi nhận đăng ký"],["history","Lịch sử đăng ký"]].map(([id,label])=><NavLink key={id} label={label} active={page===id} onClick={()=>setPage(id)}/>)}</Stack></AppShell.Navbar>
 <AppShell.Main><Container size="lg" className="studio-container"><Stack>
 <Group hiddenFrom="sm">{[["overview","Tổng quan"],["new","Ghi nhận"],["history","Lịch sử"]].map(([id,label])=><Button key={id} variant={page===id?"filled":"default"} onClick={()=>setPage(id)}>{label}</Button>)}</Group>
 {error&&<Alert color="red">{error}</Alert>}
 {page==="overview"&&<Overview history={history}/>}
 {page==="new"&&<Paper withBorder p="lg"><Stack><Title order={3}>Ghi nhận đăng ký</Title><OrderSteps active={status==="created"?0:2}/><CheckoutLinkCard/><Text c="dimmed">Chọn gói và lưu trạng thái thủ công. Thanh toán và xác minh chỉ thực hiện trên ChatGPT chính thức.</Text><PlanPicker plan={plan} country={country} onPlan={setPlan} onCountry={setCountry}/><Select label="Trạng thái tự khai báo" data={[{value:"created",label:"Đang theo dõi"},{value:"active",label:"Đã xác nhận thủ công"},{value:"failed",label:"Thất bại"}]} value={status} onChange={setStatus}/><OrderSummary plan={plan} country={country} status={status}/><Group><Button loading={busy} disabled={!plan||!country||!status} onClick={()=>void save()}>Lưu bản ghi</Button></Group></Stack></Paper>}
 {page==="history"&&<Paper withBorder p="md"><Group justify="space-between" mb="md"><Title order={4}>Lịch sử đăng ký</Title><Group><Select aria-label="Lọc trạng thái" value={filter} onChange={setFilter} data={[{value:"all",label:"Tất cả"},{value:"created",label:"Đang theo dõi"},{value:"active",label:"Đã xác nhận thủ công"},{value:"failed",label:"Thất bại"}]} allowDeselect={false}/><Button onClick={download}>Xuất CSV</Button></Group></Group><HistoryTable items={visibleHistory} onChanged={reload}/></Paper>}
 </Stack></Container></AppShell.Main></AppShell>;
}
