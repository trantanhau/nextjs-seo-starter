"use client";

import { useRouter } from "next/navigation";
import { ActionButton } from "./action-button";

export function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await fetch("/api/auth/sign-out", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return <ActionButton onClick={handleSignOut}>Sign out</ActionButton>;
}
