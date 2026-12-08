import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";

export default function LoginPage() {
  return <main className="flex min-h-screen items-center justify-center bg-[#f5f7f3] px-5 py-12">
    <div className="w-full max-w-[440px]">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#5e7167]"><ArrowLeft size={15}/> Back to home</Link>
      <div className="card p-8 sm:p-10">
        <div className="mb-8 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center bg-[#123f32] serif text-xl text-[#d7bd89]">H</span><span className="text-sm font-bold tracking-[.15em] text-[#173b30]">HILAL INVEST</span></div>
        <p className="eyebrow">Welcome back</p><h1 className="serif mt-3 text-4xl text-[#173b30]">Sign in to your account.</h1>
        <p className="mt-3 text-xs leading-5 text-[#7b877f]">This is a front-end demonstration. Account authentication is not connected yet.</p>
        <form className="mt-8 space-y-5" action="#">
          <label className="block text-xs font-semibold text-[#334b40]">Email address<input type="email" placeholder="you@example.com" className="mt-2 w-full rounded border border-[#dfe6df] bg-[#fbfcfa] px-4 py-3 text-sm outline-none transition focus:border-[#537966]" /></label>
          <label className="block text-xs font-semibold text-[#334b40]">Password<input type="password" placeholder="Enter your password" className="mt-2 w-full rounded border border-[#dfe6df] bg-[#fbfcfa] px-4 py-3 text-sm outline-none transition focus:border-[#537966]" /></label>
          <button type="button" className="btn-primary w-full justify-center"><LockKeyhole size={15}/> Sign in (demo only)</button>
        </form>
        <p className="mt-7 text-center text-xs text-[#7b877f]">New to Hilal Invest? <Link href="/register" className="font-bold text-[#174536]">Create an account</Link></p>
      </div>
      <p className="mt-5 text-center text-[10px] text-[#89948d]">Never enter real banking credentials into this demo.</p>
    </div>
  </main>;
}
