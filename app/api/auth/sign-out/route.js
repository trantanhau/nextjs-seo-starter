import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { destroySession, getAuthCookieName } from "@/lib/auth";

export async function POST() {
  const cookieName = getAuthCookieName();
  const token = cookies().get(cookieName)?.value;

  if (token) {
    await destroySession(token);
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.delete(cookieName);
  return response;
}
