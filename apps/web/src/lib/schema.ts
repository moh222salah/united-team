import { query, queryOne, run } from "./db";
import { hashPassword } from "./auth";

const globalForSchema = globalThis as unknown as { __uticSchema?: Promise<void> };

async function migrate(): Promise<void> {
  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      is_admin BOOLEAN NOT NULL DEFAULT TRUE,
      token_version INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);

  await run(`
    CREATE TABLE IF NOT EXISTS certificates (
      id SERIAL PRIMARY KEY,
      number TEXT NOT NULL UNIQUE,
      holder_name TEXT NOT NULL,
      holder_name_ar TEXT,
      service TEXT NOT NULL,
      standard TEXT NOT NULL,
      scope TEXT,
      scope_ar TEXT,
      status TEXT NOT NULL DEFAULT 'active',
      issued_at DATE NOT NULL,
      expires_at DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);

  await run(`
    CREATE TABLE IF NOT EXISTS submissions (
      id SERIAL PRIMARY KEY,
      type TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      company TEXT,
      message TEXT NOT NULL,
      locale TEXT NOT NULL DEFAULT 'en',
      payload JSONB,
      status TEXT NOT NULL DEFAULT 'new',
      ip TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
  await run("CREATE INDEX IF NOT EXISTS submissions_type_idx ON submissions (type)");
  await run("CREATE INDEX IF NOT EXISTS submissions_status_idx ON submissions (status)");

  await run(`
    CREATE TABLE IF NOT EXISTS articles (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      title_ar TEXT NOT NULL,
      title_en TEXT NOT NULL,
      excerpt_ar TEXT NOT NULL,
      excerpt_en TEXT NOT NULL,
      body_ar TEXT NOT NULL,
      body_en TEXT NOT NULL,
      is_published BOOLEAN NOT NULL DEFAULT TRUE,
      published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);

  // The owner row is created once. It is never overwritten, so a rotated password survives every deploy.
  const owner = await queryOne<{ id: number }>("SELECT id FROM users LIMIT 1");
  if (!owner) {
    const email = process.env.ADMIN_EMAIL ?? "admin@united-team.sa";
    const password = process.env.ADMIN_PASSWORD ?? "ChangeMe!2026";
    await run("INSERT INTO users (name, email, password_hash, is_admin) VALUES (?, ?, ?, TRUE)", [
      "UTIC Admin",
      email,
      hashPassword(password),
    ]);
  }

  const certificates = await query<{ id: number }>("SELECT id FROM certificates LIMIT 1");
  if (certificates.length === 0) {
    const issued = new Date();
    issued.setMonth(issued.getMonth() - 2);
    const expires = new Date();
    expires.setFullYear(expires.getFullYear() + 3);
    const issuedDate = issued.toISOString().slice(0, 10);
    const expiresDate = expires.toISOString().slice(0, 10);
    const rows: [string, string, string, string, string, string, string][] = [
      ["UTIC-DEMO-0001", "Demo Industrial Co.", "شركة العرض الصناعية", "ISO Certification", "ISO 9001:2015", "Quality management system for manufacturing.", "نظام إدارة الجودة للتصنيع."],
      ["UTIC-DEMO-0002", "Demo Lifting Services", "خدمات الرفع التجريبية", "Inspection", "ISO/IEC 17020", "Inspection of lifting equipment.", "فحص معدات الرفع."],
    ];
    for (const [number, holder, holderAr, service, standard, scope, scopeAr] of rows) {
      await run(
        `INSERT INTO certificates (number, holder_name, holder_name_ar, service, standard, scope, scope_ar, status, issued_at, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`,
        [number, holder, holderAr, service, standard, scope, scopeAr, issuedDate, expiresDate],
      );
    }
  }

  const articles = await query<{ id: number }>("SELECT id FROM articles LIMIT 1");
  if (articles.length === 0) {
    const seed: [string, string, string, string, string, string][] = [
      ["certification-rules", "trust", "Certification Rules", "قواعد منح الشهادات", "The rules that govern how UTIC grants, maintains, suspends and withdraws certificates.", "القواعد التي تنظّم منح الشهادات والحفاظ عليها وتعليقها وسحبها."],
      ["standards-regulations", "standards", "Standards & Regulations", "المعايير واللوائح", "An overview of the international standards and Saudi regulations behind our services.", "نظرة على المعايير الدولية واللوائح السعودية التي تستند إليها خدماتنا."],
      ["product-certification-process", "process", "Product Certification Process", "مراحل إصدار شهادة المنتج", "From application and evaluation to decision and surveillance.", "من تقديم الطلب والتقييم حتى القرار والمتابعة."],
      ["client-rights-obligations", "trust", "Client Rights & Obligations", "حقوق العملاء والتزاماتهم", "What clients can expect from UTIC and what UTIC expects from clients.", "ما يتوقعه العميل من UTIC وما تتوقعه UTIC من العميل."],
    ];
    for (const [slug, category, titleEn, titleAr, excerptEn, excerptAr] of seed) {
      await run(
        `INSERT INTO articles (slug, category, title_en, title_ar, excerpt_en, excerpt_ar, body_en, body_ar, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
        [slug, category, titleEn, titleAr, excerptEn, excerptAr, `${excerptEn}\n\nEdit this article from the dashboard.`, `${excerptAr}\n\nعدّل هذا المقال من لوحة التحكم.`],
      );
    }
  }
}

/** Runs the schema and seed once per process, before the first query. */
export function ensureSchema(): Promise<void> {
  if (!globalForSchema.__uticSchema) {
    globalForSchema.__uticSchema = migrate().catch((error) => {
      globalForSchema.__uticSchema = undefined;
      throw error;
    });
  }
  return globalForSchema.__uticSchema;
}
