# 我的个人主页

大学生个人主页：全屏背景 + 磨砂玻璃卡片 + 左侧栏目栏（支持子栏目），自动跟随系统切换深色模式。站点本身是纯静态 HTML/CSS，无需构建工具，改完 push 即上线；仓库另带一个本地可视化编辑器「主页助手」（Node，可选，不参与线上构建）。内置 **PDF 书架**：在「主页助手」里上传 PDF，发布后在任何设备上用站内阅读器（自托管 PDF.js）阅读，自动记住每篇读到的页码。

线上地址：https://xiaao-pixel.github.io

## 首页、搜索与续读

- 首页和课程总览的「搜索笔记」支持多个关键词，例如「实变 收敛」。在各栏目和阅读页也可按 `Ctrl + K` 或 `⌘ + K`，用方向键和回车打开笔记。阅读页的 `/` 仍只查本书。
- 首页会列出这台设备、这个浏览器最近 60 天内尚未读完的一篇笔记。点「继续阅读」会直接跳到上次的位置。普通链接仍由访客选择是否恢复。
- GitHub Pages 从小节页生成 `assets/note-index.json`，主页助手从当前工程提供同格式数据。首页和课程页共用这份索引来搜索、计算篇数和交替展示同日更新。PDF 数量取自 `pdf/manifest.json`。编辑卡片时保留方括号里的计数标记即可自动更新。
- 修改笔记后，若要同步原始目录的离线搜索快照，可运行 `node scripts/build-note-index-preview.mjs`。发布和主页助手不依赖这份快照。页面内另有无脚本时的静态清单。
- 显示设置支持自动跟随系统、固定浅色和固定深色。衬线模式优先采用本机思源宋体，再按需下载字形分片。新增字符可用系统字体显示。若要重建分片，先安装 `fonttools` 和 `brotli`，再运行 `python scripts/build-serif-subsets.py`。

## 互动作品

- **云上灯塔：在云端，慢一点**：介绍页为 `misc-cloud-lighthouse.html`，独立场景为 `works/cloud-lighthouse/index.html`。可调节云量、风力、灯束亮度与屋顶配色，支持三种时段、建筑点击、近景、沉浸模式和 PNG 导出。
- 场景源码位于 `works/cloud-lighthouse/src/`，在 `works/cloud-lighthouse/` 中运行 `npm ci`、`npm run build` 可重新生成独立 HTML。发布只需提交场景输出、封面和栏目页；本地依赖已忽略，开发源码不参与 Jekyll 输出。
- 偏好使用浏览器本地存储，不上传到服务器；“恢复默认”还原场景设置，环境音始终由访问者主动开启。

## 两种版式

| 版式 | 用在哪些页 | 长相 |
| --- | --- | --- |
| **卡片版** | 主页、课程笔记总览、互动作品、兴趣爱好 | 壁纸背景 + 居中磨砂玻璃卡片 + 左侧全站栏目栏 |
| **整页阅读版**（仿 Harvard bookdown） | 所有章节/小节笔记页 | 无壁纸纯底色；左侧一整条固定侧栏（书名 + 全书章节 + 当前章各小节 + 本节大纲），右侧正文居中一栏；页底「上一节 / 下一节」 |

从总览或侧栏打开笔记时，会在当前标签页进入独立阅读页。笔记页的访问方式模仿 <https://hankyang.seas.harvard.edu/Semidefinite/>：**一节一页**（如 `/statistics/ch07-02.html` 就是 7.2 节），侧栏始终显示整本书的章节结构。

## 文件结构

```
homepage/
├── index.html           主页（自我介绍、快速入口、笔记更新）
├── courses.html         课程笔记总览（每门课一张卡片入口）
├── course-template.html 书封面页模板（新增课程复制它）
├── misc.html            互动作品总览
├── misc-template.html   互动作品介绍页模板
├── hobbies.html         兴趣爱好总览
├── hobby-novel.html     小说推荐（起点读书链接）
├── hobby-anime.html     动漫推荐
├── hobby-travel.html    旅行照片墙（分地点）
├── pdfs.html            PDF 书架（分类书架，数据由 pdf/manifest.json 驱动）
├── pdf/                 PDF 书架
│   ├── files/           上传的 PDF 文件（在「主页助手」里管理）
│   ├── reader.html      阅读器包装页：顶栏 + 进度记忆 + 内嵌阅读器
│   ├── manifest.json    PDF 清单（标题/分类/大小/日期，上传时自动维护）
│   ├── thumbs/          书架封面缩略图（上传时由 PDF.js 渲染第一页生成）
│   └── viewer/          自托管的 PDF.js v6 完整阅读器（含 cmaps/标准字体，中文 PDF 无忧）
├── statistics/          数理统计封面、fig/ 讲义插图、pdf/ 分讲讲义、全文检索与随堂互动
├── optimization/        最优化方法"在线书"：index.html 封面（/optimization/）
├── split-notes.ps1      ★ 把"一章一个 .md"按 h2 切成"一节一页"（见下文）
├── update-dates.ps1     ★ 一键把全站「最后更新」日期刷成今天（见下文）
├── editor/              本地可视化编辑器「主页助手」（已被 Jekyll 排除）
│   ├── server.mjs       本地服务：预览 / 写回 / 上传 / 主题
│   ├── lib/             页面/笔记结构操作、源码定位、预览拼装
│   ├── public/          编辑器界面与 iframe 桥接脚本
│   └── vendor/parse5/   HTML 解析器（已内置，不用 npm install）
├── 打开主页助手.cmd      双击启动可视化编辑器
├── note-template.md     章节源文件模板（复制它来写新的一章）
├── notes/              笔记源文件 + 脚本生成的小节页
│   ├── <课程代号>/_source/第N章_xxx.md   你写的源文件（一章一个；下划线开头，Jekyll 不渲染）
│   ├── <课程代号>/chNN-MM.md             split-notes.ps1 生成的小节页（别手改）
│   └── <课程代号>/.sections.json         生成清单（本地文件，不进仓库）
├── _layouts/note.html  笔记页模板（卡片版 / 整页阅读版都在这一个文件里）
├── assets/
│   ├── note.js          笔记页：章节树 / 搜索 / 本页大纲 / 手机抽屉 / 证明折叠 / 专注阅读
│   ├── bg-light.svg     内置浅色插画背景（无壁纸时的兜底）
│   ├── bg-dark.svg      内置深色插画背景（无壁纸时的兜底）
│   ├── wallpaper.jpg    （可选）你自己的壁纸，放进来就自动生效
│   ├── photo-wall.js    旅行照片墙：按原比例排版 + 点击放大
│   ├── pdf-library.js   PDF 书架总览页渲染：读 manifest + 显示阅读进度
│   └── photos/          旅行照片目录（如 nanjing-1.jpg）
├── _config.yml         Jekyll 配置（排除 README 等不发布的文件）
├── style.css           全站样式（壁纸、透明度、侧边栏都在这里调）
└── README.md
```

## 三个常用自定义（都在 style.css 顶部）

打开 `style.css` 最上面的“可调参数”区块：

1. **接入本地壁纸**：把你的图片放进 `assets/` 并命名为 `wallpaper.jpg`，**保存刷新即自动生效**，不用改任何代码（没放这张图就显示内置插画）。用其他文件名或子目录，就改 `--wallpaper: url("assets/你的图.jpg");`；不想要壁纸改成 `none`。深浅色模式共用这张壁纸（笔记页不铺壁纸，用 `--read-bg` / `--side-bg` 两个纯色变量）。
2. **卡片透明度**：改 `--card-alpha`（0 ~ 1，越小越透）。壁纸花哨、文字读不清就调大，比如 `.9`；浅色和深色模式各有独立的 `--card-alpha`，可分别调。
3. 想恢复纯插画背景：`--wallpaper: none`。

## 如何修改内容

- 占位内容带黄色高亮（class="ph"）：在编辑器里搜索 `【` 逐个替换，替换后删掉 `class="ph"` 高亮即消失。正式页面上的高亮已全部清理；**只有模板文件**（`course-template.html`、`misc-template.html`、`note-template.md`）仍保留高亮，方便将来照抄时一眼看到要改哪里（这三个文件已在 `_config.yml` 里 exclude，不会发布成网页）。
- 头像：在「主页助手 → 外观与设置 → 头像」上传本地图片、拖动裁剪成圆形后保存，会替换 `assets/avatar.jpg`，全站（含笔记页）生效。
- 每页页脚的“最后更新”日期由“主页助手”在保存时自动写入当天；直接改文件后仍可跑 `update-dates.ps1`。

## PDF 书架

把 PDF 讲义 / 扫描笔记传到主页，在手机、平板等其它设备上直接在线阅读，不用传文件。

- 在「主页助手」左下角打开「**PDF 文件管理**」，可先填写分类，再拖入 PDF 或点击「上传 PDF」多选文件。面板会逐份显示进度，遇到损坏或超限的文件会提示原因，继续上传其余文件。
- 原文件保存在 `pdf/files/`，书架目录写入 `pdf/manifest.json`。PDF.js 会从第一页生成封面，保存到 `pdf/thumbs/`。在右上角点击「发布」后，线上书架才会更新。
- **书架**：站点左侧栏「📄 PDF 书架」是一个分类书架——每层分类一排书卡（封面缩略图 + 标题 + 大小 + 阅读进度条），底下一条书架隔板；没有缩略图的会显示按标题生成色相的渐变占位封面。
- **阅读**：点书卡在内置阅读器打开。阅读器是自托管的 **PDF.js 完整版**（缩略图、全文搜索、目录、缩放、打印），不依赖任何 CDN；中文 PDF 所需的 cmaps 和标准字体都已内置。深浅色跟随站点主题。
- **进度记忆**：阅读器自动把「读到第几页」存进浏览器 localStorage，下次打开同一篇自动跳回去；书卡上会显示「读到 X/Y 页」和进度条。进度只在本机本浏览器有效（静态站没有后端，换设备各自记忆）。
- 在「PDF 文件管理」中可以按标题、文件名搜索，按分类筛选，或打开阅读器预览。改完标题或分类后按回车或移开焦点即可保存。重新打开面板会继续生成缺失的封面。确认删除后，文件和已有封面会一起移到 `editor/.backups/pdf-deleted/`。
- **限制与注意**：GitHub Pages 单文件上限 100 MB，编辑器会拒绝超限文件；仓库是公开的，PDF 拿到链接的人都能看（和课程笔记一样）；PDF 会永久占用 git 仓库体积，删了历史里也还在，超大扫描件建议先压缩再传。

## 访问统计

仅正式域名 `https://xiaao-pixel.github.io` 的顶层页面计数，本地预览不会增加访问量。换域名时同步修改 `assets/visit-stats.js`。最新快照超过 36 小时或缺少对应的基准数据时，首页隐藏不可靠的区间数字，并在使用快照时标注日期。

首页「访问统计」是无 Cookie 的页面加载计数：每次访问向免费计数服务 Abacus（`abacus.jasoncameron.dev`）+1，GitHub Actions 每天跑 4 次（`update-visits.yml`，脚本按日期覆盖写、失败自动跳过）把累计值快照进 `assets/data/visits.json`，首页据此计算近 7 / 30 天。

Abacus 偶尔抽风（超时/丢请求），所以整条链路都做了容错：脚本重试 5 次后放弃（保住绿勾，下次运行补上）、前端请求 5 秒超时、快照先上屏实时值到了再覆盖、计数失败自动退回最近一次快照数字。如果哪天数字长期不涨，先看 `assets/data/visits.json` 的最后日期——那就是最近一次成功快照。

## 可视化编辑器「主页助手」

`editor/` 随仓库提供，可以编辑主页、课程封面、PDF 书架和笔记源文件。助手界面使用项目内的思源宋体（Medium 和 Bold），源码区保留等宽排版，预览沿用站点本身的样式。

左栏按组列出页面和笔记源。按 `/` 可以搜索。中间画布可切换编辑和预览模式、模拟桌面或移动设备、缩放和展开。右栏显示当前页面的内容，选中元素后会切换到对应的编辑选项。窄窗口下可用工具栏按钮打开侧栏。

启动浏览器版（需要 Node.js 18+，不需要 `npm install`）：

```bat
:: 双击根目录的「打开主页助手.cmd」，或者：
node editor\server.mjs
```

默认会启动在 <http://127.0.0.1:4173/>（端口被占用时自动顺延），并自动打开浏览器；关掉终端窗口即停止。编辑器只监听本机回环地址，不会公开到局域网。

### Windows 桌面版（EXE）

`desktop/` 把同一个编辑器封装成独立的 Windows 程序。EXE 里只有编辑器，不含主页内容；它始终直接读写你选择的项目文件夹。

- **使用**：把 `desktop\release\HomepageStudio-1.0.0-portable.exe` 复制到主页工程根目录后双击，会自动识别当前工程；放在其它位置时，首次启动会让你选择包含 `index.html`、`style.css`、`courses.html` 的文件夹，之后会记住上次的项目。也可以用「文件 → 切换项目文件夹…」（`Ctrl+O`）随时切换。
- **无需安装**：便携版不写注册表、不安装依赖，运行时临时解压，首次启动会慢几秒；不需要 Node.js，也不需要浏览器或终端。笔记切分仍会调用系统自带的 Windows PowerShell。
- **未签名提示**：EXE 没有购买代码签名证书，Windows SmartScreen 可能提示「Windows 已保护你的电脑」。点「更多信息 → 仍要运行」即可；界面、编辑和「一键发布」行为与浏览器版完全一致。
- **重新构建**：需要 Node.js 18+，首次执行 `npm install`，然后：

  ```bat
  npm run desktop:dist
  ```

  生成的便携版在 `desktop\release\HomepageStudio-1.0.0-portable.exe`；`win-unpacked\` 是打包中间产物。`node_modules/` 和 `desktop/release/` 已在 `.gitignore` 中排除，不会提交进仓库。开发调试可用 `npm run desktop:dev`，无界面自检可用 `npm run desktop:smoke`。

能做什么：

- **页面内容**：点选预览里的元素，右侧直接改文字、链接、标题；**双击文字**可原地编辑，页内浮动工具条支持加粗、斜体、链接；支持撤销 / 重做和 `Ctrl+S`。
- **卡片与照片**：增删改入口卡片，调整顺序；照片墙可加地点分组、上传照片、改说明或替换单张照片。上传的图片会压缩后写入 `assets/photos/`，并按原比例记录宽高。
- 在右栏的入口卡片或照片列表中，点条目可以定位并编辑，点「管理」可以集中调整顺序和删除。移除照片或整组照片后，原图仍保留在 `assets/photos/`。
- **小说书单**：小说页使用独立的书籍字段，添加/编辑时分别填写**书名、作者、链接、评价**，标题自动带 📖 图标；「管理小说书单」按作者展示，并支持排序、编辑和删除。其他卡片页仍使用通用卡片字段。
- **书封面**：改书名、简介；封面日期在保存封面或本书笔记时自动写成当天。章节列表仍根据 `notes/` 自动生成，不能在这里直接改。
- 在左侧「笔记源」中选择课程，可以新建或删除章节、增删小节、编辑 Markdown。新建章节需要英文文件名和未使用的章号。保存时，助手先在临时目录运行 `split-notes.ps1`，校验通过后再更新源文件和 `chNN-MM.md` 小节页，并清理过期页面。
- **外观**：头像裁剪（512×512）、壁纸、卡片透明度（浅色/深色分别调）、强调色；右侧预览可以独立切换深浅色，不影响系统主题。
- **侧边栏同步**：卡片版每个页面各有一份侧边栏。改好当前页后，可一键同步到其它卡片页，并尽量保留各页自己的高亮状态。
- 左侧「PDF 书架」用于编辑展示页面，左下角「PDF 文件管理」用于上传、分类和删除文件。
- **自动日期**：保存卡片页任意内容会把页脚「最后更新」写成当天；保存/增删笔记会把章节、生成小节页、课程封面和首页页脚一起更新为当天。首页「笔记更新」使用各篇笔记的日期。编辑器里的日期字段是只读的自动值。
- **一键发布**：右上角「发布」按钮会先保存待写内容，再用 `git add -A`、`git commit`、`git push` 一次完成提交和推送；提交信息可改，推送失败时输出会显示在对话框里，可重试。
- **页面属性与源码**：改浏览器标题；也可以打开完整 HTML 源文件直接编辑，适合处理可视化编辑器没有覆盖的细节。

安全与回滚：

- 每次保存只改目标元素对应的源码区间，Liquid 模板、注释、缩进不会被整页重排。
- 每个被编辑的文件在 5 分钟内第一次被修改前，会自动备份到 `editor/.backups/`；页面内还有一份内存撤销栈。笔记文件的增删改也会先备份（新建文件除外）。
- `editor/` 与启动脚本已在 `_config.yml` 中排除，不会发布到 GitHub Pages。parse5 已放在 `editor/vendor/`，没有 npm 依赖。

范围：编辑器负责站点页面、卡片/照片墙、外观，以及笔记源文件的增删改和自动切分；小节页的正文仍然是 Markdown 生成的，不在网页编辑器里做所见即所得渲染。保存笔记时会自动调用仓库根目录的 `split-notes.ps1`，因此需要 Windows PowerShell（或已安装的 `pwsh`）。改完后照旧 `git add / commit / push`；如果是在编辑器外改了笔记源文件，仍要手动跑一次 `split-notes.ps1`。

## 栏目与子栏目

侧边栏在每个页面的 `<aside class="sidebar">` 里，两级结构，**每一级都是独立页面**：

- 一级栏目（主页 / 课程笔记 / 互动作品 / 兴趣爱好 / PDF 书架）= 一个页面；
- 子栏目 = 也是独立页面。每门课是一个"在线书"：`<课程代号>/index.html` 是书封面页（如 `/statistics/`），**每个小节是独立一页**（如 `/statistics/ch07-02.html`），打开任何一页左侧都常驻全书章节 + 当前章各小节，页底有「上一节 / 下一节」；互动作品每件一个 `misc-xxxx.html`，兴趣爱好下每项一个 `hobby-xxx.html`。

### 笔记页的左侧栏（三级）

```
📖 最优化方法            ← 点回书封面页（列出全书章节）
第 7 章　约束优化算法    ← 其它章只列章名，点进该章第一页
  本章前置知识           ← 当前章的各小节（当前小节高亮）
  罚函数法               ← 你在这一页
    ▾ 本节大纲
      二次罚函数法          ← 正文里的 ### / #### 标题，随滚动高亮
```

行为细节：

- 从主页或总览点进笔记会在**当前标签页**打开。
- 侧栏只列这本书 + 回主页 / 回书封面的链接，站内其它栏目不塞进笔记页（避免臃肿）；
- 侧栏目录独立滚动，页面顶部能一直看到「当前小节」高亮；
- 窄屏（≤900px）侧栏折到正文上方，大纲默认收起，点「本节大纲」展开。

## 写笔记：一章一个源文件，脚本切成"一节一页"

**为什么**：长笔记一页放一整章太笨重，而一章一个文件写起来最省事——所以源文件仍然一章一个，用脚本按 `##` 切成小节页。

**写新一章（以数理统计第 7 讲为例）**：

1. 复制 `note-template.md` → 放进 `notes/<课程代号>/_source/`，命名成你能认出的英文名（如 `07_Statistical_Decision_Theory.md`）；
2. 改开头 6 行，填写 `title`（如 `第七章　统计决策理论`）、`course: statistics`、`order: 7`、`date`。省略 `permalink`，由脚本生成。
3. 用 `##` 分小节写正文（`## 7.1 导学与复习提示`、`## 7.2 决策规则与损失函数`…），小节内部用 `###` / `####`。行内公式写作 `$$...$$`，行间公式前后各用独占一行的 `$$`。
4. 在仓库根目录跑一次脚本，把这一章切成小节页：

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File split-notes.ps1 -Course statistics
   ```

   只想先看看会切成什么，加 `-Check`；不加 `-Course` 就处理 `notes/` 下所有课程。脚本会打印每章切出哪些页，并在 `notes/<课程代号>/.sections.json` 记下生成清单，下次重跑会**自动删掉不再需要的小节页**（所以生成文件别手改）；
5. push 上线——侧栏目录、页底「上一节 / 下一节」、书封面页的分章列表和主页"笔记更新"**自动**更新，不用手动登记。

**切分规则**：每个 `##` 标题 = 一小节 = 一页；正文自带编号（`## 7.1 xxx`）就沿用编号，没有编号就按出现顺序编号；一节里的 `###` / `####` 会下移一级显示（页面上是 h3 / h4），并自动收进侧栏「本节大纲」。文件名与线上地址：

```
notes/statistics/_source/07_Statistical_Decision_Theory.md   ← 源文件（你写，Jekyll 不渲染）
        ↓ split-notes.ps1
notes/statistics/ch07-01.md  →  /statistics/ch07-01.html
notes/statistics/ch07-02.md  →  /statistics/ch07-02.html
notes/statistics/ch07-03.md  →  /statistics/ch07-03.html   ...
```

`course` 取值与书对应：`statistics`=数理统计（`/statistics/`）、`optimization`=最优化方法（`/optimization/`）、`stochastic`=应用随机过程（`/stochastic/`）、`ode`=常微分方程（`/ode/`）、`realanalysis`=实变函数（`/realanalysis/`）、`complexanalysis`=复变函数（`/complexanalysis/`）；新课程按"新增一门课"登记新代号。切分脚本支持 `order: 0` 的"第〇章"（生成 `ch00-xx.md`），章名前缀"第〇章/第零章"也会被正确剥掉。

**已有笔记**：

| 课程 | 代号 | 章 / 节 |
| --- | --- | --- |
| 数理统计 | `statistics` | 10 讲 / 89 节，每讲含导学、分主题讲解、速查与勘误、精选作业。第 2 至 10 讲附原版 PDF。 |
| 最优化方法 | `optimization` | 19 讲 + 附录 A–D / 135 节 |
| 应用随机过程 | `stochastic` | 4 章 / 33 篇，按教材知识顺序编排，涵盖预备知识、马氏链、跳过程与布朗运动。含 Mermaid 流程图，无 PDF |
| 实变函数 | `realanalysis` | 6 章（实分析研究动机与集合论、Lebesgue 测度、可测函数及其性质、Lebesgue 积分、微分与不定积分、Lp 空间）/ 32 节，定理/定义等环境带衬底彩盒、8 幅 TikZ 插图；另附 LaTeX 排版的 PDF 打印版与源码包（`realanalysis/latex/`） |
| 复变函数 | `complexanalysis` | 13 章 / 43 节，含 18 幅 TikZ 插图。PDF 与 LaTeX 源码包在 `complexanalysis/latex/`。 |
| 国际贸易 | `trade` | 9 章（导论、禀赋模型、李嘉图上下、经验研究、特定要素、H-O、禀赋变化、移民与外包）/ 74 节（含各模型方法地图与总结），另附 LaTeX 排版的 PDF 打印版（`trade/latex/`） |
| 常微分方程 | `ode` | 5 章（引言、存在唯一性、线性系统、幂级数法、Sturm–Liouville 理论）/ 18 节（英文笔记），另附 LaTeX 排版的 PDF 打印版（`ode/latex/`） |

**数理统计的更新方式**

每讲在 `notes/statistics/_source/` 中对应一份 Markdown 文件，和其他课程一样使用 `split-notes.ps1 -Course statistics` 切分。课件页码沿用原讲义的 P 编号，PDF 链接里的 `#page=` 则指向 PDF 文件的实际页序。第 1 讲只提供网页笔记。

修改时保留已有的课件锚点（如 `L2-16`）、知识卡（`c11`）、作业（`hw4q6`）和互动（`lab-L3-16`）的 ID，便于跨节跳转。Jekyll 在发布时自动生成本课的 `statistics/lookup.json`，读者打开「查正文与页码」才加载。随堂互动的题面和解释在 Markdown 中，计算与绘图在 `statistics/labs.js` 中。

**复变函数的更新方式**

可像其他课程一样直接编辑 `notes/complexanalysis/_source/` 后按课程切分。如需同步更新打印版，先改 `notes/complexanalysis/_latex/chapters/` 中的中文 LaTeX 和 `figures/` 中的 TikZ 插图。在仓库根目录依次运行以下命令。第二步会从 LaTeX 重写这门课的章节 Markdown，请先合并在网页稿上单独做过的修改。编译需要 XeLaTeX、Python 3.10+ 和 PyMuPDF。

```powershell
python notes/complexanalysis/_latex/export.py
python notes/complexanalysis/_latex/to_markdown.py
pwsh -NoProfile -File split-notes.ps1 -Course complexanalysis
node scripts/build-note-index-preview.mjs
```

**应用随机过程的更新方式**

在仓库根目录运行 `node scripts/build-stochastic-notes.mjs`。脚本从 `G:/2.数学/概率/2.应用随机过程/markdown笔记` 读取原始讲稿，合并 `notes/stochastic/_supplement/` 下的手稿校订稿，按教材章节重排并写入 `notes/stochastic/`。这门课使用独立生成脚本，跳过 `split-notes.ps1`。页面地址统一为 `/stochastic/sections/chNN-NN.html`。

- 第〇章用 `00-00` 作课程导读，`00-01` 至 `00-05` 为预备知识。
- 第一章的 `01-01` 至 `01-11` 对应教材马氏链各节，`01-12` 至 `01-14` 依次为综合练习题（课堂选题）、记号与结论总览、题型与方法速查。
- 第二章的 `02-00` 至 `02-05` 从跳过程导引讲到逆过程与可逆分布。手写稿《应用随机过程笔记(1).pdf》第 61–64 页从 §2.2 的排队模型接入，第 65–71 页对应 §2.3–2.5。
- 第三章的 `03-01` 至 `03-07` 从高斯过程讲到随机积分与随机微分方程，依次对应手写稿第 72、73–77、78–79、80–86、87–90、91–93、94–97 页。

续稿经 RapidOCR 与 RapidLaTeXOCR 辅助提取后对照原页校订。修改时编辑 `_supplement/chNN-NN.md`，行内公式用单美元符号，独立公式用双美元符号。重新生成无需扫描件或 OCR 环境。运行 `node scripts/build-note-index-preview.mjs` 可更新本地搜索预览。

要新增一门课时，源文件放进 `notes/<新代号>/_source/`，再跑脚本。

### 讲义里的语义容器（定理 / 定义 / 例子 …）

最优化旧版讲义里用过一批 LaTeX 风格的裸 HTML 容器（新版讲义主要用引用块），切分脚本仍会自动
处理它们，**你不用管**，但值得知道它们是怎么渲染的：

| 容器 class | 含义 | 外观 |
| --- | --- | --- |
| `theorem` `proposition` `lemma` `corollary` | 定理 / 命题 / 引理 / 推论 | 蓝色系 / 青色系淡底纹 + 左侧色条 |
| `definition` | 定义 | 绿色系 |
| `example` `exercise` | 例子 / 习题 | 琥珀色系 |
| `supp` `prereq` | 补充说明 / 本章前置知识 | 紫色系 |
| `framework` `custom` `minipage` | 知识框架 / 注记 / 对比小页 | 玫红色系 |
| `algorithm` `algorithmic` | 算法伪代码 | 淡底纹 + 等宽字，虚线左条 |
| `center` `tabular` | 居中块 / 表格容器 | 无底纹，表格居中或横向滚动 |

**两个关键处理（都在 split-notes.ps1 里）**，改讲义或新增容器时别绕过：

1. **必须给容器加 `markdown="1"`**：kramdown 把裸 `<div class="…">` 当作**原始 HTML**，
   里面的 `**加粗**`、编号列表、`$$公式$$`、Markdown 表格全都不会被解析，会原样显示成文本。
   脚本会自动给所有 `<div class="…">` 加上这个属性。
2. **LaTeX 版式表格要转成 Markdown 表格**：`<div class="tabular">` 里原本是
   `\@p0.12p0.30@ 类别 & 形式 & 描述 \\` 这种 LaTeX 语法，kramdown 不但不认，
   还会把行尾的 `\\` 转义成 `\`、把连续行并成一段。脚本会把这类表格自动转成
   Markdown 表格（表头 + `|:---|` 分隔行 + 数据行）。

### 更新「最后更新」日期

在「主页助手」里正常编辑时，日期会自动维护：

- 保存卡片版页面 → 页面页脚的「最后更新」变成当天；
- 保存/增删笔记章节或小节 → 章节源文件、生成小节页、课程封面、首页页脚一起变成当天；
- 首页「笔记更新」按小节页日期倒序展示，同一天交替列出不同课程。

如果是在编辑器外手改文件，或想全站统一刷日期，仍可跑一次 [update-dates.ps1](update-dates.ps1)，它会把封面、章节源文件、生成小节页和卡片页页脚一次性刷成今天；想指定日期加 `-Date 2026-11-01`，只想看会改什么加 `-Check`。

通过编辑器发布时不必手动跑切分/日期脚本，编辑器的保存流程会处理。需要命令行发布时：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File split-notes.ps1   # 编辑器外改了笔记源文件时
powershell -NoProfile -ExecutionPolicy Bypass -File update-dates.ps1  # 需要全站刷日期时
git add . ; git commit -m "更新内容" ; git push
```

**踩过的坑（改 `_layouts/note.html` 时注意）**：Jekyll 在 GitHub Pages 上的 Liquid 里，
`where: "course", page.course` 和 `sort: "order"` 会抛
`comparison of Array with Array failed`（页面属性在某些情况下是数组），导致整个站点构建失败。
所以侧栏的「本书章节 / 当前章小节 / 上一节下一节」都是用**循环遍历 + order 分组**算出来的，
不要再改回过滤器写法。改完 `_layouts` 或模板后，务必确认线上构建成功
（仓库 Actions → "pages build and deployment"）。

### 新增一门课（以"操作系统"为例）

1. 复制 `course-template.html` → 新建目录 `os/`，存成 `os/index.html`，改 frontmatter（`course: os`、`title: 操作系统`）并填简介；
2. **所有页面**侧边栏 `subnav` 里加一条：`<a href="/os/">操作系统</a>`（`index.html`、`courses.html`、`misc.html`、`hobbies.html`、`hobby-*.html`）；
3. 在 `courses.html` 总览页的 `entries` 里照抄一张卡片（记得带 `target="_blank"`），改好链接和课程名；
4. 把你的章节源文件放进 `notes/os/`，跑 `split-notes.ps1 -Course os`。

**Markdown 写作注意**：

- 章节配图放仓库根目录 `<课程代号>/fig/` 下，正文用 `fig/图片名.png` 引用（相对路径以 permalink 所在目录为基准，即 `/<课程代号>/`，所以小节页之间移动也不会断链）；
- 不属于某本书的图片（互动作品等）放 `assets/`，引用写 `/assets/图片名.png`（以 `/` 开头）；
- 正文里避免出现连续两个 `{`（`{{` 会被 Jekyll 当模板语法），需要时写 `&#123;&#123;`；
- 公式中的 `*` 建议写成 `\ast`，避免被当成加粗符号；
- **行内公式的 `$` 必须成对，且不要和 `$$` 混用。** 本站约定行内公式写成 `$$...$$`（kramdown 会把它当作 math span 原样交给 MathJax），行间公式用单独一行的 `$$` 包住。不要写成 `uniform$(0,\theta)$$` 这种一半 `$`、一半 `$$` 的形式：单个 `$` 会从那里一直吞到下一个 `$$`，整段文本被当成公式，页面上出现大段原始 LaTeX（数理统计 7.3 的例 7.3.22 曾出现此问题，已修复）。正确写法是 `uniform$$(0,\theta)$$`；公式中的中文放进 `\text{...}`。
- **行内公式里的竖线也要注意。** 裸写 `|`（绝对值、范数）可能被 kramdown 先当成表格分隔符，建议统一写 `\vert`，双竖线写 `\Vert` 或 `\|`。两本书里已有的这类写法已统一处理；切分脚本本身不会检查公式语法，新增或替换讲义后要按上面的规则检查。
- **例 / 定理 / 定义 / 证明等加粗标题独占一行时，前后都要留空行。** 紧贴上一段会被并进同一段，失去标题层级；引用块结束后如果直接接正文，也要留一个空行，否则后续内容会被吞进引用块。统计笔记里这类粘连已统一整理。
- 不要在正文里手写"上一节/下一节/目录"导航行——布局会按 `order` 和文件名自动生成，手写的链接指向 `.md` 源文件，线上会 404。

**新增一个一级栏目**（比如“转载收藏”）：复制 `misc.html` 改名，再在所有页面的 `<nav>` 里照抄一个 `nav-group`。

**新增一个互动作品**：复制 `misc-template.html` 改名 → 填内容 → 侧边栏和 `misc.html` 总览各登记一条，如需在首页轮换，还要在 `assets/home.js` 的 `works` 数组中补齐封面、链接和短文案。

## 旅行照片墙：怎么加新地点

`hobby-travel.html` 里每个地点是 `<h2>地点 · 时间</h2>` + 一个 `.photo-wall`，墙里每一行是一个 `.photo-row`。加新地点照抄一组：

```html
<h2>地点 · 年份.月</h2>
<div class="photo-wall">
  <div class="photo-row">          <!-- 一行放几张由你定 -->
    <figure>
      <img src="assets/photos/地点-1.jpg" width="1280" height="1706"
           alt="照片说明" loading="lazy" decoding="async">
      <figcaption>照片说明</figcaption>
    </figure>
  </div>
</div>
```

三点要注意：

1. **`width` / `height` 必须填真实的像素尺寸**——`assets/photo-wall.js` 靠这个比值算排版，填错比例整行就歪了。照片不用预先裁剪或压缩，原图直接放（南京这 5 张加起来才 1MB）。
2. **一行放几张决定这行多大**：同一行的照片按各自原比例分配宽度、自动等高铺满，行内一个不裁；所以一行放 2 张就大、放 3 张就小。行与行之间大小不同，就是"有大有小"的效果。想调版式就改分行，不用动 CSS。
3. `alt` 和 `<figcaption>` 写真描述——悬停时以字幕形式浮在照片下沿，点开放大后显示的就是它。载入后 `photo-wall.js` 会给每张加上点击放大、← → 切换、Esc 关闭。

窄屏（≤720px）一行放不下就自动折成两列，不用单独处理。

## 本地预览

双击 `index.html` 即可；或：

```bash
cd D:\homepage
python -m http.server 8765
# 浏览器访问 http://127.0.0.1:8765
```

**本地预览**可以运行 `node editor/server.mjs`。在原始目录双击首页或用简单 HTTP 服务时，搜索和计数读取本地快照，课程目录和笔记链接指向线上版本。原始目录没有 Jekyll 生成的正文，完整离线预览需先构建站点。

想单独看笔记页的新版式（不装 Ruby），可以在本地用 `_preview/note-ui/` 的 LiquidJS 夹具渲染真实模板与已校验正文，再用 Edge 检查章节树、搜索、抽屉、大纲和证明折叠。该目录已在 `.gitignore` 与 `_config.yml` 里排除，不属于站点发布内容。

## 更新上线

推荐在「主页助手」顶部点 **发布**：它会先保存待写内容、检查 Git 状态，再执行 `git add -A` → `git commit` → `git push`。提交信息可以在对话框里修改（默认带日期和时间）；失败时会显示 Git 输出，修好网络/代理后可以重试，已经生成的本地提交不会重复创建。它不会 force push，也不会跳过仓库 hooks。

发布需要本机 Git 已配置 `origin` 和推送凭据；本仓库已配置代理（127.0.0.1:7897），**push 时需要开着 Clash**，想取消代理：`git config --unset http.proxy`。推送后约 1 分钟线上生效。

也可以继续用命令行发布：

```bash
powershell -NoProfile -ExecutionPolicy Bypass -File split-notes.ps1   # 编辑器外改了笔记源文件时
git add .
git commit -m "更新内容"
git push
```

## 可选：绑定自定义域名

1. 购买域名，添加 CNAME 记录指向 `xiaao-pixel.github.io`；
2. 仓库根目录添加 `CNAME` 文件，内容为你的域名；
3. 仓库 Settings → Pages → Custom domain 填入并勾选 Enforce HTTPS。
