import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const decksDir = join(root, "decks");
const dist = join(root, "dist");
const reserved = new Set(["decks.json", "robots.txt", "cdn-cgi"]);
const images = new Set([".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tif", ".tiff", ".heic", ".avif"]);

const cli = createRequire(import.meta.url).resolve("@slidev/cli/package.json");
const { load } = await import(createRequire(cli).resolve("@slidev/parser/fs"));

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
  if (headmatter.theme !== "nbtca") problems.push(`decks/${name}/slides.md: 开头要写 theme: nbtca`);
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

const day = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));
const entries = [];
for (const { name, dir, data } of loaded) {
  execFileSync(join(root, "node_modules/.bin/slidev"), ["build", "slides.md", "--base", `/${name}/`, "--out", join(dist, name)], {
    cwd: dir,
    stdio: "inherit",
  });
  // Static Assets only reads _redirects at the root; the Worker handles deck routing.
  rmSync(join(dist, name, "_redirects"), { force: true });
  const { headmatter, slides } = data;
  entries.push({
    name,
    title: String(headmatter.title),
    author: String(headmatter.author),
    date: day(headmatter.date),
    slides: slides.length,
  });
}

entries.sort((a, b) => b.date.localeCompare(a.date));
writeFileSync(join(dist, "decks.json"), JSON.stringify(entries));
writeFileSync(join(dist, "robots.txt"), "User-agent: *\nDisallow: /\n");
const size = (dir) => files(dir).reduce((n, f) => n + statSync(f).size, 0);
for (const e of entries) console.log(`${e.name}: ${(size(join(dist, e.name)) / 1024).toFixed(0)} KB`);
