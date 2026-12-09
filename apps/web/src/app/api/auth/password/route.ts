import { NextResponse } from "next/server";
import { SESSION_COOKIE, currentUser } from "@/lib/auth";
import { changePassword } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { current?: string; next?: string; confirm?: string };
  const current = String(body.current ?? "");
  const next = String(body.next ?? "");
  const confirm = String(body.confirm ?? "");
  if (next !== confirm) return NextResponse.json({ message: "The two new passwords do not match." }, { status: 422 });
  const result = await changePassword(user.id, current, next);
  if (result === "bad_current") return NextResponse.json({ message: "The current password is not correct." }, { status: 422 });
  if (result === "weak") return NextResponse.json({ message: "Use at least 10 characters." }, { status: 422 });
  const out = NextResponse.json({ ok: true });
  // Changing the password signs every other session out, including this one.
  out.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return out;
}
