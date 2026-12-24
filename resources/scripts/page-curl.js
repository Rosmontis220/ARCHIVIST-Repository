/* 实验：捏起右下角翻开（Corner Page Curl）
   右（下）角沿一条上升弧线翻走，折线是原角点与当前角点的中垂线。
   每帧用三个多边形裁出：仍贴在纸上的平面页、落在下面一页上的折影、
   以及翻到折线另一侧的折角背面。背面用沿折线法向的渐变做出纸页被
   捏起后的弧度受光。
   桌面与移动端同一条折角路径；≤860px 的页面比例更窄，路径自动按页面大小缩放。 */
(() => {
  'use strict';

  const DURATION = 1520;
  const LIFT = 0.8;        // 角点上升幅度（相对页高）
  const SHADING = 0.6;     // 0 = 无明暗，1 = 强；0.6 为柔光
  const BOX = (w, h) => [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2);

  /* Sutherland–Hodgman：保留满足 side(point) >= 0 的凸多边形部分 */
  function cut(pts, side) {
    const out = [];
    for (let i = 0; i < pts.length; i += 1) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const sa = side(a);
      const sb = side(b);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) {
        const t = sa / (sa - sb);
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    }
    return out;
  }

  const poly = (pts) => (pts.length < 3
    ? 'polygon(0px 0px, 0px 0px, 0px 0px)'
    : 'polygon(' + pts.map((q) => q.x.toFixed(2) + 'px ' + q.y.toFixed(2) + 'px').join(',') + ')');
  const setClip = (el, pts) => {
    const value = poly(pts);
    el.style.clipPath = value;
    el.style.webkitClipPath = value;
  };

  window.__bootPageCurl = function startBootPageCurl(boot) {
    if (!boot || boot.querySelector(':scope > .boot-curl')) return false;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

    const page = boot.querySelector(':scope > .boot-page');
    if (!page) return false;
    const br = boot.getBoundingClientRect();
    const pr = page.getBoundingClientRect();
    const W = pr.width;
    const H = pr.height;
    if (!W || !H) return false;

    const layer = document.createElement('div');
    layer.className = 'boot-curl';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.left = (pr.left - br.left) + 'px';
    layer.style.top = (pr.top - br.top) + 'px';
    layer.style.width = W + 'px';
    layer.style.height = H + 'px';
    const shade = document.createElement('div');
    shade.className = 'boot-curl-shade';
    const flap = document.createElement('div');
    flap.className = 'boot-curl-flap';
    shade.style.display = 'none';
    flap.style.display = 'none';
    layer.append(shade, flap);
    boot.appendChild(layer);

    /* 取原加载页当转动的纸面；停掉旧的整页 rotate 动画（降级时不会走到这里） */
    page.style.animation = 'none';
    page.style.boxShadow = 'none';
    page.style.transform = 'none';
    page.style.willChange = 'auto';
    page.style.pointerEvents = 'none';
    page.style.opacity = '1';
    const box = BOX(W, H);
    const lines = 'repeating-linear-gradient(to bottom, var(--ak-rule) 0, var(--ak-rule) 1px, transparent 1px, transparent var(--ak-rule-gap))';

    const corner = (p) => {
      const c = { x: W - 2 * W * p, y: H - LIFT * H * Math.sin(Math.PI * p) };
      const dx = W - c.x;
      const dy = H - c.y;
      const len = Math.hypot(dx, dy);
      return {
        c,
        len,
        n: { x: dx / Math.max(len, 0.0001), y: dy / Math.max(len, 0.0001) },
        m: { x: (W + c.x) / 2, y: (H + c.y) / 2 }
      };
    };

    const draw = (p) => {
      const g = corner(p);
      if (g.len < 0.5) {
        page.style.clipPath = '';
        page.style.webkitClipPath = '';
        shade.style.display = 'none';
        flap.style.display = 'none';
        return;
      }
      const { n, m } = g;
      const past = (q) => (q.x - m.x) * n.x + (q.y - m.y) * n.y;
      const lifted = cut(box, past);
      const flat = cut(box, (q) => -past(q));
      setClip(page, flat);
      setClip(shade, lifted);
      const mirror = lifted.map((q) => ({ x: q.x - 2 * past(q) * n.x, y: q.y - 2 * past(q) * n.y }));
      setClip(flap, mirror);

      /* 从折线出发的受光渐变：贴折叠处压暗，中段提亮，末端再收一点 */
      const deg = Math.atan2(n.x, -n.y) * 180 / Math.PI;
      const line = Math.abs(W * n.x) + Math.abs(H * n.y);
      const at = (m.x - W / 2) * n.x + (m.y - H / 2) * n.y + line / 2;
      const fromFold = line - at;
      const reach = Math.max(...box.map(past));
      const dark = (a) => 'rgba(0,0,0,' + (a * SHADING).toFixed(3) + ')';
      const flapGradient = 'linear-gradient(' + (deg + 180).toFixed(2) + 'deg,' +
        dark(0.5) + ' ' + fromFold.toFixed(2) + 'px,' +
        dark(0) + ' ' + (fromFold + Math.min(reach * 0.35, 70)).toFixed(2) + 'px,' +
        'rgba(255,255,255,' + (0.22 * SHADING).toFixed(3) + ') ' + (fromFold + reach * 0.7).toFixed(2) + 'px,' +
        dark(0.18) + ' ' + (fromFold + reach).toFixed(2) + 'px)';
      flap.style.backgroundImage = flapGradient + ', ' + lines;
      shade.style.backgroundImage = 'linear-gradient(' + deg.toFixed(2) + 'deg,' +
        dark(0.7 * Math.sqrt(Math.max(0, Math.sin(Math.PI * p)))) + ' ' + at.toFixed(2) + 'px,' +
        dark(0) + ' ' + (at + Math.min(W, H) * 0.22).toFixed(2) + 'px)';
      shade.style.display = '';
      flap.style.display = '';
    };

    const started = performance.now();
    const frame = (now) => {
      if (!layer.isConnected) return;
      const t = clamp((now - started) / DURATION, 0, 1);
      draw(ease(t));
      if (t >= 1) layer.style.opacity = '0';
      else window.requestAnimationFrame(frame);
    };
    draw(0);
    window.requestAnimationFrame(frame);
    return true;
  };
})();
