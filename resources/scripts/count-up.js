/* React Bits「CountUp」原生移植（无依赖，不引入 React / motion）
   分区计数（3 RECORDS / 8 LINKS 等）在计数元素越过显影线（视口 80% 高度）时
   从 0 数到目标值并缓出落定，只播一次；等宽数位避免字宽抖动。
   aria-label 固定为原始文本，读屏只念最终值。 */
(() => {
  'use strict';

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) return;
  if (!('IntersectionObserver' in window)) return;

  const items = [];
  document.querySelectorAll('.series-count').forEach((el) => {
    const raw = el.textContent;
    const match = raw.match(/^(\d+)([\s\S]*)$/);
    if (!match) return;
    const total = parseInt(match[1], 10);
    if (!total) return;
    el.style.fontVariantNumeric = 'tabular-nums';
    el.setAttribute('aria-label', raw.trim());
    items.push({ el, total, rest: match[2], raw, running: false, done: false });
  });
  if (!items.length) return;

  const DURATION = 1050;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const run = (item) => {
    if (item.running || item.done) return;
    item.running = true;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      if (t >= 1) {
        item.el.textContent = item.raw;
        item.running = false;
        item.done = true;
        return;
      }
      item.el.textContent = String(Math.round(easeOut(t) * item.total)) + item.rest;
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  /* 底边内缩 20%：元素顶边到达视口 80% 高度时开始计数，与完全显影位置对齐 */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const item = items.find((candidate) => candidate.el === entry.target);
      if (item) run(item);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -20% 0px', threshold: 0 });
  items.forEach((item) => observer.observe(item.el));
})();
