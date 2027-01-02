"use client";
import Link from "next/link";
import { useState } from "react";
import { signUp } from "@/lib/tracking";
import { Field } from "./Field";

export function EmailForm({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    if (await signUp({ name: name.trim(), email: email.trim(), consent })) onDone();
    else setError("Check your name and email address.");
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg bg-white p-4">
      <p className="font-semibold text-[#195682]">Your PDF is ready. Tell us who you are to get it.</p>
      <Field label="Your name" value={name} onChange={setName} />
      <Field label="Email" type="email" value={email} onChange={setEmail} />
      <label className="flex gap-2 text-sm">
        <input type="checkbox" className="size-5 shrink-0 accent-[#195682]" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        Send me product updates by email (optional).
      </label>
      <p className="text-sm">Read our <Link href="/privacy" className="text-[#195682] underline">privacy notice</Link>. The service is free for now; paid plans will follow.</p>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={busy || !name.trim() || !email.trim()} className="w-full rounded-md bg-[#195682] py-3 font-semibold text-white disabled:opacity-50">
        {busy ? "Saving…" : "Continue"}
      </button>
    </form>
  );
}
