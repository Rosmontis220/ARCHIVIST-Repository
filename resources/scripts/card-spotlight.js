/* React Bits「SpotlightCard」原生移植（无依赖，不引入 React）
   指针悬停卡片时，一圈提灯似的柔光跟着指针走：rAF 合并写入 --gx / --gy，
   CSS 用径向渐变画出光斑；离开卡片或窗口即淡出。
   只在精确指针设备（鼠标 / 触控笔）启用，触屏不插节点；不拦截点击。 */
(() => {
  'use strict';

  const fineQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!fineQuery.matches) return;

  let active = null;
  let queued = false;
  let px = 0;
  let py = 0;

  const ensureGlow = (card) => {
    if (card.querySelector(':scope > .card-glow')) return;
    const glow = document.createElement('span');
    glow.className = 'card-glow';
    glow.setAttribute('aria-hidden', 'true');
    card.insertBefore(glow, card.firstChild);
  };

  const clear = () => {
    if (active) active.classList.remove('is-lit');
    active = null;
  };

  const flush = () => {
    queued = false;
    if (!active) return;
    active.style.setProperty('--gx', px.toFixed(1) + 'px');
    active.style.setProperty('--gy', py.toFixed(1) + 'px');
  };

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    const target = event.target;
    const card = target && target.closest ? target.closest('.entry-card') : null;
    if (card !== active) {
      if (active) active.classList.remove('is-lit');
      active = card;
      if (active) {
        ensureGlow(active);
        active.classList.add('is-lit');
      }
    }
    if (!active) return;
    const rect = active.getBoundingClientRect();
    px = event.clientX - rect.left;
    py = event.clientY - rect.top;
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(flush);
    }
  }, { passive: true });

  /* 指针离开窗口时收起光斑 */
  document.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget) clear();
  });
  window.addEventListener('blur', clear);
})();
