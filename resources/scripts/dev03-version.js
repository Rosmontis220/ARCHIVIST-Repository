/* DEV-03 首页卡片的优化版 / 原版切换。
   默认使用优化版；选择存到 localStorage，点击卡片时按当前选择打开对应镜像。 */
(() => {
  'use strict';

  const card = document.getElementById('dev03-card');
  const toggle = document.getElementById('dev03-version-switch');
  const label = document.getElementById('dev03-version-label');
  if (!card || !toggle || !label) return;

  const STORAGE_KEY = 'archive_dev03_optimized';
  const MODES = {
    optimized: {
      label: '优化版',
      path: 'archive/dev-03-archive-optimized/index.offline.html',
      aria: '当前为优化版，点击切换到原版',
      title: '当前：优化版（点击切换为原版）'
    },
    original: {
      label: '原版',
      path: 'archive/dev-03-archive/index.offline.html',
      aria: '当前为原版，点击切换到优化版',
      title: '当前：原版（点击切换为优化版）'
    }
  };

  let optimized = true;
  try {
    optimized = localStorage.getItem(STORAGE_KEY) !== '0';
  } catch (e) { /* storage unavailable */ }

  const render = () => {
    const mode = MODES[optimized ? 'optimized' : 'original'];
    card.dataset.version = optimized ? 'optimized' : 'original';
    label.textContent = mode.label;
    toggle.setAttribute('aria-checked', String(optimized));
    toggle.setAttribute('aria-label', mode.aria);
    toggle.title = mode.title;
  };

  const openCard = () => {
    const mode = MODES[optimized ? 'optimized' : 'original'];
    location.href = 'viewer.html?path=' + encodeURIComponent(mode.path);
  };

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    optimized = !optimized;
    try { localStorage.setItem(STORAGE_KEY, optimized ? '1' : '0'); } catch (e) {}
    render();
  });

  card.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('#dev03-version-switch')) return;
    openCard();
  });

  card.addEventListener('keydown', (event) => {
    if (event.target !== card) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openCard();
    }
  });

  render();
})();
