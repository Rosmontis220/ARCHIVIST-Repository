# DEV-03-Archive-v2 · 网页存档镜像（v2）

> 本目录是 `https://dev-03-archive.netlify.app/` 在 **2026-12-24 12:54–12:58 +0800（UTC 04:54–04:58）** 探测并抓取的 **v2 版本**完整存档。
> **v1 存档**（2026-12-21 17:55 抓取）保留在 `../DEV-03-Archive/`，原样未动。

## 溯源信息

- **来源站点**：<https://dev-03-archive.netlify.app/>
- **站点标题**：檔案文明 · 開發部｜DEV-03 四維總部 × 地球唯一分部・中國香港部
- **托管**：Netlify 静态托管（免费套餐），站点 ID `e6c393d2-f13f-4894-9583-42decf6f9498`
- **抓取时间**：2026-12-24 12:54–12:58 +0800
- **抓取方式**：逐文件 HTTP GET（不走页面渲染、不提交任何表单、不触发站点任何交互），保留原始相对路径与文件名，未压缩、未改写内容。
- **存档版本关系**：
  - `DEV-03-Archive/` = **v1**（2026-12-21 抓取，35 个原始文件）
  - `DEV-03-Archive-v2/` = **v2**（本目录，2026-12-24 抓取，36 个原始文件）
  - `DEV-03-Archive-Optimized/` = 基于 **v1** 的本地性能优化版（尚未针对 v2 更新）

## v2 探测结论（与 v1 逐文件哈希比对）

把 v1 的 35 个文件按原路径重新抓取并与 v1 `MANIFEST.sha256.txt` 比对，结果：

| 类别 | 数量 | 文件 |
| --- | --- | --- |
| **新增** | 1 | `js/sf-mode.js`（40,596 B，sha256 `615625b227aed2df…`） |
| **变更** | 4 | `index.html`、`css/style.css`、`js/app.js`、`js/i18n.js` |
| 未变 | 30 | `js/canvas-stage.js`、`js/em05-sim.js` 及全部 29 个 `assets/` 图片、音频、视频（逐字节一致） |

- 没有新增图片 / 音频 / 字体 / 视频资源；`sf-mode.js` 只复用既有的 `assets/img/dev03_official_logo_dark.png` 与 `dev03_official_logo_light.png`。原有 29 个资源文件与 v1 完全一致。
- 无公开 Git 仓库 / sourcemap / 构建产物，仍为直接发布的纯静态站。
- 外部依赖未变：Google Fonts 仍为运行时外链（未打包）；YouTube 外链不变。

### v2 新增了什么

v2 是在原有 7 频道「開發部官方站」之外，**新增了一条“特殊访客”支线视图**，不是新谜题，也没有改动原 `phanes` 路线的任何关卡逻辑：

1. **第二套入场凭据**：在派别校验输入框（`#factionInput`）输入 `silverfish_0`（大小写不敏感、去首尾空格；源码用 `String.fromCharCode(115,105,108,118,101,114,102,105,115,104,95,48)` 隐藏），即进入 `verified_sf` 状态。原凭据 `phanes` 仍进入标准 7 频道视图。
2. **特殊访客视图（Special Visitor View）**：`js/sf-mode.js` 暴露 `window.DEV_SF = { getPack, renderStage }`，由 `app.js` 的 `applyVisitorMode('sf')` 渲染到 `#sf-stage-viewport`，同时隐藏标准 `#stage-viewport` 与标准导航，页面加上 `body.sf-mode`，顶部显示 `SF-0` 徽标与「SPECIAL VISITOR // SF-0」标签，底部导航换成 4 个槽位（`SF 01 / 04`…）。
3. **4 个定向频道**（可用数字键 1–4、← →、底部箭头或点击切换）：
   - `SF-01` 專席致辭 · 不請自來 — 对 Silverfish_0 的“定向会晤”开场与访客档案（`SPECIAL VISITOR // SF-0`）
   - `SF-02` 文明代差 · 降維碾壓 — 红/绿/黄三色 + 黑 RETURN 的宣示文案
   - `SF-03` 權限裁剪 · 權限不足 — 列出 4 个被撤除的技术模块（EM-05 规格与五维传导试验台、時細胞拓扑七篇、十七分部星图、先导工程演练台 GROUP/REVIEW/TRADE）
   - `SF-04` 歸零之邀 · 歸零之邀 — 招安条款（重新加入檔案文明、一切清零、概不追责），并注明「加盟方式将在不久的将来给出」
4. **三语本地化**：`sf-mode.js` 内置 zh-Hant / zh-Hans / en 三套完整文案，并跟随页面当前语言（`currentLang`）；`js/i18n.js` 同步新增 300 余条简繁转换词条及「切換身份 / SWITCH ID」等界面字串。
5. **「切換身份」按钮**：底部 dock 右侧新增 `#hud-switch-auth-btn`，点击调用 `reopenAuthGate()` 回到派别校验门（清空输入、恢复可编辑、停止自动进入计时）。
6. **样式**：`css/style.css` 末尾追加约 586 行，全部以 `.sf-*` / `.sf-mode` 作用域包裹；另微调了顶部 HUD 间距（使新增按钮与访客标签在窄屏下容纳）。
7. **HTML 变更**：`index.html` 新增 `sf-seal-img`、`#std-hud-nav`/`#sf-hud-nav` 双导航、`#sf-visitor-pill`、`#sf-stage-viewport`、`#hud-switch-auth-btn`、`js/sf-mode.js` 引用。

> 说明：v2 的“特殊访客”视图文案是在嘲讽 Silverfish_0 之后伸出橄榄枝的招安叙事；`SF-03` 明确说原技术模块“不向特殊访客开放”。标准 `phanes` 视图与 v1 的解谜、试验台、`EM-05` 模拟器不受影响（`js/em05-sim.js`、`js/canvas-stage.js` 逐字节未变）。

## 目录结构

```text
DEV-03-Archive-v2/
├── index.html                  # 线上浏览器形态原始 HTML（含 Netlify 注入注释与 HUD 脚本，61,986 B）
├── index.offline.html          # 离线版入口：仅移除 Netlify HUD 脚本，其余与线上一致（61,777 B）
├── css/style.css               # v2（93,880 B）
├── js/app.js                   # v2（67,431 B）
├── js/i18n.js                  # v2（123,564 B）
├── js/sf-mode.js               # v2 新增（40,596 B）
├── js/canvas-stage.js          # 与 v1 一致
├── js/em05-sim.js              # 与 v1 一致
├── assets/img/                 # 16 张 alpha 图标 + 6 张主视觉/标志（与 v1 一致）
├── assets/media/               # 背景音乐 m4a、宣传视频 mp4、3 个 UI 音效（与 v1 一致）
├── MANIFEST.sha256.txt         # 36 个原始文件的 SHA-256 校验清单
└── README-存档说明.md
```

共 36 个原始文件 + `index.offline.html` + 本说明 + 清单，约 36 MB。

## 关于 Netlify 注入的说明

- 本站由 Netlify 免费套餐托管，平台会对浏览器形态的请求在 HTML 中插入一段宣传注释（`<!-- This site is hosted on Netlify... -->`）和 `/ .netlify/scripts/hud` 脚本；对无 `Accept` 头的程序化请求则返回未注入的裸 HTML。两种响应的站点本体逐字节相同（仅差这 326 B 注释 + 209 B 脚本）。
- 为与 v1 存档口径一致，`index.html` 保存的是**浏览器形态**响应（含注入）；`index.offline.html` 仅去掉 HUD `<script>`，注释保留。离线打开 `index.offline.html` 不会有任何 Netlify 外部请求。
- 浏览器验证（内置浏览器，本地 `127.0.0.1` 服务）：`silverfish_0` 凭据可进入 4 频道特殊访客视图、`SF-04` 显示正常、`切換身份` 可回到校验门，`phanes` 标准 7 频道视图仍可正常进入。

## 接入存档站

本目录结构与 `../DEV-03-Archive/` 完全一致，可直接作为独立静态模块拷入存档站，入口使用 `index.offline.html`。若通过 `viewer.html` 外壳加载，所有资源均为相对路径，不需要服务端。
