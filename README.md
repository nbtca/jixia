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
- **A site with a style of its own.** The index takes its look from the name:
  a Song serif on dark ink and a red seal, set on a grid counted in characters.
- **Members only, checked twice.** Cloudflare Access signs members in with
  their NBTCA account, and the Worker verifies the Access token on every
  request, so a misconfigured Access application still keeps the site closed.
- **Merge to publish.** A pull request is checked by CI. Once it is merged into
  `main`, the deck is live.

<img alt="The ppt.nbtca.space index: a red seal, the line 协会的讲座、分享和培训，讲稿都留在这里, decks grouped by year with their first slide, and notes on the name, presenting, and giving a talk" src="docs/index.webp" width="820">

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
through every slide. It adds a home button to the deck's toolbar, and it
remembers the last slide shown so the index can offer to continue from there. PDF download stays off unless a deck turns it on.

## The site

The index and the sign-in notice are rendered by the Worker in
`src/worker.ts`. They have one job each: list the decks, and say who may see
them. The style comes from the name: a red seal, headlines in Noto Serif SC,
paper-coloured text `#ebe5d9` on ink `#121211`.

The page is set on a character grid, the way Chinese books are. The column is
a whole number of 17 px characters (40 on a desktop, fewer on a phone, never a
fraction), and every block is a whole number of 30 px lines, so text that
starts on the grid stays on it. Rules are drawn as backgrounds and add no
height. Paragraphs are justified, which only stays even because the column is
a whole number of characters. Punctuation in headlines is set half-width.

Each deck in the list shows its first slide, which the build renders with
Slidev's exporter and saves as a 640 px WebP of a few KB. Decks are grouped by
year, with the year in Chinese numerals as on a book's colophon. The footer
names the signed-in account and links to sign out. Decks get the seal as their
icon and "· 稷下" in place of Slidev's "- Slidev" in the tab title.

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
