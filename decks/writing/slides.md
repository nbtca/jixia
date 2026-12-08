---
theme: nbtca
title: 在 NBTCA 写文档和博客
author: m1ngsama
date: 2026-12-02
layout: cover
---

# 在 NBTCA<br><span class="lit">写文档和博客</span>

写给刚入会的同学，学什么专业都能写。

<!--
开场先说明：今天讲的两件事，写文档和写博客，都不需要会编程。
-->

---
layout: statement
---

# 你知道的事，<br>写下来就能<span class="lit">帮到下一个人</span>。

协会的文档站和博客，都是社员一篇一篇写出来的。

<!--
举一个身边的例子：申请第二课堂学分的流程，就是有人办过一次以后写进了文档站。
-->

---

<span class="kicker">两个地方</span>

# 文章发在哪里

<div class="grid grid-cols-2 gap-10 mt-10">
<div v-click>
  <img src="/docs-home.webp" alt="文档站首页，标题是计算机协会文档" class="shot">
  <h3 class="mt-6">文档站 <span class="muted font-normal">docs.nbtca.space</span></h3>
  <p class="muted text-lg">协会怎么运作、事情怎么办、技术怎么学。大家一起维护，谁都能在网页上改。</p>
</div>
<div v-click>
  <img src="/blog.webp" alt="协会博客列表，最新三篇是 AnimaVN、ASCII 艺术和约定式提交" class="shot">
  <h3 class="mt-6">博客 <span class="muted font-normal">nbtca.space/blog</span></h3>
  <p class="muted text-lg">学习笔记、活动回顾、工具指南和读书心得。一篇一个作者，署你的名。</p>
</div>
</div>

<!--
可以提一下博客最新一篇 AnimaVN 指南就是社员投的稿，后面会用它当例子。
-->

---

<span class="kicker">动手之前</span>

# 先知道三件事

<ul class="rules mt-8">
  <li v-click>你写的东西是公开的。<p>任何人都能看到，修改记录也会一直保留，所以不要写手机号、学号和班级。</p></li>
  <li v-click>每次提交都有人审。<p>审稿意见针对内容，照着改完，推到同一个 PR 就行。</p></li>
  <li v-click>一个 PR 只做一件事。<p>一篇文章开一个 PR，不顺手改别的文件，审稿人才看得清楚。</p></li>
</ul>

---
clicks: 4
---

<span class="kicker">一次投稿的经过</span>

# 从复制到上线

<GitFlow />

<!--
每点一下走一步：复制仓库，在分支上写，开 PR，按意见改，合并。
想弄明白原理，课后读文档站的《Git 的理念与模型》：https://docs.nbtca.space/tutorial/git-concepts.html
-->

---
layout: section
---

<span class="kicker">第一步</span>

# 在 dev101<br>写一段自我介绍

五分钟就能走完一次完整的投稿。

---
clicks: 3
---

# 在 dev101 写一段自我介绍

<Steps class="mt-8" :items="[
  { text: '打开 <code>members/</code>，单击 Add file → Create new file，同意 Fork。', img: '/gh-members.webp', alt: 'dev101 仓库的 members 文件夹，现在只有一个占位文件', caption: 'github.com/nbtca/dev101/tree/main/members' },
  { text: '文件名填 <code>你的 GitHub 用户名.md</code>，粘贴 README 里的模板。', img: '/gh-template.webp', alt: 'dev101 README 里的自我介绍模板，四项元信息加一段正文', caption: 'README 第二步里的模板' },
  { text: '单击 Commit changes，再单击 Create pull request。', img: '/dev101.webp', alt: 'dev101 仓库首页', caption: '提交后回到仓库页，顶部出现创建 PR 的按钮' },
  { text: '自动检查会用中文指出要改的地方，通过后由社员审稿合并。', img: '/dev101-check.webp', alt: '自动检查的输出：members/octocat.md 有两处问题，joined 要写成 2026-09 这样的年份和月份，图片缺少说明文字', caption: '检查没通过时，单击 Details 就能看到这样的说明' },
]" />

---

# 自我介绍长这样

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

喜欢拍照，想学怎么把活动照片整理成网页相册。

![社团招新现场的一张合影](https://example.com/photo.webp)
```
````

<div class="grid grid-cols-3 gap-4 mt-6 text-lg" v-click>
  <div class="tip"><strong>四项都要填</strong><code>github</code> 和文件名一致</div>
  <div class="tip"><strong>joined 只写年月</strong>比如 <code>2026-09</code></div>
  <div class="tip"><strong>图片可以不放</strong>要放就用 <code>https://</code> 网址，方括号里写一句说明</div>
</div>

<!--
先展示模板，再点一下变成填好的样子。检查规则来自 dev101 的 scripts/check.mjs，正文至少 20 个字。
-->

---
layout: section
---

<span class="kicker">第二步</span>

# 改一页文档

不用装任何软件，在浏览器里就能改。

---
clicks: 4
---

# 改一页文档，五步

<Steps class="mt-8" :items="[
  { text: '打开要改的页面，单击右上角的“登录后在本页编辑”。', img: '/step-entry.webp', alt: '页面右上角的编辑入口，写着登录后在本页编辑和登录后新建一页', caption: '用 GitHub 账号登录，回来后入口变成“在本页编辑”' },
  { text: '再单击一次“在本页编辑”，左边写，右边实时预览。', img: '/step-toolbar.webp', alt: '打开的编辑器，左边是 Markdown 源码，右边是实时预览，顶部是工具栏和提交按钮', caption: '工具栏可以插入标题、链接和图片，图片会自动转成 WebP' },
  { text: '格式有错时，出错的那一行会标红，下面写着怎么改。', img: '/step-error.webp', alt: '编辑器里一行写成了“##补充”，下方红色提示 MD018 井号后需要空格，在井号和标题文字之间加一个空格', caption: '这里少了一个空格，改好之前不能提交' },
  { text: '改好以后，右边的预览马上变成正确的样子。', img: '/step-fixed.webp', alt: '左边源码写成“## 补充”，右边预览显示成一个小标题', caption: '“##补充”改成“## 补充”，预览里变成了小标题' },
  { text: '单击“提交”，用一句话说明改了什么。', img: '/step-dialog.webp', alt: '提交修改的对话框，修改说明填了“补充 DEV101 第一期的主题”，下面有取消、存为草稿和提交修改三个按钮', caption: '提交后在“我的提交”里能看到 PR 在审、已上线还是没通过' },
]" />

---

# 新页面放进哪个板块

<p class="muted">单击“登录后新建一页”，选一个板块。每个板块旁边都写着它收什么内容。</p>

| 板块 | 写什么 | 例子 |
| --- | --- | --- |
| 手册 | 一件事从头到尾怎么做，别人照着就能做成 | 《写一页文档》 |
| 教程 | 一项技术的原理和术语，不写操作步骤 | 《Git 的理念与模型》 |
| 流程 | 报销、借教室、申请学分这类协会事务 | 《申请第二课堂学分》 |
| 概念库 | 站内反复出现的名词，一条解释一个 | 《dev101》 |
| 存档 | 会议纪要和活动记录，只记当时发生了什么 | 会议纪要 |

<div class="source">文件名就是网址。提交前，把自动生成的 <code>draft-</code> 文件名改成小写英文加连字符。</div>

---

# 手册和教程，差在哪

<div class="compare mt-10">
<div>

### <div class="i-carbon:list-numbered" /> 手册：照着做

1. 打开要改的页面。
2. 单击“登录后在本页编辑”。
3. 改完单击“提交”。

<p class="mt-4">读者想把一件事做成，每一步都要能照着点。</p>

</div>
<div>

### <div class="i-carbon:idea" /> 教程：讲明白

分支是从某个提交分出去的一条线。你在分支上做的修改不会影响主线，直到它被合并回去。

<p class="mt-4">读者想弄懂一个概念。不写操作步骤，写原理和术语。</p>

</div>
</div>

<div class="source" v-click>同一个话题常常两种都要写。《写一页文档》是手册，《Git 的理念与模型》是教程。</div>

---

# 用 AI 帮忙可以，<br>核对要自己来

<div class="compare mt-10">
<div class="good">

### <div class="i-carbon:bot" /> 可以交给 AI

- 起草初稿，理顺段落
- 把口头说明整理成步骤
- 用 `nbtca-docs-review` 先审一遍格式

</div>
<div class="bad" v-click>

### <div class="i-carbon:user" /> 必须自己做

- 核对每个事实、命令和链接
- 拿不准的写成〔待核实：……〕，不要猜
- 存档板块里不放 AI 写的内容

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

写你学会的、做过的、读过的。

---

# 写博客之前

<div class="grid grid-cols-[1fr_1fr] gap-12 mt-4 items-center">
<ul class="rules">
  <li v-click>署名用昵称加 GitHub 主页。<p>班级、学号和手机号都不要写。</p></li>
  <li v-click>图片自己截、自己拍。<p>网上搜来的图大多有版权，不能直接用。</p></li>
  <li v-click>教程里的每一步都自己做一遍。<p>示例代码要能运行，读者照着做才不会卡住。</p></li>
</ul>
<div>
  <img src="/post-head.webp" alt="博客文章《字符的形状，终端的秩序》的开头，有分类、日期、标题、简介和标签" class="shot">
  <div class="source">一篇已发布的社员文章，开头是分类、日期、标题、简介和标签。</div>
</div>
</div>

---

# 一篇博客的开头

<div class="grid grid-cols-[1.3fr_1fr] gap-10 items-start mt-6">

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
  { tag: 'layout', text: '这一行照抄，决定文章用哪套版式。' },
  { tag: '标题、日期和简介', text: '会显示在博客列表和文章开头。简介写一两句话就够。' },
  { tag: '署名', text: '写昵称和 GitHub 主页，不写真实姓名和班级。' },
  { tag: '封面', text: '可以不放。要放就写完整网址，接下来讲为什么。' },
  { tag: '标签', text: '第一个标签会显示成文章分类。' },
  { tag: '合起来', text: '照着改成自己的内容，粘到文件最开头。' },
]" />

</div>

---

# 封面写成本地路径会怎样

<div class="compare mt-10">
<div class="bad">

### <div class="i-carbon:close-outline" /> 本地路径

```yaml
cover:
  url: "../../assets/cover.png"
```

构建时整张图被转成一长串文字，塞进首页的 HTML。分享链接时也显示不出封面。

</div>
<div class="good">

### <div class="i-carbon:checkmark-outline" /> 完整网址

```yaml
cover:
  url: "https://nbtca.space/images/posts/文章名/cover.webp"
```

图片放进 `public/images/posts/`，用 WebP 格式，每张不超过 500 KB。

</div>
</div>

---
layout: fact
---

# <span class="bad-text">1.7 MB</span>

一张封面写错路径，协会首页从 281 KB 涨到了这么大。

<!--
这是真事，出自 nbtca/Home#176 的审稿留言。下一页展开。
-->

---
clicks: 2
---

# 真的发生过一次

<PageWeight />

<div v-click="2" class="source text-center mt-12">审稿人在 <a href="https://github.com/nbtca/Home/pull/176">nbtca/Home#176</a> 里指出了这个问题。同一次修改里，九张配图转成 WebP，从 2.8 MB 降到 530 KB。</div>

---

# 每张图都写一句说明

<div class="compare mt-10">
<div class="bad">

### <div class="i-carbon:close-outline" /> 读者只知道这是一张图

```markdown
![](https://nbtca.space/images/posts/demo/1.webp)
```

<div class="alt"><div class="i-carbon:image" />图片</div>

</div>
<div class="good" v-click>

### <div class="i-carbon:checkmark-outline" /> 读者知道图上是什么

```markdown
![设置页面，代理一栏填了 127.0.0.1:7890](https://nbtca.space/images/posts/demo/settings.webp)
```

<div class="alt"><div class="i-carbon:image" />设置页面，代理一栏填了 127.0.0.1:7890</div>

</div>
</div>

<!--
下面灰色的一条，是图片没加载出来时读者看到的样子。读屏软件念的也是这句话。文件名同样换成按内容起的名字，用小写英文加连字符。
-->

---
clicks: 3
---

# 在网页上投稿

<Steps class="mt-8" :items="[
  { text: '在 nbtca/Home 单击 Fork，复制一份仓库。', img: '/gh-pr-head.webp', alt: 'nbtca/Home 仓库里一个已合并的投稿 PR，从投稿人的 post/animavn-guide 分支合并进 main', caption: '投稿会从你的副本合并进协会的 main' },
  { text: '在 <code>src/pages/posts/</code> 新建 <code>文章名.md</code>。', img: '/gh-posts.webp', alt: 'nbtca/Home 的 src/pages/posts 文件夹，里面是各篇文章的 Markdown 文件', caption: '文件直接放在 posts 下面，名字用小写英文加连字符' },
  { text: '在 <code>public/images/posts/</code> 上传图片。', img: '/cover-example.webp', alt: '《ASCII 艺术与 TUI 设计调研》的封面，深色背景上一个用字符拼成的 @', caption: '这张封面是 WebP 格式，只有 61 KB' },
  { text: '单击 Contribute，再单击 Open pull request。', img: '/pr.webp', alt: 'PR #176 的页面，显示已合并，下方是投稿说明和审稿留言', caption: '审稿人在 PR 里留言，改完推到同一个分支，PR 会自动更新' },
]" />

---

# 在电脑上投稿

<div class="grid grid-cols-[1.3fr_1fr] gap-10 items-start mt-6">

```bash {1-3|4-5|6-8|9|all}
gh repo fork nbtca/Home --clone
cd Home && pnpm install
git switch -c post/文章名
pnpm dev     # 写的时候边看效果
pnpm build   # 提交前确认能构建
git add .
git commit -m "post: 文章标题"
git push -u origin post/文章名
gh pr create --repo nbtca/Home
```

<Explain :notes="[
  { tag: '准备', text: '把仓库复制到自己账号，拉到本地，开一个分支。' },
  { tag: '边写边看', text: '写的时候开着 <code>pnpm dev</code>，提交前跑一遍 <code>pnpm build</code>，确认能构建。' },
  { tag: '提交', text: '把改动提交，推到你的副本。' },
  { tag: '开 PR', text: '向 nbtca/Home 开 PR，等审稿。' },
  { tag: '自己再查一遍', text: '博客的 PR 没有自动检查。提交前，对照元信息和图片的要求自己再看一遍。' },
]" />

</div>

---
layout: end
---

# 今天就能做的事

<div class="todo">
  <a v-click href="https://github.com/signup"><span>1</span>注册 GitHub 账号，有教育邮箱就用它</a>
  <a v-click href="https://github.com/nbtca/dev101"><span>2</span>在 dev101 提交一段自我介绍</a>
  <a v-click href="https://docs.nbtca.space"><span>3</span>在文档站改掉一处错字或过时的内容</a>
  <a v-click href="https://nbtca.space/blog"><span>4</span>想想自己能写什么，投一篇博客</a>
</div>

<!--
相关文档：《写一页文档》docs.nbtca.space/tutorial/manual/writing-documents.html，《撰写并发布你的第一篇 NBTCA 博客》docs.nbtca.space/process/2025/nbtca-post.html。
-->
