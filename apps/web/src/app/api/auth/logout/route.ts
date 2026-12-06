import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBase } from "@/lib/api";

export async function POST() {
  const jar = await cookies();
  const token = jar.get("utic_token")?.value;
  if (token) {
    await fetch(`${apiBase}/api/v1/auth/logout`, { method: "POST", headers: { Authorization: `Bearer ${token}`, Accept: "application/json" } }).catch(() => null);
  }
  const out = NextResponse.json({ ok: true });
  out.cookies.delete("utic_token");
  return out;
}
