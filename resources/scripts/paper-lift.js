/* TiltedCard「纸页微掀」原生移植（替代 SpotlightCard 的跟随光斑）
   参考 React Bits TiltedCard 的指针倾斜 + 位移投影，去掉 glare 高光：
   指针在卡片上移动时，卡片像被指尖轻轻按住的一页纸，朝指针方向微微掀起
   （rotateX / rotateY 约 ±1.8°，抬起 3px），底下透出一张略亮的纸签并落一层
   柔和纸影；离开后平滑落回。只在精确指针设备启用，触屏不参与；不拦截点击。 */
(() => {
  'use strict';

  const fineQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!fineQuery.matches || reduceQuery.matches) return;

  const MAX_RX = 1.8;   // deg
  const MAX_RY = 2.0;   // deg
  const LIFT = 1;       // 在悬停基础 -2px 之上再抬起 1px，合计约 3px
  const EASE_MS = 95;   // 跟随时间常数

  const states = new Map(); // card -> { el, rx, ry, lift, sx, sy, targets, rect }
  let active = null;
  let raf = 0;
  let last = 0;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const attach = (card) => {
    let state = states.get(card);
    if (!state) {
      state = {
        el: card,
        rx: 0, ry: 0, lift: 0, sx: 0, sy: 0,
        tRx: 0, tRy: 0, tLift: 0, tSx: 0, tSy: 0,
      };
      states.set(card, state);
    }
    if (!card.classList.contains('is-lifted')) card.classList.add('is-lifted');
    state.rect = card.getBoundingClientRect();
    return state;
  };

  const setTarget = (state, clientX, clientY, hovering) => {
    if (!hovering) {
      state.tRx = 0; state.tRy = 0; state.tLift = 0; state.tSx = 0; state.tSy = 0;
      return;
    }
    const r = state.rect;
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    const nx = clamp(((clientX - r.left) / w) * 2 - 1, -1, 1);
    const ny = clamp(((clientY - r.top) / h) * 2 - 1, -1, 1);
    state.tRx = -ny * MAX_RX;
    state.tRy = nx * MAX_RY;
    state.tLift = LIFT;
    state.tSx = -nx * 4.5;
    state.tSy = 1.5 + ny * 2.5;
  };

  const frame = (now) => {
    raf = 0;
    if (reduceQuery.matches || !states.size) { releaseAll(true); return; }
    const dt = last ? clamp(now - last, 1, 50) : 16.7;
    last = now;
    const k = 1 - Math.exp(-dt / EASE_MS);
    let moving = false;

    states.forEach((s, card) => {
      s.rx += (s.tRx - s.rx) * k;
      s.ry += (s.tRy - s.ry) * k;
      s.lift += (s.tLift - s.lift) * k;
      s.sx += (s.tSx - s.sx) * k;
      s.sy += (s.tSy - s.sy) * k;

      const settled =
        Math.abs(s.tRx - s.rx) < 0.01 &&
        Math.abs(s.tRy - s.ry) < 0.01 &&
        Math.abs(s.tLift - s.lift) < 0.03 &&
        Math.abs(s.tSx - s.sx) < 0.03 &&
        Math.abs(s.tSy - s.sy) < 0.03;

      if (settled) {
        s.rx = s.tRx; s.ry = s.tRy; s.lift = s.tLift; s.sx = s.tSx; s.sy = s.tSy;
        if (s.tLift === 0 && s.lift === 0) {
          card.classList.remove('is-lifted');
          card.style.removeProperty('--pl-rx');
          card.style.removeProperty('--pl-ry');
          card.style.removeProperty('--pl-lift');
          card.style.removeProperty('--pl-sx');
          card.style.removeProperty('--pl-sy');
          states.delete(card);
          return;
        }
      }

      card.style.setProperty('--pl-rx', s.rx.toFixed(2) + 'deg');
      card.style.setProperty('--pl-ry', s.ry.toFixed(2) + 'deg');
      card.style.setProperty('--pl-lift', s.lift.toFixed(2));
      card.style.setProperty('--pl-sx', s.sx.toFixed(2));
      card.style.setProperty('--pl-sy', s.sy.toFixed(2));
      moving = true;
    });

    if (moving) raf = window.requestAnimationFrame(frame);
    else last = 0;
  };

  const wake = () => {
    if (!raf) {
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
  };

  const releaseAll = (snap) => {
    active = null;
    if (snap || reduceQuery.matches) {
      states.forEach((s, card) => {
        card.classList.remove('is-lifted');
        card.style.removeProperty('--pl-rx');
        card.style.removeProperty('--pl-ry');
        card.style.removeProperty('--pl-lift');
        card.style.removeProperty('--pl-sx');
        card.style.removeProperty('--pl-sy');
      });
      states.clear();
      return;
    }
    states.forEach((s) => setTarget(s, 0, 0, false));
    wake();
  };

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    if (reduceQuery.matches) { releaseAll(); return; }
    const target = event.target;
    const card = target && target.closest ? target.closest('.entry-card') : null;
    if (card !== active) {
      if (active && states.has(active)) setTarget(states.get(active), 0, 0, false);
      active = card;
      if (card) {
        const state = attach(card);
        setTarget(state, event.clientX, event.clientY, true);
      }
    } else if (card && states.has(card)) {
      setTarget(states.get(card), event.clientX, event.clientY, true);
    }
    if (states.size) wake();
  }, { passive: true });

  document.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget) releaseAll(true);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) releaseAll(true);
  });
  window.addEventListener('blur', () => releaseAll(true));
  if (typeof reduceQuery.addEventListener === 'function') {
    reduceQuery.addEventListener('change', (event) => {
      if (event.matches) releaseAll(true);
      else last = 0;
    });
  }
})();
