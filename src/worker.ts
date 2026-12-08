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

// A 12-column grid (Müller-Brockmann): the feature takes 8 + 4 columns and cards take 4, so every edge shares a column line.
// Space above and below the content is 1:2 (Tschichold), and line heights and gaps are multiples of 4 px.
const STYLE = `@font-face{font-family:"Jixia Serif";src:url(/fonts/serif.woff2) format("woff2");font-weight:400 900;font-display:swap}
:root{color-scheme:light dark;--bg:#121211;--card:#1c1c1a;--label:#ede7db;--label2:#b3ac9f;--label3:#8f897e;--sep:rgb(237 231 219/.12);--tint:#94b8f2;--fill:#2563c9;--on-fill:#fff;--serif:"Jixia Serif","Songti SC","Noto Serif SC",serif;--sans:-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;--m:clamp(16px,4vw,40px)}
@media (prefers-color-scheme:light){:root{--bg:#f6f3ec;--card:#ece7dc;--label:#1d1c1a;--label2:#4f4a43;--label3:#6b665d;--sep:rgb(29 28 26/.12);--tint:#124689;--fill:#124689}}
@media (prefers-contrast:more){:root{--label2:var(--label);--label3:var(--label);--sep:var(--label)}}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{min-height:100svh;padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);display:flex;flex-direction:column;background:var(--bg);color:var(--label);font:17px/28px var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.wrap{width:min(68rem,100% - 2*var(--m));margin:0 auto}
.i{width:1em;height:1em;flex:none}
.cap{font-size:13px;line-height:20px;color:var(--label2);font-variant-numeric:tabular-nums}

header{border-bottom:1px solid var(--sep)}
header .wrap{display:flex;justify-content:space-between;align-items:center;height:52px}
.brand{display:flex;align-items:center;min-height:44px;gap:8px;font:600 17px/1 var(--serif);letter-spacing:.08em}
.logo{width:28px;height:28px;background:var(--label);mask:url(/logo.svg) center/contain no-repeat}
.who{display:flex;align-items:center;gap:16px}
.who a{display:inline-flex;align-items:center;min-height:44px;font-size:13px;color:var(--tint)}

main{flex:1;display:flex;flex-direction:column}
main::before{content:"";flex:1 0 32px}
main::after{content:"";flex:2 0 64px}
.intro{margin-bottom:32px}
h1{font:600 34px/44px var(--serif);font-feature-settings:"halt"}
.intro p{margin-top:4px;color:var(--label2)}

.cols{display:grid;grid-template-columns:repeat(12,1fr);gap:24px}
.shot{display:block;aspect-ratio:16/9;overflow:hidden;border-radius:12px;background:#000;box-shadow:0 0 0 1px var(--sep)}
.shot img{display:block;width:100%;height:100%;object-fit:cover}
@media (prefers-color-scheme:dark){.shot img{filter:brightness(.9)}}
.feature .shot{grid-column:span 8}
.panel{grid-column:span 4;display:flex;flex-direction:column}
.panel h2{margin-top:8px;font:600 22px/32px var(--serif);font-feature-settings:"halt"}
.panel p{margin-top:8px;font-size:15px;line-height:24px;color:var(--label2)}
.panel .who-what{margin-top:8px}
.panel .foot{margin-top:auto;padding-top:24px}
.hint{display:flex;gap:16px;margin-bottom:16px;color:var(--label3)}
.hint span{display:inline-flex;align-items:center;gap:6px}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 20px;border-radius:22px;font-size:15px;font-weight:600;color:var(--tint);background:var(--sep);transition:filter .15s,transform .1s}
.btn.primary{background:var(--fill);color:var(--on-fill)}
.btn:active{transform:scale(.97);filter:brightness(.9)}
:focus-visible{outline:2px solid var(--tint);outline-offset:3px;border-radius:6px}
kbd{display:inline-grid;place-content:center;min-width:20px;height:20px;padding:0 5px;border-radius:5px;box-shadow:0 0 0 1px var(--sep);font:600 11px/1 var(--sans);color:var(--label2)}

.all{margin-top:48px}
.all h2{font:600 22px/32px var(--serif);padding-bottom:16px;border-bottom:1px solid var(--sep)}
.grid{margin-top:24px;row-gap:32px;list-style:none}
.card{grid-column:span 4}
.card h3{margin-top:8px;font:600 15px/24px var(--serif);font-feature-settings:"halt"}

footer{border-top:1px solid var(--sep)}
footer .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:4px 0}
footer nav{display:flex;align-items:center;gap:12px}
footer a{color:var(--tint)}footer nav span a{display:inline-block;padding:12px 0;margin:-12px 0}
.gh{display:grid;place-content:center;width:44px;height:44px;margin-right:-12px;color:var(--label2)!important}
.gh .i{width:20px;height:20px}

@media (hover:hover){.btn:hover{filter:brightness(1.08)}.card a:hover h3,.panel h2 a:hover{color:var(--tint)}.who a:hover,footer nav span a:hover{text-decoration:underline}.gh:hover{color:var(--label)!important}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
@media (max-width:900px){.feature .shot,.panel{grid-column:1/-1}.panel .foot{padding-top:16px}.card{grid-column:span 6}}
@media (max-width:720px){.cols{gap:16px}.hint,footer .wrap>span,.who .cap{display:none}main::before{flex-basis:16px}main::after{flex-basis:32px}.intro{margin-bottom:16px}h1{font-size:26px;line-height:36px}.intro p{font-size:15px;line-height:24px}}
@media (max-width:480px){.card{grid-column:1/-1}}`;

const LINK = { repo: "https://github.com/nbtca/jixia", topic: "https://github.com/nbtca/jixia/issues/new?template=talk.yml", deck: "https://github.com/nbtca/jixia#add-a-deck" };

const PLAY = `<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M232.4 114.49L88.32 26.35a16 16 0 0 0-16.2-.3A15.86 15.86 0 0 0 64 39.87v176.26A15.94 15.94 0 0 0 80 232a16.07 16.07 0 0 0 8.36-2.35l144.04-88.14a15.81 15.81 0 0 0 0-27Z"/></svg>`;
// GitHub's mark, from github.com/logos.
const GITHUB = `<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>`;

function page(status: number, title: string, body: string, email = "") {
  const who = email ? `<div class="who"><span class="cap">${escape(email)}</span><a href="/cdn-cgi/access/logout">退出登录</a></div>` : "";
  return new Response(
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#121211" media="(prefers-color-scheme: dark)"><meta name="theme-color" content="#f6f3ec" media="(prefers-color-scheme: light)"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><title>${escape(title)}</title><link rel="preload" href="/fonts/serif.woff2" as="font" type="font/woff2" crossorigin><style>${STYLE}</style></head><body>
<header><div class="wrap"><a class="brand" href="/"><span class="logo" aria-hidden="true"></span>稷下</a>${who}</div></header>
<main><div class="wrap">${body}</div></main>
<footer><div class="wrap cap"><span>浙大宁波理工学院计算机协会</span><nav><span>想讲一次？<a href="${LINK.topic}">提个选题</a> 或 <a href="${LINK.deck}">直接交稿</a></span><a class="gh" href="${LINK.repo}" aria-label="GitHub 上的源代码" title="源代码">${GITHUB}</a></nav></div></footer>
</body></html>`,
    { status, headers: { ...HEADERS, "Content-Type": "text/html; charset=utf-8" } },
  );
}

function notice(status: number, title: string, text: string, back = false) {
  const action = back ? `<div class="actions" style="margin-top:24px"><a class="btn" href="/">回到首页</a></div>` : "";
  return page(status, `${title} · 稷下`, `<section class="intro"><h1>${title}</h1><p>${text}</p>${action}</section>`);
}

const date = (d: string) => `${d.slice(0, 4)}年${+d.slice(5, 7)}月${+d.slice(8, 10)}日`;
const shot = (d: Deck, eager = false) => `<a class="shot" href="/${d.name}/"${eager ? "" : ` tabindex="-1"`}><img src="/${d.name}/cover.webp" alt="" width="1280" height="720"${eager ? ` fetchpriority="high"` : ` loading="lazy"`} decoding="async"></a>`;

function feature(d: Deck) {
  return `<article class="feature cols">${shot(d, true)}<div class="panel"><p class="cap">最新 · <time datetime="${d.date}">${date(d.date)}</time></p><h2><a href="/${d.name}/">${escape(d.title)}</a></h2>${d.info ? `<p>${escape(d.info)}</p>` : ""}<p class="cap who-what">${escape(d.author)} · ${d.slides} 页</p><div class="foot"><p class="hint cap"><span><kbd>F</kbd>全屏</span><span><kbd>O</kbd>总览</span><span><kbd>Esc</kbd>退出</span></p><div class="actions"><a class="btn primary" href="/${d.name}/">${PLAY}观看</a><a class="btn" href="/${d.name}/presenter">演讲者视图</a></div></div></div></article>`;
}

const card = (d: Deck) =>
  `<li class="card"><a href="/${d.name}/"><span class="shot"><img src="/${d.name}/cover.webp" alt="" width="1280" height="720" loading="lazy" decoding="async"></span><h3>${escape(d.title)}</h3><p class="cap"><time datetime="${d.date}">${date(d.date)}</time> · ${escape(d.author)}</p></a></li>`;

async function index(request: Request, env: Env, email: string) {
  const res = await env.ASSETS.fetch(new URL("/decks.json", request.url));
  if (!res.ok) throw new Error(`decks.json answered ${res.status}`);
  const [top, ...rest] = await res.json<Deck[]>();
  const all = rest.length ? `<section class="all"><h2>全部讲稿</h2><ol class="grid cols">${rest.map(card).join("")}</ol></section>` : "";
  return page(
    200,
    "稷下 · NBTCA 讲稿",
    `<section class="intro"><h1>讲过的，都在这里。</h1><p>NBTCA 每一场分享的讲稿，只对社员开放。</p></section>${top ? feature(top) + all : `<p class="cap">还没有讲稿。</p>`}`,
    email,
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
  if (res.status === 404) return notice(404, "找不到这份讲稿", "地址可能写错了，或者讲稿已经改名。", true);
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
    // The sign-in notice uses the index font and icon, so they, the logo and robots.txt are served without a session.
    if (["/robots.txt", "/fonts/serif.woff2", "/favicon.svg", "/logo.svg"].includes(url.pathname)) return env.ASSETS.fetch(request);
    const email = await member(request);
    if (!email) {
      return notice(403, "只对社员开放", "用 NBTCA 账号登录后再打开这个页面。");
    }
    if (url.pathname === "/") return index(request, env, email);
    if (url.pathname === "/decks.json") return notice(404, "找不到这个页面", "这个地址没有内容。", true);
    return asset(request, url, env);
  },
} satisfies ExportedHandler<Env>;
