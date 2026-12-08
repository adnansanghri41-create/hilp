import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function RegisterPage() {
  return <main className="flex min-h-screen items-center justify-center bg-[#f5f7f3] px-5 py-12">
    <div className="w-full max-w-[480px]">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#5e7167]"><ArrowLeft size={15}/> Back to home</Link>
      <div className="card p-8 sm:p-10">
        <div className="mb-8 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center bg-[#123f32] serif text-xl text-[#d7bd89]">H</span><span className="text-sm font-bold tracking-[.15em] text-[#173b30]">HILAL INVEST</span></div>
        <p className="eyebrow">Begin your journey</p><h1 className="serif mt-3 text-4xl text-[#173b30]">Create an account.</h1>
        <p className="mt-3 text-xs leading-5 text-[#7b877f]">Registration UI preview. Secure account creation is not connected yet.</p>
        <form className="mt-8 space-y-4" action="#">
          <label className="block text-xs font-semibold text-[#334b40]">Full name<input type="text" placeholder="Your full name" className="mt-2 w-full rounded border border-[#dfe6df] bg-[#fbfcfa] px-4 py-3 text-sm outline-none focus:border-[#537966]" /></label>
          <label className="block text-xs font-semibold text-[#334b40]">Email address<input type="email" placeholder="you@example.com" className="mt-2 w-full rounded border border-[#dfe6df] bg-[#fbfcfa] px-4 py-3 text-sm outline-none focus:border-[#537966]" /></label>
          <label className="block text-xs font-semibold text-[#334b40]">Password<input type="password" placeholder="Create a password" className="mt-2 w-full rounded border border-[#dfe6df] bg-[#fbfcfa] px-4 py-3 text-sm outline-none focus:border-[#537966]" /></label>
          <button type="button" className="btn-primary w-full justify-center"><UserPlus size={15}/> Create account (demo only)</button>
        </form>
        <p className="mt-7 text-center text-xs text-[#7b877f]">Already registered? <Link href="/login" className="font-bold text-[#174536]">Sign in</Link></p>
      </div>
      <p className="mt-5 text-center text-[10px] text-[#89948d]">Do not submit real personal or financial information on this preview.</p>
    </div>
  </main>;
}
