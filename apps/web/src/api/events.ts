import type { HistoryRecord } from "./history";
// SSE reads local history only; it does not call payment services.
export function subscribeHistory(onUpdate:(items:HistoryRecord[])=>void):()=>void {
 const source=new EventSource("/api/events/history");
 source.onmessage=(event)=>{
   try { const data:unknown=JSON.parse(event.data); if(Array.isArray(data)) onUpdate(data as HistoryRecord[]); } catch { /* Ignore invalid events. */ }
 };
 return ()=>source.close();
}
