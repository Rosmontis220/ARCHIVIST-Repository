# DEV-03 Archive v2 — 性能优化版说明

> 本目录由 `../DEV-03-Archive-v2/`（v2 原版镜像，2026-12-24 抓取）完整复制而来，**v2 原版与 v1 原版均未作任何修改**。
> 优化只针对动画调度与无效绘制，v2 新增的特殊访客视图、文案、资源、交互与视觉表现全部保留。

## 结论：v2 需要优化，且优化点比 v1 多一处

- v2 是在 v1 基础上直接叠了 `js/sf-mode.js` 与相关改动，**v1 的全部性能问题原样继承**：HeroStage / ChronocellStage / ExodusStage / EM05 模拟器四个 canvas 引擎 + 自定义光标 `animCursor` 共 5 条常驻 `requestAnimationFrame`；隐藏频道用 `visibility` 隐藏但仍在满帧重绘；`resize` 无防抖；canvas 按 `devicePixelRatio` 上限 2 分配。
- v2 新增的特殊访客模式还带来一个新问题：进入 SF 视图时，`applyVisitorMode('sf')` 只给 `#stage-viewport` 加了 `hidden` 属性（CSS/UA `display:none`），**标准 7 频道的 `.view-panel.active` / `.subpane.active` 类名原样保留**。因此 v1 优化版里只检查 `.active` 的 `DevPerf.visible()` 会认为标准画布仍可见——四个引擎会在完全看不见的情况下继续满帧绘制。本次在可见性门控中追加了**祖先 `hidden` 属性检查**，进入 SF 视图后标准画布全部跳过。
- SF 视图自身很轻：`sf-mode.js` 只是静态 DOM 渲染（`renderStage` 重建 HTML，无 canvas、无 rAF、无定时器），只有两处小元素 CSS 无限动画（`.god-reticle-ring` 的 `sfRingPulse` 18px 外扩光环、`.sf-final-dot` 的 `sfBlink`），影响可忽略，未改动。

## 优化措施（在 v1 优化版基础上 +1）

新增 `js/perf.js`（与 `../DEV-03-Archive-Optimized/js/perf.js` 同源，多一处 `hidden` 检查），并在两个 HTML 入口、`app.js`、`canvas-stage.js`、`em05-sim.js` 中接入：

1. **统一 rAF 驱动**：所有引擎与光标注册到单一 rAF 循环（`DevPerf.add`），不再各自起一条。
2. **可见性门控（核心）**：元素位于未激活的 `.view-panel` / `.subpane` / `.sb-pane`、或 `document.hidden`、或**任一祖先把 `hidden` 设为真**（v2 新增：SF 模式下 `#stage-viewport[hidden]`）时跳过该引擎绘制。当前可见频道不降频，跟随屏幕原生刷新率。
3. **动画速度不变**：各引擎按真实 `dt` 用 `DevPerf.step(dt)` 缩放推进量、衰减用 `Math.pow(k, f)`，60Hz 下与原版逐帧一致，120Hz 不加速；`dt` 上限 120ms 防跳帧。EM-05 模拟器运行时不受面板隐藏影响，切回可看到完成状态。
4. **DPR 上限 1.5**（原 2，高 DPI 填充量约降 44%）。
5. **resize 150ms 防抖**（`DevPerf.debounce`）。
6. **无帧率上限**：`DevPerf.targetFps = 0`，可见引擎跟随原生刷新率，不设 30fps 等人工限制。

## 改动文件（相对 `DEV-03-Archive-v2/`）

| 文件 | 改动 |
| --- | --- |
| `js/perf.js` | **新增**，动画调度器（含 `node.hidden` 祖先门控） |
| `index.html` / `index.offline.html` | 在 `i18n.js` 前引入 `js/perf.js` |
| `js/app.js` | 仅重写 `animCursor` 循环（接入共享驱动 + `document.hidden` 门控 + 实时 `dt` 换算）；其余含 SF 模式逻辑一律保持 v2 原样 |
| `js/canvas-stage.js` | 三个引擎接入 `DevPerf`（与 v1 优化版相同的补丁；该文件 v2 与 v1 逐字节相同） |
| `js/em05-sim.js` | 模拟器循环接入 `DevPerf`（与 v1 优化版相同的补丁；该文件 v2 与 v1 逐字节相同） |
| `js/i18n.js`、`js/sf-mode.js`、`css/style.css`、`assets/**` | 与 v2 原版逐字节一致 |
| `README-存档说明.md` | 沿用 v2 原版说明 |

## 验证

- `node --check` 全部通过：`perf.js`、`app.js`、`canvas-stage.js`、`em05-sim.js`。
- `perf.js` Node 单元测试（mock DOM 链）13 项全过：激活面板可见 = true；未激活 `.view-panel` / `.subpane` = false；**祖先 `hidden`（SF 模式 `#stage-viewport[hidden]`）= false**；`document.hidden` = false；仅注册 1 条 rAF 且两个任务共享驱动；`step(16.67)≈1`、`step(8.33)≈0.5`、上限 3；`dpr(2)→1.5`。
- 内置浏览器（WorkBuddy Browser，本地 `127.0.0.1:55992` 服务）实测 `DEV-03-Archive-v2-Optimized/index.offline.html`：
  - `silverfish_0` 凭据 → 正常进入 SF-01 特殊访客视图；
  - 「切換身份」→ 回到派别校验门；
  - `phanes` → 正常进入标准 7 频道视图，CH 01 `開發部` 的 Hero canvas 与界面渲染正常。

## 目录定位

- `../DEV-03-Archive/` = v1 原版（未动）
- `../DEV-03-Archive-v2/` = v2 原版（未动）
- `../DEV-03-Archive-Optimized/` = v1 优化版（未动）
- `DEV-03-Archive-v2-Optimized/` = 本目录，v2 优化版

入口：`index.offline.html`（离线，无 Netlify HUD 请求）或 `index.html`（线上原样入口 + perf.js）。
