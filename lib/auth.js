import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db.js";
import { getAuthConfig } from "./env.js";

const KEY_LENGTH = 64;
const SESSION_DAYS = 30;

function getSessionCookieName() {
  return getAuthConfig().sessionCookieName;
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = crypto.scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `${salt}:${derivedKey}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, hashed] = storedHash.split(":");
  if (!salt || !hashed) return false;
  const derivedKey = crypto.scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(derivedKey), Buffer.from(hashed));
}

export function createSessionToken() {
  return crypto.randomBytes(32).toString("hex");
}

export async function createSession(userId) {
  const token = createSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await db.session.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });

  return { token, expiresAt };
}

export async function destroySession(token) {
  if (!token) return;
  await db.session.deleteMany({ where: { token } });
}

export async function getSessionUser() {
  const token = cookies().get(getSessionCookieName())?.value;
  if (!token) return null;

  const session = await db.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!session || session.expiresAt.getTime() < Date.now()) {
    return null;
  }

  return session.user;
}

export async function requireUser(redirectTo = "/sign-in") {
  const user = await getSessionUser();
  if (!user) {
    redirect(redirectTo);
  }
  return user;
}

export function getAuthCookieName() {
  return getSessionCookieName();
}
