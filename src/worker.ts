import { member } from "./access";

interface Deck {
  name: string;
  title: string;
  author: string;
  date: string;
  info: string;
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

// Set on a character grid, as Chinese books are: the column is a whole number of 17 px characters
// and every block is a whole number of 30 px lines. Rules are backgrounds, so they add no height.
const STYLE = `@font-face{font-family:"Jixia Serif";src:url(/fonts/serif.woff2) format("woff2");font-weight:400 900;font-display:swap}
:root{color-scheme:dark;--ink:#121211;--paper:#ebe5d9;--muted:#9a9387;--faint:#5c5850;--zhu:#c4402f;--lh:30px;--rule:linear-gradient(rgb(235 229 217/.14),rgb(235 229 217/.14)) bottom/100% 1px no-repeat;--serif:"Jixia Serif","Songti SC","Noto Serif SC",serif;--sans:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Microsoft YaHei",sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
html{font-size:17px;line-height:var(--lh);text-spacing-trim:trim-start}
body{min-height:100vh;background:var(--ink);color:var(--paper);font-family:var(--sans);-webkit-font-smoothing:antialiased}
main{width:min(40rem,round(down,100% - 2rem,1rem));margin:0 auto;padding:calc(var(--lh)*4) 0}
p{text-align:justify}
ol{list-style:none}
a{color:inherit;text-decoration:underline 1px var(--faint);text-underline-offset:.3em}
a:hover{text-decoration-color:var(--zhu)}
a:focus-visible{outline:1px solid var(--zhu);outline-offset:3px}
.mast{display:flex;gap:1rem;height:calc(var(--lh)*2);text-decoration:none}
.seal{display:grid;place-content:center;width:calc(var(--lh)*2);border-radius:2px;background:var(--zhu);color:#f6eee2;font:600 1.3rem/1.1 var(--serif)}
.mast b{display:block;font:600 1.25rem/var(--lh) var(--serif);letter-spacing:.1em}
.mast small{display:block;font-size:.82rem;color:var(--muted)}
h1{margin-top:calc(var(--lh)*3);font:600 2rem/calc(var(--lh)*2) var(--serif);font-feature-settings:"halt"}
.sub{color:var(--muted)}
h2{display:flex;justify-content:space-between;margin-top:calc(var(--lh)*3);background:var(--rule);font-size:.82rem;font-weight:400;color:var(--muted)}
.row{display:grid;grid-template-columns:6rem 1fr auto;column-gap:2rem;align-items:baseline;padding:calc(var(--lh)/2) 0;background:var(--rule)}
.row .label{font-family:var(--serif);font-size:1rem}
.row p{grid-column:2/-1;color:var(--muted)}
.deck{display:grid;grid-template-columns:calc(var(--lh)*4*16/9) 1fr;column-gap:2rem;padding:calc(var(--lh)/2) 0;background:var(--rule);text-decoration:none}
.deck img{grid-row:span 4;width:100%;height:calc(var(--lh)*4);object-fit:cover;border-radius:3px;background:#000;box-shadow:0 0 0 1px rgb(235 229 217/.1);transition:transform .3s cubic-bezier(.2,.7,.3,1),box-shadow .3s}
.deck:hover img{transform:translateY(-2px);box-shadow:0 0 0 1px rgb(235 229 217/.25),0 12px 24px -12px #000}
.deck time,.deck .meta{font-size:.82rem;font-variant-numeric:tabular-nums;color:var(--muted)}
.deck strong{font:600 1.25rem/var(--lh) var(--serif);font-feature-settings:"halt";transition:color .2s}
.deck:hover strong{color:#fff}
.deck p{color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.deck .meta{color:var(--faint)}
footer{display:flex;justify-content:space-between;gap:1rem;margin-top:calc(var(--lh)*4);background:linear-gradient(rgb(235 229 217/.14),rgb(235 229 217/.14)) top/100% 1px no-repeat;padding-top:calc(var(--lh)/2);font-size:.82rem;color:var(--faint)}
footer a{color:var(--muted)}
::selection{background:rgb(196 64 47/.45);color:#fff}
@media (max-width:640px){html{font-size:16px}.row{grid-template-columns:1fr}.row p{grid-column:1}.deck{grid-template-columns:1fr}.deck img{grid-row:auto;height:auto;aspect-ratio:16/9;margin-bottom:calc(var(--lh)/2)}footer{flex-direction:column;gap:0}}`;

const MAST = `<a class="mast" href="/"><span class="seal">稷<br>下</span><span><b>稷下</b><small>浙大宁波理工学院计算机协会</small></span></a>`;

function page(status: number, title: string, body: string, footer = "") {
  return new Response(
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#121211"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><title>${escape(title)}</title><link rel="preload" href="/fonts/serif.woff2" as="font" type="font/woff2" crossorigin><style>${STYLE}</style></head><body><main>${MAST}${body}${footer}</main></body></html>`,
    { status, headers: { ...HEADERS, "Content-Type": "text/html; charset=utf-8" } },
  );
}

function notice(status: number, title: string, text: string) {
  return page(status, `${title} · 稷下`, `<h1>${title}</h1><p class="sub">${text}</p>`);
}

const NUMERALS = "〇一二三四五六七八九";
const year = (date: string) => [...date.slice(0, 4)].map((d) => NUMERALS[+d]).join("");
const day = (date: string) => `${+date.slice(5, 7)} 月 ${+date.slice(8, 10)} 日`;

function deck(d: Deck) {
  return `<li><a class="deck" href="/${d.name}/"><img src="/${d.name}/cover.webp" alt="" width="640" height="360" loading="lazy" decoding="async"><time datetime="${d.date}">${day(d.date)}</time><strong>${escape(d.title)}</strong>${d.info ? `<p>${escape(d.info)}</p>` : ""}<span class="meta">${escape(d.author)} · ${d.slides} 页</span></a></li>`;
}

async function index(request: Request, env: Env, email: string) {
  const res = await env.ASSETS.fetch(new URL("/decks.json", request.url));
  if (!res.ok) throw new Error(`decks.json answered ${res.status}`);
  const decks = await res.json<Deck[]>();
  const years = Map.groupBy(decks, (d) => d.date.slice(0, 4));
  const list = [...years.values()]
    .map((group) => `<h2><span>${year(group[0].date)}</span><span>${group.length} 份</span></h2><ol>${group.map(deck).join("")}</ol>`)
    .join("");
  return page(
    200,
    "稷下 · NBTCA 讲稿",
    `<h1>协会的讲座、分享和培训，讲稿都留在这里。</h1>
<p class="sub">没赶上现场，可以在这里补上；准备开讲，可以从别人的讲稿起步。</p>
${list || `<h2><span>讲稿</span></h2><p class="row sub">还没有讲稿。</p>`}
<h2><span>关于</span></h2>
<div class="row"><span class="label">稷下</span><p>战国时，齐国在都城临淄的稷门下设学宫，各家学者都可以来讲学、辩论，后人说那是百家争鸣的年代。协会借用这个名字：会一门手艺的社员上台讲，听的人随时提问，讲完的稿子留给后来的人。</p></div>
<div class="row"><span class="label">放映</span><p>打开讲稿后，按 F 全屏，按 O 看全部页面。上台时在讲稿地址后面加上 /presenter，打开演讲者视图，备注和计时都在里面。</p></div>
<div class="row"><span class="label">想讲一次</span><p>先<a href="https://github.com/nbtca/jixia/issues/new?template=talk.yml">提一个选题</a>，或者直接<a href="https://github.com/nbtca/jixia#add-a-deck">交一份讲稿</a>。合并进 main 后自动上线。</p></div>`,
    `<footer><span>源代码在 <a href="https://github.com/nbtca/jixia">nbtca/jixia</a> 公开，讲稿只对社员开放。</span><span>${escape(email)}，<a href="/cdn-cgi/access/logout">退出</a></span></footer>`,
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
  if (res.status === 404) return notice(404, "找不到这份讲稿", `地址可能写错了，或者讲稿已经改名。<a href="/">回到讲稿列表</a>`);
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
    // The sign-in notice uses the index font and icon, so they and robots.txt are served without a session.
    if (["/robots.txt", "/fonts/serif.woff2", "/favicon.svg"].includes(url.pathname)) return env.ASSETS.fetch(request);
    const email = await member(request);
    if (!email) {
      return notice(403, "只对社员开放", "用 NBTCA 账号登录后再打开这个页面。");
    }
    if (url.pathname === "/") return index(request, env, email);
    if (url.pathname === "/decks.json") return notice(404, "找不到这个页面", `<a href="/">回到讲稿列表</a>`);
    return asset(request, url, env);
  },
} satisfies ExportedHandler<Env>;
