/* ==========================================================================
   canvas-stage.js — Three 60fps ARC Raiders × Rhine Lab Interactive Engines
   1. HeroStage: Sweeping Tri-Color Orbital Ribbons + 4D Hyper-Anchor +
                 Web Audio FFT Dial + Interactive Click Radar Pings
   2. ChronocellStage: Dynamic Scientific Topology Visualizer for Papers 01-07
   3. ExodusStage: 6-Epoch Great Dusk Star-Network + Blood Eclipse + HK Beacon
   ========================================================================== */

window.DevCanvasEngines = (() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TRI = { red: '#e52822', yellow: '#f5b800', green: '#12a85f', bone: '#f2ede2' };
  const DP = window.DevPerf;
  const onResize = (fn) => window.addEventListener('resize', DP ? DP.debounce(fn, 150) : fn);

  /* ------------------------------------------------------------------------
     ENGINE 1: HERO AEROSPACE STAGE
     ------------------------------------------------------------------------ */
  class HeroStage {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.mode = 0;
      this.mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      this.time = 0;
      this.pulse = 0;
      this.analyser = null;
      this.freqData = null;
      this.pings = [];

      this.verts = [];
      for (let x = -1; x <= 1; x += 2) {
        for (let y = -1; y <= 1; y += 2) {
          for (let z = -1; z <= 1; z += 2) {
            this.verts.push([x, y, z, 1]);
            this.verts.push([x * 0.52, y * 0.52, z * 0.52, -1]);
          }
        }
      }
      this.edges = [];
      for (let i = 0; i < this.verts.length; i++) {
        for (let j = i + 1; j < this.verts.length; j++) {
          const a = this.verts[i], b = this.verts[j];
          if (a[3] === b[3]) {
            let diff = 0;
            if (Math.abs(a[0] - b[0]) > 0.01) diff++;
            if (Math.abs(a[1] - b[1]) > 0.01) diff++;
            if (Math.abs(a[2] - b[2]) > 0.01) diff++;
            if (diff === 1) this.edges.push([i, j, a[3] > 0 ? 0 : 1]);
          } else if (i % 2 === 0 && j === i + 1) {
            this.edges.push([i, j, 2]);
          }
        }
      }

      this.resize();
      onResize(() => this.resize());
      window.addEventListener('mousemove', (e) => {
        this.mouse.tx = e.clientX / Math.max(1, window.innerWidth);
        this.mouse.ty = e.clientY / Math.max(1, window.innerHeight);
      }, { passive: true });
      canvas.parentElement?.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        this.pings.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 8, life: 1 });
      });

      DP.add((ts, dt) => this.loop(ts, dt));
    }

    setAudioAnalyser(analyser) {
      this.analyser = analyser;
      this.freqData = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
    }

    setMode(m) {
      this.mode = m;
      this.pulse = 1.0;
      const cx = this.w * (this.w > 1000 ? 0.68 : 0.5);
      this.pings.push({ x: cx, y: this.h * 0.48, r: 24, life: 1.0 });
    }

    resize() {
      const dpr = DP.dpr();
      const rect = this.canvas.getBoundingClientRect();
      this.w = Math.max(320, rect.width || window.innerWidth);
      this.h = Math.max(460, rect.height || window.innerHeight);
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    loop(ts, dt) {
      if (!DP.visible(this.canvas)) return;
      const f = DP.step(dt);
      if (!reducedMotion) this.time += 0.015 * f;
      this.pulse *= Math.pow(0.91, f);
      this.mouse.x += (this.mouse.tx - this.mouse.x) * (1 - Math.pow(0.94, f));
      this.mouse.y += (this.mouse.ty - this.mouse.y) * (1 - Math.pow(0.94, f));
      this.pings = this.pings.filter(pg => { pg.r += 4.2 * f; pg.life -= 0.022 * f; return pg.life > 0; });

      let audioEnergy = 0;
      if (this.analyser && this.freqData) {
        this.analyser.getByteFrequencyData(this.freqData);
        let sum = 0;
        for (let i = 1; i < 28; i++) sum += this.freqData[i];
        audioEnergy = sum / (27 * 255);
      }
      this.draw(audioEnergy);
    }

    draw(audioEnergy) {
      const { ctx, w, h, time, mode } = this;
      ctx.clearRect(0, 0, w, h);

      const cx = w * (w > 1000 ? 0.68 : 0.5) + (this.mouse.x - 0.5) * -32;
      const cy = h * 0.48 + (this.mouse.y - 0.5) * -22;
      const baseR = Math.min(w, h) * 0.34;

      // Drafting grid
      ctx.save();
      ctx.strokeStyle = 'rgba(242, 237, 226, 0.05)';
      ctx.lineWidth = 1;
      const step = 76;
      const ox = ((this.mouse.x - 0.5) * -14) % step;
      const oy = ((this.mouse.y - 0.5) * -14) % step;
      ctx.beginPath();
      for (let x = ox; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = oy; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();
      ctx.restore();

      // Sweeping ARC Raiders Parallel Tri-Color Orbital Ribbons
      ctx.save();
      const ribbons = [
        { col: TRI.red,    off: -22, emphasis: mode === 0 || mode === 1 },
        { col: TRI.yellow, off:   0, emphasis: mode === 0 || mode === 3 },
        { col: TRI.green,  off:  22, emphasis: mode === 0 || mode === 2 },
      ];
      const sway = Math.sin(time * 0.65) * 28 + (this.mouse.y - 0.5) * 44;
      ribbons.forEach((rb) => {
        ctx.strokeStyle = rb.col;
        ctx.globalAlpha = rb.emphasis ? 0.86 : 0.18;
        ctx.lineWidth = rb.emphasis ? 10 : 4.5;
        ctx.beginPath();
        ctx.moveTo(-60, h * 0.84 + rb.off + sway * 0.4);
        ctx.bezierCurveTo(
          w * 0.28, h * 0.72 + rb.off - sway,
          cx - baseR * 0.4, cy + baseR * 0.55 + rb.off,
          w + 60, h * 0.14 + rb.off - sway * 0.5
        );
        ctx.stroke();
      });
      ctx.restore();

      // Concentric Radar Rings + Audio-Reactive Tri-Color Spectrum Dial
      ctx.save();
      const focusCol = mode === 1 ? TRI.red : (mode === 2 ? TRI.green : (mode === 3 ? TRI.yellow : TRI.bone));
      [baseR * 0.58, baseR * 0.88, baseR * 1.18].forEach((rr, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = idx === 1 ? focusCol : 'rgba(242, 237, 226, 0.18)';
        ctx.globalAlpha = idx === 1 ? 0.65 : 0.45;
        ctx.lineWidth = idx === 1 ? 1.6 : 1;
        if (idx === 2) ctx.setLineDash([7, 11]); else ctx.setLineDash([]);
        const startA = time * (idx % 2 ? -0.24 : 0.18);
        ctx.arc(cx, cy, rr + this.pulse * 22 + audioEnergy * 18, startA, startA + Math.PI * 1.68);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      const specCount = 60, specR = baseR * 0.94;
      const triArr = [TRI.red, TRI.yellow, TRI.green];
      for (let i = 0; i < specCount; i++) {
        const a = (i / specCount) * Math.PI * 2 + time * 0.11;
        const binVal = this.freqData ? (this.freqData[2 + (i % 40)] / 255) : (0.12 + 0.10 * Math.sin(time * 2.4 + i * 0.4));
        const len = 5 + binVal * 34;
        ctx.strokeStyle = mode === 0 ? triArr[Math.floor((i / specCount) * 3) % 3] : focusCol;
        ctx.globalAlpha = 0.36 + binVal * 0.64;
        ctx.lineWidth = i % 5 === 0 ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * specR, cy + Math.sin(a) * specR);
        ctx.lineTo(cx + Math.cos(a) * (specR + len), cy + Math.sin(a) * (specR + len));
        ctx.stroke();
      }
      ctx.restore();

      // Rotating 4D/3D Hyper-Anchor Polyhedron
      ctx.save();
      const speedMul = 1 + this.pulse * 2.2;
      const ax = time * 0.52 * speedMul + (this.mouse.y - 0.5) * 1.05;
      const ay = time * 0.72 * speedMul + (this.mouse.x - 0.5) * 1.2;
      const az = time * 0.24;
      const cax = Math.cos(ax), sax = Math.sin(ax);
      const cay = Math.cos(ay), say = Math.sin(ay);
      const caz = Math.cos(az), saz = Math.sin(az);

      const scale3d = baseR * (0.48 + this.pulse * 0.09 + audioEnergy * 0.08);
      const projected = this.verts.map(([vx, vy, vz, shell]) => {
        const breath = shell < 0 ? 1 + 0.11 * Math.sin(time * 2.0) : 1;
        let x = vx * breath, y = vy * breath, z = vz * breath;
        let x1 = x * cay - z * say, z1 = x * say + z * cay;
        let y2 = y * cax - z1 * sax, z2 = y * sax + z1 * cax;
        let x3 = x1 * caz - y2 * saz, y3 = x1 * saz + y2 * caz;
        const p = 3.8 / (3.8 + z2 + 1.8);
        return { x: cx + x3 * scale3d * p, y: cy + y3 * scale3d * p, shell };
      });

      for (const [i, j, kind] of this.edges) {
        const a = projected[i], b = projected[j];
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = kind === 0 ? TRI.bone : (kind === 1 ? TRI.red : TRI.yellow);
        ctx.globalAlpha = kind === 0 ? 0.74 : (kind === 1 ? 0.86 : 0.68);
        ctx.lineWidth = kind === 0 ? 1.5 : 1.3;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      for (const pt of projected) {
        const r = pt.shell > 0 ? 3.5 : 2.8;
        ctx.fillStyle = pt.shell > 0 ? TRI.bone : TRI.green;
        ctx.fillRect(pt.x - r / 2, pt.y - r / 2, r, r);
      }

      // Click radar shockwaves
      this.pings.forEach(pg => {
        ctx.strokeStyle = focusCol;
        ctx.globalAlpha = pg.life * 0.75;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(pg.x, pg.y, pg.r, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     ENGINE 2: LIVE CHRONOCELL SCIENTIFIC TOPOLOGY VISUALIZER (CHANNEL 04)
     ------------------------------------------------------------------------ */
  class ChronocellStage {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.LW = 900;
      this.LH = 220;
      this.w = this.LW;
      this.h = this.LH;
      this.paperIdx = 0; // 0..6
      this.time = 0;
      this.resize();
      onResize(() => this.resize());
      DP.add((ts, dt) => this.loop(ts, dt));
    }

    setPaper(idx) { this.paperIdx = idx; }

    resize() {
      const dpr = DP.dpr();
      const rect = this.canvas.parentElement
        ? this.canvas.parentElement.getBoundingClientRect()
        : this.canvas.getBoundingClientRect();
      const cssW = Math.max(320, rect.width || this.LW);
      const scale = cssW / this.LW;
      const cssH = Math.round(this.LH * scale);
      this.w = this.LW;
      this.h = this.LH;
      this.canvas.style.width = '100%';
      this.canvas.style.height = `${cssH}px`;
      this.canvas.width = Math.round(cssW * dpr);
      this.canvas.height = Math.round(cssH * dpr);
      this.ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    }

    loop(ts, dt) {
      if (!DP.visible(this.canvas)) return;
      if (!reducedMotion) this.time += 0.025 * DP.step(dt);
      this.draw();
    }

    draw() {
      const { ctx, w, h, time, paperIdx } = this;
      ctx.clearRect(0, 0, w, h);

      // Subtle CAD grid
      ctx.strokeStyle = 'rgba(242, 237, 226, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < w; x += 32) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0; y < h; y += 32) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();

      const cy = h * 0.52;
      const cx = w * 0.5;

      if (paperIdx === 0) {
        // 01 MMP Attachment: Subject crosses Anchor boundary -> red invariant tag attaches
        const x1 = w * 0.20, x2 = w * 0.50, x3 = w * 0.80;
        ctx.strokeStyle = TRI.yellow; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x2, 26); ctx.lineTo(x2, h - 22); ctx.stroke();
        ctx.setLineDash([]);
        const u = (time * 0.35) % 1;
        const sx = x1 + (x3 - x1) * u;
        const marked = sx > x2;
        ctx.strokeStyle = marked ? TRI.red : TRI.green; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(sx, cy); ctx.stroke();
        ctx.fillStyle = marked ? TRI.red : TRI.bone;
        ctx.beginPath(); ctx.arc(sx, cy, 10, 0, Math.PI * 2); ctx.fill();
        if (marked) {
          ctx.strokeStyle = TRI.red; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(sx, cy, 18 + Math.sin(time * 8) * 3, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = TRI.yellow; ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('UNAUTHORIZED ANCHOR CROSSING', x2, 20);
        ctx.fillStyle = marked ? TRI.red : TRI.green;
        ctx.fillText(marked ? 'MMP LOCKED: M_open ATTACHED (σ INVARIANT)' : 'PRE-CROSSING STATE', cx, h - 14);
      } else if (paperIdx === 1) {
        // 02 Unknowing Execution Proxy Isomorphism
        const lX = w * 0.24, rX = w * 0.76;
        ctx.strokeStyle = TRI.yellow; ctx.lineWidth = 2;
        ctx.strokeRect(lX - 58, cy - 42, 116, 84);
        ctx.strokeStyle = TRI.red; ctx.lineWidth = 2;
        ctx.strokeRect(rX - 58, cy - 42, 116, 84);
        // Sine transfer bridge
        ctx.strokeStyle = TRI.bone; ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const u = i / 40;
          const px = (lX + 58) + ((rX - 58) - (lX + 58)) * u;
          const py = cy + Math.sin(u * 14 - time * 6) * 16;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = TRI.yellow; ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('3D PROXY p̃ (LOCAL)', lX, cy + 4);
        ctx.fillStyle = TRI.red;
        ctx.fillText('MAPPER ATTENUATION', rX, cy + 4);
        ctx.fillStyle = TRI.green;
        ctx.fillText('EM-05 ISOMORPHISM Φ · EXECUTIVE PERSONNEL = 0', cx, h - 16);
      } else if (paperIdx === 2) {
        // 03 Idempotency Gate Split
        const gx = cx;
        ctx.strokeStyle = TRI.green; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(gx, cy - 32); ctx.lineTo(gx + 32, cy); ctx.lineTo(gx, cy + 32); ctx.lineTo(gx - 32, cy); ctx.closePath(); ctx.stroke();
        const u = (time * 0.45) % 1;
        const isDup = Math.floor(time * 0.45) % 2 === 1;
        if (u < 0.5) {
          const px = w * 0.14 + (gx - 32 - w * 0.14) * (u * 2);
          ctx.fillStyle = TRI.bone; ctx.beginPath(); ctx.arc(px, cy, 5, 0, Math.PI * 2); ctx.fill();
        } else {
          const v = (u - 0.5) * 2;
          const tx = isDup ? w * 0.84 : w * 0.84;
          const ty = isDup ? cy + 52 : cy - 52;
          const px = gx + 32 + (tx - (gx + 32)) * v;
          const py = cy + (ty - cy) * v;
          ctx.strokeStyle = isDup ? TRI.yellow : TRI.green; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(gx + 32, cy); ctx.lineTo(px, py); ctx.stroke();
          ctx.fillStyle = isDup ? TRI.yellow : TRI.green;
          ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = TRI.green; ctx.fillText('UNIQUE ε → COMMIT Σ₅', w * 0.82, cy - 64);
        ctx.fillStyle = TRI.yellow; ctx.fillText('DUPLICATE / AMBIGUOUS → REV-02 HOLD', w * 0.80, cy + 72);
      } else if (paperIdx === 3) {
        // 04 Sigma_5 Trans-Temporal Convergence
        ctx.strokeStyle = TRI.yellow; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.6;
        ctx.strokeRect(cx - 56, 26, 112, h - 52); ctx.setLineDash([]);
        const ys = [60, 112, 164];
        const pull = 0.5 + 0.5 * Math.sin(time * 2.2);
        ys.forEach((yy, idx) => {
          const xL = w * 0.16 + (cx - 26 - w * 0.16) * pull;
          const xR = w * 0.84 - (w * 0.84 - (cx + 26)) * pull;
          ctx.strokeStyle = idx === 1 ? TRI.red : TRI.green; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(xL, yy); ctx.lineTo(cx, cy); ctx.lineTo(xR, yy); ctx.stroke();
          ctx.fillStyle = idx === 1 ? TRI.red : TRI.bone;
          ctx.beginPath(); ctx.arc(xL, yy, 6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(xR, yy, 6, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = TRI.yellow; ctx.beginPath(); ctx.arc(cx, cy, 10 + pull * 4, 0, Math.PI * 2); ctx.fill();
        ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('TRANS-TEMPORAL CONVERGENCE ON Σ₅', cx, 18);
      } else if (paperIdx === 4) {
        // 05 Blind Continuance Cutoff (Past solid preserved vs Future severed)
        ctx.strokeStyle = TRI.green; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(w * 0.12, cy); ctx.lineTo(cx, cy); ctx.stroke();
        ctx.strokeStyle = 'rgba(245, 184, 0, 0.25)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(w * 0.88, cy); ctx.stroke();
        ctx.setLineDash([]);
        // Vertical Red Shear Plane
        ctx.strokeStyle = TRI.red; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, 32); ctx.lineTo(cx, h - 32); ctx.stroke();
        ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = TRI.green; ctx.fillText('PAST PRESERVED (LETTERS · PHOTOS · MEMORY)', w * 0.29, cy - 22);
        ctx.fillStyle = TRI.red; ctx.fillText('∂Ω_close CUTOFF', cx, 22);
        ctx.fillStyle = TRI.yellow; ctx.fillText('FUTURE EXTENSION = ∅ (NO RETURN)', w * 0.72, cy - 22);
      } else if (paperIdx === 5) {
        // 06 Dual-Ledger Atomic Settlement Balance
        const beamY = cy;
        ctx.strokeStyle = TRI.bone; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(w * 0.22, beamY); ctx.lineTo(w * 0.78, beamY); ctx.stroke();
        const rPulse = 26 + Math.sin(time * 4) * 4;
        ctx.strokeStyle = TRI.green; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(w * 0.22, beamY, rPulse, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = TRI.yellow; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(w * 0.78, beamY, rPulse, 0, Math.PI * 2); ctx.stroke();
        ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = TRI.green; ctx.fillText('ARCHIVE: +1 DEATH', w * 0.22, beamY + 4);
        ctx.fillStyle = TRI.yellow; ctx.fillText('G.O.D.: +1 PRAYER', w * 0.78, beamY + 4);
        ctx.fillStyle = TRI.red; ctx.fillText('⟺ ATOMIC · NON-INVERTIBLE ⟺', cx, beamY - 22);
      } else {
        // 07 Anchor Existence Audit & Great Dusk Multi-Node Synchronization Window
        ctx.strokeStyle = TRI.green; ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let x = 28; x < w - 28; x += 3) {
          const u = (x - 28) / (w - 56);
          const syncBeat = Math.pow(Math.max(0, Math.sin(u * Math.PI * 6 - time * 2.6)), 4);
          const y = cy + 12 - syncBeat * 48 + Math.sin(u * 28 + time * 5) * 3;
          if (x === 28) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        // Divergence ceiling line
        ctx.strokeStyle = TRI.red; ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(28, cy - 52); ctx.lineTo(w - 28, cy - 52); ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillStyle = TRI.red; ctx.fillText('CATACLYSMIC DIVERGENCE LIMIT (EVACUATION THRESHOLD)', 34, cy - 60);
        ctx.fillStyle = TRI.yellow; ctx.fillText('PROTOCOL 07 // MULTI-ANCHOR EXISTENCE AUDIT & GREAT DUSK SYNC', 34, h - 16);
      }
    }
  }

  /* ------------------------------------------------------------------------
     ENGINE 3: 6-EPOCH GREAT DUSK STAR-NETWORK (CHANNEL 05)
     ------------------------------------------------------------------------ */
  class ExodusStage {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.epoch = 0;
      this.time = 0;
      this.shock = 0;
      this.nodes = [];
      this.links = [];
      this.packets = [];

      let seed = 41736;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };
      for (let i = 0; i < 72; i++) {
        this.nodes.push({
          x: 0.06 + rand() * 0.88,
          y: 0.10 + rand() * 0.80,
          order: i / 72,
          r: 1.8 + rand() * 2.5,
          phase: rand() * Math.PI * 2,
          isHK: i === 71,
        });
      }
      this.nodes[71].x = 0.80;
      this.nodes[71].y = 0.62;
      this.nodes[71].r = 6;

      for (let i = 0; i < this.nodes.length; i++) {
        for (let j = i + 1; j < this.nodes.length; j++) {
          if (Math.hypot(this.nodes[i].x - this.nodes[j].x, this.nodes[i].y - this.nodes[j].y) < 0.19) {
            this.links.push([i, j]);
          }
        }
      }
      for (let k = 0; k < 24; k++) {
        this.packets.push({
          linkIdx: Math.floor(rand() * this.links.length),
          u: rand(),
          speed: 0.003 + rand() * 0.004,
          ghost: k % 3 === 0,
        });
      }
      this.resize();
      onResize(() => this.resize());
      DP.add((ts, dt) => this.loop(ts, dt));
    }

    setEpoch(idx) {
      this.epoch = idx;
      this.shock = 1.0;
    }

    resize() {
      const dpr = DP.dpr();
      const rect = this.canvas.getBoundingClientRect();
      this.w = Math.max(320, rect.width || window.innerWidth);
      this.h = Math.max(460, rect.height || 720);
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    loop(ts, dt) {
      if (!DP.visible(this.canvas)) return;
      const f = DP.step(dt);
      if (!reducedMotion) this.time += 0.018 * f;
      this.shock *= Math.pow(0.94, f);
      this.draw();
    }

    draw() {
      const { ctx, w, h, epoch, time } = this;
      ctx.clearRect(0, 0, w, h);
      const litCutoffs = [0.0, 0.42, 0.78, 0.90, 0.96, 0.97];
      const cut = litCutoffs[epoch] ?? 0;

      // Epoch transition shockwave ring
      if (this.shock > 0.04) {
        const scx = epoch === 5 ? this.nodes[71].x * w : w * 0.55;
        const scy = epoch === 5 ? this.nodes[71].y * h : h * 0.46;
        ctx.save();
        ctx.strokeStyle = epoch === 5 ? TRI.green : TRI.red;
        ctx.globalAlpha = this.shock * 0.65;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(scx, scy, (1 - this.shock) * Math.max(w, h) * 0.6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Network links
      for (const [i, j] of this.links) {
        const a = this.nodes[i], b = this.nodes[j];
        const aLit = a.order >= cut || (epoch === 5 && a.isHK);
        const bLit = b.order >= cut || (epoch === 5 && b.isHK);
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
        if (epoch === 5 && (a.isHK || b.isHK)) {
          ctx.strokeStyle = 'rgba(18, 168, 95, 0.75)'; ctx.lineWidth = 1.8;
        } else if (aLit && bLit) {
          ctx.strokeStyle = epoch >= 2 ? 'rgba(229, 40, 34, 0.34)' : 'rgba(242, 237, 226, 0.20)'; ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = 'rgba(242, 237, 226, 0.04)'; ctx.lineWidth = 0.7;
        }
        ctx.stroke();
      }

      // Postal packets
      for (const pk of this.packets) {
        pk.u = (pk.u + pk.speed) % 1;
        const [i, j] = this.links[pk.linkIdx];
        const a = this.nodes[i], b = this.nodes[j];
        const active = (a.order >= cut && b.order >= cut) || (epoch === 4 && pk.ghost) || (epoch === 5 && (a.isHK || b.isHK));
        if (!active) continue;
        const px = (a.x + (b.x - a.x) * pk.u) * w;
        const py = (a.y + (b.y - a.y) * pk.u) * h;
        ctx.fillStyle = epoch === 5 ? TRI.yellow : (epoch === 4 ? TRI.yellow : (epoch >= 2 ? TRI.red : TRI.bone));
        ctx.beginPath(); ctx.arc(px, py, epoch === 5 ? 3 : 2.2, 0, Math.PI * 2); ctx.fill();
      }

      // Anchor nodes
      for (const n of this.nodes) {
        const x = n.x * w, y = n.y * h;
        if (n.isHK && epoch === 5) {
          const pr = 14 + Math.sin(time * 4) * 5;
          ctx.strokeStyle = TRI.green; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x, y, pr, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = TRI.yellow; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(x, y, pr + 11, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = TRI.bone;
          ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
          continue;
        }
        const lit = n.order >= cut;
        ctx.fillStyle = lit ? (epoch >= 2 ? TRI.red : TRI.bone) : 'rgba(242, 237, 226, 0.14)';
        ctx.beginPath(); ctx.arc(x, y, lit ? n.r : n.r * 0.65, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  return { HeroStage, ChronocellStage, ExodusStage };
})();
