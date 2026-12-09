import { NextRequest, NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import {
  adminStats, createArticle, createCertificate, createSubmission, deleteRecord, getArticle,
  listArticles, listArticlesAdmin, listCertificates, listSubmissions, updateSubmissionStatus, verifyCertificate,
} from "@/lib/store";

export const dynamic = "force-dynamic";

const FORM_TYPES = new Set(["quotation", "contact", "partner", "career"]);

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const target = path.join("/");
  const method = req.method;
  const body = ["GET", "HEAD", "DELETE"].includes(method) ? null : ((await req.json().catch(() => ({}))) as Record<string, unknown>);

  // Public surface
  if (method === "GET" && target === "articles") return json(await listArticles());
  const articleMatch = /^articles\/([^/]+)$/.exec(target);
  if (method === "GET" && articleMatch) {
    const article = await getArticle(decodeURIComponent(articleMatch[1]));
    return article ? json(article) : json({ message: "Not found" }, 404);
  }
  const verifyMatch = /^certificates\/verify\/([^/]+)$/.exec(target);
  if (method === "GET" && verifyMatch) {
    const result = await verifyCertificate(decodeURIComponent(verifyMatch[1]));
    return result ? json(result) : json({ valid: false }, 404);
  }
  const formMatch = /^forms\/([^/]+)$/.exec(target);
  if (method === "POST" && formMatch && FORM_TYPES.has(formMatch[1])) {
    // Honeypot: bots fill the hidden field. Answer as if stored, keep nothing.
    if (typeof body?.website === "string" && body.website.trim() !== "") return json({ ok: true }, 201);
    const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
    const result = await createSubmission(formMatch[1], body ?? {}, ip);
    return result.ok ? json({ ok: true }, 201) : json({ message: "The given data was invalid.", errors: result.errors }, 422);
  }

  // Everything below needs an administrator session.
  const user = await currentUser();
  if (!user) return json({ message: "Unauthenticated" }, 401);

  if (method === "GET" && target === "auth/me") return json({ user });
  if (method === "GET" && target === "admin/stats") return json(await adminStats());
  if (method === "GET" && target === "admin/submissions") return json({ data: await listSubmissions() });
  if (method === "GET" && target === "admin/certificates") return json({ data: await listCertificates() });
  if (method === "GET" && target === "admin/articles") return json({ data: await listArticlesAdmin() });

  const statusMatch = /^admin\/submissions\/(\d+)$/.exec(target);
  if (method === "PATCH" && statusMatch) {
    const row = await updateSubmissionStatus(Number(statusMatch[1]), String(body?.status ?? ""));
    return row ? json(row) : json({ message: "The given data was invalid." }, 422);
  }

  if (method === "POST" && target === "admin/certificates") {
    const result = await createCertificate(body ?? {});
    return result.ok ? json(result.row, 201) : json({ message: "The given data was invalid.", errors: result.errors }, 422);
  }
  if (method === "POST" && target === "admin/articles") {
    const result = await createArticle(body ?? {});
    return result.ok ? json(result.row, 201) : json({ message: "The given data was invalid.", errors: result.errors }, 422);
  }

  const deleteMatch = /^admin\/(certificates|articles|submissions)\/(\d+)$/.exec(target);
  if (method === "DELETE" && deleteMatch) {
    await deleteRecord(deleteMatch[1] as "certificates" | "articles" | "submissions", Number(deleteMatch[2]));
    return json({ ok: true });
  }

  return json({ message: "Not found" }, 404);
}

export { handle as GET, handle as POST, handle as PATCH, handle as PUT, handle as DELETE };
