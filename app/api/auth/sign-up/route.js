import { NextResponse } from "next/server";
import { authSignUpSchema } from "@/lib/validators";
import { createSession, getAuthCookieName, hashPassword } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = authSignUpSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid sign up data." }, { status: 400 });
  }

  const existingUser = await db.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
  });

  if (existingUser) {
    return NextResponse.json({ error: "An account already exists for this email." }, { status: 409 });
  }

  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      passwordHash: hashPassword(parsed.data.password),
    },
  });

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
