"use client";

import { useState } from "react";
import { ActionButton } from "./action-button";
import { FormInput } from "./form-input";

export function WaitlistForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("Joining...");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setStatus("Could not join waitlist.");
      return;
    }

    event.currentTarget.reset();
    setStatus("You are on the waitlist.");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
      <FormInput label="Name" name="name" placeholder="Your name" />
      <FormInput label="Email" name="email" type="email" placeholder="you@example.com" required />
      <FormInput label="Website" name="website" placeholder="https://yourwebsite.com" />
      <div className="flex items-center gap-4">
        <ActionButton type="submit">Join waitlist</ActionButton>
        <span className="text-sm text-slate-300">{status}</span>
      </div>
    </form>
  );
}
