// Public Supabase settings. The publishable key is meant to live in the browser:
// every table is locked with row-level security, and the only way in is through
// the database functions below, which check a personal or admin code.
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://kvpgbkbwdlxqcrvyughw.supabase.co";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_KEY || "sb_publishable_blwhUyUhaMiaQHMjAj3ELw_HkH_620j";

export async function rpc(fn, args = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const err = new Error((data && data.message) || `Error ${res.status}`);
    err.code = data && data.message;
    throw err;
  }
  return data;
}

export function lines(text) {
  return (text || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}
