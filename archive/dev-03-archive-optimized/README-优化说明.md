# DEV-03 Archive — 性能优化版说明

> 本目录由 `DEV-03-Archive`（原版镜像）完整复制而来，**原版未作任何修改**。
> 优化仅针对动画调度，功能、文案、资源、交互与视觉表现保持一致。

## 卡顿根因（原版）

原版同时启动 **5 条常驻 `requestAnimationFrame` 循环**：HeroStage、ChronocellStage、
ExodusStage、EM-05 模拟器，外加自定义光标的 `animCursor`。频道面板用
`visibility:hidden` 隐藏（布局仍在、尺寸不为 0），因此：

- 切到任何频道后，其余 3 个 canvas **仍在满帧重绘**，4 个引擎始终全速运行；
- 标签页切到后台时不暂停，浏览器只在后台把 rAF 降到极低频率，逻辑仍在空转；
- `window.resize` 无防抖，拖动窗口会高频重建 canvas 缓冲区；
- canvas 分辨率按 `devicePixelRatio` 上限 2 分配，高分屏填充像素量是 1x 的 4 倍。

## 优化措施

新增 `js/perf.js`（集中式动画调度器），并在两个 HTML 入口、`app.js`、
`canvas-stage.js`、`em05-sim.js` 中接入：

1. **统一 rAF 驱动**：所有引擎和光标改为注册到单一 rAF 循环，不再各自起一条。
2. **可见性门控（核心优化）**：元素所在 `.view-panel` / `.subpane` 未激活，或
   `document.hidden` 为 true 时，跳过该引擎的绘制。卡顿的真正来源是「看不见的
   canvas 还在满帧绘制」——这一条把隐藏频道和后台标签的无效绘制直接归零。
   当前可见频道不做任何降频，跟随屏幕原生刷新率流畅运行。
3. **动画速度不变**：每个引擎用 `DevPerf.step(dt)` 按真实经过时间缩放推进量
   （衰减用幂运算 `Math.pow(k, f)`），所以在 60Hz 下与原版逐帧一致，在 120Hz 等高刷
   屏上也不会加速——速度始终按真实时间计算。EM-05 模拟器在运行时不受面板隐藏影响，
   切回可看到完成状态。
4. **DPR 钳制到 1.5**：`devicePixelRatio=1.75` 时从 1.75 降为 1.5，高分屏填充量减少约 26%。
5. **resize 防抖 150ms**：拖动窗口不再高频重建缓冲区。
6. 自定义光标循环同样接入调度器并遵守后台暂停。

> **关于帧率**：早期版本曾把回调限到 30fps，经复核属于过度优化——它降低了唯一
> 可见画布的流畅度，却没有额外收益（无效绘制已被可见性门控消除）。现已移除限频，
> `DevPerf.targetFps` 为 0 表示跟随原生刷新率。

## 量化验证（Node 单元测试 + 浏览器探针）

| 指标 | 原版 | 优化版 | 验证 |
| --- | --- | --- | --- |
| rAF 循环条数 | 5 条各自常驻 | **1 条统一驱动** | 源码核对 |
| 可见频道帧率 | 原生 | **原生（不限频）** | `targetFps=0` |
| DPR 上限 | 2（实测设备 1.75） | **1.5** | 实测 1.5 |
| 后台标签 canvas 绘制 | 空转 | **0 次**（完全停止） | 门控返回 false |
| 隐藏频道 canvas 绘制 | 满帧 | **跳过** | 门控返回 false |
| 动画速度 step(dt) | 固定每帧增量 | 按真实时间，**60Hz 下与原版一致** | `step(16.7ms)=1` |
| JS 语法检查 | — | 全部通过 | node --check |

浏览器实测：perf.js 正常加载，四个引擎与模拟器均成功构造，页面渲染无报错。

## 文件说明

- `index.html`：线上原样入口（已接入 perf.js）
- `index.offline.html`：离线入口（删除了 Netlify HUD 注入脚本，已接入 perf.js）
- `js/perf.js`：**新增**的动画调度器
- `js/app.js`、`js/canvas-stage.js`、`js/em05-sim.js`：仅改动动画循环接入方式
- `MANIFEST.sha256.txt`：36 个原始/代码文件的 SHA-256 校验清单
- 其余 CSS / 图片 / 音频 / 视频与原版逐字节一致

## 接入方式

与原版完全相同，直接按 `ARCHIVIST-Repository/archive/` 的方式收录，
用 `viewer.html` 外壳指向 `index.offline.html` 即可；站点资源全部为相对路径。

## 存档站适配（入库时追加）

- 入库路径：`ARCHIVIST-Repository/archive/dev-03-archive-optimized/`。首页 DEV-03 卡片右下角的开关默认选中「优化版」；切到「原版」后卡片改为打开 `archive/dev-03-archive/index.offline.html`。选择保存在 localStorage 的 `archive_dev03_optimized`（`1` 优化版，`0` 原版）。
- 上游入口的 Google Fonts 远程样式表已换成 `css/dev03-fonts.css` + `assets/fonts/dev03/` 的 5 份本地可变字体子集（JetBrains Mono、Noto Sans TC / SC、Noto Serif TC / SC），离线打开不会卡在字体请求。
- `viewer.html` 注入的返回入口由同一份 `dev03-fonts.css` 抬到底部 dock 上方，移动端显示紧凑版「← 返回存档」。
- 除字体入口与新增本地字体文件外，优化代码（`js/perf.js` 等）与上游 `DEV-03-Archive-Optimized` 一致；原 `MANIFEST.sha256.txt` 仅记录上游原件校验值。
