import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { queryOne } from "./db";

export const SESSION_COOKIE = "utic_session";
const SESSION_HOURS = 12;

export type SessionUser = { id: number; name: string; email: string };

function secret(): string {
  return process.env.SESSION_SECRET ?? `utic:${process.env.DATABASE_URL ?? "local"}`;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const key = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${key}`;
}

export function verifyPassword(password: string, stored: string | null): boolean {
  if (!stored) return false;
  const [algorithm, salt, key] = stored.split("$");
  if (algorithm !== "scrypt" || !salt || !key) return false;
  const candidate = scryptSync(password, salt, 64);
  const known = Buffer.from(key, "hex");
  return known.length === candidate.length && timingSafeEqual(known, candidate);
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

export function makeToken(userId: number, tokenVersion: number): string {
  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const payload = `${userId}.${tokenVersion}.${expires}`;
  return `${payload}.${sign(payload)}`;
}

export function readToken(token: string | undefined): { userId: number; tokenVersion: number } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 4) return null;
  const [rawId, rawVersion, rawExpires, signature] = parts;
  const payload = `${rawId}.${rawVersion}.${rawExpires}`;
  const expected = sign(payload);
  if (expected.length !== signature.length) return null;
  if (!timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) return null;
  if (Number(rawExpires) < Date.now()) return null;
  const userId = Number(rawId);
  const tokenVersion = Number(rawVersion);
  if (!Number.isInteger(userId) || !Number.isInteger(tokenVersion)) return null;
  return { userId, tokenVersion };
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_HOURS * 60 * 60,
};

/** The signed-in administrator for this request, or null. */
export async function currentUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = readToken(token);
  if (!session) return null;
  const user = await queryOne<{ id: number; name: string; email: string; token_version: number; is_admin: boolean }>(
    "SELECT id, name, email, token_version, is_admin FROM users WHERE id = ?",
    [session.userId],
  );
  if (!user || !user.is_admin || user.token_version !== session.tokenVersion) return null;
  return { id: user.id, name: user.name, email: user.email };
}
