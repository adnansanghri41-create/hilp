import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Activity, ArrowDownToLine, ArrowLeft, Bell, CircleHelp, CreditCard, LayoutDashboard, LogOut, Menu, Settings, ShieldCheck, UserRound, Wallet, ChartNoAxesCombined } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/portfolio", label: "My portfolio", icon: ChartNoAxesCombined },
  { href: "/dashboard/transactions", label: "Transactions", icon: Activity },
  { href: "/dashboard/profile", label: "Profile & settings", icon: UserRound }
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/auth/sign-in");
  }
  return <div className="min-h-screen bg-[#f5f7f3] text-[#173b30]">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] flex-col border-r border-[#e5eae4] bg-white lg:flex">
      <Link href="/" className="flex h-[78px] items-center gap-3 border-b border-[#edf0eb] px-7">
        <span className="flex h-10 w-10 items-center justify-center bg-[#123f32] serif text-xl text-[#d7bd89]">H</span>
        <span><span className="block text-sm font-bold tracking-[.15em]">HILAL</span><span className="block text-[9px] font-semibold tracking-[.27em] text-[#a58a5a]">INVEST</span></span>
      </Link>
      <div className="px-5 pt-8"><p className="px-3 text-[9px] font-bold uppercase tracking-[.2em] text-[#a0aaa2]">Workspace</p>
        <nav className="mt-4 space-y-1">{links.map(({href,label,icon:Icon})=><Link key={href} href={href} className="flex items-center gap-3 rounded-md px-3 py-3 text-xs font-semibold text-[#65756b] transition hover:bg-[#edf3ed] hover:text-[#174536]"><Icon size={17}/>{label}</Link>)}</nav>
      </div>
      <div className="mt-auto border-t border-[#edf0eb] p-5"><div className="rounded-md bg-[#f3f6f1] p-4"><div className="flex items-center gap-2 text-xs font-bold"><ShieldCheck size={16} className="text-[#a58a5a]"/> Account safety</div><p className="mt-2 text-[10px] leading-5 text-[#78857c]">Keep your account details private. This preview does not store real financial data.</p></div><Link href="/" className="mt-5 flex items-center gap-3 px-3 py-2 text-xs font-semibold text-[#758179] hover:text-[#173b30]"><ArrowLeft size={16}/> Back to website</Link></div>
    </aside>
    <div className="lg:pl-[250px]">
      <header className="sticky top-0 z-20 flex h-[78px] items-center justify-between border-b border-[#e5eae4] bg-white/95 px-5 backdrop-blur sm:px-8">
        <div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#a58a5a]">Investor portal</p><p className="mt-1 text-sm font-semibold">Welcome to your workspace</p></div>
        <div className="flex items-center gap-3"><span className="hidden rounded-full border border-[#e5eae4] px-3 py-2 text-[10px] font-semibold text-[#748078] sm:inline-flex">Demo account</span><button aria-label="Notifications" className="rounded-full border border-[#e5eae4] p-2.5 text-[#607167]"><Bell size={16}/></button><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8efe8] text-xs font-bold text-[#174536]">AD</div></div>
      </header>
      <main className="mx-auto max-w-[1440px] p-5 sm:p-8">{children}</main>
      <footer className="px-5 pb-7 text-center text-[9px] leading-5 text-[#929d94] sm:px-8">DEMO ENVIRONMENT · All balances and activity are illustrative. No deposits, withdrawals or investment transactions are available.</footer>
    </div>
  </div>;
}
