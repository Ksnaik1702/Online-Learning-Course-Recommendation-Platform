"use client";

import { useState, type FormEvent } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    const payload: Record<string, string> = { email, password };
    if (mode === "signup") payload.name = String(form.get("name") || "").trim();

    try {
      const response = await fetch(API + (mode === "signup" ? "/auth/register" : "/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok || !data.token) {
        setError(data.message || "We could not complete that request. Check your details and try again.");
        return;
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      const next = new URLSearchParams(window.location.search).get("next") || "/";
      window.location.assign(next.startsWith("/") && !next.startsWith("//") ? next : "/");
    } catch {
      setError("The learning service could not be reached. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5 py-10">
      <section className="card w-full max-w-md p-7 sm:p-9">
        <a href="/" className="text-sm font-bold text-moss">← Back to Learnwell</a>
        <div className="mt-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss">Learnwell</p>
          <h1 className="mt-2 text-3xl font-bold text-ink">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {mode === "signin"
              ? "Sign in to continue learning and track your progress."
              : "Create a free learner account to enroll and save your progress."}
          </p>
        </div>
        <div className="mt-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1" aria-label="Account access">
          <button type="button" onClick={() => { setMode("signin"); setError(""); }}
            className={mode === "signin" ? "rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow-sm" : "rounded-lg px-3 py-2 text-sm font-semibold text-slate-600"}>
            Sign in
          </button>
          <button type="button" onClick={() => { setMode("signup"); setError(""); }}
            className={mode === "signup" ? "rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow-sm" : "rounded-lg px-3 py-2 text-sm font-semibold text-slate-600"}>
            Create account
          </button>
        </div>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          {mode === "signup" && (
            <label className="block text-sm font-semibold text-ink">
              Your name
              <input name="name" autoComplete="name" required maxLength={80}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal outline-none focus:border-moss"
                placeholder="Alex Morgan" />
            </label>
          )}
          <label className="block text-sm font-semibold text-ink">
            Email address
            <input name="email" type="email" autoComplete="email" required
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal outline-none focus:border-moss"
              placeholder="you@example.com" />
          </label>
          <label className="block text-sm font-semibold text-ink">
            Password
            <input name="password" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"}
              required minLength={8}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal outline-none focus:border-moss"
              placeholder="At least 8 characters" />
          </label>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={busy}
            className="w-full rounded-full bg-ink px-5 py-3 font-bold text-white disabled:opacity-60">
            {busy ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-600">
          {mode === "signin" ? "New to Learnwell?" : "Already have an account?"}{" "}
          <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); }}
            className="font-bold text-moss underline">
            {mode === "signin" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </section>
    </main>
  );
}
