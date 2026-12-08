<div align="center">

<h1>稷下 Jixia</h1>

<p>Slide decks from talks at the Computer Association of NingboTech University (NBTCA).</p>

<p>
  <a href="https://ppt.nbtca.space"><img alt="ppt.nbtca.space" src="https://img.shields.io/badge/live-ppt.nbtca.space-c4402f"></a>
  <a href="https://github.com/nbtca/jixia/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/nbtca/jixia/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://sli.dev"><img alt="Built with Slidev" src="https://img.shields.io/badge/built_with-Slidev-2b90b6"></a>
</p>

<img alt="Four slides from the keynote-style example deck: the cover, a branch diagram, a large figure in red, and a code walkthrough" src="docs/decks.webp" width="820">

</div>

## Why Jixia

In the Warring States period, the state of Qi founded an academy below the Ji
Gate (稷门) of its capital, Linzi. Scholars of every school came to lecture and
argue there in the open, and the era became known for "a hundred schools of
thought contending" (百家争鸣).

NBTCA wants the same thing on a smaller scale. A member who knows a craft gets
up and teaches it, the room asks questions, and the slides stay behind for the
members who come next. This repository holds those slides. Members who missed a
talk can catch up at [ppt.nbtca.space](https://ppt.nbtca.space), and members
preparing one can start from a deck that has already been given.

The source is public. The site is not. It is for members only, so a deck is
always read with its speaker's context and is not passed around without it.

## Highlights

- **Each deck looks the way its speaker wants.** A deck with no styling of its
  own is a plain Slidev deck. A speaker who wants more adds layouts,
  components and CSS inside the deck's own directory, and nothing leaks into
  other decks. [`decks/writing`](decks/writing) is a keynote-style example.
- **An index that stays out of the way.** The latest deck comes first, with
  its cover and a button to watch it. The association's logo is the only brand
  mark, and its blue is the only accent.
- **Members only, checked twice.** Cloudflare Access signs members in with
  their NBTCA account, and the Worker verifies the Access token on every
  request, so a misconfigured Access application still keeps the site closed.
- **Merge to publish.** A pull request is checked by CI. Once it is merged into
  `main`, the deck is live.

<img alt="The ppt.nbtca.space index: the NBTCA logo, the line 讲过的，都在这里, and the latest deck with its cover, summary, keyboard shortcuts and a blue 观看 button" src="docs/index.webp" width="820">

## Add a deck

```sh
pnpm install
mkdir decks/my-talk
$EDITOR decks/my-talk/slides.md
pnpm dev decks/my-talk/slides.md   # preview at localhost:3030
```

Start `slides.md` with this headmatter:

```yaml
---
title: 讲稿标题
author: your-github-username
date: 2026-12-02
info: 一两句话，说给谁讲、讲完能做什么。显示在讲稿列表里。
---
```

`info` is optional.

The directory name becomes the URL, `ppt.nbtca.space/my-talk/`, and may use
lowercase letters, digits and dashes. Put images in `decks/my-talk/public/` and
refer to them as `/name.webp`. Then open a pull request.

The build stops with a message in Chinese when a deck:

- lacks `title`, `author` or `date`,
- contains a PNG, JPEG or other image that is not WebP (convert with
  `cwebp -q 80 in.png -o out.webp`),
- or sits in a directory whose name is not lowercase letters, digits and dashes.

Add `fonts: { provider: none }` to the headmatter unless the deck needs web
fonts. Otherwise Slidev loads them from Google Fonts, which is unreachable in
mainland China.

[`decks/writing`](decks/writing/slides.md) is a complete deck to copy from.

## Styling a deck

With nothing else, a deck uses Slidev's default theme. Everything a deck adds
lives in its own directory, following Slidev's
[project structure](https://sli.dev/custom/directory-structure):

| Path in `decks/<name>/` | What it holds |
| --- | --- |
| `styles/index.css` | CSS for this deck |
| `layouts/*.vue` | Layouts, used with `layout: <name>` on a slide |
| `components/*.vue` | Components, usable in any slide of this deck |
| `public/` | Images and other files, served from the deck's root |

A deck can also pick a published theme with `theme:` in its headmatter, as
long as the theme is added to `package.json` in the same pull request.

[`decks/writing`](decks/writing) is styled like a product keynote: a black
stage, white type large enough for the back row, one accent blue, and
`cover`, `section`, `statement`, `fact` and `end` layouts. Copy what you like
from it.

Every deck also loads the small addon in `addon/`. It makes slide changes
replace the browser history entry, so Back leaves the deck instead of stepping
through every slide. PDF download stays off unless a deck turns it on.

## The site

The index and the sign-in notice are rendered by the Worker in
`src/worker.ts`. They have one job each: list the decks, and say who may see
them. Sizes, contrast and wording follow Apple's Human Interface Guidelines:
a 34 px headline, 17 px body text, 13 px captions, secondary text at 7:1 or
better, and the logo's blue `#124689` as the only accent, filling only the
primary button.

The layout is a 12-column grid. The latest deck takes 8 columns for its cover
and 4 for its text; older decks take 4 columns each, so every edge falls on the
same column lines. With a single deck the page fits on one screen, and the
space above the content is half the space below it, a classical page margin
that puts the content just above the centre. Line heights and gaps are
multiples of 4 px.

Each deck shows its first slide, which the build renders with Slidev's
exporter and saves as a 1280 px WebP. The footer links to proposing a talk,
submitting a deck, and the source on GitHub.

The build keeps only the glyphs these pages use, so the font is about 90 KB
instead of 11 MB.

## How it works

```
decks/<name>/ ──────────┬─ pnpm build ─▶ dist/<name>/          one Slidev build per deck, with cover.webp
Noto Serif SC (pinned) ─┘                dist/decks.json       title, author, date, slide count
                                         dist/fonts/           glyph subset for the site pages

request ─▶ Cloudflare Access ─▶ src/worker.ts ─▶ static assets
           (NBTCA sign-in)      verifies the token, renders the index,
                                and routes /<name>/3 to the deck's index.html
```

The build downloads Noto Serif SC SemiBold from the `Serif2.003` tag of
[notofonts/noto-cjk](https://github.com/notofonts/noto-cjk), checks it against a
pinned SHA-256, and caches it in `node_modules/.cache/jixia`.

The Worker checks the `CF_Authorization` token's RS256 signature against the
Access team's keys, and its issuer, audience and expiry. Hashed build assets
are cached as immutable; everything else is revalidated, so an expired session
cannot replay a cached page.

## Deploy

GitHub Actions builds every pull request and deploys `main` with
`wrangler deploy`. The `production` environment holds a `CLOUDFLARE_API_TOKEN`
for the NBTCA account with permission to edit Workers and the `nbtca.space`
routes.

`ACCESS_AUD` in `wrangler.jsonc` is the audience tag of the Access application
that guards `ppt.nbtca.space`. The application uses the `Member` policy.

## Local testing

```sh
pnpm build
pnpm exec wrangler dev --var ACCESS_TEAM_DOMAIN:<fake server> --var ACCESS_AUD:test
```

The fake server must answer `/cdn-cgi/access/certs` with a JWKS. Sign an RS256
token with the matching key and send it as the `CF_Authorization` cookie.

## Credits

The site uses [Noto Serif SC](https://github.com/notofonts/noto-cjk) under the
SIL Open Font License 1.1. Decks are built with [Slidev](https://sli.dev).
