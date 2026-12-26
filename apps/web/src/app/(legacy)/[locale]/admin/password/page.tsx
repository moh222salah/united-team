"use client";
import { useState } from "react";
import { Container } from "@/components/Section";

export default function AdminPassword() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    const res = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setState("ok");
      setMessage("Password changed. Every session, including this one, is signed out. Sign in again with the new password.");
      form.reset();
    } else {
      setState("err");
      setMessage(data.message ?? "The password was not changed.");
    }
  }

  return (
    <Container className="max-w-md py-16">
      <h1 className="text-3xl font-extrabold">Change the console password</h1>
      <p className="mt-3 text-sm leading-7 text-muted">
        The current password is required. Changing it signs every other session out.
      </p>
      <form onSubmit={onSubmit} className="card marks mt-6 space-y-4 p-6">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Current password</span>
          <input name="current" type="password" required dir="ltr" autoComplete="current-password" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">New password</span>
          <input name="next" type="password" required dir="ltr" minLength={10} autoComplete="new-password" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Repeat the new password</span>
          <input name="confirm" type="password" required dir="ltr" minLength={10} autoComplete="new-password" className="field" />
        </label>
        <button className="btn btn-primary w-full" disabled={state === "sending"}>
          {state === "sending" ? "Saving…" : "Change password"}
        </button>
        {message && <p className={`text-sm ${state === "ok" ? "text-brand" : "text-red-500"}`}>{message}</p>}
      </form>
      <p className="mt-6 text-sm">
        <a className="text-brand underline" href="/ar/admin">Back to the dashboard</a>
      </p>
    </Container>
  );
}
