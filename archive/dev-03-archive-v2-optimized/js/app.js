/* ==========================================================================
   app.js — Dynamic Multi-Channel Aerospace OS Controller
   ARCHIVE CIVILISATION · DEVELOPMENT DEPARTMENT (DEV-03)
   - 4D Headquarters × 17 Planetary 3D Branches (Sole Earth Branch: Hong Kong 3D-01)
   - Full Trilingual Localization: zh-Hant (繁體) | zh-Hans (简体) | en (English)
   - 7-Channel Spatial Router with ARC Raiders Tri-Color Shutter Wipe
   - Fixed-Level Looping Symphony (NO volume slider!) + Web Audio FFT
   - Live HKT Clock, Keyboard Navigation (1-7, Left/Right), Interactive Sandboxes
   - Interactive Chronocell Scientific Monograph + 6-Epoch Exodus + 17-Branch Matrix
   ========================================================================== */

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const I18N = window.DEV_I18N;

  let currentLang = localStorage.getItem('dev03_lang') || 'zh-Hant';
  if (!['zh-Hant', 'zh-Hans', 'en'].includes(currentLang)) currentLang = 'zh-Hant';

  // --------------------------------------------------------------------------
  // 1. ARTISTIC GIANT-TYPOGRAPHY MASTHEADS (頁頭) & MONUMENTAL FOOTER (頁腳)
  // --------------------------------------------------------------------------
  function mountArtisticChrome() {
    $$('.view-panel').forEach((panel, idx) => {
      const header = document.createElement('header');
      header.className = 'art-masthead';
      header.dataset.ch = String(idx);
      header.innerHTML = `
        <div class="art-masthead-inner">
          <div class="art-masthead-meta">
            <span class="am-code"></span>
            <span>ARCHIVE CIVILISATION · DEV-03 · 4D HQ × HK 3D-01</span>
          </div>
          <div class="art-giant-row">
            <h2 class="art-giant-word"><span class="am-word"></span><span class="art-giant-slash" aria-hidden="true"><i></i><i></i><i></i><i></i></span></h2>
            <div class="art-giant-stroke" aria-hidden="true"></div>
          </div>
        </div>
      `;
      const innerHost = panel.querySelector('.hero-view-inner, .exodus-view-shell') || panel;
      if (innerHost.classList.contains('hero-view-inner') || innerHost.classList.contains('exodus-view-shell')) {
        header.style.position = 'relative';
        header.style.zIndex = '5';
        const firstContent = innerHost.querySelector('.hero-grid, .v-wrap');
        if (firstContent) innerHost.insertBefore(header, firstContent);
        else innerHost.prepend(header);
      } else {
        innerHost.prepend(header);
      }

      const footer = document.createElement('footer');
      footer.className = 'art-colophon';
      footer.innerHTML = `
        <div class="tri-stripe-h" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="art-colophon-inner">
          <div class="art-footer-super">
            <div class="art-footer-outline" aria-hidden="true">ARCHIVE CIVILISATION</div>
            <div class="art-footer-solid">
              <h2 class="af-title"></h2>
              <div class="af-return">
                BLACK // RETURN
                <small class="af-sub"></small>
              </div>
            </div>
          </div>
          <div class="art-footer-meta-row">
            <div>
              <p class="af-line1"></p>
              <p class="af-line2"></p>
            </div>
            <div style="font-family:var(--font-mono);font-size:10.5px;text-align:right;color:var(--yellow);display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:flex-end;">
              <div class="footer-contact-inline">
                <span class="fc-lbl af-contact-lbl">聯絡我們 CONTACT US:</span>
                <a class="ytb-icon-btn compact" href="https://www.youtube.com/@DEV-03-ARCHIVE" target="_blank" rel="noopener noreferrer" aria-label="YouTube @DEV-03-ARCHIVE">
                  <svg viewBox="0 0 28 20" aria-hidden="true" focusable="false"><rect class="ytb-bg" x="0" y="0" width="28" height="20" rx="5" fill="#e52822"/><polygon class="ytb-tri" points="11.2,5.6 11.2,14.4 19.2,10" fill="#ffffff"/></svg>
                  <span>@DEV-03-ARCHIVE</span>
                </a>
              </div>
              <div>
                <div>4D HQ // 17×3D · EARTH 3D-01 HK</div>
                <div style="color:var(--ink-light-faint);margin-top:4px;">22°16'58"N · 114°09'32"E // OFFICIAL PORTAL</div>
              </div>
              <img src="assets/img/dev03_official_logo_dark.png" alt="DEV-03 Official Logo" style="width:42px;height:42px;object-fit:contain;flex-shrink:0;">
            </div>
          </div>
        </div>
      `;
      if (innerHost.classList.contains('hero-view-inner') || innerHost.classList.contains('exodus-view-shell')) {
        footer.style.position = 'relative';
        footer.style.zIndex = '5';
      }
      innerHost.appendChild(footer);
    });
  }
  mountArtisticChrome();

  // --------------------------------------------------------------------------
  // 2. FIXED-LEVEL AUDIO ENGINE (NO VOLUME SLIDER!) + STUDIO UI SFX
  // --------------------------------------------------------------------------
  const bgm = $('#bgm-audio');
  bgm.volume = 0.44;
  let audioCtx = null;
  let analyser = null;
  let audioWired = false;
  let sfxEnabled = true;
  let userExplicitlyPaused = false;
  let bgmWasPlayingBeforePV = false;

  const sfxClick = new Audio('assets/media/ui_click.mp3');
  const sfxShutter = new Audio('assets/media/ui_shutter.mp3');
  const sfxHorizon = new Audio('assets/media/ui_horizon.mp3');
  sfxClick.volume = 0.46;
  sfxShutter.volume = 0.34;
  sfxHorizon.volume = 0.42;

  function playSfx(aud) {
    if (!sfxEnabled) return;
    try { aud.currentTime = 0; aud.play().catch(() => {}); } catch (_) {}
  }

  function wireWebAudio() {
    if (audioWired) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const src = audioCtx.createMediaElementSource(bgm);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
      audioWired = true;
      if (heroStage) heroStage.setAudioAnalyser(analyser);
    } catch (_) {}
  }

  function updateAudioUI() {
    const T = I18N.getLangPack(currentLang);
    const playing = !bgm.paused;
    const btn = $('#hud-audio-btn');
    const dockSt = $('#dock-audio-state');
    if (btn) {
      btn.classList.toggle('playing', playing);
      const lbl = btn.querySelector('.lbl');
      if (lbl) lbl.textContent = playing ? T.audioPlaying : T.audioStart;
    }
    if (dockSt) {
      dockSt.textContent = playing ? T.dockAudioOn : T.dockAudioOff;
      dockSt.style.color = playing ? 'var(--green)' : 'var(--yellow)';
    }
    const sfxBtn = $('#hud-sfx-btn');
    if (sfxBtn) sfxBtn.textContent = sfxEnabled ? T.sfxOn : T.sfxOff;
  }

  async function startSymphony() {
    wireWebAudio();
    if (audioCtx && audioCtx.state === 'suspended') {
      try { await audioCtx.resume(); } catch (_) {}
    }
    try {
      await bgm.play();
      updateAudioUI();
      return true;
    } catch (_) {
      updateAudioUI();
      return false;
    }
  }
  updateAudioUI();

  $('#hud-audio-btn')?.addEventListener('click', () => {
    playSfx(sfxClick);
    if (bgm.paused) {
      userExplicitlyPaused = false;
      startSymphony();
    } else {
      userExplicitlyPaused = true;
      bgm.pause();
      updateAudioUI();
    }
  });

  $('#hud-sfx-btn')?.addEventListener('click', (e) => {
    sfxEnabled = !sfxEnabled;
    e.currentTarget.classList.toggle('on', sfxEnabled);
    updateAudioUI();
    if (sfxEnabled) playSfx(sfxClick);
  });

  const pvVideo = $('#em05-pv');
  if (pvVideo) {
    pvVideo.addEventListener('play', () => {
      bgmWasPlayingBeforePV = !bgm.paused;
      if (!bgm.paused) { bgm.pause(); updateAudioUI(); }
    });
    const resumeAfterPV = () => {
      if (bgmWasPlayingBeforePV && !userExplicitlyPaused) startSymphony();
    };
    pvVideo.addEventListener('pause', resumeAfterPV);
    pvVideo.addEventListener('ended', resumeAfterPV);
  }

  // --------------------------------------------------------------------------
  // 3. LIVE HONG KONG TIME (UTC+8) CLOCK
  // --------------------------------------------------------------------------
  const clockEl = $('#hkt-clock');
  function tickClock() {
    if (!clockEl) return;
    const d = new Date();
    const hkt = new Date(d.getTime() + (d.getTimezoneOffset() + 480) * 60000);
    const pad = n => String(n).padStart(2, '0');
    clockEl.textContent = `${pad(hkt.getHours())}:${pad(hkt.getMinutes())}:${pad(hkt.getSeconds())}`;
  }
  tickClock();
  setInterval(tickClock, 1000);

  // --------------------------------------------------------------------------
  // 4. BOOT HANDSHAKE & FACTION CLEARANCE LOGIN GATE (G.O.D. / PHANES)
  // --------------------------------------------------------------------------
  const bootGate = $('#boot-gate');
  const bootBar = $('#boot-bar');
  const bootLog = $('#boot-log');
  const factionGate = $('#faction-gate');
  const factionForm = $('#faction-form');
  const factionInput = $('#faction-input');
  const factionVerifyBtn = $('#faction-verify-btn');
  const factionStatus = $('#faction-status');
  const factionBadge = $('.faction-badge-req');
  const godSealTag = $('#god-seal-tag');
  const factionPassActions = $('#faction-pass-actions');

  let authState = 'idle'; // 'idle' | 'denied' | 'verified_god' | 'verified_sf'
  let activeVisitorMode = 'god'; // 'god' | 'sf'
  let autoEnterTimer = null;
  let bootStep = 0;

  const stdStageViewport = $('#stage-viewport');
  const sfStageViewport = $('#sf-stage-viewport');
  const stdHudNav = $('#std-hud-nav');
  const sfHudNav = $('#sf-hud-nav');
  const sfVisitorPill = $('#sf-visitor-pill');
  const sfNavBtns = $$('.sf-nav-ch');
  let sfActiveCh = 0;

  const bootTimer = setInterval(() => {
    bootStep++;
    const lines = I18N.getLangPack(currentLang).bootLines;
    if (bootBar && authState !== 'verified_god' && authState !== 'verified_sf') {
      bootBar.style.width = `${Math.min(75, bootStep * 18)}%`;
    }
    if (bootLog && lines[bootStep - 1]) bootLog.textContent = lines[bootStep - 1];
    if (bootStep >= 4) clearInterval(bootTimer);
  }, 240);

  function getCredentialType(raw) {
    const clean = (raw || '').trim().toLowerCase();
    const godTarget = String.fromCharCode(112, 104, 97, 110, 101, 115);
    const sfTarget = String.fromCharCode(115, 105, 108, 118, 101, 114, 102, 105, 115, 104, 95, 48);
    if (clean === godTarget) return 'god';
    if (clean === sfTarget) return 'sf';
    return null;
  }

  function syncAuthText() {
    const T = I18N.getLangPack(currentLang);
    if (factionInput && authState !== 'verified_god' && authState !== 'verified_sf') {
      factionInput.placeholder = T.authPlaceholder;
    }
    if (authState === 'verified_god') {
      if (factionStatus) factionStatus.textContent = T.authSuccess;
      if (godSealTag) godSealTag.textContent = T.authSealGod;
      if (factionBadge) factionBadge.textContent = T.authPassBadge;
    } else if (authState === 'verified_sf') {
      if (factionStatus) factionStatus.textContent = T.authSuccessSf;
      if (godSealTag) godSealTag.textContent = T.authSealSf;
      if (factionBadge) factionBadge.textContent = T.authPassSfBadge;
    } else if (authState === 'denied') {
      if (factionStatus) factionStatus.textContent = T.authDenied;
      if (godSealTag) godSealTag.textContent = T.authSealDenied;
      if (factionBadge) factionBadge.textContent = T.authReqBadge;
    } else {
      if (factionStatus) factionStatus.textContent = T.authPrompt;
      if (godSealTag) godSealTag.textContent = T.authSealIdle;
      if (factionBadge) factionBadge.textContent = T.authReqBadge;
    }
  }

  function bindSFStageLinks() {
    if (!sfStageViewport) return;
    $$('[data-sf-goto]', sfStageViewport).forEach(el => {
      el.addEventListener('click', () => {
        goToSFChannel(Number(el.dataset.sfGoto));
      });
    });
  }

  function syncSFChrome() {
    if (!window.DEV_SF) return;
    const S = window.DEV_SF.getPack(currentLang);
    sfNavBtns.forEach((b, i) => {
      const lbl = b.querySelector('.nav-lbl');
      if (lbl && S.nav[i]) lbl.textContent = S.nav[i];
      b.classList.toggle('active', i === sfActiveCh);
    });
    if (sfVisitorPill) sfVisitorPill.textContent = 'SF-0';
    if (activeVisitorMode === 'sf') {
      dockPips.forEach((d, i) => {
        d.hidden = i >= 4;
        d.classList.toggle('active', i === sfActiveCh);
        if (i < 4 && S.nav[i]) d.title = `0${i + 1} ${S.nav[i]}`;
      });
      if (dockLabel) dockLabel.textContent = `SF 0${sfActiveCh + 1} / 04`;
      const dk = $('[data-i18n="dockKeys"]');
      if (dk) dk.textContent = S.dockKeys;
    }
  }

  function renderSFView() {
    if (!window.DEV_SF || !sfStageViewport) return;
    window.DEV_SF.renderStage(sfStageViewport, currentLang, sfActiveCh);
    bindSFStageLinks();
    syncSFChrome();
  }

  function applyVisitorMode(mode) {
    activeVisitorMode = mode;
    const isSF = mode === 'sf';
    document.body.classList.toggle('sf-mode', isSF);
    if (stdStageViewport) stdStageViewport.hidden = isSF;
    if (sfStageViewport) sfStageViewport.hidden = !isSF;
    if (stdHudNav) stdHudNav.hidden = isSF;
    if (sfHudNav) sfHudNav.hidden = !isSF;
    if (sfVisitorPill) sfVisitorPill.hidden = !isSF;

    if (isSF) {
      sfActiveCh = 0;
      if (pvVideo && !pvVideo.paused) pvVideo.pause();
      renderSFView();
    } else {
      const T = I18N.getLangPack(currentLang);
      dockPips.forEach((d, i) => {
        d.hidden = false;
        d.classList.toggle('active', i === activeCh);
        if (T.nav[i]) d.title = `0${i + 1} ${T.nav[i]}`;
      });
      if (dockLabel) dockLabel.textContent = `CH 0${activeCh + 1} / 0${TOTAL_CH}`;
      const dk = $('[data-i18n="dockKeys"]');
      if (dk) dk.textContent = T.dockKeys;
      setTimeout(() => heroStage?.resize(), 50);
    }
  }

  function dismissBoot(withMusic) {
    if (authState !== 'verified_god' && authState !== 'verified_sf') return;
    if (!bootGate || bootGate.classList.contains('dismissed')) return;
    clearInterval(bootTimer);
    if (autoEnterTimer) { clearTimeout(autoEnterTimer); autoEnterTimer = null; }
    applyVisitorMode(authState === 'verified_sf' ? 'sf' : 'god');
    if (withMusic) {
      userExplicitlyPaused = false;
      playSfx(sfxHorizon);
      startSymphony();
    } else {
      userExplicitlyPaused = true;
      bgm.pause();
      updateAudioUI();
    }
    bootGate.classList.add('dismissed');
    if (authState === 'verified_god') scrambleViewTitles(0);
  }

  function reopenAuthGate() {
    playSfx(sfxShutter);
    if (autoEnterTimer) { clearTimeout(autoEnterTimer); autoEnterTimer = null; }
    if (pvVideo && !pvVideo.paused) pvVideo.pause();
    authState = 'idle';
    factionGate?.classList.remove('verified', 'verified-sf', 'denied');
    if (factionInput) {
      factionInput.readOnly = false;
      factionInput.value = '';
    }
    if (factionVerifyBtn) factionVerifyBtn.disabled = false;
    if (factionPassActions) factionPassActions.hidden = true;
    if (bootBar) {
      bootBar.style.width = '75%';
      bootBar.style.background = '';
    }
    syncAuthText();
    bootGate?.classList.remove('dismissed');
    setTimeout(() => factionInput?.focus(), 120);
  }

  $('#hud-switch-auth-btn')?.addEventListener('click', reopenAuthGate);

  factionForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (authState === 'verified_god' || authState === 'verified_sf') {
      dismissBoot(true);
      return;
    }
    const val = factionInput ? factionInput.value : '';
    const cred = getCredentialType(val);
    if (cred === 'god') {
      authState = 'verified_god';
      factionGate?.classList.remove('denied', 'verified-sf');
      factionGate?.classList.add('verified');
      if (bootBar) {
        bootBar.style.width = '100%';
        bootBar.style.background = 'linear-gradient(90deg, var(--yellow), var(--green))';
      }
      if (factionInput) {
        factionInput.value = 'Phanes // G.O.D.';
        factionInput.readOnly = true;
      }
      if (factionVerifyBtn) factionVerifyBtn.disabled = true;
      if (factionPassActions) factionPassActions.hidden = false;
      syncAuthText();
      playSfx(sfxHorizon);
      userExplicitlyPaused = false;
      startSymphony();
      autoEnterTimer = setTimeout(() => dismissBoot(true), 1900);
    } else if (cred === 'sf') {
      authState = 'verified_sf';
      factionGate?.classList.remove('denied', 'verified');
      factionGate?.classList.add('verified-sf');
      if (bootBar) {
        bootBar.style.width = '100%';
        bootBar.style.background = 'linear-gradient(90deg, var(--red), var(--yellow))';
      }
      if (factionInput) {
        factionInput.value = 'Silverfish_0 // SPECIAL VISITOR';
        factionInput.readOnly = true;
      }
      if (factionVerifyBtn) factionVerifyBtn.disabled = true;
      if (factionPassActions) factionPassActions.hidden = false;
      syncAuthText();
      playSfx(sfxHorizon);
      userExplicitlyPaused = false;
      startSymphony();
      autoEnterTimer = setTimeout(() => dismissBoot(true), 2100);
    } else {
      authState = 'denied';
      factionGate?.classList.remove('verified', 'verified-sf', 'denied');
      void factionGate?.offsetWidth;
      factionGate?.classList.add('denied');
      syncAuthText();
      playSfx(sfxShutter);
      factionInput?.focus();
      factionInput?.select();
    }
  });

  $('#boot-enter-btn')?.addEventListener('click', () => dismissBoot(true));
  $('#boot-mute-btn')?.addEventListener('click', () => dismissBoot(false));
  setTimeout(() => factionInput?.focus(), 120);

  // --------------------------------------------------------------------------
  // 5. DYNAMIC 7-CHANNEL ROUTER WITH ARC RAIDERS TRI-COLOR SHUTTER WIPE
  // --------------------------------------------------------------------------
  const TOTAL_CH = 7;
  let activeCh = 0;
  let wiping = false;
  const wipeEl = $('#tri-wipe');
  const panels = $$('.view-panel');
  const navBtns = $$('.nav-ch');
  const dockPips = $$('.dock-pip');
  const dockLabel = $('#dock-ch-label');

  const SCRAMBLE_CHARS = '01◈▀░▓/\\<>[]ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function scrambleDecode(el) {
    // Skip elements containing <br> HTML breaks (like hero-title) to preserve layout cleanly
    if (el.innerHTML.includes('<br')) return;
    const finalTxt = el.textContent;
    const len = finalTxt.length;
    let frame = 0;
    const totalFrames = 12;
    clearInterval(el._scTimer);
    el._scTimer = setInterval(() => {
      frame++;
      const reveal = Math.floor((frame / totalFrames) * len);
      let out = '';
      for (let i = 0; i < len; i++) {
        if (i < reveal || finalTxt[i] === ' ' || finalTxt[i] === '\n') out += finalTxt[i];
        else out += SCRAMBLE_CHARS[(i * 7 + frame * 13) % SCRAMBLE_CHARS.length];
      }
      el.textContent = out;
      if (frame >= totalFrames) {
        clearInterval(el._scTimer);
        el.textContent = finalTxt;
      }
    }, 24);
  }

  function scrambleViewTitles(chIdx) {
    const p = panels[chIdx];
    if (!p) return;
    p.querySelectorAll('[data-scramble]').forEach(scrambleDecode);
  }

  function switchSubtab(group, subKey) {
    const bar = $(`.subtab-bar[data-tabgroup="${group}"]`);
    if (!bar) return;
    $$('.subtab-btn', bar).forEach(b => b.classList.toggle('active', b.dataset.sub === subKey));
    $$(`[id^="pane-${group}-"]`).forEach(p => p.classList.toggle('active', p.id === `pane-${group}-${subKey}`));
    if (group === 'products' && subKey === 'sim') {
      setTimeout(() => em05Sim?.resize(), 40);
    }
  }

  function goToChannel(targetCh, opts = {}) {
    const idx = ((targetCh % TOTAL_CH) + TOTAL_CH) % TOTAL_CH;
    if (idx === activeCh && !opts.force) {
      if (opts.subtab) {
        if (idx === 2) switchSubtab('products', opts.subtab);
        if (idx === 6) switchSubtab('hq', opts.subtab);
      }
      return;
    }
    if (wiping) return;
    wiping = true;
    playSfx(sfxShutter);

    if (activeCh === 2 && idx !== 2 && pvVideo && !pvVideo.paused) {
      pvVideo.pause();
    }

    if (wipeEl) {
      wipeEl.classList.remove('firing');
      void wipeEl.offsetWidth;
      wipeEl.classList.add('firing');
    }

    setTimeout(() => {
      activeCh = idx;
      panels.forEach((p, i) => {
        p.classList.toggle('active', i === idx);
        if (i === idx) p.scrollTop = 0;
      });
      navBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      dockPips.forEach((d, i) => d.classList.toggle('active', i === idx));
      if (dockLabel) dockLabel.textContent = `CH 0${idx + 1} / 0${TOTAL_CH}`;

      const mhWord = panels[idx]?.querySelector('.art-giant-word');
      if (mhWord) {
        mhWord.style.animation = 'none';
        void mhWord.offsetWidth;
        mhWord.style.animation = '';
      }

      if (opts.subtab) {
        if (idx === 2) switchSubtab('products', opts.subtab);
        if (idx === 6) switchSubtab('hq', opts.subtab);
      }

      if (idx === 0) heroStage?.resize();
      if (idx === 2) em05Sim?.resize();
      if (idx === 3) chronoStage?.resize();
      if (idx === 4) exodusStage?.resize();
      scrambleViewTitles(idx);
    }, 210);

    setTimeout(() => {
      wipeEl?.classList.remove('firing');
      wiping = false;
    }, 640);
  }

  function goToSFChannel(targetCh) {
    const SF_TOTAL = 4;
    const idx = ((targetCh % SF_TOTAL) + SF_TOTAL) % SF_TOTAL;
    if (idx === sfActiveCh || wiping) return;
    wiping = true;
    playSfx(sfxShutter);
    if (wipeEl) {
      wipeEl.classList.remove('firing');
      void wipeEl.offsetWidth;
      wipeEl.classList.add('firing');
    }
    setTimeout(() => {
      sfActiveCh = idx;
      const sfPanels = $$('.sf-view-panel', sfStageViewport);
      sfPanels.forEach((p, i) => {
        p.classList.toggle('active', i === idx);
        if (i === idx) p.scrollTop = 0;
      });
      syncSFChrome();
    }, 210);
    setTimeout(() => {
      wipeEl?.classList.remove('firing');
      wiping = false;
    }, 640);
  }

  navBtns.forEach(b => b.addEventListener('click', () => goToChannel(Number(b.dataset.ch))));
  sfNavBtns.forEach(b => b.addEventListener('click', () => goToSFChannel(Number(b.dataset.sfch))));
  dockPips.forEach(d => d.addEventListener('click', () => {
    if (activeVisitorMode === 'sf') goToSFChannel(Number(d.dataset.ch));
    else goToChannel(Number(d.dataset.ch));
  }));
  $('#dock-prev')?.addEventListener('click', () => {
    if (activeVisitorMode === 'sf') goToSFChannel(sfActiveCh - 1);
    else goToChannel(activeCh - 1);
  });
  $('#dock-next')?.addEventListener('click', () => {
    if (activeVisitorMode === 'sf') goToSFChannel(sfActiveCh + 1);
    else goToChannel(activeCh + 1);
  });

  $$('[data-goto]').forEach(el => {
    el.addEventListener('click', () => {
      if (activeVisitorMode === 'sf') {
        goToSFChannel(0);
      } else {
        goToChannel(Number(el.dataset.goto), { subtab: el.dataset.subtab });
      }
    });
  });

  $$('.subtab-bar').forEach(bar => {
    const group = bar.dataset.tabgroup;
    $$('.subtab-btn', bar).forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx(sfxClick);
        switchSubtab(group, btn.dataset.sub);
      });
    });
  });

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (bootGate && !bootGate.classList.contains('dismissed')) return;
    if (activeVisitorMode === 'sf') {
      if (e.key >= '1' && e.key <= '4') goToSFChannel(Number(e.key) - 1);
      else if (e.key === 'ArrowRight') goToSFChannel(sfActiveCh + 1);
      else if (e.key === 'ArrowLeft') goToSFChannel(sfActiveCh - 1);
      return;
    }
    if (e.key >= '1' && e.key <= '7') goToChannel(Number(e.key) - 1);
    else if (e.key === 'ArrowRight') goToChannel(activeCh + 1);
    else if (e.key === 'ArrowLeft') goToChannel(activeCh - 1);
  });

  // --------------------------------------------------------------------------
  // 6. INITIALIZE 3 CANVAS ENGINES + COLLISION-PROOF EM-05 SIMULATOR
  // --------------------------------------------------------------------------
  const heroStage = $('#hero-canvas') ? new window.DevCanvasEngines.HeroStage($('#hero-canvas')) : null;
  const chronoStage = $('#chrono-canvas') ? new window.DevCanvasEngines.ChronocellStage($('#chrono-canvas')) : null;
  const exodusStage = $('#exodus-canvas') ? new window.DevCanvasEngines.ExodusStage($('#exodus-canvas')) : null;

  $$('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      playSfx(sfxShutter);
      heroStage?.setMode(Number(btn.dataset.mode));
    });
  });

  const em05Sim = $('#em05-sim-canvas')
    ? new window.EM05Simulator(
        $('#em05-sim-canvas'),
        $('#sim-log'),
        $('#ledger-archive-val'),
        $('#ledger-god-val'),
        () => playSfx(sfxClick),
        () => playSfx(sfxShutter)
      )
    : null;

  $$('.scen-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.scen-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      em05Sim?.setScenario(btn.dataset.scenario);
    });
  });

  const keycapBtn = $('#sim-trigger-btn');
  keycapBtn?.addEventListener('click', () => {
    keycapBtn.classList.add('pressed');
    setTimeout(() => keycapBtn.classList.remove('pressed'), 180);
    em05Sim?.trigger();
  });

  // --------------------------------------------------------------------------
  // 7. CHANNEL 02 INTERACTIVE SANDBOXES (GROUP / REVIEW / TRADE / BLACK RETURN)
  // --------------------------------------------------------------------------
  function selectSandbox(key) {
    $$('.sb-tab').forEach(t => t.classList.toggle('active', t.dataset.sb === key));
    $$('.sb-pane').forEach(p => p.classList.toggle('active', p.id === `sb-${key}`));
    $$('.doctrine-poster').forEach(c => c.classList.toggle('selected', c.dataset.sbPick === key));
  }
  $$('.sb-tab').forEach(t => t.addEventListener('click', () => { playSfx(sfxClick); selectSandbox(t.dataset.sb); }));
  $$('.doctrine-poster').forEach(c => c.addEventListener('click', () => { playSfx(sfxShutter); selectSandbox(c.dataset.sbPick); }));

  const returnCap = $('#return-capstone');
  const returnMsg = $('#return-synth-msg');
  $('#return-synth-btn')?.addEventListener('click', () => {
    playSfx(sfxHorizon);
    returnCap?.classList.remove('resonating');
    void returnCap?.offsetWidth;
    returnCap?.classList.add('resonating');
    if (returnMsg) {
      returnMsg.textContent = I18N.getLangPack(currentLang).retDone;
      scrambleDecode(returnMsg);
    }
  });

  // GROUP Mini-Demo
  const gColors = { r: 'var(--red)', y: 'var(--yellow)', g: 'var(--green)', k: '#1c2028' };
  let gSeq = [];
  function renderGroupDemo() {
    const slots = $$('#group-slots .group-slot');
    slots.forEach((s, i) => {
      const code = gSeq[i];
      s.classList.toggle('filled', !!code);
      s.innerHTML = code ? `<span class="gdot" style="background:${gColors[code]};border:1px solid rgba(255,255,255,0.35);"></span>` : `0${i + 1}`;
    });
    $$('.g-color-btn').forEach(b => b.disabled = gSeq.includes(b.dataset.gc) || gSeq.length >= 4);
    const out = $('#group-readout');
    if (!out) return;
    if (gSeq.length === 0) {
      out.innerHTML = I18N.getLangPack(currentLang).sbGroupInit;
    } else if (gSeq.length < 4) {
      out.innerHTML = `// PROGRESS: ${gSeq.length} / 4 COLORS SUBMITTED<br>// SEQUENCE: [ ${gSeq.join(' · ').toUpperCase()} ]`;
    } else if (gSeq.join('.') === 'r.y.g.k') {
      playSfx(sfxHorizon);
      out.innerHTML = currentLang === 'en'
        ? `<span style="color:var(--green);">✔ GATE 28409163 VERIFIED · SEQUENCE r.y.g.k MATCHED</span><br>// AES-256-GCM CREDENTIAL: <b style="color:var(--yellow);font-size:14px;">#ARCHIVIST-60742</b><br>// STATUS: Multi-chamber sequence validated; TRADE equivalence protocol unlocked.`
        : (currentLang === 'zh-Hans' ? I18N.toSC : (x => x))(
            `<span style="color:var(--green);">✔ GATE 28409163 VERIFIED · SEQUENCE r.y.g.k MATCHED</span><br>// AES-256-GCM 驗證憑證：<b style="color:var(--yellow);font-size:14px;">#ARCHIVIST-60742</b><br>// STATUS: 立體機關序列核驗通過，已開啟下一階段 TRADE 清算規程。`
          );
    } else {
      playSfx(sfxShutter);
      out.innerHTML = currentLang === 'en'
        ? `<span style="color:var(--red);">✖ SEQUENCE MISMATCH (${gSeq.join('.').toUpperCase()})</span><br>// Gate 28409163 rejected decryption. Click RESET and try RED → YELLOW → GREEN → BLACK.`
        : (currentLang === 'zh-Hans' ? I18N.toSC : (x => x))(
            `<span style="color:var(--red);">✖ SEQUENCE MISMATCH (${gSeq.join('.').toUpperCase()})</span><br>// 門禁 28409163 拒絕解密。請點擊「重置」並依 紅→黃→綠→黑 重試。`
          );
    }
  }
  $$('.g-color-btn').forEach(b => b.addEventListener('click', () => {
    playSfx(sfxClick);
    gSeq.push(b.dataset.gc);
    renderGroupDemo();
  }));
  $('#group-reset-btn')?.addEventListener('click', () => { playSfx(sfxClick); gSeq = []; renderGroupDemo(); });

  // REVIEW Mini-Demo
  let rev3D = false;
  $('#review-flip-btn')?.addEventListener('click', () => {
    rev3D = !rev3D;
    playSfx(sfxShutter);
    $('#review-plane')?.classList.toggle('mode-3d', rev3D);
    const out = $('#review-readout');
    if (out) {
      if (currentLang === 'en') {
        out.innerHTML = rev3D
          ? `<span style="color:var(--green);">// MODE: 3D FIRST-PERSON ELEVATION</span> — Bookshelves extrude into elevated catwalks & multi-level lifts.`
          : `// MODE: 2D BLUEPRINT — Slide stacks and align flat corridor junctions.`;
      } else {
        const msg = rev3D
          ? `<span style="color:var(--green);">// MODE: 3D FIRST-PERSON ELEVATION</span> — 書架升起成懸橋與上下層，可繞入櫃架後方搭乘實體電梯。`
          : `// MODE: 2D BLUEPRINT — 平面移動、推動櫃架對齊通路接口、跨過投影重合處。`;
        out.innerHTML = currentLang === 'zh-Hans' ? I18N.toSC(msg) : msg;
      }
    }
  });
  $('#review-audit-btn')?.addEventListener('click', () => {
    playSfx(sfxClick);
    const out = $('#review-readout');
    if (out) {
      if (currentLang === 'en') {
        out.innerHTML = `<span style="color:var(--yellow);">⚠ 1 CONTRADICTION DETECTED:</span> Receiving station timestamp precedes dispatch record by 14 minutes.<br>// ACTION: GREEN·REVIEW halt enforced — isolated under index <code>#TRUTH-3927840</code>.`;
      } else {
        const msg = `<span style="color:var(--yellow);">⚠ 複核檢出 1 項矛盾：</span>接收站簽收時間早於發送紀錄 14 分鐘。<br>// 處理：觸發 GREEN·REVIEW 原則，禁止自動歸併，標記轉送至複核索引 <code>#TRUTH-3927840</code>。`;
        out.innerHTML = currentLang === 'zh-Hans' ? I18N.toSC(msg) : msg;
      }
    }
  });

  // TRADE Mini-Demo
  let tradeDraws = 30;
  let clashRound = 0;
  $('#trade-clash-btn')?.addEventListener('click', () => {
    clashRound++;
    playSfx(sfxShutter);
    const a = $('#t-card-ally'), e = $('#t-card-enemy');
    a?.classList.remove('clash'); e?.classList.remove('clash');
    void a?.offsetWidth;
    a?.classList.add('clash'); e?.classList.add('clash');
    const out = $('#trade-readout');
    if (out) {
      if (clashRound % 2 === 1) {
        $('#t-ally-val').textContent = 'NULL (0)';
        $('#t-enemy-val').textContent = 'NULL (0)';
        const msg = currentLang === 'en'
          ? `<span style="color:var(--yellow);">⚡ BILATERAL WEIGHTS MUTUALLY CANCELLED!</span> <code>SIGMA-A</code> ⇄ <code>SIGMA-B</code> zeroed; Archive Reserve: ${tradeDraws}/30.`
          : `<span style="color:var(--yellow);">⚡ 雙邊等價權重互抵歸零！</span><code>SIGMA-A</code> ⇄ <code>SIGMA-B</code> 同步抵消；檔案館剩餘配額：${tradeDraws}/30。`;
        out.innerHTML = currentLang === 'zh-Hans' ? I18N.toSC(msg) : msg;
      } else {
        $('#t-ally-val').textContent = 'MAX+1 (LOCK)';
        $('#t-enemy-val').textContent = '09';
        const msg = currentLang === 'en'
          ? `<span style="color:var(--green);">✔ SIGMA-A EQUIVALENCE SETTLED!</span> Cleared at active Max+1 threshold; advancing chromatic phase.`
          : `<span style="color:var(--green);">✔ SIGMA-A 對價清算成立！</span>按全場最大權重＋1 完成結算，推進至下一色譜階段。`;
        out.innerHTML = currentLang === 'zh-Hans' ? I18N.toSC(msg) : msg;
      }
    }
  });
  $('#trade-draw-btn')?.addEventListener('click', () => {
    playSfx(sfxClick);
    tradeDraws = Math.max(0, tradeDraws - 5);
    const out = $('#trade-readout');
    if (out) {
      if (tradeDraws === 0) {
        const msg = currentLang === 'en'
          ? `<span style="color:var(--red);">✖ ARCHIVE 30-UNIT RESERVE DEPLETED!</span> Mandatory settlement triggered (click again to restore quota).`
          : `<span style="color:var(--red);">✖ 檔案館 30 單位備用配額已耗盡！</span>觸發不可逆強制清算（再次點擊重置演練配額）。`;
        out.innerHTML = currentLang === 'zh-Hans' ? I18N.toSC(msg) : msg;
        tradeDraws = 30;
      } else {
        const msg = currentLang === 'en'
          ? `// ARCHIVE QUOTA ALLOCATED (-5) · Reserve Remaining: <b>${tradeDraws} / 30</b> units.`
          : `// ARCHIVE QUOTA ALLOCATED (-5) · 剩餘配額：<b>${tradeDraws} / 30</b> 單位。`;
        out.innerHTML = currentLang === 'zh-Hans' ? I18N.toSC(msg) : msg;
      }
    }
  });

  // --------------------------------------------------------------------------
  // 8. CHANNEL 04: CHRONOCELL SCIENTIFIC MONOGRAPH (TRILINGUAL)
  // --------------------------------------------------------------------------
  const PAPERS_TC = [
    {
      viz: 'LIVE TOPOLOGY // PAPER 01 — MAPPING MARK PROTOCOL (MMP)',
      num: 'PAPER 01 // MAPPING MARK PROTOCOL (MMP)',
      title: '未經許可越界與映射標記附著',
      accent: 'var(--red)',
      body: `<p>合規跨錨點通行會由既有交接協議平滑縫合前後兩枚時細胞；惟對象違規越界時，錨點自動觸發<strong>映射標記協議（MMP）</strong>，截取其跨維連續性拓撲不變量並寫入懸掛映射 <code>M_open</code>，該對象從此成為<strong>映射者（Mapper）</strong>。</p>
             <p>時細胞（Chronocell）並非生物細胞，亦非單一宇宙的絕對鐘錶刻度，而是將「<strong>誰（雜湊 σ）</strong>」與「<strong>何時（因果偏序 ≺）</strong>」嚴格解耦的拓撲連續性見證單元。因此更換軀體、清除記憶或再次穿越，皆無法解除標記；低維端偶見無法解釋之瘢痕或間歇抽痛，稱作<strong>映射外顯（Manifestation of Mapping）</strong>。</p>`,
      eq: 'C<sub>k</sub> = ⟨ <b>σ</b>(subject), <b>α</b>(anchor), <b>≺</b>(causal_poset), <em>W</em><sub>k</sub>, <em>M</em><sub>open</sub>, <b>∂Ω</b><sub>blind</sub> ⟩ · ∀T ∈ {BodySwap, MemWipe} : σ(T(x)) ≡ σ(x)'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 02 — UNKNOWING EXECUTION & MAPPED PROXY',
      num: 'PAPER 02 // UNKNOWING EXECUTION & MAPPED PROXY',
      title: '投影裝置同構與無知情執行',
      accent: 'var(--yellow)',
      body: `<p>舊式處置須確認錨點、申請干涉許可、派遣高維執行單位並修復現實偏差，代價高昂。抹除體 EM-05 透過<strong>投影裝置（Projection Apparatus）</strong>——可為一份工作、一場規則明確的儀式、一份待核檔案或一款常規遊戲——在低維環境內構造出可互動之<strong>映射代理（Mapped Proxy）</strong>（例如一隻尋常蠹蟲）。</p>
             <p>低維執行者只需理解並遵循其眼前規則即可完成操作；每一次代理受損皆經 EM-05 同構轉譯為原映射者的<strong>映射衰減（Mapping Attenuation）</strong>。執行者無須知曉處置目標，亦無須知曉結果為何——「高維執行人員 = 0」。</p>`,
      eq: 'ISOMORPHISM: Φ(action<sub>3D</sub> on proxy p̃) ──[ EM-05 ]──▶ ΔAttenuation(C<sub>k</sub>) · Executive Personnel = 0'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 03 — IDEMPOTENCY GATE & REV-02 ARBITRATION',
      num: 'PAPER 03 // IDEMPOTENCY & REV-02 ARBITRATION',
      title: '冪等閘門與零重複處置約束',
      accent: 'var(--green)',
      body: `<p>承襲 <code>GREEN · REVIEW</code> 原則：低維投影端的每一次輸入事件 <code>e_in</code> 均綁定唯一隨機權杖 <code>ε</code> 與歷史回執帳簿。系統強制執行嚴格<strong>冪等門控（Idempotency Gate）</strong>——同一對象、同一懸掛映射絕不允許被重複記為「兩次死亡」。</p>
             <p>當偵測到操作重播、跨站時序偏序衝突，或兩筆映射記錄僅呈表象相似而缺乏拓撲雜湊一致時，閘門立即中止傳導並鎖定權杖，將案件自動分流轉呈<strong>複核室（REV-02）</strong>人工隔離待核，杜絕誤歸併。</p>`,
      eq: 'GATE LAW: if <b>ε</b> ∈ ReceiptLedger ∨ ambiguous(<b>≺</b>) ⇒ ABORT &amp; ROUTE(<em>REV-02</em>) · Never Commit 2×Death'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 04 — TRANS-TEMPORAL CONVERGENCE ON SIGMA-5',
      num: 'PAPER 04 // TRANS-TEMPORAL CONVERGENCE Σ₅',
      title: '第五維全時態映射歸併截面 Σ<sub>5</sub>',
      accent: 'var(--red)',
      body: `<p>單純低維處置存在結構性瓶頸：映射者的時細胞殘餘往往同時離散分佈於多座行星錨點與不完全一致的時間切片，即使對象於當前現實死亡，其餘錨點殘餘仍可能重新拼合出連續性。</p>
             <p>在 <code>G.O.D.</code> 授予第五維技術授權後，EM-05 可於單次合法觸發時將分散於全部錨點之 <code>C₀, C₁, C₂[越界]</code> 同步抬升至<strong>第五維橫截面 Σ<sub>5</sub></strong> 實施<strong>全時態映射歸併</strong>——從單點「殺死個體」，躍遷為一次閉合其全時態續存可能性。</p>`,
      eq: 'CONVERGENCE: ⋃<sub>i∈Anchors</sub> C<sub>i</sub>(<b>σ</b>) ──[ Lift <b>Σ<sub>5</sub></b> ]──▶ Single Atomic Closure Surface <em>∂Ω<sub>close</sub></em>'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 05 — BLIND CONTINUANCE CUTOFF',
      num: 'PAPER 05 // BLIND CONTINUANCE CUTOFF',
      title: '盲續動力學與歷史守恆邊界',
      accent: 'var(--yellow)',
      body: `<p><strong>「抹除並不意味著這個人從未存在過。」</strong>EM-05 施加之閉合邊界 <code>∂Ω_close</code> 僅將對象未來的<strong>盲續延展態（Blind Continuance）</strong>歸零，確保其無法再產生新的跨錨點抵達與回覆——而絕不回溯竄改過往歷史。</p>
             <p>因此，對象曾經寄出的信件、拍下的相片與他人記憶全數原樣保留。過往檔案中曾多次出現「已註銷對象仍持續投遞回信甚至提出行政申訴」的盲續案例——EM-05 透過第五維歸併令現實承認對象已終止，在不修改過往一字的前提下，確保其不會再回來。</p>`,
      eq: 'CONSERVATION: Past(t ≤ t<sub>close</sub>) ≡ <em>Unchanged</em> · Future Extension C<sub>t &gt; t_close</sub> = <b>∅</b> (No Return)'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 06 — DUAL-LEDGER ATOMIC SETTLEMENT',
      num: 'PAPER 06 // DUAL-LEDGER ATOMIC SETTLEMENT',
      title: '虔誠值張量與雙邊原子清算',
      accent: 'var(--green)',
      body: `<p>第五維歸併完成的臨界瞬間，具自我意識之對象在連續性瓦解前釋放的最後精神張量——即<strong>對繼續存在的極致渴望與對消亡的拒絕</strong>——在 <code>G.O.D.</code> 口徑下被定義並計量為<strong>虔誠（Devotion）</strong>。它不要求對象信仰 <code>G.O.D.</code>，甚至不要求知曉其存在：求生本身即構成有效祈禱。</p>
             <p>依據檔案文明與 <code>G.O.D.</code> 雙邊協議，雙方帳簿採嚴格<strong>原子同步、口徑獨立、不可逆轉</strong>清算：檔案文明端記錄 <strong>1 次死亡並註銷映射</strong>；<code>G.O.D.</code> 端無條件入帳 <strong>1 次虔誠祈禱</strong>。</p>`,
      eq: 'ATOMIC LEDGER: Commit(<em>ARC</em>: +1 Death) ⟺ Commit(<b>G.O.D.</b>: Ψ<sub>survive</sub> ↦ +1 Prayer) · Non-Invertible'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 07 — ANCHOR EXISTENCE AUDIT & GREAT DUSK SYNC',
      num: 'PAPER 07 // ANCHOR NETWORK & GREAT DUSK PROTOCOL',
      title: '錨點存在核對與大黃昏同步規程',
      accent: 'var(--red)',
      body: `<div class="sf-quote-grid">
               <div class="sf-mini-card">
                 <small>基礎職能 // 存在見證設施</small>
                 <h4>錨點網絡的原始定位</h4>
                 <blockquote>「錨點最初並非為跨維通行而建，而是用於證明現實仍在依正確因果運行的校驗設施。」</blockquote>
                 <p>缺乏錨點週期性核對，即使原存在依據已崩解，區域仍可能以盲續態慣性運行數百年。早期映射標記協議（MMP）原本亦是為防止穿越者流失而設的保護機制。</p>
               </div>
               <div class="sf-mini-card">
                 <small>週期同步 // 大黃昏與巨爆撤離</small>
                 <h4>全網核對窗口與盲續沉降</h4>
                 <blockquote>「當累積誤差超越常規核對上限，必須攜帶基站與存在索引緊急遷徙，以保住文明仍存在的證明。」</blockquote>
                 <p>多錨點定期集中核對時會暫停跨站通信，於低維呈現為「大黃昏」。觸發巨爆大黃昏而未能遷徙之區域不會瞬間蒸發，而是沉入未經核驗的盲續態。</p>
               </div>
               <div class="sf-mini-card">
                 <small>四維統籌 // 開發部現行規範</small>
                 <h4>五維歸併與非擬人幾何準則</h4>
                 <blockquote>「四維空間總部掌管時細胞主索引，地球唯一分部中國香港部（3D-01）執行前線校準與十七分部重連。」</blockquote>
                 <p>藉助與 G.O.D. 之第五維技術協議，DEV-03 得以規模化終止跨錨點盲續；全線技術文件同時嚴守「無肖像、無擬人具身」之純幾何表達規範。</p>
               </div>
             </div>`,
      eq: 'ANCHOR LAW: Reality Continuity ≡ Verified Causal Audit · Unmigrated Sector ⇒ Blind Continuance · 4D HQ ⇄ 17×3D'
    }
  ];
  const PAPERS_SC = I18N.convertDeep(PAPERS_TC);
  let curPaper = 0;

  function getPapers() {
    if (currentLang === 'en') return I18N.PAPERS_EN;
    return currentLang === 'zh-Hans' ? PAPERS_SC : PAPERS_TC;
  }

  function renderPaper(idx) {
    curPaper = idx;
    const p = getPapers()[idx];
    if (!p) return;
    chronoStage?.setPaper(idx);
    $$('.chrono-tab').forEach((t, i) => t.classList.toggle('active', i === idx));
    const lbl = $('#chrono-viz-label');
    if (lbl) lbl.textContent = p.viz;
    const box = $('#chrono-reader');
    if (!box) return;
    box.style.borderTopColor = p.accent;
    box.style.animation = 'none';
    void box.offsetWidth;
    box.style.animation = '';
    box.innerHTML = `
      <div class="chrono-reader-head">
        <div>
          <div style="font-family:var(--font-mono);font-size:11px;font-weight:800;letter-spacing:0.12em;color:var(--ink-dark-muted);">${p.num}</div>
          <h3>${p.title}</h3>
        </div>
      </div>
      ${p.body}
      <div class="formula-display">${p.eq}</div>
    `;
  }
  $$('.chrono-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx(sfxShutter);
      renderPaper(Number(btn.dataset.paper));
    });
  });

  // --------------------------------------------------------------------------
  // 9. CHANNEL 05: 6-EPOCH GREAT DUSK EXODUS (TRILINGUAL + 4D HQ LORE)
  // --------------------------------------------------------------------------
  const EPOCHS_TC = [
    {
      code: 'EPOCH I // 紀元一', title: '全網通明',
      lead: '最初，夜裏也有回信。那時，一座錨點有三班人。',
      prose: '測繪員把跨維航道一寸寸拓在銅板上，校時員將相鄰兩座錨點的鐘撥到同一刻。郵遞員出站前，總有人替他扶著車。那並不是檔案文明技術最先進的年代——卻是我們最後一個每張工位都有人坐滿、每封信都有人親手回執的年代。',
      memTitle: '員額實錄 // 滿編時期',
      memText: '四維總部與全網外星三維站點編制完整，一線測繪組、校時組、繼電器調諧組滿員值守，雙向回執平均延遲低於 0.4 標準刻。',
      anchors: '10,482', anchorsSub: '全部雙向通明', staff: '100.0%', staffSub: '三班滿編值守',
      proto: '雙向全網校時', protoSub: '銅板拓道・實時回執', decay: '0.0% 衰減', decaySub: '文明黃金基準線', isHK: false
    },
    {
      code: 'EPOCH II // 紀元二', title: '大黃昏',
      lead: '先熄滅的，是遠方。每逢大黃昏，我們便與其餘星球錨點斷訊。',
      prose: '外圍星域的基站開始毫無預警地陷入靜默。值班室有一條用血寫下的老規矩：線路靜默時，絕不得把「無人應答」輕易改寫為「全員罹難」。起初，我們只要熬到天亮，就能劃掉整頁的待覆清單；後來，越來越多的站名與員工編號，要等上好幾次天亮——直到再也沒有天亮。',
      memTitle: '人員減損實錄 // 首批斷訊值守班',
      memText: '外環 6,200 餘座錨點陷入週期性失聯；大量一線校時員與航道測繪員在堅守待覆期間永久失去回執。',
      anchors: '3,190', anchorsSub: '逾七成遠站靜默', staff: '64.2%', staffSub: '外環值守編制重損',
      proto: '間歇性斷訊', protoSub: '待覆名單跨晝夜堆積', decay: '38.4% 衰減', decaySub: '遠程校時體系崩裂', isHK: false
    },
    {
      code: 'EPOCH III // 紀元三', title: '巨爆大黃昏',
      lead: '整座文明，拆成能搬走的重量。撤離次序：基站、存在索引、最後一班值守。',
      prose: '血日升起之刻，原址不再接受任何新的存在見證。工程員在警報聲中徒手拆下基站核心，背著仍在高溫運算的時細胞紀錄穿過即將坍縮的廢棄航道向四維總部匯聚。最後一班值守人員死死留在原地，直到遠方新址回傳「接管憑證」——沒有憑證，他們便絕不敢關機，哪怕原址已經沉沒在血光裏。',
      memTitle: '悲壯紀錄 // 最後一班值守組',
      memText: '多組斷後工程員在發出最終接管確認後與原址一同失去局部座標。正是他們的忠誠（RETURN）與死守，才將核心時細胞索引帶出大黃昏。',
      anchors: '412', anchorsSub: '原址全面棄守轉移', staff: '18.7%', staffSub: '核心工程員大規模減損',
      proto: '緊急撤離憑證鏈', protoSub: '無接管回執不得關機', decay: '79.6% 衰減', decaySub: '文明實體疆域解體', isHK: false
    },
    {
      code: 'EPOCH IV // 紀元四', title: '員額複核',
      lead: '我們帶回了全部圖紙——卻沒有帶回聽得懂機器的人。',
      prose: '撤離之後的員額清點比災害本身更令人窒息。昔日一名資深調諧師，只需在繼電器的兩聲輕響之間，便能憑直覺聽出哪一座遠站正在失步。她在撤離前留下了每一份精密圖紙；然而此後整整三代工程員，卻再沒有人能把那 0.03 秒的停頓寫成規格書。人才的斷代無法靠算力補全——今天，許多曾經繁華的航線，只能單向通行。',
      memTitle: '人才斷代實錄 // 遺失的工種',
      memText: '繼電器聲學調諧師、手工銅板航道測繪師、跨站瞬時校時員全面絕跡；文明技術樹出現不可逆的實作斷層。',
      anchors: '27', anchorsSub: '僅存骨幹中繼站', staff: '4.3%', staffSub: '資深技師幾乎耗盡',
      proto: '單向退化線路', protoSub: '有圖紙・無調諧手感', decay: '93.8% 衰減', decaySub: '技術傳承不可逆折損', isHK: false
    },
    {
      code: 'EPOCH V // 紀元五', title: '盲續',
      lead: '有些早已死去的地方，至今仍在寄信。',
      prose: '舊索引送來一件私人附件，收件欄只寫了簡短的一個字：「家」。拆開是一張便箋：「明天回來時，記得帶些麵包。」然而寄出它的郵局早在大黃昏前就已撤銷。複核室能精確證實信件的歷史來源，卻永遠無法判明寫信的人此刻是否還活著。郵遞員沉默良久，最後還是把它放回了待投的一疊——這就是文明衰減後最殘酷的殘響：盲續。',
      memTitle: '因果殘響 // 盲續孤信檔案',
      memText: '原存在依據已歸零，但既定因果仍沿舊郵路履行。為遏止跨錨點盲續失控，四維總部最終批准第五維適配型介質「抹除體 EM-05」研發。',
      anchors: '04', anchorsSub: '殘存靜默監聽節點', staff: '1.1%', staffSub: '殘餘複核與郵路人員',
      proto: '盲續慣性漂流', protoSub: '寄件人狀態無法證實', decay: '98.4% 衰減', decaySub: '迫近文明靜默臨界點', isHK: false
    },
    {
      code: 'EPOCH VI // 紀元六 · 現在', title: '香港部值守',
      lead: '今夜，我們接下一班。四維總部點亮地球唯一分部——中國香港部（3D-01）。',
      prose: '我們曾用整片星域的設備與數代人的性命，換回一條能夠雙向通行的郵路。現在，四維空間總部正式統籌三維 17 座星球分部，並於地球點亮唯一前線支點——中國香港部（3D-01），以紅綠黃三色合黑 RETURN（忠誠於檔案文明）為最高誓約，要求往後每一次部署讓下一班人親手接通一次線路。只要還有人會接線，下一次天亮，我們便能回覆。',
      memTitle: '地球唯一分部誓詞 // BLACK · RETURN',
      memText: '總部在四維守望全局，香港部在地球守住這盞燈。以最冷靜的實幹與對檔案文明的絕對忠誠，將文明帶入第五維新紀元。',
      anchors: '17 (3 通明)', anchorsSub: '四維總部 + 香港部 3D-01 點火', staff: '重建值守班', staffSub: '研發・測試・值守三組滿載',
      proto: '雙向郵路重啟', protoSub: 'DEV-03 × EM-05 規模部署', decay: '止跌回升', decaySub: '地球唯一支點確立', isHK: true
    }
  ];
  const EPOCHS_SC = I18N.convertDeep(EPOCHS_TC);
  let curEpoch = 0;
  let autoPlayTimer = null;

  function getEpochs() {
    if (currentLang === 'en') return I18N.EPOCHS_EN;
    return currentLang === 'zh-Hans' ? EPOCHS_SC : EPOCHS_TC;
  }

  function renderEpoch(idx) {
    curEpoch = idx;
    const ep = getEpochs()[idx];
    if (!ep) return;
    exodusStage?.setEpoch(idx);
    $$('.epoch-tab').forEach((t, i) => {
      t.classList.toggle('active', i === idx);
      t.classList.toggle('hk-epoch', i === idx && ep.isHK);
    });
    const panel = $('#epoch-stage-panel');
    if (panel) panel.classList.toggle('hk-mode', ep.isHK);
    $('#ep-code').textContent = ep.code;
    $('#ep-title').textContent = ep.title;
    $('#ep-lead').textContent = ep.lead;
    $('#ep-prose').textContent = ep.prose;
    $('#ep-mem-title').textContent = ep.memTitle;
    $('#ep-mem-text').textContent = ep.memText;
    $('#attr-anchors').textContent = ep.anchors;
    $('#attr-anchors-sub').textContent = ep.anchorsSub;
    $('#attr-staff').textContent = ep.staff;
    $('#attr-staff-sub').textContent = ep.staffSub;
    $('#attr-proto').textContent = ep.proto;
    $('#attr-proto-sub').textContent = ep.protoSub;
    $('#attr-decay').textContent = ep.decay;
    $('#attr-decay-sub').textContent = ep.decaySub;
    $$('.attr-metric').forEach(m => m.classList.toggle('hk-lit', ep.isHK));
  }

  $$('.epoch-tab').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      stopAutoPlay();
      playSfx(sfxShutter);
      renderEpoch(i);
    });
  });

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
      const b = $('#exodus-autoplay-btn');
      if (b) b.textContent = I18N.getLangPack(currentLang).eAutoStart;
    }
  }
  $('#exodus-autoplay-btn')?.addEventListener('click', (e) => {
    playSfx(sfxClick);
    if (autoPlayTimer) {
      stopAutoPlay();
    } else {
      e.currentTarget.textContent = I18N.getLangPack(currentLang).eAutoStop;
      autoPlayTimer = setInterval(() => {
        playSfx(sfxShutter);
        renderEpoch((curEpoch + 1) % 6);
      }, 4200);
    }
  });

  // --------------------------------------------------------------------------
  // 10. CHANNEL 07: INTERACTIVE 17 PLANETARY 3D BRANCHES DIRECTORY
  // --------------------------------------------------------------------------
  let activeBranchFilter = 'all';

  function renderBranches() {
    const T = I18N.getLangPack(currentLang);
    const filterHost = $('#branch-filters');
    const gridHost = $('#branches-grid');
    if (!filterHost || !gridHost) return;

    filterHost.innerHTML = T.brFilters.map(([key, label]) =>
      `<button type="button" class="br-filter-btn ${activeBranchFilter === key ? 'active' : ''}" data-bfilter="${key}">${label}</button>`
    ).join('');

    $$('.br-filter-btn', filterHost).forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx(sfxClick);
        activeBranchFilter = btn.dataset.bfilter;
        renderBranches();
      });
    });

    const list = I18N.getBranches(currentLang).filter(b => activeBranchFilter === 'all' || b.status === activeBranchFilter);
    gridHost.innerHTML = list.map(b => `
      <article class="branch-card st-${b.status} ${b.isHK ? 'is-hk' : ''}">
        <div>
          <div class="branch-card-top">
            <span class="branch-code">${b.code}${b.isHK ? ' · EARTH SOLE' : ''}</span>
            <span class="branch-status-pill">${b.statusLbl}</span>
          </div>
          <h4>${b.planet}</h4>
          <div class="branch-sector">${b.sector}</div>
          <p style="margin-top:8px;">${b.note}</p>
        </div>
        <div class="branch-ping">
          <span>LINK TELEMETRY</span>
          <strong style="color:${b.isHK ? 'var(--green)' : 'var(--bone)'};">${b.ping}</strong>
        </div>
      </article>
    `).join('');
  }

  // --------------------------------------------------------------------------
  // 11. MASTER TRILINGUAL APPLY ENGINE (zh-Hant / zh-Hans / en)
  // --------------------------------------------------------------------------
  function applyLanguage(lang) {
    if (!['zh-Hant', 'zh-Hans', 'en'].includes(lang)) lang = 'zh-Hant';
    currentLang = lang;
    localStorage.setItem('dev03_lang', lang);

    document.documentElement.lang = lang === 'zh-Hant' ? 'zh-Hant-HK' : (lang === 'zh-Hans' ? 'zh-Hans-CN' : 'en');
    const T = I18N.getLangPack(lang);
    document.title = T.pageTitle;

    // Highlight active language buttons in both Top HUD & Boot Gate
    $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

    // Simple text & HTML bindings
    $$('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (T[k] !== undefined) el.textContent = T[k];
    });
    $$('[data-i18n-html]').forEach(el => {
      const k = el.dataset.i18nHtml;
      if (T[k] !== undefined) el.innerHTML = T[k];
    });

    // Special localized emblem caption
    const embCaption = $('[data-i18n="hqEmblemTitle"]');
    if (embCaption) {
      embCaption.textContent = lang === 'en'
        ? 'DEV-03 Official Standard Logo · HK Channel Avatar'
        : (lang === 'zh-Hans' ? '开发部官方标准标志 · 香港部官号头像' : '開發部官方標準標誌 · 香港部官號頭像');
    }

    // Boot log latest line
    if (bootLog && bootStep > 0) {
      bootLog.textContent = T.bootLines[Math.min(bootStep - 1, T.bootLines.length - 1)];
    }

    // Top HUD Nav + Dock tooltips
    $$('.nav-ch').forEach((b, i) => {
      const lbl = b.querySelector('.nav-lbl');
      if (lbl && T.nav[i]) lbl.textContent = T.nav[i];
    });
    $$('.dock-pip').forEach((d, i) => {
      if (T.nav[i]) d.title = `0${i + 1} ${T.nav[i]}`;
    });

    // Artistic Giant Mastheads & Colophon Footers across all 7 panels
    $$('.art-masthead').forEach((mh, i) => {
      const m = T.mastheads[i];
      if (!m) return;
      mh.querySelector('.am-code').textContent = m.code;
      mh.querySelector('.am-word').textContent = m.word;
      mh.querySelector('.art-giant-stroke').textContent = m.stroke;
    });
    $$('.art-colophon').forEach(ft => {
      ft.querySelector('.af-title').textContent = T.footerTitle;
      ft.querySelector('.af-sub').textContent = T.footerSub;
      ft.querySelector('.af-line1').innerHTML = T.footerLine1;
      ft.querySelector('.af-line2').textContent = T.footerLine2;
      const fcl = ft.querySelector('.af-contact-lbl');
      if (fcl && T.contactUsLbl) fcl.textContent = T.contactUsLbl;
    });

    // CH 01 Hero modes, telemetry cells, portals
    $$('.mode-btn').forEach((b, i) => { if (T.hModes[i]) b.textContent = T.hModes[i]; });
    const teleGrid = $('#hero-tele-grid');
    if (teleGrid) {
      const clsMap = ['c-red', 'c-green', '', 'c-green', 'c-yellow', ''];
      teleGrid.innerHTML = T.hTele.map(([sm, st], i) =>
        `<div class="tele-cell"><small>${sm}</small><strong class="${clsMap[i]}">${st}</strong></div>`
      ).join('');
    }
    $$('#hero-portal-strip .portal-chip').forEach((chip, i) => {
      if (!T.portals[i]) return;
      chip.querySelector('small').textContent = T.portals[i][0];
      chip.querySelector('strong').textContent = T.portals[i][1];
    });

    // CH 02 Doctrine Posters, RETURN pillars, Sandbox tabs/buttons, Handover cards
    $$('.doctrine-poster').forEach((card, i) => {
      const dp = T.dPosters[i];
      if (!dp) return;
      card.querySelector('.poster-code').textContent = dp.code;
      card.querySelector('.poster-doctrine-title').textContent = dp.title;
      card.querySelector('.poster-creed').textContent = dp.creed;
      card.querySelector('.poster-desc').innerHTML = dp.desc;
      card.querySelector('.poster-foot-cta').textContent = dp.foot;
    });
    $$('#return-pillars .return-pillar').forEach((el, i) => {
      if (!T.retPillars[i]) return;
      el.querySelector('strong').textContent = T.retPillars[i][0];
      el.querySelector('span').textContent = T.retPillars[i][1];
    });
    $$('#sandbox-tabs .sb-tab').forEach((t, i) => { if (T.sbTabs[i]) t.textContent = T.sbTabs[i]; });
    const gBtns = $$('#sb-group .g-color-btn');
    gBtns.forEach((b, i) => { if (T.sbGroupBtns[i]) b.textContent = T.sbGroupBtns[i]; });
    const gReset = $('#group-reset-btn');
    if (gReset) gReset.textContent = T.sbGroupBtns[4];
    renderGroupDemo();
    if ($('#review-readout') && !rev3D) $('#review-readout').innerHTML = T.sbRevInit;
    if ($('#trade-readout') && clashRound === 0) $('#trade-readout').innerHTML = T.sbTradeInit;
    $$('#handover-grid .dept-card').forEach((card, i) => {
      if (!T.handover[i]) return;
      card.querySelector('.dept-code').textContent = T.handover[i][0];
      card.querySelector('h3').textContent = T.handover[i][1];
      card.querySelector('p').textContent = T.handover[i][2];
    });

    // CH 03 Products subtabs, spec table, simulator scenarios, vault slots
    $$('#products-subtabs .subtab-btn').forEach((b, i) => { if (T.pTabs[i]) b.textContent = T.pTabs[i]; });
    const specTbl = $('#product-spec-table');
    if (specTbl) {
      specTbl.innerHTML = T.pSpecs.map(([dt, dd]) =>
        `<div class="spec-row"><dt>${dt}</dt><dd>${dd}</dd></div>`
      ).join('');
    }
    $$('#sim-scenarios .scen-btn').forEach((b, i) => { if (T.simScens[i]) b.textContent = T.simScens[i]; });
    em05Sim?.setLang(lang);
    $$('#rd-slots-grid .rd-slot').forEach((slot, i) => {
      if (!T.vaultSlots[i]) return;
      slot.querySelector('h5').textContent = T.vaultSlots[i][0];
      slot.querySelector('p').textContent = T.vaultSlots[i][1];
    });

    // CH 04 Chronocell index & active paper
    $$('#chrono-index .chrono-tab').forEach((tab, i) => {
      if (!T.cIndex[i]) return;
      tab.querySelector('small').textContent = T.cIndex[i][0];
      tab.querySelector('strong').textContent = T.cIndex[i][1];
    });
    renderPaper(curPaper);

    // CH 05 Exodus metrics, tabs, active epoch
    $$('#attrition-strip .attr-lbl').forEach((el, i) => { if (T.eMetrics[i]) el.textContent = T.eMetrics[i]; });
    $$('#epoch-scrubber .epoch-tab strong').forEach((el, i) => { if (T.eTabNames[i]) el.textContent = T.eTabNames[i]; });
    const apBtn = $('#exodus-autoplay-btn');
    if (apBtn) apBtn.textContent = autoPlayTimer ? T.eAutoStop : T.eAutoStart;
    renderEpoch(curEpoch);

    // CH 06 Dispatch cards & deployment steps
    $$('#news-grid .news-card').forEach((card, i) => {
      const nc = T.nCards[i];
      if (!nc) return;
      const spans = card.querySelectorAll('.news-meta span');
      spans[0].textContent = nc[0];
      spans[1].textContent = nc[1];
      card.querySelector('h3').textContent = nc[2];
      card.querySelector('p').textContent = nc[3];
      card.querySelector('.news-sign').textContent = nc[4];
    });
    $$('#deploy-pipeline .deploy-step').forEach((st, i) => {
      const ds = T.nSteps[i];
      if (!ds) return;
      const spans = st.querySelectorAll('.step-head span');
      spans[0].textContent = ds[0];
      spans[1].textContent = ds[1];
      st.querySelector('h4').textContent = ds[2];
      st.querySelector('p').textContent = ds[3];
    });

    // CH 07 4D HQ + 17 Planetary 3D Branches + Recruitment + Errata Form
    $$('#hq-subtabs .subtab-btn').forEach((b, i) => { if (T.hqTabs[i]) b.textContent = T.hqTabs[i]; });
    $$('#hq-teams-grid .team-card').forEach((tc, i) => {
      if (!T.hqTeams[i]) return;
      tc.querySelector('small').textContent = T.hqTeams[i][0];
      tc.querySelector('h4').textContent = T.hqTeams[i][1];
      tc.querySelector('p').textContent = T.hqTeams[i][2];
    });
    $$('#emblem-strip-5 .emblem-mini').forEach((em, i) => {
      if (!T.emblems[i]) return;
      em.querySelector('strong').textContent = T.emblems[i][0];
      em.querySelector('small').textContent = T.emblems[i][1];
    });
    renderBranches();

    const recList = $('#rec-roles-list');
    if (recList) {
      recList.innerHTML = T.recRoles.map(([title, desc, tag, isOpen]) => `
        <div class="role-row">
          <div><strong>${title}</strong><span>${desc}</span></div>
          <span class="role-tag ${isOpen ? 'open' : ''}">${tag}</span>
        </div>
      `).join('');
    }
    const fbSel = $('#fb-category');
    if (fbSel) {
      fbSel.innerHTML = T.fbCats.map(c => `<option value="${c}">${c}</option>`).join('');
    }
    const fbNode = $('#fb-node');
    if (fbNode) fbNode.placeholder = T.fbNodePh;
    const fbNote = $('#fb-note');
    if (fbNote) fbNote.placeholder = T.fbNotePh;

    updateAudioUI();
    syncAuthText();
    if (activeVisitorMode === 'sf') {
      renderSFView();
    }
  }

  $$('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx(sfxClick);
      applyLanguage(btn.dataset.lang);
    });
  });

  // Initialize language cleanly on boot
  applyLanguage(currentLang);

  // --------------------------------------------------------------------------
  // 12. SLEEK CAD RETICLE CURSOR (COORDINATES DISPLAYED IN BOTTOM DOCK!)
  // --------------------------------------------------------------------------
  const cursor = $('#cad-cursor');
  const dockCoord = $('#dock-coord');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    document.body.classList.add('has-cad-cursor');
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add('active');
      if (dockCoord) {
        dockCoord.textContent = `X:${String(Math.round(tx)).padStart(4, '0')} Y:${String(Math.round(ty)).padStart(4, '0')} // 4D-HQ`;
      }
    }, { passive: true });
    window.addEventListener('mousedown', () => cursor.classList.add('pulse'));
    window.addEventListener('mouseup', () => cursor.classList.remove('pulse'));

    document.addEventListener('mouseover', (e) => {
      const hit = e.target.closest('a, button, .doctrine-poster, .chrono-tab, .portal-chip, .news-card, .rd-slot, .branch-card');
      cursor.classList.toggle('hover', !!hit);
    });

    let prevCursorTs = 0;
    const animCursor = (ts, dt) => {
      if (document.hidden) return;
      const f = (dt != null) ? Math.min(dt / (1000 / 60), 3) : 1;
      cx += (tx - cx) * (1 - Math.pow(0.74, f));
      cy += (ty - cy) * (1 - Math.pow(0.74, f));
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    };
    if (window.DevPerf) {
      window.DevPerf.add(animCursor);
    } else {
      const legacy = (ts) => {
        animCursor(ts, prevCursorTs ? ts - prevCursorTs : 1000 / 60);
        prevCursorTs = ts;
        requestAnimationFrame(legacy);
      };
      requestAnimationFrame(legacy);
    }
  }

  // --------------------------------------------------------------------------
  // 13. LOCAL TECHNICAL ERRATA EXPORTER (TRILINGUAL)
  // --------------------------------------------------------------------------
  $('#feedback-export-btn')?.addEventListener('click', () => {
    const T = I18N.getLangPack(currentLang);
    const cat = $('#fb-category')?.value || T.fbCats[0];
    const node = $('#fb-node')?.value.trim() || '3D-01 HONG KONG';
    const body = $('#fb-note')?.value.trim();
    const status = $('#feedback-status');
    if (!body) {
      if (status) status.textContent = T.fbWarn;
      return;
    }
    playSfx(sfxClick);
    const now = new Date();
    const content = [
      '====================================================================',
      'ARCHIVE CIVILISATION // DEV-03 (4D HQ × 17 PLANETARY 3D BRANCHES)',
      'SOLE EARTH BRANCH: HONG KONG (3D-01) — LOCAL TECHNICAL DOSSIER',
      'DOCTRINE: RED(GROUP) ⊗ GREEN(REVIEW) ⊗ YELLOW(TRADE) → BLACK(RETURN)',
      '====================================================================',
      `UTC TIMESTAMP : ${now.toISOString()}`,
      `LANGUAGE      : ${currentLang}`,
      `CATEGORY      : ${cat}`,
      `BRANCH / NODE : ${node}`,
      '--------------------------------------------------------------------',
      body,
      '--------------------------------------------------------------------',
      T.vaultQuote,
      '===================================================================='
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DEV03-HK-3D01-ERRATA-${now.toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    if (status) status.textContent = T.fbOk;
  });
})();
