import { getArticle, listArticles } from "./store";

/**
 * Server-side reads for the public pages. The pages were written against a REST API;
 * they now read the same records straight from Postgres, so a failed query falls back
 * to the bundled content instead of an empty section.
 */
export async function apiGet<T>(path: string, _revalidate = 60): Promise<T | null> {
  try {
    if (path === "articles") return (await listArticles()) as unknown as T;
    const single = /^articles\/(.+)$/.exec(path);
    if (single) return ((await getArticle(decodeURIComponent(single[1]))) as unknown as T) ?? null;
    return null;
  } catch {
    return null;
  }
}

export const apiBase = "postgres";
