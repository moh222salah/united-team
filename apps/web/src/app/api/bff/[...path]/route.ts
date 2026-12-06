import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { apiBase } from "@/lib/api";

const PUBLIC = [/^forms\/(quotation|contact|partner|career)$/, /^certificates\/verify\/[^/]+$/, /^articles(\/[^/]+)?$/];
const PRIVATE = [/^admin\//, /^auth\/me$/];

async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const target = path.join("/");
  const isPublic = PUBLIC.some((r) => r.test(target));
  const isPrivate = PRIVATE.some((r) => r.test(target));
  if (!isPublic && !isPrivate) return NextResponse.json({ message: "Not found" }, { status: 404 });

  const headers: Record<string, string> = { Accept: "application/json", "Content-Type": "application/json", "X-Forwarded-For": (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() };
  if (isPrivate) {
    const token = (await cookies()).get("utic_token")?.value;
    if (!token) return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
    headers.Authorization = `Bearer ${token}`;
  }
  const hasBody = !["GET", "HEAD"].includes(req.method);
  const res = await fetch(`${apiBase}/api/v1/${target}${req.nextUrl.search}`, {
    method: req.method,
    headers,
    body: hasBody ? await req.text() : undefined,
    cache: "no-store",
  });
  return new NextResponse(await res.text(), { status: res.status, headers: { "Content-Type": "application/json" } });
}

export { handle as GET, handle as POST, handle as PATCH, handle as PUT, handle as DELETE };
