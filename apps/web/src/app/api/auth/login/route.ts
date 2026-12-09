import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, makeToken, sessionCookieOptions } from "@/lib/auth";
import { login } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  const user = await login(String(body.email ?? ""), String(body.password ?? ""));
  if (!user) return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  const out = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email } });
  out.cookies.set(SESSION_COOKIE, makeToken(user.id, user.tokenVersion), sessionCookieOptions);
  return out;
}
