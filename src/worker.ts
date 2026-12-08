import { member } from "./access";

interface Deck {
  name: string;
  title: string;
  author: string;
  date: string;
  slides: number;
}

const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "private, no-cache",
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const STYLE = `:root{color-scheme:dark;--fg:#f5f5f7;--muted:#86868b;--line:rgb(255 255 255/.12);--panel:rgb(255 255 255/.05);--glow:#3b8dff;--sky:#5ac8fa}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#000 radial-gradient(60rem 30rem at 50% -10rem,rgb(59 141 255/.22),transparent);color:var(--fg);font:16px/1.6 -apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:60rem;margin:0 auto;padding:6rem 1.5rem 4rem}
h1{margin:0;font-size:clamp(2.5rem,6vw,4rem);line-height:1.1;letter-spacing:-.02em}
h1 span{background:linear-gradient(100deg,#fff 10%,var(--sky) 55%,var(--glow) 95%);-webkit-background-clip:text;background-clip:text;color:transparent}
.lede{margin:1rem 0 3.5rem;font-size:1.15rem;color:var(--muted)}
ol{list-style:none;margin:0;padding:0;display:grid;gap:.75rem}
a.deck{display:grid;grid-template-columns:1fr auto;align-items:center;gap:1.5rem;padding:1.4rem 1.6rem;border-radius:18px;background:var(--panel);color:inherit;text-decoration:none;transition:background .2s,transform .2s}
a.deck:hover{background:rgb(255 255 255/.09);transform:translateY(-2px)}
a.deck strong{display:block;font-size:1.3rem;font-weight:650}
a.deck span{color:var(--muted);font-size:.95rem}
a.deck .go{color:var(--glow);font-size:1.5rem}
.empty{color:var(--muted)}
footer{margin-top:4rem;color:var(--muted);font-size:.9rem}
footer a{color:var(--glow);text-decoration:none}`;

function page(status: number, title: string, body: string) {
  return new Response(
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title><style>${STYLE}</style></head><body><main>${body}</main></body></html>`,
    { status, headers: { ...HEADERS, "Content-Type": "text/html; charset=utf-8" } },
  );
}

async function index(request: Request, env: Env) {
  const res = await env.ASSETS.fetch(new URL("/decks.json", request.url));
  if (!res.ok) throw new Error(`decks.json answered ${res.status}`);
  const decks = await res.json<Deck[]>();
  const items = decks
    .map(
      (d) =>
        `<li><a class="deck" href="/${d.name}/"><div><strong>${escape(d.title)}</strong><span>${escape(d.author)} · ${d.date} · ${d.slides} 页</span></div><span class="go">→</span></a></li>`,
    )
    .join("");
  return page(
    200,
    "稷下 · NBTCA 讲稿",
    `<h1>稷下<br><span>NBTCA 讲稿</span></h1><p class="lede">协会讲座和分享用过的讲稿，只对社员开放。</p>${
      items ? `<ol>${items}</ol>` : `<p class="empty">还没有讲稿。</p>`
    }<footer>想讲点什么？在 <a href="https://github.com/nbtca/jixia">nbtca/jixia</a> 提一个 PR。</footer>`,
  );
}

async function asset(request: Request, url: URL, env: Env) {
  const res = await env.ASSETS.fetch(request);
  const deck = url.pathname.match(/^\/([a-z0-9-]+)\//)?.[1];
  // Slide URLs such as /writing/3 are client routes, so they fall back to the deck's index.html.
  if (res.status === 404 && deck && !url.pathname.startsWith(`/${deck}/assets/`)) {
    const fallback = await env.ASSETS.fetch(new Request(new URL(`/${deck}/`, url), request));
    if (fallback.ok) return withHeaders(fallback, false);
  }
  if (res.status === 404) return page(404, "找不到这份讲稿", `<h1>找不到这份讲稿</h1><p class="lede"><a href="/" style="color:var(--glow)">回到讲稿列表</a></p>`);
  return withHeaders(res, url.pathname.startsWith(`/${deck}/assets/`));
}

function withHeaders(res: Response, immutable: boolean) {
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(HEADERS)) out.headers.set(k, v);
  // Hashed build assets never change; everything else must be revalidated so an expired session cannot replay it.
  if (immutable) out.headers.set("Cache-Control", "private, max-age=31536000, immutable");
  return out;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt") return env.ASSETS.fetch(request);
    if (!(await member(request))) {
      return page(403, "只对社员开放", `<h1>只对社员开放</h1><p class="lede">请用 NBTCA 账号登录后再打开这个页面。</p>`);
    }
    if (url.pathname === "/") return index(request, env);
    if (url.pathname === "/decks.json") return page(404, "找不到", "<h1>找不到</h1>");
    return asset(request, url, env);
  },
} satisfies ExportedHandler<Env>;
