import { Pool, types } from "pg";

// Postgres drivers hand back Date objects for date/timestamp columns. The UI wants
// plain strings: dates as YYYY-MM-DD and timestamps as ISO strings.
types.setTypeParser(1082, (value) => value);
types.setTypeParser(1114, (value) => new Date(`${value}Z`).toISOString());
types.setTypeParser(1184, (value) => new Date(value).toISOString());

const globalForPool = globalThis as unknown as { __uticPool?: Pool };

export function pool(): Pool {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  if (!globalForPool.__uticPool) {
    const local = url.includes("localhost") || url.includes("127.0.0.1");
    globalForPool.__uticPool = new Pool({
      connectionString: url,
      max: 5,
      idleTimeoutMillis: 30_000,
      ssl: local ? undefined : { rejectUnauthorized: false },
    });
  }
  return globalForPool.__uticPool;
}

/** Turns `?` placeholders into Postgres `$1..$n`, left to right. */
export function toPostgres(sql: string): string {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

export async function query<T = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T[]> {
  const result = await pool().query(toPostgres(sql), params as never[]);
  return result.rows as T[];
}

export async function queryOne<T = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}

export async function run(sql: string, params: unknown[] = []): Promise<number> {
  const result = await pool().query(toPostgres(sql), params as never[]);
  return result.rowCount ?? 0;
}
