/* InkBleed「墨迹洇开」原生小效果（替代 ShinyText 的金属光泽横扫）
   把状态行拆成单字，逐字错峰：字色向主题墨色洇开一点、边缘带一圈极淡的
   墨晕，随后干掉回到 --muted。像墨水在纸纤维里慢慢渗开再收住，不改变排版宽度。
   无依赖；脚本缺席时状态行保持普通静态文字。 */
(() => {
  'use strict';

  const nodes = document.querySelectorAll('[data-ink-text]');
  nodes.forEach((el) => {
    if (el.querySelector('.ink-char')) return;
    const text = el.textContent;
    if (!text) return;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.className = 'ink-char';
      span.style.setProperty('--i', String(i));
      span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
      fragment.appendChild(span);
    }
    el.textContent = '';
    el.appendChild(fragment);
  });

  /* 等翻页入场开始（archive:ready）再让第一道墨迹洇开，
     不在加载页下面空放一轮；脚本缺席时状态行保持静态墨字。 */
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    nodes.forEach((el) => el.classList.add('is-inked'));
  };
  const page = document.getElementById('page');
  if (!page || !page.classList.contains('locked')) start();
  else window.addEventListener('archive:ready', start, { once: true });
})();
