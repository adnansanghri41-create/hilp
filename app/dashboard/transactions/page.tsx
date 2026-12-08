import Link from "next/link";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, CalendarDays, Filter, Search } from "lucide-react";

const rows = [
  {id:"ACT-1004",name:"Profile information updated",date:"Sample date 04",kind:"Account activity",status:"Completed",amount:"—"},
  {id:"ACT-1003",name:"Portfolio allocation review",date:"Sample date 03",kind:"Account activity",status:"Completed",amount:"—"},
  {id:"ACT-1002",name:"Welcome checklist viewed",date:"Sample date 02",kind:"Onboarding",status:"Completed",amount:"—"},
  {id:"ACT-1001",name:"Account preview created",date:"Sample date 01",kind:"Onboarding",status:"Completed",amount:"—"}
];

export default function TransactionsPage() {
  return <div className="space-y-8">
    <div><Link href="/dashboard" className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#7d8a80] hover:text-[#174536]"><ArrowLeft size={14}/> Dashboard</Link><p className="eyebrow mt-6">Activity history</p><h1 className="serif mt-2 text-4xl">Transactions & activity.</h1><p className="mt-2 text-xs text-[#7c887f]">A record of sample portal activity. No money movement is enabled.</p></div>
    <div className="rounded-lg border border-[#d9e3d9] bg-[#eaf1e9] p-5 text-xs leading-5 text-[#61766a]">This is an activity-history UI preview, not a payment ledger. It contains no real deposits, withdrawals, transfers or investment orders.</div>
    <section className="card overflow-hidden"><div className="flex flex-col gap-4 border-b border-[#edf0eb] p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#a58a5a]">Account activity</p><h2 className="serif mt-2 text-2xl">Recent records</h2></div><div className="flex gap-2"><button className="btn-outline !px-3 !py-2.5" type="button"><CalendarDays size={14}/> Date range</button><button className="btn-outline !px-3 !py-2.5" type="button"><Filter size={14}/> Filter</button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead className="bg-[#fafbf9] text-[9px] uppercase tracking-[.13em] text-[#929d94]"><tr><th className="px-6 py-4">Reference</th><th className="px-6 py-4">Description</th><th className="px-6 py-4">Date</th><th className="px-6 py-4">Status</th><th className="px-6 py-4 text-right">Amount</th></tr></thead><tbody className="divide-y divide-[#edf0eb]">{rows.map(r=><tr key={r.id} className="text-xs"><td className="px-6 py-5 font-semibold text-[#7c897f]">{r.id}</td><td className="px-6 py-5"><p className="font-bold">{r.name}</p><p className="mt-1 text-[10px] text-[#929d94]">{r.kind}</p></td><td className="px-6 py-5 text-[#7c897f]">{r.date}</td><td className="px-6 py-5"><span className="rounded-full bg-[#edf3ed] px-3 py-1 text-[9px] font-bold text-[#52705d]">{r.status}</span></td><td className="px-6 py-5 text-right font-semibold">{r.amount}</td></tr>)}</tbody></table></div><div className="border-t border-[#edf0eb] px-6 py-4 text-[10px] text-[#89958c]">Showing 4 sample records</div></section>
  </div>;
}
