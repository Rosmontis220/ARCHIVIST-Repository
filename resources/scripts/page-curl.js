/* 实验：弧形翻页（Curved page turn）
  CSS transform 只能让一张平面旋转，不能弯。这里把加载页切成 24 条纸带，
   每条纸带是一个 3D 铰链；脚本按圆弧逐条递进角度与位置，纸页就会弯成弧面。
   条带是兄弟节点、各自带一份裁剪过的页面副本，不依赖多层 preserve-3d 嵌套。
   桌面沿左侧书脊绕 Y 轴左翻；≤860px 沿顶部书脊绕 X 轴上翻。 */
(() => {
  'use strict';

  const SEGMENTS = 24;
  const CURL = 58;          // 弯弧最多比书脊处多落后多少度
  const TURN = 132;         // 书脊处最终转过的角度
  const PERSPECTIVE = 2200;
  const DURATION = 1520;
  const RAD = Math.PI / 180;
  const smoothStep = (t) => t * t * (3 - 2 * t);

  window.__bootPageCurl = function startBootPageCurl(boot) {
    if (!boot || boot.querySelector(':scope > .boot-curl')) return false;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

    const page = boot.querySelector(':scope > .boot-page');
    if (!page) return false;
    const br = boot.getBoundingClientRect();
    const pr = page.getBoundingClientRect();
    const W = Math.round(pr.width);
    const H = Math.round(pr.height);
    if (!W || !H) return false;

    const turnUp = window.matchMedia('(max-width: 860px)').matches;
    const size = (turnUp ? H : W) / SEGMENTS;
    const layer = document.createElement('div');
    layer.className = 'boot-curl';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.left = Math.round(pr.left - br.left) + 'px';
    layer.style.top = Math.round(pr.top - br.top) + 'px';
    layer.style.width = W + 'px';
    layer.style.height = H + 'px';

    /* 一份去掉 id 的整页 DOM 模板，再按纸带各裁一条副本 */
    const template = page.cloneNode(true);
    template.removeAttribute('id');
    template.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    template.querySelectorAll('[aria-live]').forEach((el) => el.removeAttribute('aria-live'));
    template.setAttribute('aria-hidden', 'true');
    Object.assign(template.style, {
      position: 'absolute',
      left: '0px', top: '0px', right: 'auto', bottom: 'auto',
      width: W + 'px', height: H + 'px',
      margin: '0', transform: 'none', animation: 'none', transition: 'none',
      pointerEvents: 'none', willChange: 'auto', boxShadow: 'none'
    });

    const parts = [];
    for (let k = 0; k < SEGMENTS; k += 1) {
      const strip = document.createElement('div');
      strip.className = 'boot-curl-strip';
      const back = document.createElement('div');
      back.className = 'boot-curl-back';
      const copy = document.createElement('div');
      copy.className = 'boot-curl-copy';
      copy.appendChild(template.cloneNode(true));
      strip.append(back, copy);
      /* 先出现的纸带压在重叠区上方：它的右缘多画 6px 越过后一条的左缘，
         接缝就不落在抗锯齿边上。 */
      strip.style.zIndex = String(SEGMENTS - k);
      layer.appendChild(strip);

      if (turnUp) {
        const before = k === 0 ? 0 : 0.8;
        const after = k === SEGMENTS - 1 ? 0 : 6;
        const retreat = k === SEGMENTS - 1 ? 3 : 0;
        strip.style.width = W + 'px';
        strip.style.height = size + 'px';
        strip.style.transformOrigin = '50% 0%';
        back.style.left = '0px';
        back.style.top = (-before) + 'px';
        back.style.width = W + 'px';
        back.style.height = (size + before + after - retreat) + 'px';
        copy.style.left = '0px';
        copy.style.top = (-(k * size)) + 'px';
        copy.style.width = W + 'px';
        copy.style.height = H + 'px';
        const clip = 'inset(' + (k * size).toFixed(2) + 'px 0 ' +
          Math.max(0, H - (k * size + size + after)).toFixed(2) + 'px 0)';
        copy.style.clipPath = clip;
        copy.style.webkitClipPath = clip;
      } else {
        const before = k === 0 ? 0 : 0.8;
        const after = k === SEGMENTS - 1 ? 0 : 6;
        const retreat = k === SEGMENTS - 1 ? 3 : 0;
        strip.style.width = size + 'px';
        strip.style.height = H + 'px';
        strip.style.transformOrigin = '0% 50%';
        back.style.left = (-before) + 'px';
        back.style.top = '0px';
        back.style.width = (size + before + after - retreat) + 'px';
        back.style.height = H + 'px';
        copy.style.left = (-(k * size)) + 'px';
        copy.style.top = '0px';
        copy.style.width = W + 'px';
        copy.style.height = H + 'px';
        const clip = 'inset(0 ' +
          Math.max(0, W - (k * size + size + after)).toFixed(2) + 'px 0 ' +
          (k * size).toFixed(2) + 'px)';
        copy.style.clipPath = clip;
        copy.style.webkitClipPath = clip;
      }
      parts.push({ strip, back, copy });
    }

    boot.appendChild(layer);
    page.style.display = 'none';

    const center = (turnUp ? H : W) / 2;
    const render = (t) => {
      const g = smoothStep(t);
      const bend = Math.sin(Math.PI * g);
      const turning = (turnUp ? 1 : -1) * TURN * g;
      const step = (CURL * bend) / (SEGMENTS - 1);
      const base = 'translate' + (turnUp ? 'Y' : 'X') + '(' + center.toFixed(2) + 'px) ' +
        'perspective(' + PERSPECTIVE + 'px) ' +
        'translate' + (turnUp ? 'Y' : 'X') + '(' + (-center).toFixed(2) + 'px) ' +
        'rotate' + (turnUp ? 'X' : 'Y') + '(' + turning.toFixed(3) + 'deg) ';
      let along = 0;
      let z = 0;
      let phi = 0;

      for (let k = 0; k < SEGMENTS; k += 1) {
        const p = parts[k];
        const angle = turnUp ? -phi : phi;
        p.strip.style.transform = base +
          'translate3d(' + (turnUp ? 0 : along).toFixed(2) + 'px,' +
          (turnUp ? along : 0).toFixed(2) + 'px,' + z.toFixed(2) + 'px) ' +
          'rotate' + (turnUp ? 'X' : 'Y') + '(' + angle.toFixed(3) + 'deg)';

        along += size * Math.cos(phi * RAD);
        z -= size * Math.sin(phi * RAD);
        phi += step;
      }
      layer.style.opacity = t <= 0.86 ? '1' : Math.max(0, 1 - (t - 0.86) / 0.14).toFixed(3);
    };

    const started = performance.now();
    const frame = (now) => {
      if (!layer.isConnected) return;
      const t = Math.min(1, (now - started) / DURATION);
      render(t);
      if (t < 1) window.requestAnimationFrame(frame);
    };
    render(0);
    window.requestAnimationFrame(frame);
    return true;
  };
})();
