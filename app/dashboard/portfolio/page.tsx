import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, Info } from "lucide-react";

const positions = [
  {name:"Long-term growth",category:"Illustrative allocation",weight:"42%",value:"$10,437.00"},
  {name:"Balanced assets",category:"Illustrative allocation",weight:"30%",value:"$7,455.00"},
  {name:"Cash allocation",category:"Illustrative allocation",weight:"18%",value:"$4,473.00"},
  {name:"Other",category:"Illustrative allocation",weight:"10%",value:"$2,485.00"}
];

export default function PortfolioPage() {
  return <div className="space-y-8">
    <div><Link href="/dashboard" className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#7d8a80] hover:text-[#174536]"><ArrowLeft size={14}/> Dashboard</Link><p className="eyebrow mt-6">Portfolio</p><h1 className="serif mt-2 text-4xl">Your portfolio.</h1><p className="mt-2 text-xs text-[#7c887f]">A sample breakdown to demonstrate portfolio reporting.</p></div>
    <div className="rounded-lg border border-[#d9e3d9] bg-[#eaf1e9] p-5"><div className="flex gap-3"><Info size={17} className="mt-0.5 shrink-0 text-[#617b67]"/><p className="text-xs leading-5 text-[#61766a]">All figures on this page are fictional placeholders. No real assets, holdings, prices or returns are connected to this project.</p></div></div>
    <div className="grid gap-4 md:grid-cols-3"><div className="card p-6"><p className="text-[10px] text-[#849087]">Sample portfolio value</p><p className="serif mt-3 text-3xl">$24,850.00</p></div><div className="card p-6"><p className="text-[10px] text-[#849087]">Example allocation groups</p><p className="serif mt-3 text-3xl">04</p></div><div className="card p-6"><p className="text-[10px] text-[#849087]">Data status</p><p className="serif mt-3 text-3xl">Preview</p></div></div>
    <section className="card overflow-hidden"><div className="flex flex-col justify-between gap-3 border-b border-[#edf0eb] p-6 sm:flex-row sm:items-center"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#a58a5a]">Allocation details</p><h2 className="serif mt-2 text-2xl">Illustrative positions</h2></div><button className="btn-outline !py-2.5" type="button"><Download size={14}/> Export preview</button></div><div className="overflow-x-auto"><table className="w-full min-w-[580px] text-left"><thead className="bg-[#fafbf9] text-[9px] uppercase tracking-[.13em] text-[#929d94]"><tr><th className="px-6 py-4">Category</th><th className="px-6 py-4">Type</th><th className="px-6 py-4">Weight</th><th className="px-6 py-4 text-right">Example value</th></tr></thead><tbody className="divide-y divide-[#edf0eb]">{positions.map(p=><tr key={p.name} className="text-xs"><td className="px-6 py-5 font-bold">{p.name}</td><td className="px-6 py-5 text-[#839087]">{p.category}</td><td className="px-6 py-5">{p.weight}</td><td className="px-6 py-5 text-right font-semibold">{p.value}</td></tr>)}</tbody></table></div></section>
  </div>;
}
