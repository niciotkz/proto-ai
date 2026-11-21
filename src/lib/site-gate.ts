// Classroom password on the whole site. When the worker has the secret SITE_PASSWORD, every
// request without the right cookie gets a one-field password page; with no secret the site is open
// (local development, tests). The cookie holds a hash of the password, so changing the secret
// signs every device out.

const COOKIE = "site-pass";
const GATE_PATH = "/__gate";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

type EnvLike = Record<string, unknown> | undefined;

export function sitePassword(env: unknown): string | undefined {
  const fromParam = (env as EnvLike)?.["SITE_PASSWORD"];
  if (typeof fromParam === "string" && fromParam) return fromParam;
  const fromGlobal = (globalThis as { __env__?: EnvLike }).__env__?.["SITE_PASSWORD"];
  if (typeof fromGlobal === "string" && fromGlobal) return fromGlobal;
  const fromProcess = typeof process !== "undefined" ? process.env["SITE_PASSWORD"] : undefined;
  return fromProcess || undefined;
}

async function tokenFor(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`proto-ai-site:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return undefined;
}

function safeNext(value: unknown): string {
  const next = typeof value === "string" ? value : "/";
  return next.startsWith("/") && !next.startsWith("//") && !next.startsWith(GATE_PATH) ? next : "/";
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function gatePage(next: string, wrong: boolean, status: number): Response {
  const html = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Proto AI</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:16px;
font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#f5f8ff;color:#0f1b3d}
form{width:100%;max-width:360px;background:#fff;border:1px solid #d9e2f5;border-radius:16px;padding:28px;
box-shadow:0 10px 30px rgba(30,64,175,.08)}h1{margin:0 0 4px;font-size:22px}p{margin:0 0 20px;color:#52607a;font-size:14px}
input{width:100%;font:inherit;font-size:18px;padding:12px 14px;border:1px solid #c3cfe8;border-radius:10px;outline:none}
input:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.2)}
button{margin-top:12px;width:100%;font:inherit;font-weight:600;font-size:16px;padding:12px;border:0;border-radius:10px;
background:#2563eb;color:#fff;cursor:pointer}button:active{transform:scale(.96)}
.err{margin:10px 0 0;color:#dc2626;font-size:14px}
@media (prefers-color-scheme:dark){body{background:#0b1226;color:#e6ecff}form{background:#121a33;border-color:#24305a}
p{color:#9aa6c4}input{background:#0b1226;color:#e6ecff;border-color:#2d3a66}}
</style></head><body>
<form method="post" action="${GATE_PATH}">
<h1>Proto AI</h1>
<p>Введите пароль · Құпиясөзді енгізіңіз</p>
<input type="hidden" name="next" value="${escapeHtml(next)}">
<input type="password" name="password" autocomplete="current-password" autofocus required aria-label="Пароль">
${wrong ? '<p class="err">Неверный пароль · Құпиясөз қате</p>' : ""}
<button type="submit">Войти · Кіру</button>
</form></body></html>`;
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}

/** Returns a response when the request must stop at the gate, or null to let it through. */
export async function siteGate(request: Request, env: unknown): Promise<Response | null> {
  const password = sitePassword(env);
  if (!password) return null;

  const url = new URL(request.url);
  const expected = await tokenFor(password);

  if (url.pathname === GATE_PATH && request.method === "POST") {
    const form = await request.formData().catch(() => null);
    const given = form?.get("password");
    const next = safeNext(form?.get("next"));
    if (typeof given === "string" && sameText(await tokenFor(given), expected)) {
      const secure = url.protocol === "https:" ? "; Secure" : "";
      return new Response(null, {
        status: 303,
        headers: {
          location: next,
          "set-cookie": `${COOKIE}=${expected}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; SameSite=Lax${secure}`,
        },
      });
    }
    // A small pause makes guessing slower.
    await new Promise((resolve) => setTimeout(resolve, 800));
    return gatePage(next, true, 401);
  }

  const cookie = readCookie(request, COOKIE);
  if (cookie && sameText(cookie, expected)) return null;

  // Static assets are served by Cloudflare before the worker runs; anything else needs the cookie.
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Password required", { status: 401 });
  }
  return gatePage(safeNext(url.pathname + url.search), false, 401);
}
