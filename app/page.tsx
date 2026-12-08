"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, ChartNoAxesCombined, Wallet, CircleDollarSign, Menu, X, Check, Sparkles, ChevronDown } from "lucide-react";
import { useState } from "react";

const plans = [
  { name: "Starter", amount: "$100", detail: "For a thoughtful first step", features: ["Simple account overview", "Portfolio activity tracking", "Email support"] },
  { name: "Growth", amount: "$500", detail: "For a longer-term outlook", features: ["Everything in Starter", "Expanded portfolio insights", "Priority support"], featured: true },
  { name: "Wealth", amount: "$2,500", detail: "For a more considered strategy", features: ["Everything in Growth", "Personal account assistance", "Enhanced reporting"] }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-[#e8ece7] bg-[#fbfcf9]/95 backdrop-blur">
        <div className="container flex h-[76px] items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#123f32] text-[#d7bd89] serif text-xl">H</span>
            <span className="leading-tight"><span className="block text-[15px] font-bold tracking-[.13em] text-[#163b30]">HILAL</span><span className="block text-[9px] font-semibold tracking-[.27em] text-[#9a8358]">INVEST</span></span>
          </Link>
          <nav className="hidden items-center gap-9 md:flex">
            <a className="nav-link" href="#approach">Our approach</a>
            <a className="nav-link" href="#plans">Plans</a>
            <a className="nav-link" href="#why-hilal">Why Hilal</a>
            <a className="nav-link" href="#faq">FAQs</a>
          </nav>
          <div className="hidden items-center gap-5 md:flex">
            <Link href="/auth/sign-in" className="nav-link">Sign in</Link>
            <Link href="/auth/sign-up" className="btn-primary !px-5 !py-3">Get started <ArrowUpRight size={15}/></Link>
          </div>
          <button aria-label="Toggle menu" className="rounded border border-[#e1e7e0] p-2 text-[#173e32] md:hidden" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
        {menuOpen && <div className="border-t border-[#e8ece7] bg-white px-6 py-5 md:hidden"><div className="flex flex-col gap-5"><a onClick={() => setMenuOpen(false)} className="nav-link" href="#approach">Our approach</a><a onClick={() => setMenuOpen(false)} className="nav-link" href="#plans">Plans</a><a onClick={() => setMenuOpen(false)} className="nav-link" href="#why-hilal">Why Hilal</a><Link href="/auth/sign-in" className="nav-link">Sign in</Link><Link href="/auth/sign-up" className="btn-primary">Get started <ArrowRight size={15}/></Link></div></div>}
      </header>

      <section className="relative overflow-hidden bg-[#0d3027] text-white">
        <div className="grid-lines absolute inset-0 opacity-60"/>
        <div className="absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full border border-[#c6a56a]/20"/>
        <div className="absolute -right-16 -top-24 h-[460px] w-[460px] rounded-full border border-[#c6a56a]/20"/>
        <div className="container relative grid min-h-[640px] items-center gap-12 py-20 lg:grid-cols-[1.1fr_.9fr]">
          <div className="max-w-[650px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c6a56a]/30 bg-white/[.04] px-4 py-2"><Sparkles size={13} className="text-[#d5b77d]"/><span className="text-[10px] font-semibold tracking-[.17em] text-[#e0c895]">A MORE CONSIDERED WAY TO INVEST</span></div>
            <h1 className="serif max-w-[650px] text-[54px] leading-[1.04] tracking-[-.045em] sm:text-[68px] lg:text-[76px]">Build your future with <span className="italic text-[#d4b77e]">intention.</span></h1>
            <p className="mt-7 max-w-[510px] text-[15px] leading-7 text-[#c2d0c9]">A clearer view of your financial journey starts here. Explore a more thoughtful way to plan, track and grow your investment ambitions.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/auth/sign-up" className="btn-primary !border-[#d0b27a] !bg-[#d0b27a] !px-6 !py-4 !text-[#142d24] hover:!bg-[#ddc797]">Start your journey <ArrowUpRight size={16}/></Link><a href="#approach" className="inline-flex items-center gap-2 rounded border border-white/25 px-6 py-4 text-[13px] font-semibold text-white transition hover:bg-white/10">Explore our approach <ArrowRight size={15}/></a></div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] text-[#b4c5bc]"><span className="flex items-center gap-2"><ShieldCheck size={15} className="text-[#d1b77f}"/> Clarity at every step</span><span className="flex items-center gap-2"><Check size={15} className="text-[#d1b77f}"/> Transparent information</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -inset-5 rounded-full bg-[#c6a56a]/10 blur-3xl"/>
            <div className="relative rounded-xl border border-white/15 bg-[#174437]/75 p-6 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-[10px] uppercase tracking-[.2em] text-[#aebfb5]">Your financial outlook</p><p className="mt-1 text-sm font-semibold">Portfolio overview</p></div><span className="rounded-full border border-[#c6a56a]/40 px-3 py-1 text-[9px] tracking-wider text-[#dec58f]">ILLUSTRATIVE</span></div>
              <div className="py-7"><p className="text-xs text-[#b4c5bc]">Example portfolio value</p><div className="mt-2 flex items-end gap-3"><span className="serif text-5xl">$24,850</span><span className="mb-2 text-xs text-[#d7bd89]">+8.4% example</span></div></div>
              <div className="flex h-[145px] items-end gap-2 border-b border-white/10 pb-3">{[32,44,39,56,48,63,58,75,68,83,76,96,87,100,91,112,103,124,116,132,120,142].map((h,i)=><div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-[#b4935d]/50 to-[#e0c894]" style={{height: h}}/>)}</div>
              <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded bg-white/[.06] p-4"><p className="text-[10px] text-[#b4c5bc]">Illustrative allocation</p><p className="mt-1 text-lg font-semibold">Balanced</p></div><div className="rounded bg-white/[.06] p-4"><p className="text-[10px] text-[#b4c5bc]">Planning horizon</p><p className="mt-1 text-lg font-semibold">Long term</p></div></div>
              <p className="mt-4 text-[9px] leading-4 text-[#9eb2a7]">Illustrative figures for design demonstration only. Not actual account data, returns or a promise of performance.</p>
            </div>
            <div className="absolute -bottom-7 -left-8 hidden rounded-lg border border-[#e5d5b2]/30 bg-[#f8f6ef] p-4 text-[#173b30] shadow-xl sm:block"><div className="flex items-center gap-3"><span className="rounded-full bg-[#e8eee7] p-2"><ShieldCheck size={19}/></span><span><span className="block text-xs font-bold">A thoughtful approach</span><span className="mt-1 block text-[10px] text-[#748078]">Built around informed decisions</span></span></div></div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c6a56a]/60 to-transparent"/>
      </section>

      <section className="border-b border-[#e8ece7] bg-white">
        <div className="container grid grid-cols-2 gap-6 py-7 md:grid-cols-4">
          {[["01","A clear starting point"],["02","Understand your options"],["03","Track your progress"],["04","Plan with perspective"]].map(([n,t])=><div key={n} className="flex items-center gap-3"><span className="serif text-2xl text-[#c0a16a]">{n}</span><span className="text-[11px] font-semibold text-[#526159]">{t}</span></div>)}
        </div>
      </section>

      <section id="approach" className="container py-24">
        <div className="mx-auto max-w-[650px] text-center"><p className="eyebrow">The Hilal approach</p><h2 className="serif mt-4 text-4xl leading-tight text-[#173b30] sm:text-5xl">Make every financial decision more <span className="italic text-[#b2945e]">considered.</span></h2><p className="mt-5 text-sm leading-7 text-[#748078]">Good planning begins with understanding. Our experience is designed to make the journey easier to navigate, from your first steps to your long-term ambitions.</p></div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[{icon:ChartNoAxesCombined,n:"01",title:"See the bigger picture",body:"Bring your goals and portfolio information into one clear view, so you can understand where you stand."},{icon:ShieldCheck,n:"02",title:"Choose with confidence",body:"Explore straightforward information and make decisions at a pace that feels right for you."},{icon:Wallet,n:"03",title:"Stay close to your goals",body:"Follow your activity and keep your financial priorities in view as your plans evolve."}].map(({icon:Icon,n,title,body})=><article key={n} className="card group p-8 transition hover:-translate-y-1 hover:shadow-lg"><div className="flex items-center justify-between"><span className="serif text-3xl text-[#c6a56a]">{n}</span><span className="rounded-md bg-[#edf2ed] p-3 text-[#174536]"><Icon size={21}/></span></div><h3 className="serif mt-8 text-2xl text-[#173b30]">{title}</h3><p className="mt-3 text-[13px] leading-6 text-[#758179]">{body}</p></article>)}
        </div>
      </section>

      <section id="why-hilal" className="bg-[#edf2ed] py-20">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div><p className="eyebrow">Why Hilal Invest</p><h2 className="serif mt-4 max-w-[510px] text-4xl leading-tight text-[#173b30] sm:text-5xl">A platform built around <span className="italic text-[#b2945e]">clarity.</span></h2><p className="mt-5 max-w-[490px] text-sm leading-7 text-[#6e7d74]">Your financial future deserves careful thought, accessible information and a secure experience. We believe the tools you use should help you see the details without losing sight of the bigger picture.</p><Link href="/auth/sign-up" className="btn-primary mt-8">Create your account <ArrowRight size={16}/></Link></div>
          <div className="grid grid-cols-2 gap-4">{[{icon:ShieldCheck,title:"Security-minded",text:"Designed with account safety in mind."},{icon:CircleDollarSign,title:"Clear information",text:"Straightforward account details."},{icon:ChartNoAxesCombined,title:"Useful insights",text:"A considered view of your activity."},{icon:Sparkles,title:"Simple experience",text:"A clean, focused interface."}].map(({icon:Icon,title,text})=><div key={title} className="rounded-lg border border-[#dce5dc] bg-white p-6"><Icon className="text-[#b2945e]" size={22}/><h3 className="mt-5 text-sm font-bold text-[#173b30]">{title}</h3><p className="mt-2 text-xs leading-5 text-[#7a877f]">{text}</p></div>)}</div>
        </div>
      </section>

      <section id="plans" className="container py-24">
        <div className="text-center"><p className="eyebrow">Explore your options</p><h2 className="serif mt-4 text-4xl text-[#173b30] sm:text-5xl">A starting point for every ambition.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#758179]">Review the example tiers below. Any figures shown are illustrative and do not represent a deposit requirement or investment offer.</p></div>
        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">{plans.map((p)=><div key={p.name} className={`relative rounded-lg border p-8 ${p.featured ? "border-[#b99a62] bg-[#123f32] text-white shadow-xl" : "border-[#e5eae4] bg-white text-[#173b30]"}`}>{p.featured&&<span className="absolute -top-3 left-8 rounded-full bg-[#d2b77f] px-4 py-1 text-[9px] font-bold uppercase tracking-widest text-[#173b30]">Highlighted example</span>}<p className={`text-xs font-semibold uppercase tracking-[.18em] ${p.featured?"text-[#d6bd8b]":"text-[#9a8358]"}`}>{p.name}</p><p className="serif mt-4 text-4xl">{p.amount}<span className={`ml-1 text-xs font-sans ${p.featured?"text-[#c3d0c8]":"text-[#849087]"}`}>example</span></p><p className={`mt-2 text-xs ${p.featured?"text-[#c3d0c8]":"text-[#849087]"}`}>{p.detail}</p><div className={`my-7 h-px ${p.featured?"bg-white/15":"bg-[#e8ece7]"}`}/><ul className="space-y-4">{p.features.map(f=><li key={f} className="flex items-start gap-3 text-xs"><Check size={15} className={p.featured?"text-[#d6bd8b]":"text-[#9a8358]"}/>{f}</li>)}</ul><Link href="/auth/sign-up" className={`mt-8 flex w-full items-center justify-center gap-2 rounded border px-4 py-3 text-xs font-bold transition ${p.featured?"border-[#d2b77f] bg-[#d2b77f] text-[#173b30] hover:bg-[#e0c995]":"border-[#d6ded6] text-[#173b30] hover:border-[#173b30]"}`}>Explore this option <ArrowRight size={14}/></Link></div>)}</div>
        <p className="mt-7 text-center text-[10px] leading-5 text-[#89948d]">These are illustrative interface examples only. No investment product, return, profit, guarantee or regulated financial service is being offered through this demonstration.</p>
      </section>

      <section id="faq" className="border-y border-[#e6ebe5] bg-white py-20">
        <div className="container grid gap-12 md:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">A few useful details</p><h2 className="serif mt-4 text-4xl text-[#173b30]">Questions, <span className="italic text-[#b2945e]">answered.</span></h2><p className="mt-4 text-sm leading-6 text-[#78847c]">A little more clarity before you take your next step.</p></div><div className="divide-y divide-[#e8ece7]">{[["What is Hilal Invest?","This project is a recreation and product demonstration. Its live financial, custody, payment and regulatory services have not yet been connected or verified."],["Can I make a real investment?","No. The current build is a non-transactional demonstration. Do not send money or share sensitive financial information."],["How do I create an account?","Use the Get started link to open the registration interface. Authentication and account storage still need to be connected before production use."],["Are the figures on this page real?","No. All displayed values, plan amounts and chart data are illustrative placeholders, not actual performance or promises."]].map(([q,a])=><details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-[#173b30]">{q}<ChevronDown size={17} className="shrink-0 text-[#a58a5a] transition group-open:rotate-180"/></summary><p className="mt-4 max-w-2xl text-[13px] leading-6 text-[#758179]">{a}</p></details>)}</div></div>
      </section>

      <section className="bg-[#0d3027] py-20 text-white"><div className="container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="eyebrow">Your next chapter</p><h2 className="serif mt-4 max-w-[600px] text-4xl sm:text-5xl">Start with a clearer view of what comes next.</h2></div><Link href="/auth/sign-up" className="btn-primary !border-[#d0b27a] !bg-[#d0b27a] !px-6 !py-4 !text-[#142d24]">Get started <ArrowUpRight size={16}/></Link></div></section>
      <footer className="bg-[#09251e] py-9 text-[#aabbb1]"><div className="container flex flex-col justify-between gap-5 md:flex-row md:items-center"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center bg-[#174437] serif text-lg text-[#d7bd89]">H</span><span className="text-xs font-bold tracking-[.18em] text-white">HILAL INVEST</span></div><p className="max-w-2xl text-[10px] leading-5">Demonstration project only. Not a bank, broker, investment adviser or offer of financial products. No real transactions are enabled. Verify all providers, licenses and legal requirements before any production launch.</p><span className="text-[10px]">© {new Date().getFullYear()} Hilal Invest</span></div></footer>
    </main>
  );
}
