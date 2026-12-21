# DEV-03-Archive · 网页存档镜像

## 溯源信息

- **来源站点**：<https://dev-03-archive.netlify.app/>
- **站点标题**：檔案文明 · 開發部｜DEV-03 四維總部 × 地球唯一分部・中國香港部
- **托管**：Netlify 静态托管（免费套餐），站点 ID `e6c393d2-f13f-4894-9583-42decf6f9498`
- **抓取时间**：2026-12-21 17:55:04 +0800（UTC 2026-12-21T09:55:04Z）
- **抓取方式**：逐文件 HTTP GET，保留原始相对路径与文件名，未重新构建、未压缩、未改写内容。

## 仓库排查结论

未找到公开源码仓库：

- GitHub 用户 `DEV-03-ARCHIVE` 不存在（API 返回 404）。
- `Rosmontis220` 名下 16 个公开仓库中无此站点；本地 Wiki 记录的 `Silverfish-0` / `0-silverfish` 账号仓库也只涵盖调查维基、大黄昏预测、邮路终端等早期项目。
- YouTube 频道 `@DEV-03-ARCHIVE` 简介没有挂 GitHub / 官网源码链接。
- Netlify 站点 API 返回 401；`netlify.toml`、`.git/HEAD`、`package.json`、`README.md` 等路径均返回 404；无 `*.js.map` 等 sourcemap。
- 页面由 Netlify 注入了免费套餐提示注释与 HUD 脚本，属于托管平台行为，不是站点作者源码的一部分。

结论：该站大概率是直接发布到 Netlify 的纯静态文件，不存在可克隆的 Git 仓库；本目录即从线上可获取到的最接近「原版源码」的完整副本。

## 目录结构

```text
DEV-03-Archive/
├── index.html                  # 线上原样 HTML（含 Netlify 注入注释与 HUD 脚本）
├── index.offline.html          # 离线版入口：仅移除 Netlify HUD 脚本，其余与线上一致
├── css/style.css
├── js/{app,canvas-stage,em05-sim,i18n}.js
├── assets/img/                 # 16 张 alpha 图标 + 6 张主视觉/标志
├── assets/media/               # 背景音乐 m4a、宣传视频 mp4、3 个 UI 音效
├── MANIFEST.sha256.txt         # 35 个原始文件的 SHA-256 校验清单
└── README-存档说明.md
```

共 35 个原始文件，约 36 MB。其中 `assets/media/em05_pv.mp4` 约 30.9 MB。

## 外部依赖（离线时需注意）

1. **Google Fonts（上游原状，存档副本已本地化，见下节）**：页面通过 `fonts.googleapis.com` 加载 JetBrains Mono、Noto Sans SC/TC、Noto Serif SC/TC。字体未打包，离线打开时会回退到系统字体，排版观感会有差异；当前网络下该 CDN 的镜像节点不稳定，未强行内联。
2. **YouTube 链接**：页脚「CONTACT US」指向 `@DEV-03-ARCHIVE`，为外链，不影响本地浏览。
3. **Netlify HUD**：`index.html` 末尾包含平台注入的 `/.netlify/scripts/hud` 脚本；离线打开会请求失败但无功能影响。推荐使用 `index.offline.html` 作为存档站入口。

## 接入存档站

本目录是可直接放入存档站的独立静态模块（参照 `ARCHIVIST-Repository/archive/` 的组织方式）。若通过 `viewer.html` 外壳加载，入口指向 `index.offline.html` 即可；所有资源均为相对路径，不需要服务端。

## 存档站适配

- 入库路径：`ARCHIVIST-Repository/archive/dev-03-archive/`；首页 DEV-03 模块的卡片直接打开 `index.offline.html`。
- 上游依赖 Google Fonts，离线或 CDN 不通时会卡在样式加载。入库时已把 `index.html` 与 `index.offline.html` 的远程字体样式表换成 `css/dev03-fonts.css`，字体在 `assets/fonts/dev03/`：JetBrains Mono、Noto Sans TC / SC、Noto Serif TC / SC，共 5 份按本站三语字符集裁切的本地可变字体 woff2。
- `viewer.html` 外壳会注入 `.archive-return` 返回按钮；`css/dev03-fonts.css` 只在 enhanced 外壳中把它抬到底部 dock 上方，避免盖住原站的翻页与音频控件。
- 其余 HTML / CSS / JS / 媒体保持抓取时内容；原 `MANIFEST.sha256.txt` 仅代表上游原件校验值，不再匹配入库后已替换字体表的两个入口文件。
