export function asset(rel: string): string {
  const base = import.meta.env.BASE_URL || "./";
  const clean = rel.replace(/^\/+/, "");
  return `${base.endsWith("/") ? base : `${base}/`}${clean}`;
}
