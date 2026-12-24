# ARCHIVIST REPOSITORY

档案文明留档处。骨架照搬 [SILVERFISH_0-Archive](../SILVERFISH_0-Archive)，内容模块陆续入库。

## 模块现状

| # | 模块 | 计数 | 内容 |
| --- | --- | --- | --- |
| 01 | ABANDON | 3 RECORDS | FORM（原 macOS 版单文件 HTML）/ ORDER（原 Windows 版）/ WITNESS（Android **原生** APK，仅下载） |
| 02 | RETAIN | 1 RECORD | THRESHOLD v0（原 macOS 版，`index.html` + `merge_state.js`） |
| 03 | GROUP | 1 RECORD | 撤销版 v0（单文件 HTML，含底部撤销工具条） |
| 04 | TRADE | 1 RECORD | Godot 网页版（`archive/trade-web/`） |
| 05 | REVIEW | 1 RECORD | Godot 网页版（`archive/review-web/`） |
| 06 | DEV-03 | 1 RECORD | 档案文明 · 开发部官方站（三语交互镜像，含 v2 特殊访客视图）；首页卡片标题内输入版本 1/2（默认 2），右下角开关切换优化版（默认）/ 原版，并附派别核验代号 `phanes` |
| 07 | DOWNLOAD | 5 RECORDS | WEST_EDGE 备份包 + 3 份 PDF + Terminal Cataloguing MC 模组 jar（1.20.1，筛选/搜索/分页见下） |
| 08 | MISC | 8 LINKS | XIKM 相关入口（B 站 / 抖音 / XIKM 解谜文档 / 迷雾论坛 / QQ 群）+ XYEBBS 档案文明账号 + 小游戏三部曲解谜 + 友链（archive.rosmontis220.top） |

DEV-03 卡片标题里的 v 输入框沿用邮路终端的样式：直接敲 `1` 或 `2` 切换存档版本（默认 2，失焦/回车提交，空值或错值回到上一个有效版本），保存键 `archive_dev03_version`。右下角保留仿 SF 站控制台开关样式的「优化版 / 原版」开关，保存键 `archive_dev03_optimized`（`1` / `0`）。点击卡片按「版本 × 优化/原版」打开四个镜像之一；逻辑在 `resources/scripts/dev03-version.js`。

## 侧边栏目录图标

左侧目录的 9 个线性图标由 `resources/scripts/modules.js` 的 `TOC_ICONS` 按模块 `aria-label` 匹配，不再按位置照搬 SILVERFISH_0-Archive：

| 模块 | 图标 |
| --- | --- |
| 档案简介 | 档案盒 |
| ABANDON | 离门箭头（遗弃 / 离开） |
| RETAIN | 书签（留存） |
| GROUP | 三只推箱方块 |
| TRADE | 两张交叠卡牌 |
| REVIEW | 带勾选的复核卷宗 |
| DEV-03 | 带 A 字的三色徽记 |
| DOWNLOAD | 下载托盘箭头 |
| MISC | 外链方框箭头 |

新增或改名模块时修改 `TOC_ICONS` 的对应键；未登记的模块使用通用圆点。

- 首页：加载页（书脊 + 横线信纸 + 墨迹显影）→ 沿书脊翻页（桌面左掀 / 移动端上掀）→ hero（ARCHIVIST / REPOSITORY，直接显示完整标题）→ 模块滚动
- viewer.html：`?path=archive/xxx/index.html` 打开归档页面；普通归档页注入「← BACK TO REPOSITORY // 返回存档索引」浮动按钮与点击音效
- 游戏页（路径含 `-web/`）不注入返回按钮：**游戏内退出键直接回首页**（见下）

## 信纸底纹

首页背景是**信纸风格的纯横线**，没有竖线，线距 32px，整页一张纸。

- 实现：`.page` 上一个 `repeating-linear-gradient(to bottom, …)`，不依赖任何外部素材，`file://` 本地预览与线上表现一致，也不会撑出超大合成层
- 主题变量：`--ak-rule`（线色）与 `--ak-rule-gap`（行距）。暗色 `rgba(111, 168, 192, 0.10)`（蓝灰），亮色 `rgba(184, 50, 58, 0.11)`（暗红，配米色纸底最接近传统信纸）
- **整页共用一层**，不是逐模块画。早期版本把 48px 网格挂在每个 `.module::before` 上，每个模块各画各的、瓦片原点互不相同，模块交界处必然错位断开；换成纯横线后断线会更扎眼，所以改成整页一张纸，原点只有一处，交界处天然连续
- 纸面随内容一起滚（等同真实的一张纸），纵深由内容层自身的视差提供（标题 −14px / 卡片 −26px / 页脚 −40px），文字浮在纸上；分区标题只保留固定原位的模糊→清晰，不做水平位移
- 打印时通过 `@media print` 关掉底纹

## 账册式条目

列表和控件不再使用方框卡片：`.entry-card` 去掉底色、边框、切角与悬停高亮框，用点划墨线分隔；分区序号去掉方框，改成 `No.01` 前缀；筛选、搜索和分页分别改成底线页签、底线输入和居中箭头。这里只调整版式形态，沿用原有 `--ef-yellow` / `--line` / `--muted` 色板，不改颜色。

右上角的终端信息块换成圆形馆藏章，hero 右侧的 REF / DATE / MOD / STA 参数列换成带点线的「馆藏登记」（档案号 / 入档日 / 卷册，卷册显示 08 / 08）。`hero-clock.js` 已停用删除。页码从右下角的大号里程计移到页底正中，显示「第 00 / 08 页」，并从 0 起算。首屏标题的随机乱码已移除（直接显示完整标题）。分区标题固定在原位，只按滚动进度从模糊变清晰（最大 8px，不再水平位移或改变透明度）。

## 空洞骑士 × 档案文明 · 动效

站骨架照搬 SF 站时带入的终端 / 工业动画（终端打字机、黄色横向幕布、REC 脉冲灯、机械落位入场等），已改成**空洞骑士的雾化、缓息、柔光**与**档案文明的翻页、留档章、信纸横线、落印**叠在一起生效；另外从 React Bits 挑了 3 个效果做成**零依赖原生移植**（BlurText / TiltedCard「纸页微掀」 / CountUp），状态行改用自写的 **InkBleed 墨迹洇开**替换原先偏金属光的 ShinyText（见下）。改首页 `index.html` 与 `resources/scripts/` 下相关脚本；滚动沿用原版 Lenis（1.15s `easeOutExpo`）；`viewer.html`、`archive/` 归档页保持原样。

| 位置 | 原来（SF / 终末地工业风） | 现在（空洞骑士 × 档案文明） |
| --- | --- | --- |
| 加载页底 | 纯色底 + 竖向发光进度条 | 桌面左侧 84px / 移动端顶部 64px 是一条**书脊**（与目录栏同宽同位、纯色不带横纹、保留折线装饰，竖/横排写「档案文明留档处」）；书脊右侧（下方）是 32px 信纸横线 + 雾光纸页；桌面竖进度条移到书脊右侧，改为 3px 细墨线（暗红 / 蓝灰随主题），百分比与 `boot-status` 不变 |
| 加载页圣像 | 模糊圆角方形图 → 清晰 | 径向墨晕蒙版 + 20px→0 雾化显影 + 褐调旧照片滤镜，18s 缓慢浮动呼吸 |
| 加载页文案 | TextType 终端打字机：敲错字、退格重打、方块光标闪烁 | TextType 新增 `dissolve`：无错字、无光标、逐字模糊显影；换阶段整段化雾散去再显影（`text-type.js`） |
| 加载页文案内容 | `CONNECTING / DECRYPTING / RECONSTRUCTING`、`CLICK ANYWHERE` | `UNSEALING // 启封中`、`COLLATING // 校勘中`、`SHELVING // 归架中`、`CLICK TO TURN THE PAGE // 轻触翻页` |
| 加载页氛围 | 无 | 圆形 `◈` 标记呼吸柔光；浮尘层缓慢上浮（`--mote`，暗色蓝灰 / 亮色暗红） |
| 入场幕布 | 全屏黄色横向 `translateX` 横扫（`curtain-wipe` 1.1s） | 沿书脊翻页（1.52s，不新增幕布/纸页）：纸页与书脊板同时动——桌面绕书脊右缘向左掀，移动端绕顶部书脊下缘向上掀。**折角实验（本分支）**：`page-curl.js` 从右下角捏起纸页，沿上升弧线翻到左上；折线是原角与当前角的中垂线，折角背面与折影用沿折线法向的渐变表现纸页弯起的弧度；旧 `page-turn` / `page-turn-up` 仅作为 reduced-motion / 脚本缺席时的回退。整张横线纸带着圣像与进度翻走，露出下面的首页。同时书脊板沿书脊方向滑出（桌面左移 / 移动端上移，`0.62s`，延迟 `0.08s`），直接露出下面同宽同位的目录栏——翻页进行时左侧/顶部已经是目录，不用等翻完移除加载页 |
| 状态点 | 2s 硬脉冲 + 霓虹外发光 | 5.6s 幽光呼吸（`soul-breathe`，缩放 + 柔光） |
| 状态文案 | 跟随指针的金属扫光（原 ShinyText，已弃用） | InkBleed 墨迹洇开：逐字错峰从 `--muted` 向主题墨色洇开一点、带极淡墨晕，约 1.6s 干回原色，10s 一轮；不扫光、不变字宽 |
| 卡片悬停 | 跟随指针的径向光斑（原 SpotlightCard，已弃用） | TiltedCard 纸页微掀：精确指针下随指针 ±1.8° 微倾、抬起 3px，底下透出一张带横线的略亮纸签并落柔和纸影，离开平滑落回 |
| 首屏入场 | 34px / 26px 上滑 + 淡入，1.05s 快落位 | 首屏子元素仍是 `blur(10px)` + 20px 上浮 + 淡入的定时入场；h1 改走 BlurText 逐字雾散显影（见下） |
| 模块入场（标题以外） | 定时 transition：模块一入视口就触发 1.35–1.7s 模糊上浮 | **改为随滚动逐段显影**：`scroll-engine.js` 为每个块写 `--r`（顶边刚碰视口底部 → 0，升到视口 80% 高度 → 1），完全显形点离底部 20%；不再出现正文到屏幕中间还发虚、半透明的情况；到 1 后打 `.is-revealed` 撤掉滤镜层 |
| 分区标题 | 固定在原位模糊→清晰，到半屏高度才完全清晰 | 仍在原位只做模糊→清晰，但显形终点一并提前到视口 80% 高度（与其余内容同一条线，最大模糊 8px） |
| 馆藏章 | 直接显示 | 进入时像刚落印：`scale(1.32)`、`blur(5px)`、透明 → 延迟 0.4s 后从淡雾中压到纸上恢复 `opacity .68` |
| 首页氛围 | 无 | `.page::after` 固定浮尘层（4 组 1px 左右微尘，34s 缓慢上浮），亮 / 暗主题各自取色，打印与 `prefers-reduced-motion` 下关闭 |
| 下载翻页 | 左右 24px 横滑淡入 0.34s | 自下 14px + `blur(8px)` 浮起 0.85s |
| 页码与定位点 | 0.85s 快速滚轮、`scale(2)` + 6px 光晕 | 页码滚动 1.05s 柔缓；定位点 0.55s 过渡、`scale(1.8)` + `0 0 0 4px` 柔晕 |
| 滚动惯性 | Lenis 1.15s `easeOutExpo` | 保持原实现（1.15s `easeOutExpo`，不放慢） |
| 移动端 | 目录抽屉 0.34s 急停、卡片 0.35s 缩放 | 目录抽屉 0.55s、轮播卡片 0.6s，同一套缓入缓出曲线 |

入场时间线（`boot.js`）：点击 → 加载页加 `.is-turning`，纸页沿书脊折线开始翻，书脊板同时向左/上滑出换成目录栏（约 0.7s 滑完）→ 320ms 发 `archive:ready`（首页在翻起的纸页下开始雾化入场）→ 1620ms 移除加载页（`prefers-reduced-motion` 下书脊不滑、直接切到目录：60ms 就绪、140ms 移除）。静态 `prefers-reduced-motion` 仍由全局 1ms 规则降级，浮尘 / 光晕停止动画。

### React Bits 原生移植与纸墨效果（无 React / 无构建 / 无外部库）

前两项来自 React Bits 的思路与参数，`InkBleed` 为贴合档案纸自写的替代；均为手写原生实现，带 `prefers-reduced-motion` 降级，打印态关闭装饰层或退回静态文字：

| 效果 | 落点 | 说明 |
| --- | --- | --- |
| **BlurText**（`hero-blur-text.js`） | 首屏 h1 `ARCHIVIST / REPOSITORY` | 运行时把 `.h1-main` / `.h1-sub` 拆成字符 span，`archive:ready` 时逐字从 `blur(13px)` + 上浮 + 透明显影落位（1.45s，错峰 34ms，两行间留 5 拍）；h1 不再走整块淡入/模糊；读屏文本挂在 h1 `aria-label`，逐字 span `aria-hidden`；脚本缺席时标题静态照常显示 |
| **InkBleed「墨迹洇开」**（`ink-bleed-text.js`） | 首屏状态行 `ARCHIVE_CHANNEL: STANDBY` | 替代 ShinyText：运行时拆成单字 span，`archive:ready` 后才起第一轮；每字 10s 周期、错峰 42ms，短暂从 `--muted` 向 `--ef-yellow` 58% 混色偏一点并浮出 `0.7px / 5px` 极淡墨晕，随后干回原色；不加 `background-clip` 扫光、不改变字宽；触屏照常播放，reduced-motion / 打印下为普通静态文字 |
| **TiltedCard「纸页微掀」**（`paper-lift.js`） | 所有 `.entry-card`（含 DEV-03 卡与下载卡） | 替代 SpotlightCard：仅精确指针设备（触屏不参与）；rAF 平滑写入 `--pl-rx / --pl-ry / --pl-lift / --pl-sx / --pl-sy`，卡片随指针 ±1.8° 微倾，在悬停基础 -2px 上再抬起 1px（合计约 3px），`::after` 透出一张略亮、带 32px 横线的纸签衬底（亮色暖白 / 暗色微亮），纸影随指针反向偏移；**去掉 glare 高光**；离开后平滑落回、衬底淡出；脚本缺席或无悬停时仍是原点划墨线账册样式 |
| **CountUp**（`count-up.js`） | 各分区右上角计数 `3 RECORDS` / `8 LINKS` 等 | 计数元素越过视口 80% 线（`IntersectionObserver` 底边 `-20%`）时由 0 缓出数到目标值（1.05s，`easeOut`），只播一次；等宽数位防抖，`aria-label` 固定原始文本 |

> 主题持久化说明：`theme-init.js` 现在会给 `<html>` 打上实际主题类（`light` 或 `dark`）。此前 `localStorage['theme-v2'] === 'dark'` 时不加任何类，`theme.js` 的 `current()` 找不到类会回落到 `light`，导致刷新后暗色偏好丢失；已修复，`theme.js` 的无类回退也改为 `dark`（与 CSS 基础变量一致）。SF 站因默认主题就是暗色且 `current()` 回退 `dark`，无此问题。

## 卡片字号与断点

卡片窄到放不下常规字号时收紧内部标题。

- 这里原本是 `container-type: inline-size` + `@container (max-width: 330px)`，但 **Chromium 138**（Electron 37，应用内置浏览器就是这一版）有个 bug：卡片自己既是列向 flex 容器、又是尺寸查询容器时，容器内的行盒会被算成 0 高，标题、角标、底栏整块塌掉不渲染，而且任何一处强制重排又会恢复正常，表现为「部分卡片和文字不显示」，越滚动越玄学
- 已改用 `@media (max-width: 860px)` 视口断点：桌面一律 22px 常规字号，移动端轮播（卡片宽 `min(76vw, 300px)`）才收紧到 17px，同时去掉了每张卡片一份 containment，也就不用再碰那个 bug

## 网页版游戏退出 → 回首页

两套保险，都在用：

1. 游戏壳 `index.html` 的 `GODOT_CONFIG` 带 `onExit`：游戏退出时把父页面导航回 `../../index.html`
2. 游戏内 GDScript：`entry.gd` 的 `_quit()`（TRADE 叫 `_q()`）在网页版先经 `Engine.get_singleton("JavaScriptBridge")` 调 `eval` 导航父页面，拿不到桥才回退 `get_tree().quit()`

重新导出游戏会覆盖第 1 条补丁，需要重打（见任一 `-web/index.html` 的配置行）。返回首页时会回到离开时所在的模块位置（modules.js 的会话位置记忆）。

## 结构

```text
ARCHIVIST-Repository/
├── index.html                 # 首页（hero + 8 个模块）
├── viewer.html                # 归档网页 iframe 外壳
├── 404.html                   # 统一回首页
├── .nojekyll
├── archive/
│   ├── abandon/{form,order}/  # ABANDON 单文件网页版
│   ├── abandon/witness/       # WITNESS 的 Android 原生 APK（下载用）
│   ├── retain/                # THRESHOLD：index.html + merge_state.js
│   ├── group/                 # GROUP 撤销版单文件
│   ├── review-web/, trade-web/  # Godot 网页版（.html/.js/.wasm/.pck 整目录）
│   ├── dev-03-archive/        # 档案文明 · 开发部官方站镜像（原版，入口 index.offline.html）
│   ├── dev-03-archive-optimized/  # DEV-03 优化版镜像（perf.js 统一 rAF，入口 index.offline.html）
│   ├── dev-03-archive-v2/        # DEV-03 v2 原版镜像（含特殊访客视图）
│   ├── dev-03-archive-v2-optimized/  # DEV-03 v2 优化版镜像（字体、按钮已本地化）
│   └── download/              # 随档文件（zip / pdf）
└── resources/
    ├── fonts/                 # 6 份自托管 woff2：Trajan Pro / Perpetua / 思源宋体 / 华康标楷体，见下
    ├── music/                 # Soul Sanctum（暗）/ Whispering Vaults（亮），随主题换曲
    ├── sfx/                   # UI 音效（legacy 目录 + sources.json）
    ├── images/                # avatar_archivist.jpg（头像）
    └── scripts/               # 站点脚本（见下）
```

## 脚本清单

| 脚本 | 作用 | 状态 |
| --- | --- | --- |
| `lenis.min.js`（vendor） | 平滑滚动 | 原样沿用 |
| `scroll-engine.js` | 视差滚动、`--p/--hp` 进度、标题固定原位模糊→清晰、底部居中 Word 式页码（0 起算） | **已改**：标题与其余内容都按滚动进度显影，完全显形线统一为视口 80% 高度（`--t` / `--r`，80% 处离底部 20%）；Lenis 仍为原版 1.15s `easeOutExpo` |
| `hero-blur-text.js` | React Bits **BlurText** 原生移植：首屏标题逐字雾散显影 | **新增** |
| `ink-bleed-text.js` | 自写 **InkBleed 墨迹洇开**：状态行逐字洇墨（替代 ShinyText） | **新增** |
| `paper-lift.js` | React Bits **TiltedCard** 原生移植·纸页微掀：卡片随指针微倾 + 纸签衬底（替代 SpotlightCard） | **新增** |
| `count-up.js` | React Bits **CountUp** 原生移植：分区计数从 0 数到目标值 | **新增** |
| `page-curl.js` | 实验折角翻页：捏起右下角沿中垂线镜像翻起，带折影与受光渐变 | **新增（实验分支）** |
| `boot.js` | 加载页进度条、墨迹显影进度文字、点击入场、加载页自身翻页转场 | **已改**：预加载列表只剩字体；档案语气文案 + dissolve 时间线 + 加载页绕左脊掀页时间线；调用 page-curl.js |
| `theme-init.js` | 首屏前确定主题，防闪烁 | **已改**：默认**亮色**（无存储时）；`light` / `dark` 类都会打上，修复暗色刷新丢失 |
| `theme.js` | 双主题（暗/亮）+ 主题曲联动 | **已改**：移除 SF 黑红主题，曲目按站内两首 |
| `modules.js` | 侧边栏目录、移动端面板、键盘导航、会话位置记忆 | 存储键 `sf-*` → `ar-*` |
| `text-type.js` | 加载页进度文字的 TextType 效果 | **已改**：新增 `dissolve` 化雾换段、`blur` 显影加长、无错字无光标 |
| `hero-effects.js` | hero 右侧的馆藏登记 | **已改**：档案号 / 入档日 / 卷册（按模块数自动算，现为 08 / 08），取代原终端参数列 |
| `home.js` | 站内 `a.entry-card` 自动走 viewer 外壳 | 原样沿用 |
| `mobile-carousel.js` | 移动端卡片横向轮播 | 原样沿用 |
| `sound-toggle.js` / `music-lifecycle.js` / `sfx-home.js` / `sfx.js` | 音效与音乐生命周期 | 存储键改名，其余原样 |
| `archive-return.js` | viewer 注入的返回入口 | **已改**：文案 `BACK TO REPOSITORY`，悬停色用 `--ef-yellow` |
| `viewer.js` | viewer 外壳逻辑 | **已改**：白名单 `archive/**/*.html`；游戏页（`-web/`）跳过返回按钮注入 |
| `downloads.js` | DOWNLOAD 模块筛选/搜索/分页 | **已挂回**：配合 `download-tools` 标记，移动端轮播接管 |
| `dev03-version.js` | DEV-03 卡片标题内的版本输入（1/2）+ 右下角优化版 / 原版开关 | **已改**：默认 v2 优化版，两项选择存 localStorage |

已从 SF 删除或停用的组件：`postal-picker.js`、`postal-console/`（邮路终端专属）、`resources/localized/`（SF 汉化页）、`archive-manifest.json`、`CNAME`、`decrypt-text.js`、`hero-clock.js`。

## 加卡片

每个模块的 card-grid 里放 `a.entry-card`，站内页面自动走 viewer 外壳：

```html
<a href="archive/review-web/index.html" class="entry-card">
  <div class="card-kicker">REVIEW // WEB</div>
  <h3 class="card-title">REVIEW 网页版</h3>
  <p class="card-desc">选关版 · 可直接在浏览器游玩</p>
  <div class="card-enter">Open Record <span>→</span></div>
</a>
```

- 站内静态页放 `archive/` 下，`home.js` 会把 `archive/` 开头的链接改写进 `viewer.html?path=...`
- Godot 网页版整个目录丢进 `archive/xxx-web/`，同时记得：① 给游戏壳打 `onExit` 补丁；② GDScript 退出经 JS 桥导航（见上节）
- 纯下载文件（非 `.html`）不会被改写，直接给 `<a download>` 即可（WITNESS 的 APK、`download/` 下所有文件都这样）
- `series-count`（如 `3 RECORDS`）手写；编号 `.no` 与目录由 `modules.js` 按模块顺序自动算，底部页码由 `scroll-engine.js` 按 0 起算
- DOWNLOAD 模块用 `download-tools` 那一套标记（筛选按钮 `data-download-filter`、卡片 `data-download-type` / `data-download-search`），`downloads.js` 接管搜索/分页/空态

## 字体

`resources/fonts/` 共 6 份自托管 woff2（合计约 433 KB），定稿使用 Trajan 版：

- **英文标题**：`Trajan Pro`（Regular / Bold）；**英文正文与数字**：`Perpetua`
- **中文标题**：`Source Han Serif CN Heavy`；**中文正文**：华康标楷体 `DFKai-SB`（系统 `kaiu.ttf` 的子集）
- `index.html` 与 `boot.js` 的预加载列表只列这 6 份字体；已移除 `?font=` 切换与 Cinzel / EB Garamond 备选字体
- 两个中文字重都按当前 899 字符集从完整思源宋体重新裁切（Medium 158 KB、Heavy 162 KB）；`DFKai-SB` 用带 hinting 的子集（92 KB），**不能去 hinting**，否则复合字形会掉笔画
- `viewer.html` 的加载提示与 `archive-return.js` 返回按钮仍用古典衬线
- 旧 SF 站的 `Novecento Wide`、`Bender`、`Source Han Sans CN Medium` 不再引用
- emoji（🌙☀🔇等）和少量符号不在字体里，按预期走系统字体回退
- **文案继续增加新字后要重跑子集化**，否则新字回退系统字体；脚本在 `_tmp/`（collect_charset.py + pyftsubset）

## 待办

- [ ] WITNESS 网页复刻（研究 native `.so` 中，详见 `_tmp/so_strings.js` / `disasm.py`）

## 部署

仓库：https://github.com/Rosmontis220/ARCHIVIST-Repository

GitHub Pages 已从 main 分支根目录开启：https://rosmontis220.github.io/ARCHIVIST-Repository/ 。`.nojekyll` 已就位。不需要 COOP/COEP 之类特殊响应头（Godot 网页版默认无 pthreads，wasm 走普通流体）。仓库已约 200MB（两个游戏的 wasm 为主），GitHub Pages 站点软上限 1GB。
