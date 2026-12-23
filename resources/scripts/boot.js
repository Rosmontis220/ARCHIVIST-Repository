  (function () {
    const boot = document.getElementById('boot');
    const fill = document.getElementById('boot-fill');
    const fillV = document.getElementById('boot-fill-v');
    const pctEl = document.getElementById('boot-pct');
    const stateEl = document.getElementById('boot-state');
    const bgimg = document.getElementById('boot-bgimg');
    if (!boot || !fill || !fillV || !pctEl || !stateEl || !bgimg) return;
    let entered = false;
    let fromHistory = false;
    let returning = false;
    try { entered = sessionStorage.getItem('ar-entry') === '1'; } catch (e) { /* storage unavailable */ }
    try {
      returning = sessionStorage.getItem('ar-return') === '1';
      if (returning) sessionStorage.removeItem('ar-return');
    } catch (e) { /* storage unavailable */ }
    try {
      const nav = performance.getEntriesByType && performance.getEntriesByType('navigation');
      fromHistory = !!(nav && nav.length && nav[0].type === 'back_forward');
    } catch (e) { /* navigation timing unavailable */ }
    if (entered && (fromHistory || returning)) {
      boot.remove();
      document.documentElement.classList.add('auto-unlock');
      window.dispatchEvent(new Event('archive:ready'));
      return;
    }

    /* 进度文字改为墨迹在雾中逐字显影：不敲错字、无方块光标，换阶段时
       整段淡出虚化再显影新段落（TextType 的 dissolve 模式），替换原来
       的终端打字机；打字机不可用时退回普通赋值，功能不受影响。 */
    let typeMachine = null;
    if (window.createTextType) {
      typeMachine = window.createTextType(stateEl, {
        variableSpeed: { min: 16, max: 30 },
        mistakes: 0,
        typeEffect: 'blur',
        transition: 'dissolve',
        cursor: false
      });
    }
    const setState = (text) => {
      if (typeMachine) typeMachine.setText(text);
      else stateEl.textContent = text;
    };

    /* 流程：进度跑完 → 停在加载页等点击 → 点击后才播幕布动画进入首页。
       没有点击就绝不自动跳转；进度靠 rAF 推进，后台标签页可能不给帧，
       所以 12 秒兜底只把进度补满并放开按钮，仍然等用户点。 */
    let finished = false;
    let exiting = false;
    let done = false;

    const removeNode = (node) => {
      if (node && node.parentNode) node.remove();
    };

    /* 进度完成：进度条补满、开始接收整页点击/触屏，停在原地等用户进入 */
    function markReady() {
      if (finished) return;
      finished = true;
      pctEl.textContent = '100%';
      fill.style.width = '100%';
      fillV.style.transform = 'scaleY(1)';
      setState('CLICK TO TURN THE PAGE // 轻触翻页');
      boot.classList.add('is-ready');
      armEntry();
    }

    /* 点击后：纸页沿书脊折线掀起（桌面绕右缘向左、移动端绕下缘向上，不另加幕布），
       同时书脊板向左/上滑出，露出下面同位的目录栏；翻到一半时发 archive:ready，
       让首页在纸页下面雾化入场 → 翻完移除加载页。 */
    function exitToArchive() {
      if (exiting) return;
      exiting = true;
      boot.removeEventListener('pointerdown', activate);
      window.removeEventListener('keydown', onKeyDown);
      boot.classList.add('is-turning');
      const reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
      if (!reduced && window.__bootPageCurl) {
        try { window.__bootPageCurl(boot); } catch (e) { /* 失败时继续用旧 page-turn 回退 */ }
      }
      window.setTimeout(() => {
        if (done) return;
        done = true;
        window.dispatchEvent(new Event('archive:ready'));
      }, reduced ? 60 : 320);
      window.setTimeout(() => removeNode(boot), reduced ? 140 : 1620);
    }

    function activate(event) {
      if (!finished || exiting) return;
      /* 只认主键/触屏，右键与中键不触发 */
      if (event && event.type === 'pointerdown' && event.pointerType === 'mouse' && event.button !== 0) return;
      if (window.__archiveSfx) window.__archiveSfx.enter();
      exitToArchive();
    }

    function onKeyDown(event) {
      if (!finished || exiting) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      activate();
    }

    function armEntry() {
      boot.addEventListener('pointerdown', activate);
      window.addEventListener('keydown', onKeyDown);
    }

    window.setTimeout(markReady, 12000); /* 只兜底进度，不代替点击 */
    const PRELOAD_FILES = [
      'resources/fonts/trajan-pro-bold.woff2', 'resources/fonts/trajan-pro-regular.woff2',
      'resources/fonts/perpetua-regular.woff2', 'resources/fonts/dfkai-sb-regular.woff2',
      'resources/fonts/source-han-serif-cn-medium.woff2', 'resources/fonts/source-han-serif-cn-heavy.woff2'
    ];
    const totalFiles = PRELOAD_FILES.length;
    let doneFiles = 0;
    let allDone = false;
    PRELOAD_FILES.forEach((url) => {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', url, true);
      xhr.responseType = 'blob';
      xhr.onloadend = () => { doneFiles += 1; };
      xhr.onerror = () => { doneFiles += 1; };
      xhr.send();
    });
    const finishPreload = () => { allDone = true; };
    const waitFiles = window.setInterval(() => {
      if (doneFiles >= totalFiles) {
        window.clearInterval(waitFiles);
        finishPreload();
      }
    }, 120);
    window.setTimeout(finishPreload, 9000); // 网络异常时兜底，不让进度条卡死

    const DURATION = 2600;
    const started = performance.now();
    const stages = [
      [30, 'UNSEALING // 启封中'],
      [65, 'COLLATING // 校勘中'],
      [92, 'SHELVING // 归架中']
    ];
/* 阶段文案要一段一段显影出来，所以推进节奏得跟上逐字显影：
   pct = 0.45*fileRatio + 0.55*easedTime，预加载一完成 fileRatio 直接到 1，
   pct 会瞬间越过 30 和 65，COLLATING 就从来没出现过。
   这里改成「一次只进一格 + 每格至少停留 MIN_DWELL」，
   保证三段文案都露过面，而不是一帧跳到最后一格。
   注意不额外要求「上一段显影完」：换阶段时旧段先淡出虚化，
   再显影新段（dissolve）。 */
    const MIN_DWELL = 720;
    let stageIndex = 0;
    let stageSince = started;
    const tick = (now) => {
      const t = Math.min(1, (now - started) / DURATION);
      const easedTime = 1 - Math.pow(1 - t, 3);
      const fileRatio = totalFiles ? doneFiles / totalFiles : 0;
      let pct = 0;
      if (allDone && t >= 1) {
        pct = 100;
      } else {
        pct = Math.min(99, Math.round(100 * (0.45 * fileRatio + 0.55 * easedTime)));
      }
      const progress = pct / 100;
      pctEl.textContent = pct + '%';
      fill.style.width = pct + '%';
      fillV.style.transform = 'scaleY(' + progress + ')';
      /* 圣像从雾中显影：模糊褪去，同时压成旧档案照片的褐调，避免抢走标题 */
      bgimg.style.filter = 'blur(' + Math.round((1 - progress) * 20) + 'px) sepia(.32) saturate(.72) brightness(1.05)';
      bgimg.style.opacity = (0.42 + progress * 0.36).toFixed(3);
      /* 百分比跨到哪一格，就至少要走到那一格；但一次只走一格 */
      const hit = stages.findIndex((s) => pct <= s[0]);
      const wanted = hit === -1 ? stages.length - 1 : hit;
      if (wanted > stageIndex && now - stageSince >= MIN_DWELL) {
        stageIndex += 1;
        stageSince = now;
      }
      /* 同一段文案会被打字机忽略，所以每帧调用是安全的 */
      if (!finished) setState(stages[stageIndex][1]);
      if (pct < 100) {
        window.requestAnimationFrame(tick);
      } else {
        markReady(); /* 跑完就停在加载页，等按钮点击 */
      }
    };
    window.requestAnimationFrame(tick);
  })();
