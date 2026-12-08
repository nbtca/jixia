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

// Sizes are counted in characters, the way Chinese pages are set: body is 17 px, the column holds
// 36 characters, and every vertical step is a multiple of one 30 px line.
const STYLE = `@font-face{font-family:"Jixia Serif";src:url(/fonts/serif.woff2) format("woff2");font-weight:400 900;font-display:swap}
:root{color-scheme:dark;--ink:#111110;--paper:#ece6da;--muted:#948d81;--faint:#57534b;--line:rgb(236 230 218/.14);--zhu:#c4402f;--serif:"Jixia Serif","Songti SC","Noto Serif SC",serif;--sans:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Microsoft YaHei",sans-serif;--lh:30px}
*{box-sizing:border-box}
html{font-size:17px;text-spacing-trim:trim-start;text-autospace:normal}
body{position:relative;margin:0;min-height:100vh;background:var(--ink);color:var(--paper);font:400 1rem/var(--lh) var(--sans);-webkit-font-smoothing:antialiased;font-kerning:normal}
body::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(4rem - 1px),rgb(236 230 218/.03) calc(4rem - 1px) 4rem);pointer-events:none}
main{position:relative;width:min(100% - 3rem,48rem);margin:0 auto;padding:calc(var(--lh)*4) 0 calc(var(--lh)*3)}
a{color:inherit;text-decoration:underline;text-decoration-color:var(--faint);text-underline-offset:.3em;text-decoration-thickness:1px}
a:hover{text-decoration-color:var(--zhu)}
.seal{display:inline-grid;place-items:center;width:3rem;height:3rem;border-radius:2px;background:var(--zhu);color:#f6eee2;font:600 1.1rem/1.05 var(--serif);user-select:none}
header{display:grid;grid-template-columns:1fr auto;gap:2rem;align-items:start;padding-bottom:calc(var(--lh)*2);border-bottom:1px solid var(--line)}
h1{margin:calc(var(--lh)*1.5) 0 var(--lh);font:600 3.25rem/1.3 var(--serif);letter-spacing:.02em;font-feature-settings:"halt";text-wrap:balance}
.lede{max-width:28em;margin:0;color:var(--muted);text-align:justify;text-wrap:pretty}
.vertical{writing-mode:vertical-rl;font:400 1rem/1.6 var(--serif);letter-spacing:.4em;color:var(--muted)}
h2{display:flex;justify-content:space-between;margin:calc(var(--lh)*2) 0 0;padding-bottom:calc(var(--lh)/2);border-bottom:1px solid var(--line);font:400 .82rem/var(--lh) var(--sans);letter-spacing:.2em;color:var(--muted)}
ol{list-style:none;margin:0;padding:0}
li a.deck{display:grid;grid-template-columns:7em 1fr auto;gap:0 1.5rem;align-items:baseline;padding:var(--lh) 0;border-bottom:1px solid var(--line);text-decoration:none}
.deck strong{font:600 1.35rem/1.55 var(--serif);letter-spacing:.01em;transition:color .2s}
.deck:hover strong{color:#fff}
.deck .by{grid-column:2;color:var(--muted);font-size:.88rem}
.date,.count{font:400 .88rem/var(--lh) var(--sans);font-variant-numeric:tabular-nums;color:var(--muted)}
.count{color:var(--faint)}
.empty{padding:var(--lh) 0;color:var(--muted)}
.origin{display:grid;grid-template-columns:7em 1fr;gap:0 1.5rem;margin-top:calc(var(--lh)*3);padding-top:var(--lh);border-top:1px solid var(--line)}
.origin b{font:600 1rem/var(--lh) var(--serif)}
.origin p{max-width:30em;margin:0 0 var(--lh);color:var(--muted);text-align:justify;text-wrap:pretty}
.origin p:last-child{margin:0}
@media (max-width:640px){html{font-size:16px}h1{font-size:2.4rem}header{grid-template-columns:1fr}.vertical{display:none}li a.deck,.origin{grid-template-columns:1fr}.deck .by{grid-column:1}.count{display:none}}`;

function page(status: number, title: string, body: string) {
  return new Response(
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title><link rel="preload" href="/fonts/serif.woff2" as="font" type="font/woff2" crossorigin><style>${STYLE}</style></head><body><main>${body}</main></body></html>`,
    { status, headers: { ...HEADERS, "Content-Type": "text/html; charset=utf-8" } },
  );
}

function notice(status: number, title: string, text: string) {
  return page(status, title, `<header><div><span class="seal">稷<br>下</span><h1>${title}</h1><p class="lede">${text}</p></div></header>`);
}

async function index(request: Request, env: Env) {
  const res = await env.ASSETS.fetch(new URL("/decks.json", request.url));
  if (!res.ok) throw new Error(`decks.json answered ${res.status}`);
  const decks = await res.json<Deck[]>();
  const items = decks
    .map(
      (d) =>
        `<li><a class="deck" href="/${d.name}/"><span class="date">${d.date.replaceAll("-", ".")}</span><strong>${escape(d.title)}</strong><span class="count">${d.slides} 页</span><span class="by">${escape(d.author)}</span></a></li>`,
    )
    .join("");
  return page(
    200,
    "稷下 · NBTCA 讲台",
    `<header><div><span class="seal">稷<br>下</span><h1>讲过的课，<br>留在这里。</h1><p class="lede">计算机协会讲座、分享和培训的讲稿。没赶上现场，可以在这里补上；准备开讲，可以从别人的讲稿起步。</p></div><span class="vertical">浙大宁波理工学院计算机协会</span></header>
<h2><span>讲稿</span><span>${decks.length} 份</span></h2>${items ? `<ol>${items}</ol>` : `<p class="empty">还没有讲稿。</p>`}
<section class="origin"><b>为什么叫稷下</b><div><p>战国时，齐国在都城临淄的稷门下设学宫，各家学者都可以来这里讲学、辩论，史称「百家争鸣」。</p><p>协会也想有这样一个地方：会一门手艺的社员上台讲，听的人随时提问，讲完的稿子留下来给后来的人。想讲点什么，就往 <a href="https://github.com/nbtca/jixia">nbtca/jixia</a> 提一个 PR。</p></div></section>`,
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
  if (res.status === 404) return notice(404, "找不到这份讲稿", `可能是地址写错了，或者讲稿已经改名。<a href="/">回到讲稿列表</a>`);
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
    // The sign-in notice uses the index font, so it and robots.txt are served without a session.
    if (url.pathname === "/robots.txt" || url.pathname === "/fonts/serif.woff2") return env.ASSETS.fetch(request);
    if (!(await member(request))) {
      return notice(403, "只对社员开放", "用 NBTCA 账号登录后再打开这个页面。");
    }
    if (url.pathname === "/") return index(request, env);
    if (url.pathname === "/decks.json") return notice(404, "找不到这个页面", `<a href="/">回到讲稿列表</a>`);
    return asset(request, url, env);
  },
} satisfies ExportedHandler<Env>;
