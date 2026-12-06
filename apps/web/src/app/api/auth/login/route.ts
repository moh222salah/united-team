import { NextRequest, NextResponse } from "next/server";
import { apiBase } from "@/lib/api";

export async function POST(req: NextRequest) {
  const res = await fetch(`${apiBase}/api/v1/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", "X-Forwarded-For": (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() },
    body: await req.text(),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) return NextResponse.json({ message: data.message ?? "Login failed" }, { status: res.status });
  const out = NextResponse.json({ user: data.user });
  out.cookies.set("utic_token", data.token, { httpOnly: true, sameSite: "lax", secure: (process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("https://"), path: "/", maxAge: 60 * 60 * 12 });
  return out;
}
