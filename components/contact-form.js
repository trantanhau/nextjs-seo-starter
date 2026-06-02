"use client";

import { useState } from "react";
import { ActionButton } from "./action-button";
import { FormInput } from "./form-input";
import { FormTextarea } from "./form-textarea";

export function ContactForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("Sending...");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setStatus("Unable to send. Please try again.");
      return;
    }

    event.currentTarget.reset();
    setStatus("Thanks. We will get back to you soon.");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
      <FormInput label="Name" name="name" placeholder="Your name" required />
      <FormInput label="Email" name="email" type="email" placeholder="you@example.com" required />
      <FormTextarea label="Message" name="message" placeholder="How can we help?" required />
      <div className="flex items-center gap-4">
        <ActionButton type="submit">Send message</ActionButton>
        <span className="text-sm text-slate-300">{status}</span>
      </div>
    </form>
  );
}
