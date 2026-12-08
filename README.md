<div align="center">

<h1>稷下 Jixia</h1>

<p>Slide decks from talks at the Computer Association of NingboTech University (NBTCA).</p>

<p>
  <a href="https://ppt.nbtca.space"><img alt="ppt.nbtca.space" src="https://img.shields.io/badge/live-ppt.nbtca.space-c4402f"></a>
  <a href="https://github.com/nbtca/jixia/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/nbtca/jixia/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://sli.dev"><img alt="Built with Slidev" src="https://img.shields.io/badge/built_with-Slidev-2b90b6"></a>
</p>

<img alt="Four slides from the first deck: the cover, a branch diagram, a large figure in red, and a code walkthrough" src="docs/decks.webp" width="820">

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

- **Two looks, each for its job.** The site that lists the decks takes its
  style from the name: a Song serif on dark ink, faint bamboo-slip rules and a
  red seal. The decks use a keynote theme built for a projector: a black stage,
  large type, one idea per slide, and the NBTCA blue.
- **Built for the room.** Animations step with the speaker's clicks. Presenter
  notes, timer and drawing work as in any Slidev deck.
- **Members only, checked twice.** Cloudflare Access signs members in with
  their NBTCA account, and the Worker verifies the Access token on every
  request, so a misconfigured Access application still keeps the site closed.
- **Merge to publish.** A pull request is checked by CI. Once it is merged into
  `main`, the deck is live.

<img alt="The ppt.nbtca.space index: a red seal, the title 讲过的课，留在这里, the list of decks, and a note on the name" src="docs/index.webp" width="820">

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
theme: nbtca
title: 讲稿标题
author: your-github-username
date: 2026-12-02
layout: cover
---
```

The directory name becomes the URL, `ppt.nbtca.space/my-talk/`, and may use
lowercase letters, digits and dashes. Put images in `decks/my-talk/public/` and
refer to them as `/name.webp`. Then open a pull request.

The build stops with a message in Chinese when a deck:

- lacks `title`, `author` or `date`,
- does not use `theme: nbtca`,
- contains a PNG, JPEG or other image that is not WebP (convert with
  `cwebp -q 80 in.png -o out.webp`),
- or sits in a directory whose name is not lowercase letters, digits and dashes.

[`decks/writing`](decks/writing/slides.md) is a complete deck to copy from.

## The deck theme

`theme/` is the Slidev theme every deck uses, modeled on product keynotes: a
black stage, white type large enough for the back row, the NBTCA blue as the
only accent, and short entrances on each click.

| Layout | Use it for |
| --- | --- |
| `cover` | The first slide. Shows the logo, `author` and `date`. |
| `section` | The start of a part of the talk. |
| `statement` | One sentence that carries the slide. |
| `fact` | One large figure and a line that explains it. |
| `image` | A heading over a large screenshot, set with `image:` and `alt:`. |
| `end` | The last slide. |
| `default` | Everything else. Content is centered vertically. |

| Class or component | Effect |
| --- | --- |
| `<span class="lit">` | Fills a headline phrase with the blue gradient. |
| `<span class="kicker">` | A small blue label above a heading. |
| `.compare` with `.bad` and `.good` | Two panels side by side. |
| `.rules` on a `<ul>` | One claim per row, with a `<p>` of detail under each. |
| `.shot` on an `<img>` | A screenshot with a rounded edge and a blue glow. |
| `<Steps :items>` | A numbered list that swaps a screenshot on each click. |
| `<Explain :notes>` | A note that follows a code block's highlight steps. |

Components that only one deck needs go in that deck's `components/`.

Decks use the system fonts, because Chinese web fonts are megabytes and Google
Fonts is unreachable in mainland China. PDF export and recording are turned off
for viewers.

## The site

The index and the sign-in notice are rendered by the Worker in
`src/worker.ts`. Their style comes from the name: headlines in Noto Serif SC
on ink `#111110`, paper-coloured text `#ece6da`, a red seal `#c4402f`, and
faint vertical rules like bamboo slips. The build keeps only the glyphs these
pages use, so the font is 72 KB instead of 11 MB.

## How it works

```
decks/<name>/slides.md ─┐
theme/ ─────────────────┼─ pnpm build ─▶ dist/<name>/          one Slidev build per deck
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
