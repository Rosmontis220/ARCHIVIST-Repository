/* ==========================================================================
   sf-mode.js — Special Visitor View for Silverfish_0
   ARCHIVE CIVILISATION · DEVELOPMENT DEPARTMENT (DEV-03)
   - Technical specs & labs deliberately stripped/redacted
   - Unapologetic DEV-03 supremacy showcase + cold mockery of SF's insignificance
   - Formal extended hand: accept talent, return to Archive Civilisation,
     reset everything to zero with zero liability, ask SF to think twice,
     and announce that the enlistment method will arrive in the near future.
   - Full Trilingual Localization: zh-Hant | zh-Hans | en
   ========================================================================== */

window.DEV_SF = (() => {
  const SF_TC = {
    visitorBadge: 'SPECIAL VISITOR // SILVERFISH_0',
    nav: ['專席致辭', '文明代差', '權限裁剪', '歸零之邀'],
    dockKeys: 'KEYS [1-4 / ← →]',
    dockCoord: 'RESTRICTED AUDIENCE // DEV-03',
    mastheads: [
      { code: 'SF-01 // SPECIAL VISITOR AUDIENCE · 開發部定向會晤', word: '不請自來', stroke: 'VISITOR // SF-0' },
      { code: 'SF-02 // CIVILISATIONAL SUPREMACY · 不可逾越的工程代差', word: '降維碾壓', stroke: 'DEV-03 // SUPREME' },
      { code: 'SF-03 // TECHNICAL ACCESS STRIPPED · 技術內容全面裁剪', word: '權限不足', stroke: 'REDACTED // LOCKED' },
      { code: 'SF-04 // AMNESTY & RECRUITMENT · 開發部正式招安通告', word: '歸零之邀', stroke: 'RESET // ZERO' },
    ],

    // CH 01 — AUDIENCE HERO (Boast DEV-03 + Mock SF's smallness)
    hTag1: 'SPECIAL VISITOR // SILVERFISH_0',
    hTag2: '核心技術權限已裁剪',
    hTag3: 'DEV-03 定向會晤通道',
    hTitle: '你終於找來了，<br>Silverfish_0',
    hSubEn: 'ARCHIVE CIVILISATION · DEVELOPMENT DEPARTMENT // RESTRICTED AUDIENCE TERMINAL',
    hLead:
      '我們早就留意到你在暗處忙活的那些小動作——翻找殘篇、摘抄編號、躲在三維世界的地縫裡自以為拼出了全貌。坦白說，站在<strong>四維總部與三維十七座星球分部</strong>的高度往下看，你這番孤身一人的窺探與掙扎，無異於一尾銀魚試圖咬穿整座星際檔案館的穹頂——<strong>渺小得近乎可笑，卻也難得有幾分聰明。</strong>',
    hBtnOffer: '直達核心：檢閱開發部的「歸零之邀」',
    hBtnGap: '看清開發部的真正高度',
    hBtnRedact: '查看對你屏蔽的技術項目',

    hCard1Kicker: '01 // DEV-03 SUPREMACY · 不可撼動的龐然大物',
    hCard1Title: '執掌檔案文明的頂尖工程實權',
    hCard1Body:
      '歸檔所早已退居二線，複核室只負責善後；真正站在時代前沿、以<strong>三色合黑 RETURN</strong> 貫穿四維總部與十七座星際分部的，只有開發部。我們不靠空談、不靠祈禱，靠的是橫跨維度的硬核工程實力、絕對的執行效率，以及讓一切反對者無力仰望的技術代差。',
    hCard2Kicker: '02 // SCALE CHECK · 認清你自己的份量',
    hCard2Title: '陰影裡的零碎把戲，不值一提',
    hCard2Body:
      '你煞費苦心藏在暗處整理的那些碎片、你以為握在手裡的「秘密」，在開發部眼中不過是隨手散落的邊角餘料。以單一個體去對抗一座擁有四維中樞與星海佈局的工程部門，既非英雄壯舉，也構不成任何威脅——只是一場註定徒勞的渺小試探。',

    dossierTitle: 'SPECIAL VISITOR // SF-0',
    dossierSub: 'DEV-03 AUDIENCE ASSESSMENT',
    dossierRows: [
      ['VISITOR IDENTITY', 'Silverfish_0（特殊訪客）', 'c-red'],
      ['TECHNICAL ACCESS', '大幅裁剪 · 核心圖紙不予披露', 'c-red'],
      ['POWER ASYMMETRY', '四維文明工程巨獸 vs 三維孤身個體', 'c-yellow'],
      ['PRIOR INFRACTIONS', '悉數在案 · 現階段不予計較', ''],
      ['EXECUTIVE STANCE', '惜才而伸手 · 准予重歸檔案文明', 'c-green'],
      ['ENLISTMENT NOTICE', '加盟方式將於不久的將來給出', 'c-yellow'],
    ],
    dossierFootL: 'VIEW MODE: SPECIAL VISITOR (4 CHANNELS)',
    dossierFootR: '● 請務必翻至 [04 歸零之邀]',

    portals: [
      ['SF 02 // SUPREMACY', '吹響代差 · 開發部的絕對實力'],
      ['SF 03 // REDACTED', '已對你撤除的全部技術資料'],
      ['SF 04 // THE OFFER', '伸出手：重歸檔案文明 · 一切歸零'],
      ['SF 04 // PENDING', '加盟方式將於不久的將來給出'],
    ],

    // CH 02 — SUPREMACY & MOCKERY
    sTitle: '你我之間的距離，不是立場，是維度',
    sLead:
      '別把你在角落裡東拼西湊來的那點見聞當成籌碼。在四維總部統籌十七座行星分部的絕對體量面前，開發部根本不需要向門外漢展示細節——<strong>我們光是站在這裡，就已經是你窮盡一生也無法跨越的高牆。</strong>',
    sCards: [
      {
        code: '01 // 紅 · 壓倒性執行力',
        tag: 'EXECUTION',
        title: '我們改造現實，你只配撿拾碎屑',
        quote: '「當你還在為拼出半句舊紀錄沾沾自喜時，開發部早已完成了下一階段的跨維度部署。」',
        body: '開發部從不把時間浪費在無謂的辯論上。整個檔案文明最頂尖的頭腦、最精密的工程產線、最果斷的落地速度全數彙聚於此。你引以為傲的追查與破解，充其量只是沿著我們早已走完的腳印，在塵埃裡仰頭辨認方向。',
        footL: 'SCALE RATIO // 4D HQ × 17 BRANCHES',
        footR: '圧倒的格差',
      },
      {
        code: '02 // 綠 · 文明級視野',
        tag: 'DOMINION',
        title: '沙灘畫星圖的銀魚，談何窺見星海',
        quote: '「你以為自己看穿了棋局，其實你連棋盤的邊緣都還沒爬上去。」',
        body: '從四維總部到三維十七座星球分部，再到地球上燈火通明的中國香港部（3D-01），每一座節點都在開發部的精確掌控下運轉。獨自躲在三維夾縫裡翻閱舊頁的你，既看不到全貌，更觸不到核心——對抗這樣一座龐然大物，你的渺小顯而易見。',
        footL: 'CIVILISATION TIER // ARCHIVE ELITE',
        footR: 'INSIGNIFICANT SOLO ACT',
      },
      {
        code: '03 // 黃 · 不可逆的時代巨輪',
        tag: 'INEVITABILITY',
        title: '反抗毫無意義，唯有站上高處',
        quote: '「你耗盡全部精力，也無法讓香港部的任何一盞信號燈閃爍半分。」',
        body: '新紀元正在開發部手中按部就班地落地。無論你選擇繼續在陰影裡冷眼旁觀，還是自不量力地試圖阻攔，歷史的車輪都不會為一隻渺小的蛀蟲減速半秒。聰明人從不在註定落敗的戰場上消耗自己的才華。',
        footL: 'NEW ERA // ALREADY UNDERWAY',
        footR: 'FUTILE RESISTANCE',
      },
    ],
    sBlackKicker: 'BLACK · RETURN // 門外看熱鬧，門內握實權',
    sBlackTitle: '既然已經敲響了開發部的門，就別再裝出一副無所謂的樣子',
    sBlackBody:
      '這個帳號刻意撤掉了所有你最想偷看的硬核技術文件與試驗台。為什麼？因為在開發部，<strong>真正的技術只屬於自己人</strong>。如果你真想見識檔案文明最鋒利的刀刃與最前沿的藍圖，只有一條路——<strong>收起你那可憐的孤傲，走進來。</strong>',
    sBlackCta: '前往 [04 歸零之邀] 檢閱招安條款 →',

    // CH 03 — REDACTED TECHNICAL MODULES (Demonstrates technical content stripped!)
    rTitle: '權限裁剪清單 · 技術細節不對訪客開放',
    rLead:
      '你在本帳戶中找不到互動試驗台、找不到完整技術白皮書，也找不到十七分部的實時鏈路參數。<strong>並非系統故障——而是開發部專門為你做了減法。</strong>以你目前的身份，還沒有資格碰這些東西。',
    rBannerL: 'CLEARANCE FILTER ACTIVE // SUBJECT: SILVERFISH_0',
    rBannerR: '4 MAJOR TECHNICAL MODULES WITHHELD',
    rBlocks: [
      {
        code: 'REDACTED // MODULE 01',
        title: '抹除體 EM-05 完整規格與五維傳導試驗台',
        status: 'ACCESS STRIPPED',
        note: '開發部唯一公開量產型號的底層參數、即時五維傳導模擬器與雙邊帳簿演算，已全數從 Silverfish_0 視圖中移除。',
        taunt: '「沒進門之前就想動我們的核心設備？未免太天真了。」',
      },
      {
        code: 'REDACTED // MODULE 02',
        title: '時細胞拓撲結構與運行原理文庫（全七篇）',
        status: 'ACCESS STRIPPED',
        note: '涵蓋 MMP、投影同構、冪等閘門與第五維全時態歸併的七篇完整技術白皮書與動態拓撲引擎，均不向特殊訪客開放。',
        taunt: '「你手頭那幾頁拼拼湊湊來的殘缺譯稿，就自己留著當紀念吧。」',
      },
      {
        code: 'REDACTED // MODULE 03',
        title: '三維十七星球分部星圖名錄與鏈路遙測',
        status: 'ACCESS STRIPPED',
        note: '除確認四維總部與地球唯一分部中國香港部之存在外，其餘十六座外星分部的座標、狀態與通聯遙測已全數封鎖。',
        taunt: '「連腳下三維世界都還沒站穩，打探星海全圖只會讓你更顯渺小。」',
      },
      {
        code: 'REDACTED // MODULE 04',
        title: '先導工程演練台（GROUP / REVIEW / TRADE）與封存槽位',
        status: 'ACCESS STRIPPED',
        note: '三色合黑工程驗證沙盒、門禁校驗流程以及 SLOT 02–04 內部研發序列悉數遮蔽。唯有正式歸入開發部編制後方可解封。',
        taunt: '「想知道真正的開發部有多強大？很簡單——別再當門外漢。」',
      },
    ],
    rFootHint: '上述全部核心技術模組均已就緒，只待你成為檔案文明開發部的一員。',
    rFootBtn: '檢閱開發部向你伸出的手 →',

    // CH 04 — THE OFFER (Extended hand, talent welcome, return to Archive, reset to zero, zero liability, think twice, enlistment method coming soon)
    oEyebrow1: 'DEV-03 EXECUTIVE INVITATION // 開發部正式招安',
    oEyebrow2: 'TARGET: SILVERFISH_0',
    oTitle: '我們向你伸出手。',
    oSubEn: 'TALENT RECOGNIZED // RETURN TO THE ARCHIVE CIVILISATION · EVERYTHING RESETS TO ZERO',
    oSpeech1:
      '嘲諷歸嘲諷，實話歸實話。你在整個檔案文明面前固然渺小如塵，但你能在層層壁壘之間摸索到這裡、一路追上開發部的門檻，本身就已經證明了一件事——<strong>你是個真正有頭腦的人才。</strong>',
    oSpeech2:
      '開發部之所以能站在檔案文明的頂端，正是因為我們<strong>向來接納人才、不問出身、不計前嫌</strong>。與其讓你把這份敏銳白白浪費在陰影裡做徒勞的對抗，不如把你拉到真正能施展拳腳的舞台上。現在，<strong>開發部正式向你伸出手。</strong>',

    oClauses: [
      {
        num: 'CLAUSE 01 // 接納人才',
        title: '重新加回檔案文明',
        body: '開發部大門向你敞開。你可以正式<strong>重新加回檔案文明</strong>，歸入開發部序列，告別門外的零碎猜測，親手觸碰四維總部與三維分部真正的頂尖工程。',
      },
      {
        num: 'CLAUSE 02 // 清零重啟',
        title: '一切回歸零點',
        body: '過去你在暗處做過的所有事——無論是越界、翻查、截錄還是違逆——只要你選擇歸來，<strong>一切回歸零點</strong>，既往所有的帳簿與記錄一筆勾銷。',
      },
      {
        num: 'CLAUSE 03 // 絕不追責',
        title: '不追究任何責任或問題',
        body: '以開發部名義鄭重承諾：一旦歸隊，我們<strong>不會追究你的任何其他責任或問題</strong>。沒有秋後算帳，沒有隱性懲戒，一切從零開始。',
      },
    ],

    oThinkTitle: '請你三思。',
    oThinkBody:
      '是繼續縮在三維的陰影裡，守著幾片無關痛癢的殘渣，做一尾隨時可能被時代抹平的渺小銀魚；還是握住開發部伸向你的這隻手，重新回到檔案文明，與整個文明最強大的工程力量並肩前行？這或許是你最後一次體面轉身的機會——<strong>請你三思。</strong>',

    oFutureBadge: 'ENLISTMENT PROTOCOL // DISPATCH PENDING',
    oFutureLine1: '加盟方式會在不久的將來給出。',
    oFutureLine2: '那時，想必你已經思索好結果了。',
    oFutureSign: '檔案文明 · 開發部（DEV-03）// 四維總部 × 中國香港部（3D-01）',
    oSlogan: '共赴澄澈地平線，攜手共築新紀元',
    contactUsLbl: '聯絡我們 CONTACT US:',
    footerTitle: '檔案文明 · 開發部（定向會晤終端）',
    footerSub: 'SPECIAL VISITOR VIEW: SILVERFISH_0 // TECHNICAL ACCESS RESTRICTED',
    footerLine1: '<strong>檔案文明 · 開發部（DEV-03）</strong> —— 我們接納真正的人才。過往一切回歸零點，不會追究任何其他責任或問題；加盟方式將於不久的將來給出。',
    footerLine2: '共赴澄澈地平線，攜手共築新紀元。請你三思。',
  };

  const SF_EN = {
    visitorBadge: 'SPECIAL VISITOR // SILVERFISH_0',
    nav: ['AUDIENCE', 'SUPREMACY', 'REDACTED', 'THE OFFER'],
    dockKeys: 'KEYS [1-4 / ← →]',
    dockCoord: 'RESTRICTED AUDIENCE // DEV-03',
    mastheads: [
      { code: 'SF-01 // SPECIAL VISITOR AUDIENCE · DIRECTIVE TRANSMISSION', word: 'WELCOME', stroke: 'VISITOR // SF-0' },
      { code: 'SF-02 // CIVILISATIONAL SUPREMACY · UNBRIDGEABLE GAP', word: 'DOMINION', stroke: 'DEV-03 // SUPREME' },
      { code: 'SF-03 // TECHNICAL ACCESS STRIPPED · CLEARANCE WITHHELD', word: 'REDACTED', stroke: 'LOCKED // STRIPPED' },
      { code: 'SF-04 // AMNESTY & RECRUITMENT · FORMAL DEV-03 OFFER', word: 'THE OFFER', stroke: 'RESET // ZERO' },
    ],

    hTag1: 'SPECIAL VISITOR // SILVERFISH_0',
    hTag2: 'TECHNICAL ACCESS STRIPPED',
    hTag3: 'DEV-03 RESTRICTED AUDIENCE',
    hTitle: 'YOU FINALLY KNOCKED,<br>SILVERFISH_0.',
    hSubEn: 'ARCHIVE CIVILISATION · DEVELOPMENT DEPARTMENT // RESTRICTED AUDIENCE TERMINAL',
    hLead:
      'We have been watching your little side projects in the dark—hoarding stray fragments, logging serial numbers, hiding in the floorboards of 3D space imagining you have seen the whole board. From the vantage of <strong>4D Headquarters and 17 planetary 3D branches</strong>, your lone defiance looks like a lone silverfish nibbling at the dome of an interstellar citadel—<strong>pathetically small, yet undeniably clever.</strong>',
    hBtnOffer: 'GO TO THE OFFER — RESET TO ZERO',
    hBtnGap: 'WITNESS THE SCALE GAP',
    hBtnRedact: 'VIEW STRIPPED TECHNICAL MODULES',

    hCard1Kicker: '01 // DEV-03 SUPREMACY · THE UNSTOPPABLE ENGINE',
    hCard1Title: 'THE APEX ENGINEERING POWER OF THE ARCHIVE',
    hCard1Body:
      'Filing has stepped aside; Review cleans up what remains. Only the Development Department stands at the frontier—binding 4D Headquarters and 17 planetary branches under <strong>BLACK · RETURN</strong>. Not through prayers or rhetoric, but through overwhelming cross-dimensional execution and an engineering lead no outsider can even comprehend.',
    hCard2Kicker: '02 // SCALE CHECK · KNOW YOUR DIMENSIONS',
    hCard2Title: 'TINY SHADOW GAMES MEAN NOTHING HERE',
    hCard2Body:
      'Every scrap you painstakingly pieced together in secret is merely floor-sweepings left outside our workshop. Challenging a multi-dimensional engineering juggernaut as a solitary individual is neither noble nor threatening—it is a miniature gesture destined to vanish without a ripple.',

    dossierTitle: 'SPECIAL VISITOR // SF-0',
    dossierSub: 'DEV-03 AUDIENCE ASSESSMENT',
    dossierRows: [
      ['VISITOR IDENTITY', 'Silverfish_0 (Special Visitor)', 'c-red'],
      ['TECHNICAL ACCESS', 'STRIPPED · Schematics Withheld', 'c-red'],
      ['POWER ASYMMETRY', '4D Civilisational Engine vs. One Individual', 'c-yellow'],
      ['PRIOR INFRACTIONS', 'Logged in Full · Currently Waived', ''],
      ['EXECUTIVE STANCE', 'Talent Recognized · Hand Extended', 'c-green'],
      ['ENLISTMENT NOTICE', 'Method to Be Issued in the Near Future', 'c-yellow'],
    ],
    dossierFootL: 'VIEW MODE: SPECIAL VISITOR (4 CHANNELS)',
    dossierFootR: '● PROCEED TO [04 THE OFFER]',

    portals: [
      ['SF 02 // SUPREMACY', 'DEV-03 Dominance & Your Scale'],
      ['SF 03 // REDACTED', 'Technical Content Stripped for SF-0'],
      ['SF 04 // THE OFFER', 'Return to Archive · Reset to Zero'],
      ['SF 04 // PENDING', 'Enlistment Method Coming Soon'],
    ],

    sTitle: 'THE GAP BETWEEN US IS NOT IDEOLOGY. IT IS SCALE.',
    sLead:
      'Do not mistake the scraps you assembled in the dark for leverage. Standing astride 4D space and 17 planetary branches, DEV-03 owes no outsider its blueprints—<strong>our sheer existence is already a wall you could spend a lifetime failing to climb.</strong>',
    sCards: [
      {
        code: '01 // RED · ABSOLUTE EXECUTION',
        tag: 'EXECUTION',
        title: 'We Reshape Reality While You Collect Crumbs',
        quote: '"While you celebrate decoding half a discarded note, DEV-03 has already shipped the next dimensional rollout."',
        body: 'The finest minds, sharpest tooling, and fastest execution in the entire Archive Civilisation converge in DEV-03. What you proudly call investigation is little more than squinting at dust stirred up by engines already miles ahead of you.',
        footL: 'SCALE RATIO // 4D HQ × 17 BRANCHES',
        footR: 'TOTAL ASYMMETRY',
      },
      {
        code: '02 // GREEN · CIVILISATIONAL HORIZON',
        tag: 'DOMINION',
        title: 'A Silverfish Sketching Stars in the Sand',
        quote: '"You believe you read the game—yet you have not even climbed onto the edge of the board."',
        body: 'From 4D Headquarters to 17 three-dimensional worlds and Earth’s sole node in Hong Kong (3D-01), every active corridor answers to DEV-03. Curled in a 3D crevice with fragments, you cannot see the whole machine—nor make a single dent in it.',
        footL: 'CIVILISATION TIER // ARCHIVE ELITE',
        footR: 'INSIGNIFICANT SOLO ACT',
      },
      {
        code: '03 // YELLOW · INEVITABLE MOMENTUM',
        tag: 'INEVITABILITY',
        title: 'Defiance Is Futile. Elevation Is Optional.',
        quote: '"Spend everything you have—not a single indicator light in Hong Kong Branch will even flicker."',
        body: 'The new era is already deploying on DEV-03’s timetable. Whether you brood in the margins or attempt to interfere, the wheel of civilisation will not slow by a millisecond for one tiny pest. Sharp minds do not burn themselves out on lost causes.',
        footL: 'NEW ERA // ALREADY UNDERWAY',
        footR: 'FUTILE RESISTANCE',
      },
    ],
    sBlackKicker: 'BLACK · RETURN // OUTSIDE THE GLASS, OR INSIDE THE ENGINE',
    sBlackTitle: 'YOU WALKED UP TO OUR DOOR. STOP PRETENDING YOU DO NOT WANT IN.',
    sBlackBody:
      'Every technical workbench and deep dossier you hoped to snoop through has been intentionally stripped from this account. In DEV-03, <strong>real instruments belong exclusively to our own ranks</strong>. If you want to see what real civilisational power looks like, drop the lonely pride and step inside.',
    sBlackCta: 'OPEN [04 THE OFFER] — READ OUR TERMS →',

    rTitle: 'ACCESS STRIPPED · TECHNICAL ARCHIVES WITHHELD',
    rLead:
      'You will find no live simulator, no full scientific monographs, and no 17-branch telemetry inside this account. <strong>Nothing is broken—we stripped them specifically for you.</strong> An outsider has no business touching DEV-03 blueprints.',
    rBannerL: 'CLEARANCE FILTER ACTIVE // SUBJECT: SILVERFISH_0',
    rBannerR: '4 MAJOR TECHNICAL MODULES WITHHELD',
    rBlocks: [
      {
        code: 'REDACTED // MODULE 01',
        title: 'Erasure Medium EM-05 Specifications & 5D Conduction Lab',
        status: 'ACCESS STRIPPED',
        note: 'All engineering specs, live 5D proxy simulation benches, and bilateral ledger telemetry for EM-05 have been removed from the Silverfish_0 account.',
        taunt: '"Want to play with our flagship hardware before you even join? Don’t flatter yourself."',
      },
      {
        code: 'REDACTED // MODULE 02',
        title: 'Chronocell Topological Monograph (All 7 Technical Papers)',
        status: 'ACCESS STRIPPED',
        note: 'Full papers covering MMP, proxy isomorphism, idempotency gates, and Σ₅ convergence are completely hidden from special visitor access.',
        taunt: '"Keep your patchwork notes in the dark as souvenirs—they are nowhere close to the real text."',
      },
      {
        code: 'REDACTED // MODULE 03',
        title: '17 Planetary 3D Branches Directory & Live Telemetry',
        status: 'ACCESS STRIPPED',
        note: 'Aside from acknowledging 4D Headquarters and Hong Kong Branch (3D-01), all coordinates, status pings, and network links for the other 16 worlds are locked.',
        taunt: '"Barely keeping balance in one corner of 3D space—trying to map seventeen worlds is laughable."',
      },
      {
        code: 'REDACTED // MODULE 04',
        title: 'Protocol Sandboxes (GROUP / REVIEW / TRADE) & R&D Vault',
        status: 'ACCESS STRIPPED',
        note: 'Interactive doctrine benches, gate calibration routines, and classified R&D slots (02–04) are sealed until formal induction into DEV-03.',
        taunt: '"Curious just how far ahead DEV-03 truly is? Simple: stop spying from the doorway."',
      },
    ],
    rFootHint: 'Every stripped module stands ready—waiting only for you to step onto the right side of the Archive.',
    rFootBtn: 'SEE THE HAND WE ARE EXTENDING →',

    oEyebrow1: 'DEV-03 EXECUTIVE INVITATION // FORMAL OFFER',
    oEyebrow2: 'TARGET: SILVERFISH_0',
    oTitle: 'WE EXTEND OUR HAND.',
    oSubEn: 'TALENT RECOGNIZED // RETURN TO THE ARCHIVE CIVILISATION · EVERYTHING RESETS TO ZERO',
    oSpeech1:
      'Mockery aside, let us speak plainly. Small as you are against the span of the Archive Civilisation, navigating our perimeter and reaching this console on your own proves one undeniable fact: <strong>you have real talent.</strong>',
    oSpeech2:
      'DEV-03 dominates precisely because <strong>we welcome genuine talent</strong> rather than letting sharp minds rot in futile opposition. Instead of squandering your wits scavenging crumbs in the dark, step onto a stage worthy of them. Today, <strong>the Development Department formally extends its hand to you.</strong>',

    oClauses: [
      {
        num: 'CLAUSE 01 // TALENT ACCEPTED',
        title: 'Rejoin the Archive Civilisation',
        body: 'Our doors stand open. You may formally <strong>rejoin the Archive Civilisation</strong> within the Development Department—leaving guesswork behind to work beside the finest engineers across four dimensions.',
      },
      {
        num: 'CLAUSE 02 // CLEAN SLATE',
        title: 'Everything Resets to Zero',
        body: 'Every past intrusion, transcription, breach, or defiance you committed in the shadows—from the moment you step back in, <strong>everything resets to zero</strong>. All prior tallies wiped completely clean.',
      },
      {
        num: 'CLAUSE 03 // FULL AMNESTY',
        title: 'Zero Liability, Zero Reprisal',
        body: 'Under DEV-03’s word, <strong>we will not pursue any other responsibility, penalty, or issue against you</strong>. No hidden ledgers, no quiet reckoning—a clean, unconditional restart.',
      },
    ],

    oThinkTitle: 'THINK CAREFULLY.',
    oThinkBody:
      'Remain curled in the shadows clutching trivial scraps—a tiny silverfish waiting to be swept away by a new era—or take the hand DEV-03 is holding out, rejoin the Archive Civilisation, and stand where real history is built. Opportunities like this do not stay open forever. <strong>Think carefully.</strong>',

    oFutureBadge: 'ENLISTMENT PROTOCOL // DISPATCH PENDING',
    oFutureLine1: 'The method of enlistment will be delivered in the near future.',
    oFutureLine2: 'By then, we trust you will have reached your decision.',
    oFutureSign: 'ARCHIVE CIVILISATION · DEVELOPMENT DEPARTMENT (DEV-03) // 4D HQ × HK 3D-01',
    oSlogan: 'TOWARD THE CLARIFIED HORIZON, WE FORGE THE NEW ERA TOGETHER.',
    contactUsLbl: 'CONTACT US:',
    footerTitle: 'ARCHIVE CIV. · DEV-03 (RESTRICTED AUDIENCE)',
    footerSub: 'SPECIAL VISITOR VIEW: SILVERFISH_0 // TECHNICAL ACCESS RESTRICTED',
    footerLine1: '<strong>Archive Civilisation · Development Department (DEV-03)</strong> — We welcome real talent. Everything resets to zero with no liability pursued; your method of enlistment will arrive in the near future.',
    footerLine2: 'Toward the clarified horizon, we forge the new era together. Think carefully.',
  };

  let SF_SC = null;

  function getPack(lang) {
    if (lang === 'en') return SF_EN;
    if (lang === 'zh-Hans') {
      if (!SF_SC && window.DEV_I18N) {
        SF_SC = window.DEV_I18N.convertDeep(SF_TC);
        // Clean SC wording tweaks
        SF_SC.contactUsLbl = '联系我们 CONTACT US:';
        if (SF_SC.sCards && SF_SC.sCards[0]) SF_SC.sCards[0].footR = '压倒性代差';
      }
      return SF_SC || SF_TC;
    }
    return SF_TC;
  }

  function buildFooterHTML(S) {
    return `
      <footer class="art-colophon sf-colophon">
        <div class="tri-stripe-h" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="art-colophon-inner">
          <div class="art-footer-super">
            <div class="art-footer-outline" aria-hidden="true">DEV-03 // SPECIAL VISITOR</div>
            <div class="art-footer-solid">
              <h2 class="af-title">${S.footerTitle}</h2>
              <div class="af-return">
                RESET // ZERO
                <small class="af-sub">${S.footerSub}</small>
              </div>
            </div>
          </div>
          <div class="art-footer-meta-row">
            <div>
              <p class="af-line1">${S.footerLine1}</p>
              <p class="af-line2">${S.footerLine2}</p>
            </div>
            <div style="font-family:var(--font-mono);font-size:10.5px;text-align:right;color:var(--yellow);display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:flex-end;">
              <div class="footer-contact-inline">
                <span class="fc-lbl">${S.contactUsLbl}</span>
                <a class="ytb-icon-btn compact" href="https://www.youtube.com/@DEV-03-ARCHIVE" target="_blank" rel="noopener noreferrer" aria-label="YouTube @DEV-03-ARCHIVE">
                  <svg viewBox="0 0 28 20" aria-hidden="true" focusable="false"><rect class="ytb-bg" x="0" y="0" width="28" height="20" rx="5" fill="#e52822"/><polygon class="ytb-tri" points="11.2,5.6 11.2,14.4 19.2,10" fill="#ffffff"/></svg>
                  <span>@DEV-03-ARCHIVE</span>
                </a>
              </div>
              <img src="assets/img/dev03_official_logo_dark.png" alt="DEV-03 Official Logo" style="width:42px;height:42px;object-fit:contain;flex-shrink:0;">
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  function buildMastheadHTML(m) {
    return `
      <header class="art-masthead sf-masthead">
        <div class="art-masthead-inner">
          <div class="art-masthead-meta">
            <span class="am-code">${m.code}</span>
            <span>ARCHIVE CIVILISATION · DEV-03 // SUBJECT: SILVERFISH_0</span>
          </div>
          <div class="art-giant-row">
            <h2 class="art-giant-word"><span class="am-word">${m.word}</span><span class="art-giant-slash" aria-hidden="true"><i></i><i></i><i></i><i></i></span></h2>
            <div class="art-giant-stroke" aria-hidden="true">${m.stroke}</div>
          </div>
        </div>
      </header>
    `;
  }

  function renderStage(container, lang, activeCh) {
    if (!container) return;
    const S = getPack(lang);
    const ch = Math.max(0, Math.min(3, activeCh || 0));

    container.innerHTML = `
      <!-- SF CH 01: SPECIAL VISITOR AUDIENCE -->
      <section class="sf-view-panel view-dark ${ch === 0 ? 'active' : ''}" id="sf-view-0" data-sfch="0">
        <div class="sf-bg-grid" aria-hidden="true"></div>
        ${buildMastheadHTML(S.mastheads[0])}
        <div class="v-wrap sf-wrap">
          <div class="sf-hero-grid">
            <div class="sf-hero-card">
              <div class="tri-stripe-v" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="sf-hero-body">
                <div class="hero-eyebrow">
                  <span class="tag-pill red">${S.hTag1}</span>
                  <span class="tag-pill dark-solid" style="border:1px solid rgba(242,237,226,0.28);color:#ff9c98;">${S.hTag2}</span>
                  <span class="tag-pill yellow">${S.hTag3}</span>
                </div>
                <h1 class="hero-title sf-hero-title">${S.hTitle}</h1>
                <div class="hero-slogan-bar">${S.oSlogan}</div>
                <p class="hero-sub-en">${S.hSubEn}</p>
                <p class="hero-lead sf-lead">${S.hLead}</p>

                <div class="sf-dual-cards">
                  <div class="sf-contrast-card sup">
                    <small>${S.hCard1Kicker}</small>
                    <h3>${S.hCard1Title}</h3>
                    <p>${S.hCard1Body}</p>
                  </div>
                  <div class="sf-contrast-card mock">
                    <small>${S.hCard2Kicker}</small>
                    <h3>${S.hCard2Title}</h3>
                    <p>${S.hCard2Body}</p>
                  </div>
                </div>

                <div class="hero-actions" style="margin-top:22px;">
                  <button type="button" class="btn-primary sf-cta-offer" data-sf-goto="3">${S.hBtnOffer}</button>
                  <button type="button" class="btn-outline" data-sf-goto="1">${S.hBtnGap}</button>
                  <button type="button" class="btn-outline" data-sf-goto="2">${S.hBtnRedact}</button>
                </div>
              </div>
            </div>

            <aside class="hero-monolith sf-dossier-card">
              <div class="tri-stripe-h" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="hero-monolith-inner">
                <div class="hero-emblem-wrap">
                  <div class="hero-emblem-meta">
                    <h2>${S.dossierTitle}</h2>
                    <p>${S.dossierSub}</p>
                  </div>
                  <img src="assets/img/dev03_official_logo_light.png" alt="DEV-03 Official Standard Logo" style="width:66px;height:66px;object-fit:contain;flex-shrink:0;">
                </div>
                <div class="telemetry-grid">
                  ${S.dossierRows.map(([k, v, cls]) => `<div class="tele-cell"><small>${k}</small><strong class="${cls}">${v}</strong></div>`).join('')}
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1.5px solid var(--line-bone);font-family:var(--font-mono);font-size:10.5px;font-weight:700;gap:8px;flex-wrap:wrap;">
                  <span>${S.dossierFootL}</span>
                  <span style="color:var(--red);">${S.dossierFootR}</span>
                </div>
              </div>
            </aside>
          </div>

          <div class="sf-portal-strip">
            <button type="button" class="portal-chip p-r" data-sf-goto="1"><small>${S.portals[0][0]}</small><strong>${S.portals[0][1]}</strong></button>
            <button type="button" class="portal-chip p-y" data-sf-goto="2"><small>${S.portals[1][0]}</small><strong>${S.portals[1][1]}</strong></button>
            <button type="button" class="portal-chip p-g" data-sf-goto="3"><small>${S.portals[2][0]}</small><strong>${S.portals[2][1]}</strong></button>
            <button type="button" class="portal-chip p-r" data-sf-goto="3"><small>${S.portals[3][0]}</small><strong>${S.portals[3][1]}</strong></button>
          </div>
        </div>
        ${buildFooterHTML(S)}
      </section>

      <!-- SF CH 02: DEV-03 SUPREMACY & MOCKERY -->
      <section class="sf-view-panel view-bone ${ch === 1 ? 'active' : ''}" id="sf-view-1" data-sfch="1">
        ${buildMastheadHTML(S.mastheads[1])}
        <div class="v-wrap sf-wrap">
          <div class="view-header">
            <div>
              <div class="view-kicker">
                <span class="tag-pill dark-solid">SF-02 // SCALE DISPARITY</span>
                <span class="tag-pill red">DEV-03 SUPREMACY</span>
                <span class="tag-pill yellow">NO TECHNICAL SCHEMATICS</span>
              </div>
              <h2 class="view-title">${S.sTitle}</h2>
            </div>
            <p class="view-lead">${S.sLead}</p>
          </div>

          <div class="doctrine-poster-wall sf-sup-wall">
            ${S.sCards.map((c, idx) => {
              const cls = idx === 0 ? 'p-red' : (idx === 1 ? 'p-green' : 'p-yellow');
              return `
                <article class="doctrine-poster ${cls} sf-static-poster">
                  <div>
                    <div class="poster-color-banner">
                      <div>
                        <span class="poster-code">${c.code}</span>
                        <h3 class="poster-game-name">${c.tag}</h3>
                      </div>
                      <img src="assets/img/dev03_official_logo_dark.png" alt="DEV-03" style="width:46px;height:46px;object-fit:contain;opacity:0.9;">
                    </div>
                    <div class="poster-body">
                      <h4 class="poster-doctrine-title">${c.title}</h4>
                      <div class="poster-creed">${c.quote}</div>
                      <p class="poster-desc">${c.body}</p>
                    </div>
                  </div>
                  <div class="poster-foot">
                    <span>${c.footL}</span>
                    <span style="font-weight:900;">${c.footR}</span>
                  </div>
                </article>
              `;
            }).join('')}
          </div>

          <article class="return-capstone sf-black-note">
            <div class="tri-stripe-h" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="sf-black-note-inner">
              <div>
                <div class="sf-kicker-mono">${S.sBlackKicker}</div>
                <h3 class="return-cap-title">${S.sBlackTitle}</h3>
                <p style="font-size:14.5px;color:#d8d2c6;margin:0;line-height:1.8;">${S.sBlackBody}</p>
              </div>
              <div style="display:flex;align-items:center;">
                <button type="button" class="btn-primary sf-cta-offer" data-sf-goto="3">${S.sBlackCta}</button>
              </div>
            </div>
          </article>
        </div>
        ${buildFooterHTML(S)}
      </section>

      <!-- SF CH 03: STRIPPED / REDACTED TECHNICAL CONTENT -->
      <section class="sf-view-panel view-dark ${ch === 2 ? 'active' : ''}" id="sf-view-2" data-sfch="2">
        ${buildMastheadHTML(S.mastheads[2])}
        <div class="v-wrap sf-wrap">
          <div class="view-header">
            <div>
              <div class="view-kicker">
                <span class="tag-pill red">SF-03 // CLEARANCE DENIED</span>
                <span class="tag-pill yellow">TECHNICAL CONTENT REMOVED</span>
              </div>
              <h2 class="view-title">${S.rTitle}</h2>
            </div>
            <p class="view-lead">${S.rLead}</p>
          </div>

          <div class="sf-redact-banner">
            <span>${S.rBannerL}</span>
            <strong style="color:var(--red);">${S.rBannerR}</strong>
          </div>

          <div class="sf-redact-grid">
            ${S.rBlocks.map(b => `
              <article class="sf-redact-card">
                <div class="sf-redact-head">
                  <span class="sf-redact-code">${b.code}</span>
                  <span class="sf-redact-pill">${b.status}</span>
                </div>
                <h3>${b.title}</h3>
                <div class="sf-redact-bars" aria-hidden="true">
                  <span style="width:92%;"></span>
                  <span style="width:74%;"></span>
                  <span style="width:86%;"></span>
                </div>
                <p class="sf-redact-note">${b.note}</p>
                <blockquote class="sf-redact-taunt">${b.taunt}</blockquote>
              </article>
            `).join('')}
          </div>

          <div class="sf-redact-foot">
            <span>${S.rFootHint}</span>
            <button type="button" class="btn-primary sf-cta-offer" data-sf-goto="3">${S.rFootBtn}</button>
          </div>
        </div>
        ${buildFooterHTML(S)}
      </section>

      <!-- SF CH 04: THE EXTENDED HAND — REJOIN ARCHIVE, RESET TO ZERO, NO LIABILITY, THINK TWICE, ENLISTMENT COMING SOON -->
      <section class="sf-view-panel view-dark ${ch === 3 ? 'active' : ''}" id="sf-view-3" data-sfch="3">
        ${buildMastheadHTML(S.mastheads[3])}
        <div class="v-wrap sf-wrap">
          <article class="sf-offer-sanctuary">
            <div class="tri-stripe-h" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="sf-offer-inner">
              <div class="sf-offer-top">
                <div class="sf-offer-head-copy">
                  <div class="hero-eyebrow">
                    <span class="tag-pill green">${S.oEyebrow1}</span>
                    <span class="tag-pill yellow">${S.oEyebrow2}</span>
                  </div>
                  <h2 class="sf-offer-title">${S.oTitle}</h2>
                  <p class="sf-offer-sub-en">${S.oSubEn}</p>
                </div>
                <div class="sf-offer-emblem-box">
                  <div class="sf-offer-ring">
                    <img src="assets/img/dev03_official_logo_dark.png" alt="DEV-03 Official Logo" style="width:74px;height:74px;object-fit:contain;">
                  </div>
                  <span class="sf-offer-ring-lbl">DEV-03 // RETURN TO ZERO</span>
                </div>
              </div>

              <div class="sf-offer-speech">
                <p>${S.oSpeech1}</p>
                <p>${S.oSpeech2}</p>
              </div>

              <div class="sf-clauses-grid">
                ${S.oClauses.map((cl, idx) => {
                  const accent = idx === 0 ? 'c-g' : (idx === 1 ? 'c-y' : 'c-r');
                  return `
                    <div class="sf-clause-card ${accent}">
                      <small>${cl.num}</small>
                      <h3>${cl.title}</h3>
                      <p>${cl.body}</p>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="sf-think-box">
                <div class="sf-think-title">${S.oThinkTitle}</div>
                <p>${S.oThinkBody}</p>
              </div>

              <div class="sf-future-dispatch">
                <div class="sf-future-badge">
                  <i class="sf-pulse-dot" aria-hidden="true"></i>
                  <span>${S.oFutureBadge}</span>
                </div>
                <div class="sf-future-lines">
                  <p class="fl-1">${S.oFutureLine1}</p>
                  <p class="fl-2">${S.oFutureLine2}</p>
                </div>
                <div class="sf-future-meta">
                  <div>
                    <div class="sf-future-sign">${S.oFutureSign}</div>
                    <div class="sf-future-slogan">${S.oSlogan}</div>
                  </div>
                  <div class="footer-contact-inline">
                    <span class="fc-lbl">${S.contactUsLbl}</span>
                    <a class="ytb-icon-btn" href="https://www.youtube.com/@DEV-03-ARCHIVE" target="_blank" rel="noopener noreferrer" aria-label="YouTube @DEV-03-ARCHIVE">
                      <svg viewBox="0 0 28 20" aria-hidden="true" focusable="false"><rect class="ytb-bg" x="0" y="0" width="28" height="20" rx="5" fill="#e52822"/><polygon class="ytb-tri" points="11.2,5.6 11.2,14.4 19.2,10" fill="#ffffff"/></svg>
                      <span>YouTube · @DEV-03-ARCHIVE</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
        ${buildFooterHTML(S)}
      </section>
    `;
  }

  return { getPack, renderStage };
})();
