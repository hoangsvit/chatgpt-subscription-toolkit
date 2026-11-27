export type Plan = "go" | "plus" | "pro_lite" | "pro" | "pro_max" | "team";
export type Family = "plus" | "go" | "pro" | "team";
export const FAMILIES: {id:Family;label:string;hint:string}[] = [
  {id:"plus",label:"Plus",hint:"Gói cá nhân"},
  {id:"go",label:"Go",hint:"Gói cá nhân"},
  {id:"pro",label:"Pro",hint:"Gói cá nhân nâng cao"},
  {id:"team",label:"Business",hint:"Không gian làm việc"},
];
export const SEAT_PRESETS = [2,3,5,6,8,10];
export const REGIONS = ["US","PH","CL","EG","JP","GB","TR","BR","MX","IN","ID","VN","TH","MY","SG","KR","AU","CA","DE","NL","PL","AR","SA","AE","ZA"].map(code=>({code,label:new Intl.DisplayNames(["vi"],{type:"region"}).of(code) ?? code}));
export function planLabel(value:string):string {
  const tiers:Record<string,string> = {pro_lite:"Pro Standard",pro:"Pro",pro_max:"Pro Max"};
  return tiers[value] ?? FAMILIES.find(item=>item.id===value)?.label ?? value;
}
export function regionLabel(code:string):string {
  const region=REGIONS.find(item=>item.code===code);
  return region ? region.label+" ("+region.code+")" : code;
}
