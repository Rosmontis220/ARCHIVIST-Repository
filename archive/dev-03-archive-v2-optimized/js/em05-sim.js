/* ==========================================================================
   em05-sim.js — Mathematically Collision-Proof 60fps EM-05 × Chronocell Lab
   Fixed Logical Space 1120 × 440 uniformly scaled to ANY viewport width!
   Guaranteed >= 72px empty margin between every lane even on 700px side-panes:
     Lane 1 (x =   88): Side A 3D Human Proxy Input
     Lane 2 (x =  268): Idempotency / Review Gate (+ REV-02 Hold Node below)
     Lane 3 (x =  485): 5D Transverse Plane Sigma_5 + Rotating EM-05 Iris
     Lane 4 (x =  678): Chronocell Chain C0..C3 (pills end <= 846)
     Lane 5 (x = 1010): Dual-Ledger Atomic Terminals (left edge = 926)
   Full Trilingual Localization: zh-Hant | zh-Hans | en
   ========================================================================== */

window.EM05Simulator = class EM05Simulator {
  constructor(canvas, logEl, archiveEl, godEl, onClickSfx, onShutterSfx) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.logEl = logEl;
    this.archiveEl = archiveEl;
    this.godEl = godEl;
    this.onClickSfx = onClickSfx || (() => {});
    this.onShutterSfx = onShutterSfx || (() => {});

    // Fixed logical geometry (scaled uniformly to canvas CSS width)
    this.LW = 1120;
    this.LH = 440;

    this.lang = 'zh-Hant';
    this.scenario = 'valid';
    this.phase = 0;
    this.running = false;
    this.time = 0;
    this.archiveDeaths = 0;
    this.godPrayers = 0;
    this.loggedStage = -1;
    this.sparks = [];
    this.waves = [];
    this.lastPulseCount = 0;

    this.COPY = {
      'zh-Hant': {
        readyHint: '// 點擊左側「執行人類輸入」啟動實時五維傳導推演。',
        dispatching: '>> INPUT CAPTURED :: DISPATCHING EM-05 CONDUCTION KERNEL...',
        stages: ['01 捕獲輸入', '02 冪等複核', '03 Σ₅ 抬升歸併', '04 盲續切斷', '05 雙邊原子結算'],
        sigmaLocked: 'Σ₅ LOCKED · 未達閾值',
        sigmaPlane: '5D PLANE Σ₅',
        sideASub: '代理輸入 p̃',
        gateSub: '冪等 / 複核閘門',
        revLocked: 'REV-02 人工隔離待核 [LOCKED]',
        revIdle: 'REV-02 複核隔離室',
        emActive: 'CONDUIT ACTIVE · 全時態歸併',
        emIdle: 'EM-05 精神傳導介質',
        c0: 'ARC-07 見證',
        c1: 'ARC-14 交接',
        c2: '越界懸掛 M_open',
        c3Cut: '盲續歸零 (∅)',
        c3Scar: '盲續未閉合 (OPEN)',
        c3Idle: '盲續延展態',
        cutLabel: '∂Ω_close · 盲續切斷',
        arcDone: '✔ 映射關閉 (+1)',
        arcIdle: '檔案文明待命',
        godDone: '✔ 虔誠入帳 (+1)',
        godIdle: '祈禱結算待命',
        fmtArc: (n) => n === 0 ? '待命 · 00 次死亡' : `映射關閉 · ${String(n).padStart(2, '0')} 次死亡`,
        fmtGod: (n) => n === 0 ? '待命 · 00 次祈禱' : `虔誠入帳 · ${String(n).padStart(2, '0')} 次祈禱`,
        scenarios: {
          valid: {
            label: '實驗 01｜合法越界映射（標準五維全時態歸併）',
            target: 'MAP-7741-B [MMP 懸掛映射 M_open]',
            nonce: '0x9A4E-F01',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[01/05] SIDE A 投影端捕獲人類單次輸入 → 封裝簽章權杖 ε(0x9A4E-F01)' },
              { t: 0.23, cls: 'log-lime',  msg: '[02/05] REVIEW 冪等閘門放行：回執帳簿無重複紀錄，對象雜湊 σ 與偏序 ≺ 唯一收斂' },
              { t: 0.44, cls: 'log-cyan',  msg: '[03/05] 啟動 G.O.D. 技術授權：EM-05 將離散錨點時細胞 C₀·C₁·C₂ 同步抬升至截面 Σ₅' },
              { t: 0.68, cls: 'log-mag',   msg: '[04/05] 雷射閉合邊界 ∂Ω_close 切斷盲續延展態 C₃（既往相片、書信與記憶守恆留存）' },
              { t: 0.88, cls: 'log-lime',  msg: '[05/05] 雙邊原子結算提交：檔案文明 +1 次死亡並關閉映射；G.O.D. 依求生意願張量 +1 次祈禱。' }
            ]
          },
          replay: {
            label: '實驗 02｜操作重播／時序歧義（冪等硬攔截）',
            target: 'MAP-7741-B [DUPLICATE NONCE / 偏序衝突]',
            nonce: '0x9A4E-F01 [REPLAY]',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[01/05] SIDE A 接收到重複操作事件 ε(0x9A4E-F01)' },
              { t: 0.28, cls: 'log-amber', msg: '[02/05] ⚠ 冪等閘門硬攔截：該權杖已於歷史帳簿完成核銷！嚴禁記兩次死亡' },
              { t: 0.56, cls: 'log-amber', msg: '[HOLD] 拒絕憑表象相似進行歸併 → 案件自動分流至複核室（REV-02）人工隔離待核' },
              { t: 0.84, cls: 'log-cyan',  msg: '[DONE] 第五維截面 Σ₅ 未觸發，檔案文明與 G.O.D. 帳簿餘額維持零變動。' }
            ]
          },
          unmarked: {
            label: '實驗 03｜未標記對象（產品硬邊界拒收）',
            target: 'SUBJ-0000 [無 MMP 越界映射索引]',
            nonce: '0x3B11-NULL',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[01/05] SIDE A 接收到針對無越界紀錄對象之傳導請求' },
              { t: 0.30, cls: 'log-mag',   msg: '[BLOCK] ✖ ERR_NO_ANCHOR_INDEX：查無既有錨點寫入之待核映射 M_open' },
              { t: 0.64, cls: 'log-mag',   msg: '[ABORT] 產品邊界原則：抹除體並非標記器，不得主動建立標記，訊號於邊界即時湮滅。' }
            ]
          },
          sub_threshold: {
            label: '實驗 04｜亞閾值映射衰減（未觸發 Σ₅ 閉合）',
            target: 'MAP-4092-D // 低維代理局部衝擊（亞閾值）',
            nonce: '0x10x-PULSE [SUB-THRESHOLD]',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[ATT-01] SIDE A 投影端捕獲十次低強度代理交互，生成連續局部衰減脈衝' },
              { t: 0.30, cls: 'log-amber', msg: '[ATT-02] 映射外顯監測：C₂ 節點出現十次高頻諧波微振盪，但未突破 Σ₅ 歸併閾值' },
              { t: 0.62, cls: 'log-mag',   msg: '[ATT-03] 工程判準：局部映射衰減不足以構成有效抹除，雙邊帳簿不予提交' },
              { t: 0.88, cls: 'log-cyan',  msg: '[ATT-04] 盲續狀態：C₃ 延展態維持未閉合；須待完整五維歸併方可終止連續性。' }
            ]
          }
        }
      },
      'en': {
        readyHint: '// Click "EXECUTE HUMAN INPUT" on the left to dispatch live 5D conduction.',
        dispatching: '>> INPUT CAPTURED :: DISPATCHING EM-05 CONDUCTION KERNEL...',
        stages: ['01 INPUT CAPTURE', '02 IDEMPOTENCY', '03 Σ₅ CONVERGE', '04 BLIND CUTOFF', '05 DUAL LEDGER'],
        sigmaLocked: 'Σ₅ LOCKED · SUB-TH',
        sigmaPlane: '5D PLANE Σ₅',
        sideASub: 'PROXY INPUT p̃',
        gateSub: 'IDEMPOTENCY GATE',
        revLocked: 'REV-02 ISOLATED [LOCKED]',
        revIdle: 'REV-02 QUARANTINE',
        emActive: 'CONDUIT ACTIVE · Σ₅ LIFT',
        emIdle: 'EM-05 CONDUCTION CORE',
        c0: 'ARC-07 WITNESS',
        c1: 'ARC-14 HANDOFF',
        c2: 'M_open SUSPENDED',
        c3Cut: 'BLIND ZEROED (∅)',
        c3Scar: 'BLIND UNCLOSED',
        c3Idle: 'BLIND CONTINUANCE',
        cutLabel: '∂Ω_close · CUTOFF',
        arcDone: '✔ MAP CLOSED (+1)',
        arcIdle: 'ARCHIVE STANDBY',
        godDone: '✔ PRAYER LOGGED (+1)',
        godIdle: 'PRAYER STANDBY',
        fmtArc: (n) => n === 0 ? 'STANDBY · 00 DEATHS' : `CLOSED · ${String(n).padStart(2, '0')} DEATHS`,
        fmtGod: (n) => n === 0 ? 'STANDBY · 00 PRAYERS' : `LOGGED · ${String(n).padStart(2, '0')} PRAYERS`,
        scenarios: {
          valid: {
            label: 'TRIAL 01 | VALID MAPPING (5D TRANS-TEMPORAL CONVERGENCE)',
            target: 'MAP-7741-B [MMP OPEN MAPPING M_open]',
            nonce: '0x9A4E-F01',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[01/05] SIDE A captures single 3D proxy input -> seals signed nonce ε(0x9A4E-F01)' },
              { t: 0.23, cls: 'log-lime',  msg: '[02/05] REVIEW idempotency gate PASSED: unique receipt, hash σ & poset ≺ converged' },
              { t: 0.44, cls: 'log-cyan',  msg: '[03/05] G.O.D. 5D license engaged: EM-05 lifts Chronocells C₀·C₁·C₂ onto plane Σ₅' },
              { t: 0.68, cls: 'log-mag',   msg: '[04/05] Closure boundary ∂Ω_close zeroes Blind Continuance C₃ (past letters & memories preserved)' },
              { t: 0.88, cls: 'log-lime',  msg: '[05/05] Atomic bilateral commit: Archive +1 Death & Map Closed; G.O.D. +1 Prayer from survival tensor.' }
            ]
          },
          replay: {
            label: 'TRIAL 02 | REPLAY / ORDER AMBIGUITY (IDEMPOTENT BLOCK)',
            target: 'MAP-7741-B [DUPLICATE NONCE / POSET COLLISION]',
            nonce: '0x9A4E-F01 [REPLAY]',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[01/05] SIDE A receives duplicate trigger event ε(0x9A4E-F01)' },
              { t: 0.28, cls: 'log-amber', msg: '[02/05] ⚠ HARD BLOCK: Nonce already settled in ledger! Duplicate death strictly forbidden' },
              { t: 0.56, cls: 'log-amber', msg: '[HOLD] Similarity-based merge rejected -> routed automatically to REV-02 quarantine' },
              { t: 0.84, cls: 'log-cyan',  msg: '[DONE] Plane Σ₅ bypassed; Archive and G.O.D. ledger balances remain untouched.' }
            ]
          },
          unmarked: {
            label: 'TRIAL 03 | UNMARKED SUBJECT (PRODUCT BOUNDARY REJECT)',
            target: 'SUBJ-0000 [NO MMP CROSSING INDEX]',
            nonce: '0x3B11-NULL',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[01/05] SIDE A receives conduction request for unmarked subject' },
              { t: 0.30, cls: 'log-mag',   msg: '[BLOCK] ✖ ERR_NO_ANCHOR_INDEX: No anchor-written M_open tag located' },
              { t: 0.64, cls: 'log-mag',   msg: '[ABORT] Hard boundary: EM-05 is NOT a marker and cannot create tags. Signal terminated.' }
            ]
          },
          sub_threshold: {
            label: 'TRIAL 04 | SUB-THRESHOLD ATTENUATION (Σ₅ UNTRIGGERED)',
            target: 'MAP-4092-D // LOCAL PROXY IMPULSES (BELOW Σ₅)',
            nonce: '0x10x-PULSE [SUB-THRESHOLD]',
            steps: [
              { t: 0.05, cls: 'log-cyan',  msg: '[ATT-01] SIDE A registers 10 low-amplitude proxy interactions generating local attenuation' },
              { t: 0.30, cls: 'log-amber', msg: '[ATT-02] Manifestation monitor: C₂ exhibits 10 harmonic pulses without reaching Σ₅ threshold' },
              { t: 0.62, cls: 'log-mag',   msg: '[ATT-03] Engineering verdict: local attenuation alone does not trigger settlement; ledgers unchanged' },
              { t: 0.88, cls: 'log-cyan',  msg: '[ATT-04] Continuity status: C₃ Blind Continuance remains open until full 5D convergence.' }
            ]
          }
        }
      }
    };

    // Derive crisp zh-Hans pack automatically via DEV_I18N.convertDeep
    if (window.DEV_I18N) {
      const scBase = window.DEV_I18N.convertDeep(this.COPY['zh-Hant']);
      scBase.fmtArc = (n) => n === 0 ? '待命 · 00 次死亡' : `映射关闭 · ${String(n).padStart(2, '0')} 次死亡`;
      scBase.fmtGod = (n) => n === 0 ? '待命 · 00 次祈祷' : `虔诚入账 · ${String(n).padStart(2, '0')} 次祈祷`;
      this.COPY['zh-Hans'] = scBase;
    }

    this.resize();
    this._onResize = window.DevPerf
      ? window.DevPerf.debounce(() => this.resize(), 150)
      : () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.resetLog();
    if (window.DevPerf) {
      window.DevPerf.add((ts, dt) => this.loop(ts, dt));
    } else {
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }
  }

  get T() {
    return this.COPY[this.lang] || this.COPY['zh-Hant'];
  }

  setLang(lang) {
    this.lang = (this.COPY[lang] ? lang : 'zh-Hant');
    if (this.archiveEl) this.archiveEl.textContent = this.T.fmtArc(this.archiveDeaths);
    if (this.godEl) this.godEl.textContent = this.T.fmtGod(this.godPrayers);
    if (!this.running && this.phase === 0) this.resetLog();
  }

  resize() {
    const dpr = window.DevPerf ? window.DevPerf.dpr() : Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.parentElement
      ? this.canvas.parentElement.getBoundingClientRect()
      : this.canvas.getBoundingClientRect();
    const cssW = Math.max(360, rect.width || this.LW);
    const scale = cssW / this.LW;
    const cssH = Math.round(this.LH * scale);
    this.canvas.style.width = '100%';
    this.canvas.style.height = `${cssH}px`;
    this.canvas.width = Math.round(cssW * dpr);
    this.canvas.height = Math.round(cssH * dpr);
    this.ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
  }

  setScenario(key) {
    this.scenario = key;
    this.running = false;
    this.phase = 0;
    this.loggedStage = -1;
    this.lastPulseCount = 0;
    this.sparks = [];
    this.waves = [];
    this.onShutterSfx();
    this.resetLog();
  }

  resetLog() {
    const sc = this.T.scenarios[this.scenario];
    if (!this.logEl || !sc) return;
    this.logEl.innerHTML =
      `<div class="log-cyan">// KERNEL READY :: ${sc.label}</div>` +
      `<div>// TARGET: ${sc.target} · NONCE: ${sc.nonce}</div>` +
      `<div class="log-amber">${this.T.readyHint}</div>`;
  }

  spawnSparks(x, y, col, count = 18) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.4 + Math.random() * 4.4;
      this.sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1.0, col });
    }
  }

  spawnWave(x, y, col, maxR = 64) {
    this.waves.push({ x, y, r: 8, maxR, life: 1.0, col });
  }

  trigger() {
    this.resize();
    this.onClickSfx();
    this.phase = 0.001;
    this.running = true;
    this.loggedStage = -1;
    this.lastPulseCount = 0;
    this.sparks = [];
    this.waves = [];
    this.spawnWave(88, 214, '#f5b800', 74);
    if (this.logEl) {
      this.logEl.innerHTML = `<div class="log-lime">${this.T.dispatching}</div>`;
    }
  }

  appendLog(cls, text) {
    if (!this.logEl) return;
    const div = document.createElement('div');
    div.className = cls;
    div.textContent = text;
    this.logEl.appendChild(div);
    this.logEl.scrollTop = this.logEl.scrollHeight;
  }

  drawBadge(x, y, text, borderCol, textCol, align = 'center', font = '700 10.5px "JetBrains Mono", monospace') {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = font;
    const tw = ctx.measureText(text).width;
    const padX = 9, h = 21;
    let bx = x - tw / 2 - padX;
    if (align === 'left') bx = x;
    else if (align === 'right') bx = x - tw - padX * 2;
    const by = y - h / 2;
    ctx.fillStyle = '#090b0f';
    ctx.fillRect(bx, by, tw + padX * 2, h);
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(bx, by, tw + padX * 2, h);
    ctx.fillStyle = textCol;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + (tw + padX * 2) / 2, y + 0.5);
    ctx.restore();
  }

  loop(ts, dt) {
    // Skip drawing when the tab/page is hidden. While a simulation is actively
    // running, keep it advancing even if the subpane is momentarily off-screen,
    // so switching back shows the finished state rather than a frozen frame.
    if (window.DevPerf && !window.DevPerf.visible(this.canvas) && !this.running) return;
    const f = window.DevPerf ? window.DevPerf.step(dt) : 1;
    this.time += 0.022 * f;
    const T = this.T;
    if (this.running) {
      this.phase += 0.0052 * f;
      const sc = T.scenarios[this.scenario];

      sc.steps.forEach((st, idx) => {
        if (this.phase >= st.t && idx > this.loggedStage) {
          this.loggedStage = idx;
          this.appendLog(st.cls, st.msg);

          const yMid = 214;
          if (idx === 1) {
            const gx = 268;
            if (this.scenario === 'valid') {
              this.spawnWave(gx, yMid, '#12a85f', 70);
            } else if (this.scenario === 'replay') {
              this.spawnWave(gx, yMid, '#f5b800', 80);
              this.spawnSparks(gx, yMid, '#f5b800', 22);
              this.onShutterSfx();
            } else if (this.scenario === 'unmarked') {
              this.spawnWave(gx, yMid, '#e52822', 85);
              this.spawnSparks(gx, yMid, '#e52822', 26);
              this.onShutterSfx();
            }
          }
          if (this.scenario === 'valid' && idx === 2) {
            this.spawnWave(485, yMid, '#f5b800', 96);
          }
          if (this.scenario === 'valid' && idx === 3) {
            this.spawnSparks(678, 304, '#e52822', 28);
            this.onShutterSfx();
          }
          if (this.scenario === 'valid' && idx === 4) {
            this.archiveDeaths += 1;
            this.godPrayers += 1;
            if (this.archiveEl) this.archiveEl.textContent = T.fmtArc(this.archiveDeaths);
            if (this.godEl) this.godEl.textContent = T.fmtGod(this.godPrayers);
            this.spawnWave(1010, 152, '#12a85f', 75);
            this.spawnWave(1010, 286, '#f5b800', 75);
            this.onShutterSfx();
          }
        }
      });

      if (this.scenario === 'sub_threshold' && this.phase > 0.20 && this.phase < 0.88) {
        const pulseNum = Math.min(10, Math.floor(((this.phase - 0.20) / 0.68) * 10) + 1);
        if (pulseNum > this.lastPulseCount) {
          this.lastPulseCount = pulseNum;
          this.spawnWave(678, 254, '#e52822', 52);
          this.spawnSparks(678, 254, '#e52822', 7);
        }
      }

      if (this.phase >= 1.0) {
        this.phase = 1.0;
        this.running = false;
      }
    }

    this.sparks = this.sparks.filter(s => {
      s.x += s.vx * f; s.y += s.vy * f; s.vx *= Math.pow(0.95, f); s.vy *= Math.pow(0.95, f); s.life -= 0.028 * f;
      return s.life > 0;
    });
    this.waves = this.waves.filter(wv => {
      wv.r += (wv.maxR - wv.r) * (1 - Math.pow(0.88, f)); wv.life -= 0.03 * f;
      return wv.life > 0;
    });

    this.draw();
  }

  draw() {
    const { ctx, LW: w, LH: h, phase: p, time, scenario } = this;
    const T = this.T;
    const uiFont = this.lang === 'en'
      ? '700 10px "JetBrains Mono", monospace'
      : '700 10.5px "Noto Sans TC", "PingFang SC", sans-serif';

    ctx.clearRect(0, 0, w, h);

    // 0. Crisp CAD Grid
    ctx.save();
    ctx.strokeStyle = 'rgba(242, 237, 226, 0.045)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y <= h; y += 40) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
    ctx.restore();

    const isValid = scenario === 'valid';
    const isReplay = scenario === 'replay';
    const isUnmarked = scenario === 'unmarked';
    const isScar = scenario === 'sub_threshold';
    const isBlocked = isReplay || isUnmarked;

    // 5 Strictly Separated Logical Coordinates (Guaranteed >= 72px gap everywhere!)
    const xA = 88;         // Lane 1: Side A [52..124]
    const xGate = 268;     // Lane 2: Review Gate [236..300]
    const xEM = 485;       // Lane 3: Sigma_5 Frame [402..568]
    const xCell = 678;     // Lane 4: Chronocells [636..846 incl. right label pills]
    const xLedger = 1010;  // Lane 5: Dual Ledgers [926..1094] -> 80px clean gap from Lane 4!
    const yMid = 214;

    // 1. TOP 5-STAGE LIVE PROGRESS RAIL (y = 24)
    const stageTh = [0.05, 0.23, 0.44, 0.68, 0.88];
    const railL = 24, railR = w - 24;
    const stepW = (railR - railL) / 5;
    T.stages.forEach((name, i) => {
      const sx = railL + i * stepW + stepW / 2;
      const active = p >= stageTh[i];
      let col = 'rgba(242, 237, 226, 0.2)';
      let txtCol = '#6c7380';
      if (active) {
        if (isBlocked && i >= 1) {
          col = i === 1 ? (isUnmarked ? '#e52822' : '#f5b800') : 'rgba(242,237,226,0.12)';
          txtCol = i === 1 ? col : '#4a505c';
        } else if (isScar && i >= 2) {
          col = i === 2 ? '#f5b800' : 'rgba(242,237,226,0.12)';
          txtCol = i === 2 ? '#f5b800' : '#4a505c';
        } else {
          col = i === 3 ? '#e52822' : (i === 4 ? '#f5b800' : '#12a85f');
          txtCol = '#f3efe6';
        }
      }
      this.drawBadge(sx, 24, name, col, txtCol, 'center', uiFont);
    });

    // 2. 5D TRANSVERSE PLANE SIGMA_5 ZONE (Lane 3: xEM ± 84)
    const sigmaW = 168;
    const sigmaActive = (isValid && p >= 0.40);
    ctx.save();
    ctx.fillStyle = sigmaActive ? 'rgba(245, 184, 0, 0.08)' : 'rgba(242, 237, 226, 0.02)';
    ctx.strokeStyle = sigmaActive ? '#f5b800' : (isScar && p >= 0.25 ? 'rgba(229, 40, 34, 0.45)' : 'rgba(242, 237, 226, 0.18)');
    ctx.lineWidth = sigmaActive ? 1.8 : 1.2;
    ctx.setLineDash([6, 5]);
    ctx.fillRect(xEM - sigmaW / 2, 58, sigmaW, 326);
    ctx.strokeRect(xEM - sigmaW / 2, 58, sigmaW, 326);
    ctx.setLineDash([]);
    ctx.restore();
    this.drawBadge(
      xEM, 64,
      isScar && p >= 0.25 ? T.sigmaLocked : T.sigmaPlane,
      sigmaActive ? '#f5b800' : (isScar && p >= 0.25 ? '#e52822' : 'rgba(242,237,226,0.28)'),
      sigmaActive ? '#f5b800' : (isScar && p >= 0.25 ? '#e52822' : '#9aa1ad')
    );

    // 3. BACKBONE CONDUIT TRACKS (Side A -> Gate -> EM-05)
    ctx.save();
    ctx.strokeStyle = 'rgba(242, 237, 226, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xA + 38, yMid);
    ctx.lineTo(xGate - 34, yMid);
    ctx.moveTo(xGate + 34, yMid);
    ctx.lineTo(xEM - 42, yMid);
    ctx.stroke();

    if (p > 0.01) {
      const seg1 = Math.min(1, p / 0.24);
      const cur1 = (xA + 38) + ((xGate - 34) - (xA + 38)) * seg1;
      ctx.strokeStyle = '#f5b800';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(xA + 38, yMid);
      ctx.lineTo(cur1, yMid);
      ctx.stroke();
      if (seg1 < 1) {
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(cur1, yMid, 5, 0, Math.PI * 2); ctx.fill();
      }
      if (!isBlocked && p > 0.24) {
        const seg2 = Math.min(1, (p - 0.24) / 0.20);
        const cur2 = (xGate + 34) + ((xEM - 42) - (xGate + 34)) * seg2;
        ctx.strokeStyle = isScar ? '#e52822' : '#12a85f';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(xGate + 34, yMid);
        ctx.lineTo(cur2, yMid);
        ctx.stroke();
        if (seg2 < 1) {
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(cur2, yMid, 5, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    ctx.restore();

    // 4. LANE 1: SIDE A 3D PROXY INPUT NODE
    ctx.save();
    const aLit = p > 0.01;
    ctx.fillStyle = '#101319';
    ctx.strokeStyle = aLit ? '#f5b800' : '#58606d';
    ctx.lineWidth = 2.2;
    ctx.fillRect(xA - 36, yMid - 36, 72, 72);
    ctx.strokeRect(xA - 36, yMid - 36, 72, 72);
    const pressDip = (p > 0.01 && p < 0.14) ? Math.sin(((p - 0.01) / 0.13) * Math.PI) * 7 : 0;
    ctx.fillStyle = aLit ? '#f5b800' : '#7b8391';
    ctx.fillRect(xA - 18, yMid - 14 + pressDip, 36, 22);
    ctx.fillStyle = '#0b0d10';
    ctx.font = '800 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EXEC', xA, yMid + pressDip);
    ctx.restore();
    this.drawBadge(xA, yMid - 56, 'SIDE A // 3D', aLit ? '#f5b800' : '#4a525e', aLit ? '#f5b800' : '#a8aeb8');
    this.drawBadge(xA, yMid + 56, T.sideASub, '#39404b', '#f2ede2', 'center', uiFont);

    // 5. LANE 2: REVIEW / IDEMPOTENCY GATE + REV-02 HOLD DIVERSION BELOW
    ctx.save();
    const gColor = (isUnmarked && p >= 0.25) ? '#e52822' : ((isReplay && p >= 0.25) ? '#f5b800' : (p >= 0.22 ? '#12a85f' : '#58606d'));
    if (p >= 0.20) {
      ctx.save();
      ctx.translate(xGate, yMid);
      ctx.rotate(time * (isBlocked ? -1.4 : 0.9));
      ctx.strokeStyle = gColor;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        if (k === 0) ctx.moveTo(Math.cos(ang) * 40, Math.sin(ang) * 40);
        else ctx.lineTo(Math.cos(ang) * 40, Math.sin(ang) * 40);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#101319';
    ctx.strokeStyle = gColor;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(xGate, yMid - 32); ctx.lineTo(xGate + 32, yMid);
    ctx.lineTo(xGate, yMid + 32); ctx.lineTo(xGate - 32, yMid);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = gColor;
    ctx.font = '800 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(isUnmarked && p >= 0.25 ? '✖ REJECT' : (isReplay && p >= 0.25 ? '⚠ HOLD' : 'GATE'), xGate, yMid + 4);
    ctx.restore();
    this.drawBadge(xGate, yMid - 56, 'REVIEW GATE', gColor, gColor);
    this.drawBadge(xGate, yMid + 56, T.gateSub, '#39404b', '#f2ede2', 'center', uiFont);

    const revY = 360;
    ctx.save();
    const revLit = isReplay && p >= 0.48;
    ctx.strokeStyle = revLit ? '#f5b800' : 'rgba(242, 237, 226, 0.14)';
    ctx.lineWidth = revLit ? 2.5 : 1.2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(xGate, yMid + 68);
    ctx.lineTo(xGate, revY - 18);
    ctx.stroke();
    ctx.setLineDash([]);
    if (isReplay && p >= 0.30 && p < 0.62) {
      const rp = (p - 0.30) / 0.32;
      const py = (yMid + 68) + (revY - 18 - (yMid + 68)) * rp;
      ctx.fillStyle = '#f5b800';
      ctx.beginPath(); ctx.arc(xGate, py, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    this.drawBadge(
      xGate, revY,
      revLit ? T.revLocked : T.revIdle,
      revLit ? '#f5b800' : 'rgba(242, 237, 226, 0.22)',
      revLit ? '#f5b800' : '#6c7380',
      'center', uiFont
    );

    if (isUnmarked && p >= 0.28) {
      this.drawBadge(xGate, 108, '✖ ERR_NO_ANCHOR_INDEX', '#e52822', '#ff8b88');
    }

    // 6. LANE 3: EM-05 ROTATING MECHANICAL IRIS DIAMOND
    ctx.save();
    const emLit = isValid && p >= 0.42;
    const emCol = emLit ? '#e52822' : (isScar && p >= 0.30 ? '#f5b800' : '#58606d');
    ctx.translate(xEM, yMid);
    ctx.save();
    ctx.rotate(time * (emLit ? 2.1 : 0.45));
    ctx.strokeStyle = emLit ? '#f5b800' : 'rgba(242, 237, 226, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([12, 8]);
    ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.save();
    ctx.rotate(-time * (emLit ? 1.5 : 0.3));
    ctx.strokeStyle = emCol;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-33, -33, 66, 66);
    ctx.restore();

    const dR = 38 + (emLit ? Math.sin(time * 7) * 2.5 : 0);
    ctx.fillStyle = '#0b0d10';
    ctx.strokeStyle = emCol;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(0, -dR); ctx.lineTo(dR, 0); ctx.lineTo(0, dR); ctx.lineTo(-dR, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f2ede2';
    ctx.font = '800 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EM-05', 0, 4);
    ctx.restore();
    this.drawBadge(xEM, 360, emLit ? T.emActive : T.emIdle, emLit ? '#e52822' : '#39404b', emLit ? '#ffdedd' : '#a8aeb8', 'center', uiFont);

    // 7. LANE 4: CHRONOCELL CHAIN C₀ · C₁ · C₂ · C₃
    const pull = isValid ? Math.max(0, Math.min(1, (p - 0.44) / 0.20)) : 0;
    const severed = isValid && p >= 0.68;
    const cells = [
      { id: 'C₀', sub: T.c0, y: 112, col: '#12a85f', blind: false },
      { id: 'C₁', sub: T.c1, y: 184, col: '#12a85f', blind: false },
      { id: 'C₂', sub: T.c2, y: 256, col: '#e52822', blind: false },
      { id: 'C₃', sub: severed ? T.c3Cut : (isScar && p >= 0.25 ? T.c3Scar : T.c3Idle), y: 360, col: severed ? '#6c7380' : '#f5b800', blind: true },
    ];

    this.drawBadge(xCell + 48, 64, 'CHRONOCELL CHAIN', '#e52822', '#f2ede2');

    // Causal vertical links
    for (let i = 0; i < cells.length - 1; i++) {
      const a = cells[i], b = cells[i + 1];
      const ax = xCell - (a.blind ? 0 : pull * 22);
      const bx = xCell - (b.blind ? 0 : pull * 22);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ax, a.y + 18);
      ctx.lineTo(bx, b.y - 18);
      if (i === 2 && severed) {
        ctx.strokeStyle = 'rgba(229, 40, 34, 0.35)';
        ctx.setLineDash([3, 5]);
      } else {
        ctx.strokeStyle = 'rgba(242, 237, 226, 0.32)';
      }
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }

    // Convergence Tractor Beams OR Sub-Threshold 10-Pulse Oscilloscope
    if (isValid && p >= 0.44) {
      const beamP = Math.min(1, (p - 0.44) / 0.18);
      cells.slice(0, 3).forEach((c, idx) => {
        const tx = xCell - pull * 22 - 22;
        ctx.save();
        ctx.strokeStyle = idx === 2 ? '#e52822' : '#12a85f';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(xEM + 42, yMid);
        ctx.bezierCurveTo(
          xEM + (tx - xEM) * 0.45, yMid,
          xEM + (tx - xEM) * 0.55, c.y,
          xEM + 42 + (tx - (xEM + 42)) * beamP, yMid + (c.y - yMid) * beamP
        );
        ctx.stroke();
        const u = ((time * 0.9 + idx * 0.33) % 1) * beamP;
        const px = xEM + 42 + (tx - (xEM + 42)) * u;
        const py = yMid + (c.y - yMid) * (u * u * (3 - 2 * u));
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
    } else if (isScar && p >= 0.24) {
      const tx = xCell - 22;
      const startX = xEM + 42;
      ctx.save();
      ctx.strokeStyle = '#e52822';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const steps = 40;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const px = startX + (tx - startX) * u;
        const baseY = yMid + (cells[2].y - yMid) * u;
        const env = Math.sin(u * Math.PI);
        const wave = Math.sin(u * 24 - time * 16) * 14 * env;
        if (s === 0) ctx.moveTo(px, baseY + wave);
        else ctx.lineTo(px, baseY + wave);
      }
      ctx.stroke();
      ctx.restore();
      const pCount = Math.min(10, Math.max(1, this.lastPulseCount));
      this.drawBadge((startX + tx) / 2, 168, `ATTENUATION ${pCount}/10`, '#e52822', '#ffdedd');
    }

    // Sweeping RED Laser Shear Blade strictly inside y = 308 gap between C₂(256) and C₃(360)
    if (severed) {
      const cutY = 308;
      const cutProg = Math.min(1, (p - 0.68) / 0.14);
      const cutLeft = xCell - 50;
      const cutRight = cutLeft + 250 * cutProg;
      ctx.save();
      ctx.strokeStyle = '#e52822';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cutLeft, cutY);
      ctx.lineTo(cutRight, cutY);
      ctx.stroke();
      if (cutProg < 1) {
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(cutRight, cutY, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      this.drawBadge(xCell + 68, cutY, T.cutLabel, '#e52822', '#ffdedd', 'center', uiFont);
    }

    // Chronocell circles + right-aligned pills (max right edge <= 846; Ledger starts at 926!)
    cells.forEach((c, idx) => {
      const jitter = (isScar && p >= 0.24 && idx === 2) ? Math.sin(time * 32) * 3.5 : 0;
      const cx = xCell - (c.blind ? 0 : pull * 22) + jitter;
      const cy = c.y;

      ctx.save();
      ctx.fillStyle = '#0c0f14';
      ctx.strokeStyle = c.col;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '800 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#f2ede2';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.id, cx, cy + 0.5);
      ctx.restore();

      this.drawBadge(cx + 24, cy, c.sub, c.col, c.col, 'left', uiFont);
    });

    // 8. LANE 5: DUAL-LEDGER ATOMIC SETTLEMENT TERMINALS (xLedger = 1010, width = 168 => [926..1094])
    const yArc = 152, yGod = 286;
    const committed = isValid && p >= 0.86;
    const beam5 = isValid && p >= 0.78 ? Math.min(1, (p - 0.78) / 0.12) : 0;

    if (beam5 > 0) {
      const sx = 856;
      const tx = 924;
      ctx.save();
      ctx.strokeStyle = '#12a85f'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(sx, 184); ctx.lineTo(sx + (tx - sx) * beam5, 184 + (yArc - 184) * beam5); ctx.stroke();
      ctx.strokeStyle = '#f5b800'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(sx, 256); ctx.lineTo(sx + (tx - sx) * beam5, 256 + (yGod - 256) * beam5); ctx.stroke();
      ctx.restore();
    }

    const boxW = 168, boxH = 72;
    const ledgerSubFont = this.lang === 'en'
      ? '700 11px "JetBrains Mono", monospace'
      : '700 12.5px "Noto Sans TC", "PingFang SC", sans-serif';

    // ARCHIVE Ledger Node
    ctx.save();
    ctx.fillStyle = committed ? 'rgba(18, 168, 95, 0.14)' : '#101319';
    ctx.strokeStyle = committed ? '#12a85f' : 'rgba(242, 237, 226, 0.24)';
    ctx.lineWidth = committed ? 2.4 : 1.5;
    ctx.fillRect(xLedger - boxW / 2, yArc - boxH / 2, boxW, boxH);
    ctx.strokeRect(xLedger - boxW / 2, yArc - boxH / 2, boxW, boxH);
    ctx.font = '800 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#12a85f';
    ctx.textAlign = 'center';
    ctx.fillText('ARCHIVE LEDGER', xLedger, yArc - 14);
    ctx.font = ledgerSubFont;
    ctx.fillStyle = committed ? '#f2ede2' : '#7b8391';
    ctx.fillText(committed ? T.arcDone : T.arcIdle, xLedger, yArc + 14);
    ctx.restore();

    // G.O.D. Ledger Node
    ctx.save();
    ctx.fillStyle = committed ? 'rgba(245, 184, 0, 0.14)' : '#101319';
    ctx.strokeStyle = committed ? '#f5b800' : 'rgba(242, 237, 226, 0.24)';
    ctx.lineWidth = committed ? 2.4 : 1.5;
    ctx.fillRect(xLedger - boxW / 2, yGod - boxH / 2, boxW, boxH);
    ctx.strokeRect(xLedger - boxW / 2, yGod - boxH / 2, boxW, boxH);
    ctx.font = '800 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f5b800';
    ctx.textAlign = 'center';
    ctx.fillText('G.O.D. LEDGER', xLedger, yGod - 14);
    ctx.font = ledgerSubFont;
    ctx.fillStyle = committed ? '#f2ede2' : '#7b8391';
    ctx.fillText(committed ? T.godDone : T.godIdle, xLedger, yGod + 14);
    ctx.restore();

    // 9. EXPANDING SHOCKWAVES & SPARKS ON TOP
    this.waves.forEach(wv => {
      ctx.save();
      ctx.strokeStyle = wv.col;
      ctx.globalAlpha = wv.life * 0.85;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
    this.sparks.forEach(s => {
      ctx.save();
      ctx.fillStyle = s.col;
      ctx.globalAlpha = s.life;
      ctx.fillRect(s.x - 2, s.y - 2, 4, 4);
      ctx.restore();
    });
  }
};
