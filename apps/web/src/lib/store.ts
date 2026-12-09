import { query, queryOne, run } from "./db";
import { ensureSchema } from "./schema";
import { hashPassword, verifyPassword } from "./auth";

export type Article = {
  slug: string;
  category: string;
  title_ar: string;
  title_en: string;
  excerpt_ar: string;
  excerpt_en: string;
  body_ar?: string;
  body_en?: string;
  published_at?: string;
};

export type Certificate = {
  id: number;
  number: string;
  holder_name: string;
  holder_name_ar: string | null;
  service: string;
  standard: string;
  scope: string | null;
  scope_ar: string | null;
  status: string;
  issued_at: string;
  expires_at: string | null;
};

async function ready() {
  await ensureSchema();
}

export async function listArticles(): Promise<Article[]> {
  await ready();
  return query<Article>(
    `SELECT slug, category, title_ar, title_en, excerpt_ar, excerpt_en, published_at
     FROM articles WHERE is_published = TRUE ORDER BY published_at DESC`,
  );
}

export async function getArticle(slug: string): Promise<Article | null> {
  await ready();
  return queryOne<Article>(
    `SELECT slug, category, title_ar, title_en, excerpt_ar, excerpt_en, body_ar, body_en, published_at
     FROM articles WHERE is_published = TRUE AND slug = ?`,
    [slug],
  );
}

function effectiveStatus(cert: Certificate): string {
  if (cert.status !== "active") return cert.status;
  if (cert.expires_at && cert.expires_at < new Date().toISOString().slice(0, 10)) return "expired";
  return "active";
}

export async function verifyCertificate(number: string) {
  await ready();
  const cert = await queryOne<Certificate>("SELECT * FROM certificates WHERE number = ?", [number.trim().toUpperCase()]);
  if (!cert) return null;
  const status = effectiveStatus(cert);
  return {
    valid: status === "active",
    status,
    number: cert.number,
    holder_name: cert.holder_name,
    holder_name_ar: cert.holder_name_ar,
    service: cert.service,
    standard: cert.standard,
    scope: cert.scope,
    scope_ar: cert.scope_ar,
    issued_at: cert.issued_at,
    expires_at: cert.expires_at,
  };
}

type SubmissionInput = Record<string, unknown>;

export type ValidationErrors = Record<string, string[]>;

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function createSubmission(type: string, input: SubmissionInput, ip: string) {
  await ready();
  const errors: ValidationErrors = {};
  const name = str(input.name, 120);
  const email = str(input.email, 160);
  const phone = str(input.phone, 40);
  const company = str(input.company, 160);
  const message = str(input.message, 4000);
  const locale = input.locale === "ar" ? "ar" : "en";

  if (!name) errors.name = ["The name field is required."];
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = ["The email field must be a valid email address."];
  if (message.length < 10) errors.message = ["The message field must be at least 10 characters."];
  if (type === "quotation" && !str(input.service, 120)) errors.service = ["The service field is required."];
  if (type === "career" && !str(input.position, 160)) errors.position = ["The position field is required."];

  if (Object.keys(errors).length > 0) return { ok: false as const, errors };

  const payload: Record<string, unknown> = {};
  for (const key of ["service", "industry", "sites", "partnership_type", "position", "cv_url"]) {
    const value = str(input[key], 255);
    if (value) payload[key] = value;
  }

  await run(
    `INSERT INTO submissions (type, name, email, phone, company, message, locale, payload, ip)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [type, name, email, phone || null, company || null, message, locale, JSON.stringify(payload), ip || null],
  );
  return { ok: true as const };
}

export async function adminStats() {
  await ready();
  const counts = await queryOne<{ submissions_new: string; submissions_total: string; certificates: string; articles: string }>(
    `SELECT
       (SELECT count(*) FROM submissions WHERE status = 'new') AS submissions_new,
       (SELECT count(*) FROM submissions) AS submissions_total,
       (SELECT count(*) FROM certificates) AS certificates,
       (SELECT count(*) FROM articles) AS articles`,
  );
  const byType = await query<{ type: string; total: string }>("SELECT type, count(*) AS total FROM submissions GROUP BY type");
  return {
    submissions_new: Number(counts?.submissions_new ?? 0),
    submissions_total: Number(counts?.submissions_total ?? 0),
    certificates: Number(counts?.certificates ?? 0),
    articles: Number(counts?.articles ?? 0),
    by_type: Object.fromEntries(byType.map((row) => [row.type, Number(row.total)])),
  };
}

export async function listSubmissions() {
  await ready();
  return query("SELECT id, type, name, email, phone, company, message, locale, payload, status, created_at FROM submissions ORDER BY created_at DESC, id DESC LIMIT 200");
}

export async function listCertificates() {
  await ready();
  return query("SELECT id, number, holder_name, holder_name_ar, service, standard, scope, scope_ar, status, issued_at, expires_at FROM certificates ORDER BY issued_at DESC, id DESC");
}

export async function listArticlesAdmin() {
  await ready();
  return query("SELECT id, slug, category, title_en, title_ar, is_published, published_at FROM articles ORDER BY published_at DESC, id DESC");
}

export async function updateSubmissionStatus(id: number, status: string) {
  await ready();
  if (!["new", "in_review", "quoted", "closed"].includes(status)) return null;
  await run("UPDATE submissions SET status = ? WHERE id = ?", [status, id]);
  return queryOne("SELECT id, status FROM submissions WHERE id = ?", [id]);
}

export async function createCertificate(input: SubmissionInput) {
  await ready();
  const number = str(input.number, 60).toUpperCase();
  const holder = str(input.holder_name, 160);
  const service = str(input.service, 120);
  const standard = str(input.standard, 120);
  const issuedAt = str(input.issued_at, 10);
  const errors: ValidationErrors = {};
  if (!number) errors.number = ["The number field is required."];
  if (!holder) errors.holder_name = ["The holder field is required."];
  if (!service) errors.service = ["The service field is required."];
  if (!standard) errors.standard = ["The standard field is required."];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(issuedAt)) errors.issued_at = ["The issued date field is required."];
  if (Object.keys(errors).length > 0) return { ok: false as const, errors };

  const existing = await queryOne<{ id: number }>("SELECT id FROM certificates WHERE number = ?", [number]);
  if (existing) return { ok: false as const, errors: { number: ["This certificate number already exists."] } };

  const expires = str(input.expires_at, 10);
  const row = await queryOne(
    `INSERT INTO certificates (number, holder_name, holder_name_ar, service, standard, scope, scope_ar, status, issued_at, expires_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?) RETURNING id, number, holder_name, standard, status`,
    [number, holder, str(input.holder_name_ar, 160) || null, service, standard, str(input.scope, 400) || null, str(input.scope_ar, 400) || null, issuedAt, /^\d{4}-\d{2}-\d{2}$/.test(expires) ? expires : null],
  );
  return { ok: true as const, row };
}

export async function createArticle(input: SubmissionInput) {
  await ready();
  const slug = str(input.slug, 120).toLowerCase();
  const category = str(input.category, 60);
  const errors: ValidationErrors = {};
  for (const field of ["slug", "category", "title_en", "title_ar", "excerpt_en", "excerpt_ar", "body_en", "body_ar"]) {
    if (!str(input[field], 8000)) errors[field] = [`The ${field.replace("_", " ")} field is required.`];
  }
  if (Object.keys(errors).length > 0) return { ok: false as const, errors };
  const existing = await queryOne<{ id: number }>("SELECT id FROM articles WHERE slug = ?", [slug]);
  if (existing) return { ok: false as const, errors: { slug: ["This slug is already used."] } };
  const row = await queryOne(
    `INSERT INTO articles (slug, category, title_en, title_ar, excerpt_en, excerpt_ar, body_en, body_ar, is_published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, TRUE) RETURNING id, slug, title_en, title_ar`,
    [slug, category, str(input.title_en, 300), str(input.title_ar, 300), str(input.excerpt_en, 1000), str(input.excerpt_ar, 1000), str(input.body_en, 20000), str(input.body_ar, 20000)],
  );
  return { ok: true as const, row };
}

export async function deleteRecord(table: "certificates" | "articles" | "submissions", id: number) {
  await ready();
  return run(`DELETE FROM ${table} WHERE id = ?`, [id]);
}

export async function login(email: string, password: string) {
  await ready();
  const user = await queryOne<{ id: number; name: string; email: string; password_hash: string; token_version: number; is_admin: boolean }>(
    "SELECT id, name, email, password_hash, token_version, is_admin FROM users WHERE lower(email) = lower(?)",
    [email.trim()],
  );
  if (!user || !user.is_admin || !verifyPassword(password, user.password_hash)) return null;
  return { id: user.id, name: user.name, email: user.email, tokenVersion: user.token_version };
}

export async function changePassword(userId: number, current: string, next: string) {
  await ready();
  const user = await queryOne<{ password_hash: string }>("SELECT password_hash FROM users WHERE id = ?", [userId]);
  if (!user || !verifyPassword(current, user.password_hash)) return "bad_current" as const;
  if (next.length < 10) return "weak" as const;
  await run("UPDATE users SET password_hash = ?, token_version = token_version + 1 WHERE id = ?", [hashPassword(next), userId]);
  return "ok" as const;
}
