/* ==========================================================================
   perf.js — Central animation governor for DEV-03 Archive (optimized copy)
   --------------------------------------------------------------------------
   Goal: keep every visual and interaction identical, but stop wasting work.

   The original build starts four independent requestAnimationFrame loops at
   page load (Hero / Chronocell / Exodus / EM-05) plus a custom-cursor loop.
   Channel panels are hidden with visibility:hidden (not display:none), so the
   off-screen canvases kept drawing at full speed forever. On high-DPI screens
   each canvas was also allocated at devicePixelRatio up to 2 (4x pixels).

   This module provides:
     * one shared rAF driver for all engines (DevPerf.add)
     * skip drawing when the tab is hidden (document.hidden)
     * skip drawing when the canvas' panel/subpane is not visible
       -> these two gates remove the real waste; the one visible canvas runs at
          the native refresh rate, no artificial FPS cap
     * real-time delta (dt) so animation SPEED is frame-rate independent
     * DPR clamp (DevPerf.dpr) and resize debounce (DevPerf.debounce)
   ========================================================================== */
(function () {
  'use strict';

  const DEFAULT_DT = 1000 / 60;

  // Shared driver state -----------------------------------------------------
  const jobs = [];
  let running = false;
  let lastTs = 0;

  function loop(ts) {
    if (!running) return;
    // Clamp long gaps (tab restore / heavy GC) so a single frame cannot jump
    // the animation far forward.
    const dt = lastTs ? Math.min(ts - lastTs, 120) : DEFAULT_DT;
    lastTs = ts;
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i];
      if (job.fn) job.fn(ts, dt);
    }
    requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true;
    lastTs = 0;
    requestAnimationFrame(loop);
  }

  // Register an engine callback. cb(ts, dt) runs once per native rAF tick;
  // dt (ms) is the real elapsed time. Engines use DevPerf.step(dt) to keep
  // animation speed identical to the original 60fps-based fixed increments.
  function add(cb) {
    jobs.push({ fn: cb });
    start();
    return function remove() {
      const i = jobs.findIndex(j => j.fn === cb);
      if (i >= 0) jobs.splice(i, 1);
    };
  }

  // Visibility gate: true only when the document is visible AND the element's
  // nearest .view-panel / .subpane / .sb-pane ancestor is active.
  function visible(el) {
    if (!el) return true;
    if (document.hidden) return false;
    let node = el;
    while (node && node !== document.documentElement) {
      if (node.nodeType === 1) {
        // v2: the Special Visitor mode hides the whole standard stage with the
        // `hidden` attribute (#stage-viewport[hidden]). Any canvas inside a
        // hidden ancestor is not painted, so skip it as well.
        if (node.hidden) return false;
        if (node.classList) {
          if (node.classList.contains('view-panel') && !node.classList.contains('active')) return false;
          if ((node.classList.contains('subpane') || node.classList.contains('sb-pane')) && !node.classList.contains('active')) return false;
        }
      }
      node = node.parentElement;
    }
    return true;
  }

  // Returns a multiplier (relative to a 60fps frame) so that animations
  // advanced by a fixed per-frame amount keep the same real-world speed.
  // At native 60fps this is ~1, i.e. identical to the original build;
  // on a 120Hz display it is ~0.5 per frame, so speed is still unchanged.
  function step(dt) {
    return Math.min(dt / (1000 / 60), 3);
  }

  // Clamp device pixel ratio. Retina canvases at DPR 2 cost 4x fill-rate;
  // 1.5 is visually near-identical for these line-art scenes and ~44% cheaper.
  function dpr(cap) {
    return Math.min(window.devicePixelRatio || 1, cap || 1.5);
  }

  function debounce(fn, wait) {
    let t = null;
    return function () {
      const ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(ctx, args), wait || 120);
    };
  }

  window.DevPerf = {
    add: add,
    visible: visible,
    step: step,
    dpr: dpr,
    debounce: debounce,
    targetFps: 0 // 0 = native refresh rate, no artificial cap
  };
})();
