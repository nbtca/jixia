# Jixia

Slide decks for talks at the Computer Association of NingboTech University
(NBTCA), built with [Slidev](https://sli.dev) and served at
[ppt.nbtca.space](https://ppt.nbtca.space). The source is public. The site is
for members only: every request must carry a Cloudflare Access sign-in through
the NBTCA account.

## The name

稷下 (Jixia) was the academy outside the west gate of Linzi, capital of the
state of Qi, during the Warring States period. Scholars of every school came
there to lecture and to argue in public, which earned it the phrase 百家争鸣,
"a hundred schools contending". This repository is where members take the
stage.

## Add a deck

```sh
mkdir decks/my-talk
$EDITOR decks/my-talk/slides.md
pnpm dev decks/my-talk/slides.md   # live preview at localhost:3030
```

Start `slides.md` with this headmatter:

```yaml
---
theme: nbtca
title: 讲稿标题
author: 你的 GitHub 用户名
date: 2026-12-02
layout: cover
---
```

The directory name becomes the URL, `ppt.nbtca.space/my-talk/`. It may use
lowercase letters, digits and dashes. Open a pull request; once it is merged
into `main`, CI builds and deploys the site.

The build refuses a deck that is missing `title`, `author` or `date`, that does
not use `theme: nbtca`, or that contains PNG, JPEG or other non-WebP images.
Convert screenshots with `cwebp -q 80 in.png -o out.webp`. Put images in the
deck's `public/` directory and refer to them as `/name.webp`.

`decks/writing` is a complete example.

## Theme

`theme/` is the shared look: a dark stage, the NBTCA blue, system fonts, and
large type that reads from the back of a room. Web fonts are off because Google
Fonts is unreachable in mainland China and Chinese font files are megabytes.
PDF export and recording are off for viewers.

| Layout | Use it for |
| --- | --- |
| `cover` | The first slide. Shows the logo, `author` and `date`. |
| `section` | The start of a part of the talk. |
| `statement` | One sentence that carries the slide. |
| `fact` | One large number with a line of context. |
| `image` | A heading over a large screenshot, set with `image:` and `alt:`. |
| `end` | The last slide. |
| `default` | Everything else. Content is centered vertically. |

| Class or component | Effect |
| --- | --- |
| `<span class="lit">` | Fills a headline phrase with the blue gradient. |
| `<span class="kicker">` | A small blue label above a heading. |
| `.compare` with `.bad` and `.good` | Two panels side by side. |
| `.rules` on a `<ul>` | One claim per row, with a `<p>` of detail. |
| `.shot` on an `<img>` | A screenshot with a rounded edge and a blue glow. |
| `<Steps :items>` | A numbered list that swaps a screenshot on each click. |
| `<Explain :notes>` | A note that follows a code block's highlight steps. |

Components that only one deck needs go in that deck's `components/`.

## How it works

`pnpm build` checks every deck, runs `slidev build --base /<deck>/` for each,
and writes `dist/decks.json`, which the Worker in `src/worker.ts` uses to
render the index page.

The Worker runs before every asset. It verifies the `CF_Authorization` token
against the Access team's signing keys and checks its issuer, audience and
expiry, so the site stays closed even if the Access application is
misconfigured. Slide URLs such as `/my-talk/3` fall back to the deck's
`index.html`. Hashed build assets are cached as immutable; everything else is
revalidated.

## Deploy

GitHub Actions builds every pull request and deploys `main` with `wrangler
deploy`. The workflow needs a `CLOUDFLARE_API_TOKEN` secret in the
`production` environment with permission to edit Workers.

`ACCESS_AUD` in `wrangler.jsonc` is the audience tag of the Access application
that protects `ppt.nbtca.space`.

## Local testing

```sh
pnpm install
pnpm build
pnpm exec wrangler dev --var ACCESS_TEAM_DOMAIN:<fake server> --var ACCESS_AUD:test
```

The fake server must answer `/cdn-cgi/access/certs` with a JWKS. Sign an RS256
token with the matching key and send it as the `CF_Authorization` cookie.
