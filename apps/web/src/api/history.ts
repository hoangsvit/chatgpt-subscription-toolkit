import { planLabel, regionLabel } from "../plans";
import { STATUS_LABELS } from "../components/OrderSummary";
export interface HistoryRecord {
  id:string; plan:string; country:string; status:string; at:number;
  amount?:string|null; currency?:string|null; error?:string|null; email?:string|null;
}
export const SUCCESS_STATUSES=["delivered","active"];
export const FAILED_STATUSES=["failed","rejected"];
export async function fetchHistory():Promise<HistoryRecord[]> {
  const response=await fetch("/api/history");
  if (!response.ok) throw new Error("Unable to load history.");
  return (await response.json()).items;
}
export async function recordOrder(record:Omit<HistoryRecord,"id"|"at">):Promise<void> {
  const response=await fetch("/api/history",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(record)});
  if(!response.ok) throw new Error("Unable to save the record.");
}
const csvCell=(value:unknown)=> {
  let text=String(value??"");
  if(/^[=+@\-\t\r\n]/.test(text)) text="'"+text;
  return '"'+text.replace(/"/g,'""')+'"';
};
export function historyToCsv(items:HistoryRecord[]):string {
  return [["Plan","Region","Status","Date and time"],...items.map(item=>[planLabel(item.plan),regionLabel(item.country),STATUS_LABELS[item.status]??item.status,new Date(item.at).toLocaleString("en-US")])].map(row=>row.map(csvCell).join(",")).join("\r\n");
}
