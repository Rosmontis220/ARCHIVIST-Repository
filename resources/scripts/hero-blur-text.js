/* React Bits「BlurText」原生移植（无依赖，不引入 React / motion）
   首屏标题逐字从雾里显影：每个字符由模糊、微上浮、透明 → 清晰落位，错峰 34ms；
   第二行 REPOSITORY 等第一行快显影完再起。
   渐进增强：运行时才把 .h1-main / .h1-sub 拆成字符 span，脚本缺席时标题照常显示；
   读屏文本放在 h1 的 aria-label 上，逐字 span 标 aria-hidden。 */
(() => {
  'use strict';

  const h1 = document.querySelector('.hero h1');
  if (!h1) return;
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) return;

  const lines = Array.from(h1.querySelectorAll('.h1-main, .h1-sub'));
  if (!lines.length) return;

  const label = lines.map((line) => line.textContent.trim()).filter(Boolean).join(' ');
  h1.setAttribute('aria-label', label);

  let order = 0;
  lines.forEach((line, lineIndex) => {
    const text = line.textContent;
    line.textContent = '';
    line.setAttribute('aria-hidden', 'true');
    Array.from(text).forEach((ch) => {
      const span = document.createElement('span');
      span.className = 'blur-text-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.setProperty('--i', String(order));
      line.appendChild(span);
      order += 1;
    });
    /* 两行之间留出间隔：第二行等第一行快显影完再开始 */
    if (lineIndex < lines.length - 1) order += 5;
  });

  let played = false;
  let settleTimer = 0;
  const play = () => {
    if (played) return;
    played = true;
    h1.classList.add('is-playing');
    window.clearTimeout(settleTimer);
    /* 播完摘掉 class，字符不再留 filter / transform 合成层 */
    settleTimer = window.setTimeout(() => {
      h1.classList.remove('is-playing');
    }, 1450 + order * 34 + 120);
  };

  /* 首次进入：点击加载页、纸页翻到一半时 archive:ready 触发 */
  window.addEventListener('archive:ready', play);
  /* 会话内回访：boot.js 不再发 archive:ready，直接播 */
  if (document.documentElement.classList.contains('auto-unlock')) {
    window.requestAnimationFrame(play);
  }
})();
