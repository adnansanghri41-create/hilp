"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const [name, setName] = useState("");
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
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      });
      if (error) throw error;
      setMessage("Check your email for the confirmation link to finish creating your account.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to create your account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] px-5 py-16 text-[#17251f]">
      <div className="mx-auto max-w-md rounded-3xl border border-[#e5e9e3] bg-white p-8 shadow-sm">
        <Link href="/" className="text-sm font-semibold tracking-[0.2em] text-[#987b43]">HILAL INVEST</Link>
        <h1 className="mt-8 text-3xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-[#68736d]">Set up your investor portal access.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-sm font-medium">Full name
            <input required value={name} onChange={e => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-[#dce3dc] px-4 py-3 outline-none focus:border-[#987b43]" />
          </label>
          <label className="block text-sm font-medium">Email address
            <input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-[#dce3dc] px-4 py-3 outline-none focus:border-[#987b43]" />
          </label>
          <label className="block text-sm font-medium">Password
            <input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-[#dce3dc] px-4 py-3 outline-none focus:border-[#987b43]" />
          </label>
          {message && <p role="status" className="text-sm text-[#285c45]">{message}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-[#153d30] px-4 py-3 font-medium text-white disabled:opacity-60">{busy ? "Creating account…" : "Create account"}</button>
        </form>
        <p className="mt-6 text-sm text-[#68736d]">Already registered? <Link className="font-semibold text-[#153d30] underline" href="/auth/sign-in">Sign in</Link></p>
      </div>
    </main>
  );
}
