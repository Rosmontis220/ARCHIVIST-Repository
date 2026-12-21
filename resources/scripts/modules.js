  (function () {
    const page = document.getElementById('page');
    if (!page) return;
    const mods = Array.from(page.querySelectorAll(':scope > .module'));
    const body = document.body;
    const root = document.documentElement;
    const scroller = () => window.__archiveScroll;
    const locked = () => !body.classList.contains('is-entered');

    /* 侧边栏目录 */
    const nav = document.querySelector('.nav-system');
    const burger = document.getElementById('nav-burger');
    const tocList = document.getElementById('nav-toc');
    const panelSlot = document.getElementById('nav-panel-slot');
    const navActions = nav ? nav.querySelector('.nav-actions') : null;
    const soundBtn = document.getElementById('sound-toggle');
    const themeBtn = document.getElementById('theme-toggle');
    const repoLink = navActions ? navActions.querySelector('a.nav-action-item') : null;
    const navModules = document.getElementById('nav-modules');
    const navCenter = nav ? nav.querySelector('.nav-center') : null;
    const mobileQuery = window.matchMedia('(max-width: 860px)');
    const isMobile = () => mobileQuery.matches;

    /* 目录图标按模块语义对应（不再按位置套用 SF 站的图标） */
    const TOC_ICONS = {
      '档案简介': '<path d="M4 8.2v10.1A1.7 1.7 0 0 0 5.7 20h12.6a1.7 1.7 0 0 0 1.7-1.7V8.2"/><path d="M3 4.2h18v4H3z"/><path d="M9.4 12.2h5.2"/>',
      'ABANDON': '<path d="M13 4H6.8A1.8 1.8 0 0 0 5 5.8v12.4A1.8 1.8 0 0 0 6.8 20H13"/><path d="M10.2 12h9.3"/><path d="m16.3 8.8 3.2 3.2-3.2 3.2"/>',
      'RETAIN': '<path d="M6.4 4.4h11.2v15.3L12 16.2l-5.6 3.5z"/><path d="M9.3 8.2h5.4"/>',
      'GROUP': '<rect x="4" y="13.1" width="6.5" height="6.5" rx="1.1"/><rect x="13.5" y="13.1" width="6.5" height="6.5" rx="1.1"/><rect x="8.75" y="4.4" width="6.5" height="6.5" rx="1.1"/>',
      'TRADE': '<rect x="4.2" y="6.9" width="9.8" height="13.4" rx="1.5" transform="rotate(-12 9.1 13.6)"/><rect x="10" y="3.7" width="9.8" height="13.4" rx="1.5" transform="rotate(10 14.9 10.4)"/><path d="M14.9 7.2 16.6 9.3 14.9 11.4 13.2 9.3z"/>',
      'REVIEW': '<path d="M6.6 3.8h7.2L18 7.9v11.2a1.1 1.1 0 0 1-1.1 1.1H6.6a1.1 1.1 0 0 1-1.1-1.1v-14.2a1.1 1.1 0 0 1 1.1-1.1Z"/><path d="M13.8 3.8v4.1H18"/><path d="m8.8 13.7 1.9 1.9 3.9-4.3"/>',
      'DEV-03': '<path d="M12 3.4 19 7.4v9.2L12 20.6 5 16.6V7.4z"/><path d="m8.4 16.2 3.6-8.4 3.6 8.4"/><path d="M9.8 13.3h4.4"/>',
      'DOWNLOAD': '<path d="M12 3.8v10.4"/><path d="m7.8 10 4.2 4.2 4.2-4.2"/><path d="M4.5 15.8v3a1.4 1.4 0 0 0 1.4 1.4h12.2a1.4 1.4 0 0 0 1.4-1.4v-3"/>',
      'MISC': '<path d="M13.7 4.5h6v6"/><path d="M19.7 4.5 11 13.2"/><path d="M10 5.5H6.4a1.9 1.9 0 0 0-1.9 1.9v10.2a1.9 1.9 0 0 0 1.9 1.9h10.2a1.9 1.9 0 0 0 1.9-1.9V14"/>'
    };
    const makeTocIcon = (name) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'toc-icon');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.6');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = TOC_ICONS[name] || '<circle cx="12" cy="12" r="2.4"/>';
      return svg;
    };

    const go = (index, silent) => {
      const scroller = window.__archiveScroll;
      if (!scroller) return;
      const target = Math.max(0, Math.min(mods.length - 1, index));
      if (target === scroller.index) return;
      if (!silent && window.__archiveSfx) window.__archiveSfx.slide();
      scroller.scrollToIndex(target);
    };

    const closeMenu = () => {
      if (!nav || !nav.classList.contains('menu-open')) return;
      nav.classList.remove('menu-open');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    };

    const tocItems = [];
    if (tocList) {
      mods.forEach((m, idx) => {
        const name = m.getAttribute('aria-label') || ('模块 ' + (idx + 1));
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-toc-item';
        btn.title = name;
        btn.setAttribute('aria-label', name);
        btn.appendChild(makeTocIcon(name));
        const wrap = document.createElement('span');
        wrap.className = 'toc-label';
        const no = m.querySelector('.series-name .no');
        if (no) {
          const noEl = document.createElement('span');
          noEl.className = 'toc-no';
          noEl.textContent = no.textContent.trim();
          wrap.appendChild(noEl);
        }
        const nameEl = document.createElement('span');
        nameEl.textContent = name;
        wrap.appendChild(nameEl);
        btn.appendChild(wrap);
        btn.addEventListener('click', () => jumpTo(idx));
        li.appendChild(btn);
        tocList.appendChild(li);
        tocItems.push(btn);
      });
    }

    const syncNavLayout = () => {
      if (!nav || !panelSlot) return;
      if (isMobile()) {
        if (navModules) panelSlot.parentNode.insertBefore(navModules, panelSlot);
        [repoLink, themeBtn].forEach((el) => { if (el) panelSlot.appendChild(el); });
        if (soundBtn && burger) nav.insertBefore(soundBtn, burger);
      } else {
        if (navModules && navCenter) navCenter.appendChild(navModules);
        if (navActions && soundBtn) navActions.appendChild(soundBtn);
        if (navActions && repoLink) navActions.insertBefore(repoLink, soundBtn);
        if (navActions && themeBtn) navActions.appendChild(themeBtn);
        closeMenu();
      }
    };

    if (burger) {
      burger.addEventListener('click', () => {
        const open = nav.classList.toggle('menu-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (window.__archiveSfx) (open ? window.__archiveSfx.menu : window.__archiveSfx.close)();
      });
    }
    document.addEventListener('click', (e) => {
      if (!nav || !nav.classList.contains('menu-open')) return;
      const t = e.target;
      if (t && t.closest && t.closest('.nav-system')) return;
      closeMenu();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
    if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', syncNavLayout);
    else if (mobileQuery.addListener) mobileQuery.addListener(syncNavLayout);
    syncNavLayout();

    /* 进入留档处：解锁后停在首屏，不自动跳到第一个内容模块 */
    const unlock = () => {
      if (!locked()) return;
      try { sessionStorage.setItem('ar-entry', '1'); } catch (e) { /* storage unavailable */ }
      const scroller = window.__archiveScroll;
      if (scroller) scroller.unlock();
      else {
        root.classList.remove('scroll-locked');
        page.classList.remove('locked');
        body.classList.add('is-entered');
      }
    };

    const jumpTo = (i) => {
      if (locked()) unlock();
      go(i);
      closeMenu();
    };

    const shift = (dir) => go((window.__archiveScroll?.index ?? 0) + dir);

    /* 加载页点击后，boot 播完幕布并发 archive:ready，这里解锁并停在首屏 */
    window.addEventListener('archive:ready', () => {
      if (locked()) unlock();
    });

    window.addEventListener('archive:module-change', (event) => {
      const index = event.detail ? event.detail.index : 0;
      tocItems.forEach((el, idx) => el.classList.toggle('is-current', idx === index));
    });

    document.addEventListener('click', (e) => {
      const card = e.target && e.target.closest ? e.target.closest('.entry-card') : null;
      if (!card) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      try { sessionStorage.setItem('ar-return', '1'); } catch (err) { /* storage unavailable */ }
      try { sessionStorage.setItem('ar-module', String(window.__archiveScroll?.index ?? 0)); } catch (err) { /* storage unavailable */ }
    }, true);

    window.addEventListener('keydown', (e) => {
      if (locked()) return;
      const tag = (e.target && e.target.tagName) || '';
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); shift(1); }
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); shift(-1); }
      else if (e.key === 'Home') { e.preventDefault(); go(0); }
      else if (e.key === 'End') { e.preventDefault(); go(mods.length - 1); }
    });

    /* 本次会话已进入过：boot.js 会直接跳过遮罩，这里补上解锁与滚动位置 */
    if (root.classList.contains('auto-unlock')) {
      unlock();
      let origin = 1;
      try {
        const raw = sessionStorage.getItem('ar-module');
        const parsed = raw === null ? NaN : parseInt(raw, 10);
        if (!Number.isNaN(parsed)) origin = Math.max(0, Math.min(mods.length - 1, parsed));
      } catch (e) { /* storage unavailable */ }
      window.setTimeout(() => {
        const scroller = window.__archiveScroll;
        if (scroller) scroller.scrollToIndex(origin, true);
      }, 60);
    }
  })();
