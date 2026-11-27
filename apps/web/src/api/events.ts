import type { HistoryRecord } from "./history";
// SSE chỉ đọc lịch sử cục bộ; không gọi dịch vụ thanh toán.
export function subscribeHistory(onUpdate:(items:HistoryRecord[])=>void):()=>void {
 const source=new EventSource("/api/events/history");
 source.onmessage=(event)=>{
   try { const data:unknown=JSON.parse(event.data); if(Array.isArray(data)) onUpdate(data as HistoryRecord[]); } catch { /* Bỏ qua sự kiện không hợp lệ. */ }
 };
 return ()=>source.close();
}
