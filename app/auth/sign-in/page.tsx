"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.assign("/dashboard");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] px-5 py-16 text-[#17251f]">
      <div className="mx-auto max-w-md rounded-3xl border border-[#e5e9e3] bg-white p-8 shadow-sm">
        <Link href="/" className="text-sm font-semibold tracking-[0.2em] text-[#987b43]">HILAL INVEST</Link>
        <h1 className="mt-8 text-3xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-sm text-[#68736d]">Sign in to your investor account.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-sm font-medium">Email address
            <input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-[#dce3dc] px-4 py-3 outline-none focus:border-[#987b43]" />
          </label>
          <label className="block text-sm font-medium">Password
            <input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-[#dce3dc] px-4 py-3 outline-none focus:border-[#987b43]" />
          </label>
          {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-[#153d30] px-4 py-3 font-medium text-white disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
        </form>
        <p className="mt-6 text-sm text-[#68736d]">New to Hilal Invest? <Link className="font-semibold text-[#153d30] underline" href="/auth/sign-up">Create an account</Link></p>
        <p className="mt-6 text-xs leading-5 text-[#87918b]">Demo environment until the project owner connects and configures Supabase.</p>
      </div>
    </main>
  );
}
