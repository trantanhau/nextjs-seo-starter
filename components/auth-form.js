"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ActionButton } from "./action-button";
import { FormInput } from "./form-input";

export function AuthForm({ mode = "sign-in" }) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const isSignUp = mode === "sign-up";

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("Processing...");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setStatus(data?.error ?? "Authentication failed.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
      {isSignUp ? <FormInput label="Name" name="name" placeholder="Your name" required /> : null}
      <FormInput label="Email" name="email" type="email" placeholder="you@example.com" required />
      <FormInput label="Password" name="password" type="password" placeholder="••••••••" required />
      <div className="flex items-center gap-4">
        <ActionButton type="submit">{isSignUp ? "Create account" : "Sign in"}</ActionButton>
        <span className="text-sm text-slate-300">{status}</span>
      </div>
    </form>
  );
}
