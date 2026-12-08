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
.out{display:inline-flex;gap:.3em;align-items:center;margin-left:.8em;text-decoration:none}.out:hover{color:var(--paper)}
code{font:.88em ui-monospace,"SF Mono",Menlo,monospace;color:var(--paper)}
.i{width:1em;height:1em;vertical-align:-.14em;flex:none}
.ext{margin-left:.1em;width:.8em;height:.8em;opacity:.6;transition:opacity .2s,transform .2s}
a:hover .ext{opacity:1;transform:translate(1px,-1px)}
kbd{display:inline-grid;place-content:center;min-width:1.5em;height:1.4em;margin:0 .2em;padding:0 .3em;border-radius:4px;background:rgb(235 229 217/.08);box-shadow:inset 0 -1px 0 rgb(235 229 217/.18),0 0 0 1px rgb(235 229 217/.14);font:500 .8rem/1 var(--sans);color:var(--paper);vertical-align:.05em}
.meta{display:flex;gap:1.2em}.meta span{display:inline-flex;gap:.35em;align-items:center}
footer span{display:inline-flex;gap:.4em;align-items:center}
::selection{background:rgb(196 64 47/.45);color:#fff}
@media (max-width:640px){html{font-size:16px}.row{grid-template-columns:1fr}.row p{grid-column:1}.deck{grid-template-columns:1fr}.deck img{grid-row:auto;height:auto;aspect-ratio:16/9;margin-bottom:calc(var(--lh)/2)}footer{flex-direction:column;gap:0}}`;

// Phosphor Icons, regular weight (MIT), from @iconify-json/ph.
const ICONS = {
  github: `<path fill="currentColor" d="M208.31 75.68A59.78 59.78 0 0 0 202.93 28a8 8 0 0 0-6.93-4a59.75 59.75 0 0 0-48 24h-24a59.75 59.75 0 0 0-48-24a8 8 0 0 0-6.93 4a59.78 59.78 0 0 0-5.38 47.68A58.14 58.14 0 0 0 56 104v8a56.06 56.06 0 0 0 48.44 55.47A39.8 39.8 0 0 0 96 192v8H72a24 24 0 0 1-24-24a40 40 0 0 0-40-40a8 8 0 0 0 0 16a24 24 0 0 1 24 24a40 40 0 0 0 40 40h24v16a8 8 0 0 0 16 0v-40a24 24 0 0 1 48 0v40a8 8 0 0 0 16 0v-40a39.8 39.8 0 0 0-8.44-24.53A56.06 56.06 0 0 0 216 112v-8a58.14 58.14 0 0 0-7.69-28.32M200 112a40 40 0 0 1-40 40h-48a40 40 0 0 1-40-40v-8a41.74 41.74 0 0 1 6.9-22.48a8 8 0 0 0 1.1-7.69a43.8 43.8 0 0 1 .79-33.58a43.88 43.88 0 0 1 32.32 20.06a8 8 0 0 0 6.71 3.69h32.35a8 8 0 0 0 6.74-3.69a43.87 43.87 0 0 1 32.32-20.06a43.8 43.8 0 0 1 .77 33.58a8.09 8.09 0 0 0 1 7.65a41.7 41.7 0 0 1 7 22.52Z"/>`,
  out: `<path fill="currentColor" d="M120 216a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h64a8 8 0 0 1 0 16H56v160h56a8 8 0 0 1 8 8m109.66-93.66l-40-40a8 8 0 0 0-11.32 11.32L204.69 120H112a8 8 0 0 0 0 16h92.69l-26.35 26.34a8 8 0 0 0 11.32 11.32l40-40a8 8 0 0 0 0-11.32"/>`,
  ext: `<path fill="currentColor" d="M200 64v104a8 8 0 0 1-16 0V83.31L69.66 197.66a8 8 0 0 1-11.32-11.32L172.69 72H88a8 8 0 0 1 0-16h104a8 8 0 0 1 8 8"/>`,
  user: `<path fill="currentColor" d="M230.92 212c-15.23-26.33-38.7-45.21-66.09-54.16a72 72 0 1 0-73.66 0c-27.39 8.94-50.86 27.82-66.09 54.16a8 8 0 1 0 13.85 8c18.84-32.56 52.14-52 89.07-52s70.23 19.44 89.07 52a8 8 0 1 0 13.85-8M72 96a56 56 0 1 1 56 56a56.06 56.06 0 0 1-56-56"/>`,
  slides: `<path fill="currentColor" d="M216 40h-80V24a8 8 0 0 0-16 0v16H40a16 16 0 0 0-16 16v120a16 16 0 0 0 16 16h39.36l-21.61 27a8 8 0 0 0 12.5 10l29.59-37h56.32l29.59 37a8 8 0 1 0 12.5-10l-21.61-27H216a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16m0 136H40V56h176z"/>`,
};
const icon = (name: keyof typeof ICONS, cls = "i") => `<svg class="${cls}" viewBox="0 0 256 256" aria-hidden="true">${ICONS[name]}</svg>`;
const ext = (href: string, text: string) => `<a href="${href}">${text}${icon("ext", "i ext")}</a>`;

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
  return `<li><a class="deck" href="/${d.name}/"><img src="/${d.name}/cover.webp" alt="" width="640" height="360" loading="lazy" decoding="async"><time datetime="${d.date}">${day(d.date)}</time><strong>${escape(d.title)}</strong>${d.info ? `<p>${escape(d.info)}</p>` : ""}<span class="meta"><span>${icon("user")}${escape(d.author)}</span><span>${icon("slides")}${d.slides} 页</span></span></a></li>`;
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
<div class="row"><span class="label">放映</span><p>打开讲稿后，按<kbd>F</kbd>全屏，按<kbd>O</kbd>看全部页面。上台时在讲稿地址后面加上 <code>/presenter</code>，打开演讲者视图，备注和计时都在里面。</p></div>
<div class="row"><span class="label">想讲一次</span><p>先${ext("https://github.com/nbtca/jixia/issues/new?template=talk.yml", "提一个选题")}，或者直接${ext("https://github.com/nbtca/jixia#add-a-deck", "交一份讲稿")}。合并进 main 后自动上线。</p></div>`,
    `<footer><span>${icon("github")}源代码在 ${ext("https://github.com/nbtca/jixia", "nbtca/jixia")} 公开，讲稿只对社员开放。</span><span>${escape(email)}<a class="out" href="/cdn-cgi/access/logout">${icon("out")}退出</a></span></footer>`,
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
