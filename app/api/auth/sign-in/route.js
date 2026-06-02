import { NextResponse } from "next/server";
import { authSignInSchema } from "@/lib/validators";
import { createSession, getAuthCookieName, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = authSignInSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid sign in data." }, { status: 400 });
  }

  const user = await db.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
  });

  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const session = await createSession(user.id);
  const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email } });
  response.cookies.set(getAuthCookieName(), session.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: session.expiresAt,
  });
  return response;
}
