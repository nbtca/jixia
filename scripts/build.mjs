import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import sharp from "sharp";
import subsetFont from "subset-font";

const root = new URL("..", import.meta.url).pathname;
const decksDir = join(root, "decks");
const dist = join(root, "dist");
const reserved = new Set(["decks.json", "robots.txt", "cdn-cgi", "fonts", "favicon.svg"]);
const images = new Set([".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tif", ".tiff", ".heic", ".avif"]);

const cli = createRequire(import.meta.url).resolve("@slidev/cli/package.json");
const { load } = await import(createRequire(cli).resolve("@slidev/parser/fs"));

// The site pages use Noto Serif SC, which is 11 MB, so the build ships only the glyphs they use.
const SERIF = {
  url: "https://raw.githubusercontent.com/notofonts/noto-cjk/Serif2.003/Serif/SubsetOTF/SC/NotoSerifSC-SemiBold.otf",
  sha256: "517d9736136b3b4e9aea742a7e1acda1922aea91a4425bd8db79281934055bf5",
  cache: join(root, "node_modules/.cache/jixia/NotoSerifSC-SemiBold.otf"),
};
const BASIC = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("") + "“”‘’—…·、。，：；！？（）《》「」〔〕→";

async function serif() {
  const sha = (buf) => createHash("sha256").update(buf).digest("hex");
  if (existsSync(SERIF.cache)) {
    const buf = readFileSync(SERIF.cache);
    if (sha(buf) === SERIF.sha256) return buf;
  }
  const res = await fetch(SERIF.url);
  if (!res.ok) throw new Error(`${SERIF.url} answered ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (sha(buf) !== SERIF.sha256) throw new Error(`${SERIF.url} does not match its pinned checksum`);
  mkdirSync(dirname(SERIF.cache), { recursive: true });
  writeFileSync(SERIF.cache, buf);
  return buf;
}

async function writeSubset(source, text, out) {
  const woff2 = await subsetFont(source, [...new Set(BASIC + text)].join(""), { targetFormat: "woff2" });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, woff2);
  writeFileSync(join(dirname(out), "OFL.txt"), readFileSync(join(root, "scripts/noto-serif-ofl.txt")));
}

// Slidev's defaults load a favicon from jsDelivr and end every title in "- Slidev". A deck that sets its own keeps it.
function brand(file) {
  const html = readFileSync(file, "utf8")
    .replace('href="https://cdn.jsdelivr.net/gh/slidevjs/slidev/assets/favicon.png"', 'href="/favicon.svg" type="image/svg+xml"')
    .replaceAll(/( - Slidev)(<\/title>|">)/g, " · 稷下$2");
  writeFileSync(file, html);
}

// The index shows each deck's first slide, so the build renders it in Chromium and keeps a small WebP.
async function cover(name, dir) {
  const out = join(root, "node_modules/.cache/jixia/covers", name);
  rmSync(out, { recursive: true, force: true });
  execFileSync(join(root, "node_modules/.bin/slidev"), ["export", "slides.md", "--format", "png", "--range", "1", "--output", out, "--timeout", "60000"], {
    cwd: dir,
    stdio: ["ignore", "ignore", "inherit"],
  });
  await sharp(join(out, "1.png")).resize(640).webp({ quality: 82 }).toFile(join(dist, name, "cover.webp"));
}

const only = process.argv[2];
const decks = readdirSync(decksDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(decksDir, d.name, "slides.md")))
  .map((d) => d.name)
  .filter((name) => !only || name === only);

const problems = [];
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.name === "node_modules" ? [] : d.isDirectory() ? files(join(dir, d.name)) : [join(dir, d.name)],
  );
}

const loaded = [];
for (const name of decks) {
  const dir = join(decksDir, name);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name) || reserved.has(name)) {
    problems.push(`decks/${name}: 目录名只能用小写字母、数字和连字符`);
  }
  for (const file of files(dir)) {
    if (images.has(extname(file).toLowerCase())) problems.push(`${file.slice(root.length)}: 图片请转成 WebP`);
  }
  const data = await load({ roots: [dir], userRoot: dir }, join(dir, "slides.md"));
  const { headmatter } = data;
  for (const key of ["title", "author", "date"]) {
    if (!headmatter[key]) problems.push(`decks/${name}/slides.md: 开头缺少 ${key}`);
  }
  if (headmatter.date && !/^\d{4}-\d{2}-\d{2}$/.test(String(headmatter.date instanceof Date ? headmatter.date.toISOString().slice(0, 10) : headmatter.date))) {
    problems.push(`decks/${name}/slides.md: date 要写成 2026-12-02 这样的格式`);
  }
  loaded.push({ name, dir, data });
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

const source = await serif();

const day = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));
const entries = [];
for (const { name, dir, data } of loaded) {
  execFileSync(join(root, "node_modules/.bin/slidev"), ["build", "slides.md", "--base", `/${name}/`, "--out", join(dist, name)], {
    cwd: dir,
    stdio: "inherit",
  });
  // Static Assets only reads _redirects at the root; the Worker handles deck routing.
  rmSync(join(dist, name, "_redirects"), { force: true });
  brand(join(dist, name, "index.html"));
  await cover(name, dir);
  const { headmatter, slides } = data;
  entries.push({
    name,
    title: String(headmatter.title),
    author: String(headmatter.author),
    date: day(headmatter.date),
    info: headmatter.info ? String(headmatter.info).trim() : "",
    slides: slides.length,
  });
}

entries.sort((a, b) => b.date.localeCompare(a.date));
writeFileSync(join(dist, "decks.json"), JSON.stringify(entries));
const indexText = readFileSync(join(root, "src/worker.ts"), "utf8") + entries.map((e) => e.title + e.author).join("");
await writeSubset(source, indexText, join(dist, "fonts/serif.woff2"));
writeFileSync(join(dist, "favicon.svg"), readFileSync(join(root, "assets/favicon.svg")));
writeFileSync(join(dist, "robots.txt"), "User-agent: *\nDisallow: /\n");
const size = (dir) => files(dir).reduce((n, f) => n + statSync(f).size, 0);
for (const e of entries) {
  const kb = (file) => (statSync(file).size / 1024).toFixed(0);
  console.log(`${e.name}: ${(size(join(dist, e.name)) / 1024).toFixed(0)} KB, cover ${kb(join(dist, e.name, "cover.webp"))} KB`);
}
