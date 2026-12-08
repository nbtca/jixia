---
title: 在 NBTCA 写文档和博客
author: m1ngsama
date: 2026-12-02
info: 给刚入会的同学。在文档站改一页文档，给协会博客投一篇稿，不会编程也能做到。
layout: cover
colorSchema: dark
transition: fade
mdc: true
aspectRatio: 16/9
canvasWidth: 1280
fonts:
  provider: none
---

# 在 NBTCA<br><span class="lit">写文档和博客</span>

给刚入会的同学。不会编程也能写。

<!--
开场：今天讲的两件事，写文档和写博客，都不需要会编程。
-->

---
layout: statement
---

# 你踩过的坑，<br>下一个人<span class="lit">不必再踩</span>。

协会的文档站和博客，每一页都是社员写的。

<!--
这一页停一下。可以举文档站里《申请第二课堂学分》那一页：办过的人写下来，后来的人照着办。
-->

---

# 文档站和博客

<div class="grid grid-cols-2 gap-12 mt-8">
<div v-click>
  <img src="/docs-home.webp" alt="文档站首页，标题是计算机协会文档" class="shot">
  <h3 class="mt-6">docs.nbtca.space</h3>
  <p class="muted text-lg">事情怎么办，技术怎么学。大家一起维护，谁都能在网页上改。</p>
</div>
<div v-click>
  <img src="/blog.webp" alt="协会博客列表，最新两篇是 AnimaVN 和 ASCII 艺术" class="shot">
  <h3 class="mt-6">nbtca.space/blog</h3>
  <p class="muted text-lg">学习笔记、活动回顾、读书心得。一篇一个作者，署你的名。</p>
</div>
</div>

<!--
博客最新一篇 AnimaVN 指南就是社员投的稿，后面会拿它当例子。
-->

---

# 你写的东西，所有人都看得到

<ul class="rules mt-8">
  <li v-click>不写手机号、学号和班级。<p>文章公开，修改记录也一直保留，删掉了还能翻出来。</p></li>
  <li v-click>每次提交都有人审。<p>意见针对内容。照着改完，推到同一个 PR 就行。</p></li>
  <li v-click>一个 PR 只放一篇文章。<p>不顺手改别的文件，审稿的人才看得清。</p></li>
</ul>

---
clicks: 4
---

# 一篇文章怎么上线

<GitFlow />

<!--
每点一下走一步：复制仓库，在分支上写，开 PR，按意见改，合并。
想弄明白原理，课后读文档站的《Git 的理念与模型》：https://docs.nbtca.space/tutorial/git-concepts.html
-->

---
layout: section
---

<span class="kicker">第一步</span>

# 先写自己

在 dev101 交一段自我介绍，五分钟走完一次投稿。

---
clicks: 3
---

# 在 dev101 交一段自我介绍

<Steps class="mt-6" :items="[
  { text: '打开 <code>members/</code>，单击 Add file → Create new file，同意 Fork。', img: '/gh-members.webp', alt: 'dev101 仓库的 members 文件夹，现在只有一个占位文件', caption: 'github.com/nbtca/dev101/tree/main/members' },
  { text: '文件名填 <code>你的 GitHub 用户名.md</code>，贴上 README 里的模板。', img: '/gh-template.webp', alt: 'dev101 README 里的自我介绍模板，四项元信息加一段正文', caption: 'README 第二步里的模板' },
  { text: '单击 Commit changes，再单击 Create pull request。', img: '/dev101.webp', alt: 'dev101 仓库首页', caption: '提交后回到仓库页，顶部出现创建 PR 的按钮' },
  { text: '自动检查会用中文指出要改的地方。通过后，社员审稿合并。', img: '/dev101-check.webp', alt: '自动检查的输出：members/octocat.md 有两处问题，joined 要写成 2026-09 这样的年份和月份，图片缺少说明文字', caption: '没通过时，单击 Details 就能看到这样的说明' },
]" />

---

# 模板填好是这样

````md magic-move {lines: true}
```markdown
---
name: "你想被怎么称呼"
github: "你的 GitHub 用户名"
major: "你的专业"
joined: 2026-09
---

用一两句话介绍自己。
```
```markdown
---
name: "小林"
github: "octocat"
major: "数字媒体技术"
joined: 2026-09
---

喜欢拍照，想学怎么把活动照片做成网页相册。

![社团招新现场的一张合影](https://example.com/photo.webp)
```
````

<p class="source" v-click><code>github</code> 要和文件名一致，<code>joined</code> 只写年月。图片可以不放，要放就用 <code>https://</code> 开头的网址，方括号里写一句说明。</p>

<!--
先展示模板，再点一下变成填好的样子。检查规则来自 dev101 的 scripts/check.mjs，正文至少 20 个字。
-->

---
layout: section
---

<span class="kicker">第二步</span>

# 改一页文档

不用装软件，浏览器里就能改。

---
clicks: 4
---

# 在网页上改文档

<Steps class="mt-6" :items="[
  { text: '打开要改的页面，单击右上角的“登录后在本页编辑”。', img: '/step-entry.webp', alt: '页面右上角的编辑入口，写着登录后在本页编辑和登录后新建一页', caption: '用 GitHub 账号登录，回来后入口变成“在本页编辑”' },
  { text: '再单击“在本页编辑”。左边写，右边实时预览。', img: '/step-toolbar.webp', alt: '打开的编辑器，左边是 Markdown 源码，右边是实时预览，顶部是工具栏和提交按钮', caption: '工具栏能插入标题、链接和图片，图片会自动转成 WebP' },
  { text: '格式写错时，那一行会标红，下面写着怎么改。', img: '/step-error.webp', alt: '编辑器里一行写成了“##补充”，下方红色提示 MD018 井号后需要空格，在井号和标题文字之间加一个空格', caption: '这里少了一个空格，改好之前不能提交' },
  { text: '改好以后，预览马上恢复正常。', img: '/step-fixed.webp', alt: '左边源码写成“## 补充”，右边预览显示成一个小标题', caption: '“##补充”改成“## 补充”，预览里成了小标题' },
  { text: '单击“提交”，用一句话说明改了什么。', img: '/step-dialog.webp', alt: '提交修改的对话框，修改说明填了“补充 DEV101 第一期的主题”，下面有取消、存为草稿和提交修改三个按钮', caption: '在“我的提交”里能看到它在审、已上线还是没通过' },
]" />

---

# 新页面放进哪个板块

<p class="muted">单击“登录后新建一页”，再选板块。</p>

| 板块 | 收什么 | 例子 |
| --- | --- | --- |
| 手册 | 一件事从头到尾怎么做，照着就能做成 | 《写一页文档》 |
| 教程 | 一项技术的原理和术语 | 《Git 的理念与模型》 |
| 流程 | 报销、借教室、申请学分这类协会事务 | 《申请第二课堂学分》 |
| 概念库 | 站内常出现的名词，一条解释一个 | 《dev101》 |
| 存档 | 会议纪要和活动记录，只记当时发生了什么 | 会议纪要 |

<div class="source">文件名就是网址。提交前，把自动生成的 <code>draft-</code> 文件名改成小写英文加连字符。</div>

---

# 手册教人做，教程教人懂

<div class="compare mt-10">
<div>

### 手册

1. 打开要改的页面。
2. 单击“登录后在本页编辑”。
3. 改完单击“提交”。

<p class="mt-6">读者想把事做成。每一步都要能照着点。</p>

</div>
<div>

### 教程

分支是从某次提交分出去的一条线。在分支上改的东西不会影响主线，直到它被合并回去。

<p class="mt-4">读者想弄懂一个概念。写原理和术语，不写操作步骤。</p>

</div>
</div>

<!--
同一个话题常常两种都要写。《写一页文档》是手册，《Git 的理念与模型》是教程。
-->

---

# AI 可以起草，<br>事实要你来核对

<div class="compare mt-10">
<div class="good">

### 交给 AI

- 起草初稿，理顺段落
- 把口头说明整理成步骤
- 用 `nbtca-docs-review` 先查一遍格式

</div>
<div class="bad" v-click>

### 留给自己

- 每个事实、命令和链接都亲手核对
- 拿不准的写成〔待核实：……〕
- 存档板块不放 AI 写的内容

</div>
</div>

<!--
详见文档站的《用 AI 帮忙写文档》和《让 AI 审一页文档》，都在 tutorial/manual 下面。
-->

---
layout: section
---

<span class="kicker">第三步</span>

# 投一篇博客

你学会的、做过的、读过的，都能写。

---

# 写博客之前

<div class="grid grid-cols-[1fr_1fr] gap-12 mt-4 items-center">
<ul class="rules">
  <li v-click>署名用昵称和 GitHub 主页。<p>不写真名、班级和学号。</p></li>
  <li v-click>图片自己截，自己拍。<p>网上搜来的图大多有版权。</p></li>
  <li v-click>教程里的每一步，自己先做一遍。<p>示例代码要能跑，读者才不会卡住。</p></li>
</ul>
<div>
  <img src="/post-head.webp" alt="博客文章《字符的形状，终端的秩序》的开头，有分类、日期、标题、简介和标签" class="shot">
  <div class="source">社员发过的一篇文章。开头依次是分类、日期、标题、简介和标签。</div>
</div>
</div>

---

# 文章开头的元信息

<div class="grid grid-cols-[1.35fr_1fr] gap-12 items-start mt-6">

```markdown {2|3-5|6-8|9-11|12|all}{lines: true}
---
layout: "../../layouts/MarkdownPost.astro"
title: "文章标题"
pubDate: 2026-12-02
description: "一两句话，显示在博客列表里"
author:
  name: "你的昵称"
  url: "https://github.com/你的用户名"
cover:
  url: "https://nbtca.space/images/posts/文章名/cover.webp"
  alt: "一句话描述封面"
tags: ["标签一", "标签二"]
---
```

<Explain :notes="[
  { tag: 'layout', text: '照抄。它决定文章用哪套版式。' },
  { tag: '标题、日期和简介', text: '显示在博客列表和文章开头。简介一两句就够。' },
  { tag: '署名', text: '写昵称和 GitHub 主页。' },
  { tag: '封面', text: '可以不放。要放就写完整网址，下一页讲原因。' },
  { tag: '标签', text: '第一个标签会显示成文章分类。' },
  { tag: '整段', text: '改成自己的内容，贴在文件最开头。' },
]" />

</div>

---
layout: fact
---

# <span class="bad-text">1.7 MB</span>

有篇文章的封面写成了本地路径，<br>协会首页从 281 KB 涨到了这么大。

<!--
这是真事，出自 nbtca/Home#176 的审稿留言。
-->

---
clicks: 2
---

# 一行路径的代价

<PageWeight />

<div v-click="2" class="source mt-12">审稿人在 <a href="https://github.com/nbtca/Home/pull/176">nbtca/Home#176</a> 指出了这个问题。同一次修改里，九张配图转成 WebP，从 2.8 MB 降到 530 KB。</div>

---

# 封面写完整网址

<div class="compare mt-10">
<div class="bad">

### 本地路径

```yaml
cover:
  url: "../../assets/cover.png"
```

首页变重，分享到群里也不显示封面。

</div>
<div class="good">

### 完整网址

```yaml
cover:
  url: "https://nbtca.space/images/posts/文章名/cover.webp"
```

图片放进 `public/images/posts/`，用 WebP，每张不超过 500 KB。

</div>
</div>

---

# 每张图配一句说明

<div class="compare mt-10">
<div class="bad">

### 图没加载出来时

```markdown
![](https://nbtca.space/images/posts/demo/1.webp)
```

<div class="alt"><div class="i-carbon:image" />图片</div>

</div>
<div class="good" v-click>

### 写了说明以后

```markdown
![设置页面，代理一栏填了 127.0.0.1:7890](https://nbtca.space/images/posts/demo/settings.webp)
```

<div class="alt"><div class="i-carbon:image" />设置页面，代理一栏填了 127.0.0.1:7890</div>

</div>
</div>

<!--
虚线框里是图片没加载出来时读者看到的样子，读屏软件念的也是这句话。文件名同样按内容起，用小写英文加连字符。
-->

---
clicks: 3
---

# 在网页上投稿

<Steps class="mt-6" :items="[
  { text: '在 nbtca/Home 单击 Fork，复制一份仓库。', img: '/gh-pr-head.webp', alt: 'nbtca/Home 仓库里一个已合并的投稿 PR，从投稿人的 post/animavn-guide 分支合并进 main', caption: '投稿从你的副本合并进协会的 main' },
  { text: '在 <code>src/pages/posts/</code> 新建 <code>文章名.md</code>。', img: '/gh-posts.webp', alt: 'nbtca/Home 的 src/pages/posts 文件夹，里面是各篇文章的 Markdown 文件', caption: '文件直接放在 posts 下，名字用小写英文加连字符' },
  { text: '在 <code>public/images/posts/</code> 上传图片。', img: '/cover-example.webp', alt: '《ASCII 艺术与 TUI 设计调研》的封面，深色背景上一个用字符拼成的 @', caption: '这张封面是 WebP，只有 61 KB' },
  { text: '单击 Contribute，再单击 Open pull request。', img: '/pr.webp', alt: 'PR #176 的页面，显示已合并，下方是投稿说明和审稿留言', caption: '审稿意见改完，推到同一个分支，PR 自动更新' },
]" />

---

# 在电脑上投稿

<div class="grid grid-cols-[1.35fr_1fr] gap-12 items-start mt-6">

```bash {1-3|4-5|6-8|9|all}
gh repo fork nbtca/Home --clone
cd Home && pnpm install
git switch -c post/文章名
pnpm dev     # 边写边看效果
pnpm build   # 提交前确认能构建
git add .
git commit -m "post: 文章标题"
git push -u origin post/文章名
gh pr create --repo nbtca/Home
```

<Explain :notes="[
  { tag: '准备', text: '复制仓库到自己账号，拉到本地，开一个分支。' },
  { tag: '边写边看', text: '写的时候开着 <code>pnpm dev</code>。提交前跑一遍 <code>pnpm build</code>。' },
  { tag: '提交', text: '提交改动，推到你的副本。' },
  { tag: '开 PR', text: '向 nbtca/Home 开 PR，等审稿。' },
  { tag: '再查一遍', text: '博客的 PR 没有自动检查。提交前，对着元信息和图片的要求自己看一遍。' },
]" />

</div>

---
layout: end
---

# 今晚就能交第一篇

<ol class="todo">
  <li v-click><span><a href="https://github.com/signup">注册 GitHub</a>，有教育邮箱就用它。</span></li>
  <li v-click><span>在 <a href="https://github.com/nbtca/dev101">dev101</a> 交一段自我介绍。</span></li>
  <li v-click><span>在<a href="https://docs.nbtca.space">文档站</a>改掉一处错字。</span></li>
  <li v-click><span>想好题目，给<a href="https://nbtca.space/blog">博客</a>投一篇。</span></li>
</ol>

<!--
相关文档：《写一页文档》docs.nbtca.space/tutorial/manual/writing-documents.html，《撰写并发布你的第一篇 NBTCA 博客》docs.nbtca.space/process/2025/nbtca-post.html。
-->
