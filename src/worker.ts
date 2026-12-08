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

const STYLE = `@font-face{font-family:"Jixia Serif";src:url(/fonts/serif.woff2) format("woff2");font-weight:400 900;font-display:swap}
:root{color-scheme:dark;--ink:#111110;--paper:#ece6da;--muted:#8f897e;--faint:#4a4741;--line:rgb(236 230 218/.12);--qing:#5b95d6;--zhu:#c4402f;--serif:"Jixia Serif","Songti SC","Noto Serif SC",serif}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:var(--ink);color:var(--paper);font:17px/1.75 -apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}
body::before{content:"";position:fixed;inset:0;background:repeating-linear-gradient(90deg,transparent 0 63px,rgb(236 230 218/.03) 63px 64px);pointer-events:none}
main{position:relative;max-width:56rem;margin:0 auto;padding:7rem 1.5rem 5rem}
a{color:var(--qing);text-decoration:none}
a:hover{text-decoration:underline}
.seal{display:inline-grid;place-items:center;width:3.25rem;height:3.25rem;border-radius:3px;background:var(--zhu);color:#f6eee2;font:600 1.2rem/1.05 var(--serif)}
header{display:grid;grid-template-columns:1fr auto;gap:2rem;align-items:start;padding-bottom:3rem;border-bottom:1px solid var(--line)}
h1{margin:1.75rem 0 1rem;font:600 clamp(2.4rem,6vw,3.75rem)/1.25 var(--serif);letter-spacing:.01em}
.lede{max-width:34em;margin:0;color:var(--muted)}
.vertical{writing-mode:vertical-rl;font:1rem var(--serif);letter-spacing:.35em;color:var(--muted)}
h2{margin:3.5rem 0 1rem;font:600 1rem var(--serif);letter-spacing:.2em;color:var(--muted)}
ol{list-style:none;margin:0;padding:0}
li a.deck{display:grid;grid-template-columns:7rem 1fr auto;gap:1.5rem;align-items:baseline;padding:1.4rem 0;border-bottom:1px solid var(--line);color:inherit}
li a.deck:hover{text-decoration:none}
li a.deck:hover strong{color:var(--qing)}
.date{font:1rem var(--serif);font-variant-numeric:tabular-nums;color:var(--muted)}
.deck strong{display:block;font:600 1.45rem/1.4 var(--serif);transition:color .2s}
.deck span{color:var(--muted);font-size:.95rem}
.count{font:1rem var(--serif);color:var(--faint)}
.empty{padding:1.4rem 0;color:var(--muted)}
.origin{display:grid;grid-template-columns:7rem 1fr;gap:1.5rem;margin-top:4rem;padding-top:2rem;border-top:1px solid var(--line);color:var(--muted);font-size:.95rem}
.origin p{margin:0 0 .75rem}
.origin b{font:600 1rem var(--serif);color:var(--paper)}
@media (max-width:640px){header{grid-template-columns:1fr}.vertical{display:none}li a.deck,.origin{grid-template-columns:1fr;gap:.25rem}.count{display:none}}`;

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
        `<li><a class="deck" href="/${d.name}/"><span class="date">${d.date}</span><div><strong>${escape(d.title)}</strong><span>${escape(d.author)}</span></div><span class="count">${d.slides} 页</span></a></li>`,
    )
    .join("");
  return page(
    200,
    "稷下 · NBTCA 讲台",
    `<header><div><span class="seal">稷<br>下</span><h1>讲过的课，<br>留在这里。</h1><p class="lede">计算机协会讲座、分享和培训的讲稿。没赶上现场，可以在这里补上；准备开讲，可以从别人的讲稿起步。</p></div><span class="vertical">浙大宁波理工学院计算机协会</span></header>
<h2>讲稿</h2>${items ? `<ol>${items}</ol>` : `<p class="empty">还没有讲稿。</p>`}
<section class="origin"><b>为什么叫稷下</b><div><p>战国时，齐国在都城临淄的稷门下设学宫，各家学者都可以来这里讲学、辩论，史称“百家争鸣”。</p><p>协会也想有这样一个地方：会一门手艺的社员上台讲，听的人随时提问，讲完的稿子留下来给后来的人。想讲点什么，就往 <a href="https://github.com/nbtca/jixia">nbtca/jixia</a> 提一个 PR。</p></div></section>`,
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
