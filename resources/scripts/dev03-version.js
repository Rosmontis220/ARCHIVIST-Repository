/* DEV-03 首页卡片：标题里的版本输入（像邮路终端一样直接敲 1 / 2），
   加上右下角的优化版 / 原版开关。两个选择都存 localStorage，
   点击卡片时按当前组合打开对应镜像。 */
(() => {
  'use strict';

  const card = document.getElementById('dev03-card');
  const field = document.getElementById('dev03-version');
  const toggle = document.getElementById('dev03-version-switch');
  const label = document.getElementById('dev03-version-label');
  if (!card || !field || !toggle || !label) return;

  const STORAGE_KEY = 'archive_dev03_optimized';
  const VERSION_KEY = 'archive_dev03_version';
  const VERSIONS = {
    '1': {
      optimized: 'archive/dev-03-archive-optimized/index.offline.html',
      original: 'archive/dev-03-archive/index.offline.html'
    },
    '2': {
      optimized: 'archive/dev-03-archive-v2-optimized/index.offline.html',
      original: 'archive/dev-03-archive-v2/index.offline.html'
    }
  };
  const MODES = {
    optimized: {
      label: '优化版',
      aria: '当前为优化版，点击切换到原版',
      title: '当前：优化版（点击切换为原版）'
    },
    original: {
      label: '原版',
      aria: '当前为原版，点击切换到优化版',
      title: '当前：原版（点击切换为优化版）'
    }
  };

  let optimized = true;
  let version = '2';
  try {
    optimized = localStorage.getItem(STORAGE_KEY) !== '0';
    const savedVersion = localStorage.getItem(VERSION_KEY);
    if (VERSIONS[savedVersion]) version = savedVersion;
  } catch (e) { /* storage unavailable */ }

  const render = () => {
    const mode = MODES[optimized ? 'optimized' : 'original'];
    card.dataset.version = optimized ? 'optimized' : 'original';
    card.dataset.archiveVersion = version;
    field.value = version;
    label.textContent = mode.label;
    toggle.setAttribute('aria-checked', String(optimized));
    toggle.setAttribute('aria-label', mode.aria);
    toggle.title = mode.title;
  };

  const openCard = () => {
    location.href = 'viewer.html?path=' + encodeURIComponent(VERSIONS[version][optimized ? 'optimized' : 'original']);
  };

  const parseVersion = (raw) => {
    const digits = (raw.match(/\d/g) || []).join('');
    return VERSIONS[digits] ? digits : null;
  };

  const commitVersion = () => {
    const v = parseVersion(field.value);
    if (v) {
      version = v;
      try { localStorage.setItem(VERSION_KEY, v); } catch (e) {}
      render();
    } else {
      field.value = version;
    }
  };

  field.addEventListener('focus', () => { field.value = ''; });
  field.addEventListener('input', () => {
    const v = parseVersion(field.value);
    if (v) {
      version = v;
      try { localStorage.setItem(VERSION_KEY, v); } catch (e) {}
      render();
    }
  });
  field.addEventListener('change', commitVersion);
  field.addEventListener('blur', commitVersion);
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      commitVersion();
      field.blur();
    }
  });

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    optimized = !optimized;
    try { localStorage.setItem(STORAGE_KEY, optimized ? '1' : '0'); } catch (e) {}
    render();
  });

  card.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('#dev03-version-input, #dev03-version-switch')) return;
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
