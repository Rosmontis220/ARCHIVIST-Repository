/* ==========================================================================
   i18n.js — Complete Trilingual Localization (zh-Hant / zh-Hans / en)
   + 4D Headquarters & 17 Planetary 3D Branches Directory
   ========================================================================== */

window.DEV_I18N = (() => {
  // Exact Traditional -> Simplified character map for seamless lossless UI text conversion
  // (plus explicit vocabulary overrides where HK-TC and CN-SC differ in wording)
  const T2S_PHRASES = [
    ['檔案文明', '档案文明'], ['開發部', '开发部'], ['香港分部', '香港分部'], ['香港部', '香港部'],
    ['四維總部', '四维总部'], ['四維空間', '四维空间'], ['三維空間', '三维空间'],
    ['時細胞', '时细胞'], ['抹除體', '抹除体'], ['大黃昏', '大黄昏'], ['巨爆大黃昏', '巨爆大黄昏'],
    ['歸檔所', '归档所'], ['複核室', '复核室'], ['忠誠', '忠诚'], ['歸返', '归返'],
    ['無知情執行', '无知情执行'], ['全時態映射歸併', '全时态映射归并'], ['盲續', '盲续'],
    ['郵路', '邮路'], ['實幹', '实干'], ['網絡', '网络'], ['瀏覽器', '浏览器'],
    ['資訊', '信息'], ['檢閱', '检阅'], ['雙向', '双向'], ['單向', '单向'],
    ['靜默', '静默'], ['憑證', '凭证'], ['賬簿', '账簿'], ['帳簿', '账簿'],
    ['圖紙', '图纸'], ['繼電器', '继电器'], ['聲學', '声学'], ['調諧', '调谐'],
    ['員額', '员额'], ['編制', '编制'], ['值守', '值守'], ['錨點', '锚点'],
    ['雜湊', '哈希'], ['權杖', '令牌'], ['冪等', '幂等'], ['閘門', '闸门'],
    ['試驗台', '试验台'], ['規格', '规格'], ['彙出', '导出'], ['匯出', '导出'],
    ['本機', '本地'], ['離線', '离线'], ['繁體', '繁体'], ['簡體', '简体'],
    ['點擊', '点击'], ['切換', '切换'], ['啟動', '启动'], ['暫停', '暂停'],
    ['播放', '播放'], ['音效', '音效'], ['總覽', '总览'], ['目錄', '目录'],
    ['產品', '产品'], ['簡報', '简报'], ['文庫', '文库'], ['遷徙紀', '迁徙纪'],
    ['原則', '原则'], ['編組', '编组'], ['實作', '实作'], ['實證', '实证'],
    ['對價', '对价'], ['守恆', '守恒'], ['結算', '结算'], ['清算', '清算'],
    ['處置', '处置'], ['標記', '标记'], ['越界', '越界'], ['懸掛', '悬挂'],
    ['閉合', '闭合'], ['邊界', '边界'], ['切斷', '切断'], ['殘餘', '残余'],
    ['連續性', '连续性'], ['見證', '见证'], ['拓撲', '拓扑'], ['偏序', '偏序'],
    ['構建', '构建'], ['構造', '构造'], ['同構', '同构'], ['轉譯', '转译'],
    ['衰減', '衰减'], ['虔誠', '虔诚'], ['祈禱', '祈祷'], ['意願', '意愿'],
    ['張量', '张量'], ['雙邊', '双边'], ['紀錄', '记录'], ['記錄', '记录'],
    ['載體', '载体'], ['錨域', '锚域'], ['觀察者', '观察者'], ['親歷', '亲历'],
    ['捕獲', '捕获'], ['發佈', '发布'], ['參與', '参与'], ['書信', '书信'],
    ['記憶', '记忆'], ['終端', '终端'], ['郵遞員', '邮递员'], ['傷疤', '伤疤'],
    ['瘢痕', '瘢痕'], ['癒合', '愈合'], ['抽動', '抽动'], ['鑑證', '鉴证'],
    ['附錄', '附录'], ['閾限', '阈限'], ['肖像', '肖像'], ['擬人', '拟人'],
    ['幾何', '几何'], ['規範', '规范'], ['軌道', '轨道'], ['行星', '行星'],
    ['星球', '星球'], ['衛星', '卫星'], ['恆星', '恒星'], ['星域', '星域'],
    ['統籌', '统筹'], ['中樞', '中枢'], ['節點', '节点'], ['據點', '据点'],
    ['備援', '备援'], ['壓縮', '压缩'], ['遠程', '远程'], ['遠距', '远距'],
    ['燈塔', '灯塔'], ['邊哨', '边哨'], ['測繪', '测绘'], ['校時', '校时'],
    ['罹難', '罹难'], ['撤離', '撤离'], ['斷訊', '断讯'], ['斷代', '断代'],
    ['遺失', '遗失'], ['棄守', '弃守'], ['殘響', '残响'], ['孤信', '孤信'],
    ['誓約', '誓约'], ['誓詞', '誓词'], ['緊缺', '紧缺'], ['招聘', '招聘'],
    ['職位', '职位'], ['學徒', '学徒'], ['工程師', '工程师'], ['設計師', '设计师'],
    ['勘誤', '勘误'], ['質疑', '质疑'], ['建議', '建议'], ['意見', '意见'],
    ['草稿', '草稿'], ['支持與反對', '支持与反对'], ['不斷創新和突破的動力', '不断创新和突破的动力'],
    ['正在不斷的研發', '正在不断的研发'], ['萬能卡', '万能卡'], ['對決', '对决'],
    ['盜版', '盗版'], ['嘲諷', '嘲讽'], ['額度', '额度'], ['耗盡', '耗尽'],
    ['處決', '处决'], ['獵槍', '猎枪'], ['終局', '终局'], ['壓板', '压板'],
    ['鑰匙', '钥匙'], ['立體', '立体'], ['推箱', '推箱'], ['機關', '机关'],
    ['檢查點', '检查点'], ['存檔', '存档'], ['退色', '退色'], ['剝離', '剥离'],
    ['順序', '顺序'], ['門禁', '门禁'], ['密鑰', '密钥'], ['解密', '解密'],
    ['蟲潮', '虫潮'], ['蠹巢', '蠹巢'], ['守墓人', '守墓人'], ['破壞', '破坏'],
    ['跑酷', '跑酷'], ['彈幕', '弹幕'], ['電梯', '电梯'], ['懸橋', '悬桥'],
    ['櫃架', '柜架'], ['書架', '书架'], ['案卷', '案卷'], ['錯置', '错置'],
    ['缺漏', '缺漏'], ['欄位', '字段'], ['敘事', '叙事'], ['遺棄', '遗弃'],
    ['疊印', '叠印'], ['收束', '收束'], ['承載', '承载'], ['遮蔽', '遮蔽'],
    ['共振', '共振'], ['校準', '校准'], ['濾波', '滤波'], ['陣列', '阵列'],
    ['冗餘', '冗余'], ['模組', '模块'], ['沙盒', '沙盒'], ['重演', '重演'],
    ['點選', '点选'], ['選單', '菜单'], ['頻道', '频道'], ['視角', '视角'],
    ['頁面', '页面'], ['頁頭', '页头'], ['頁腳', '页脚'], ['導覽', '导航'],
    ['預覽', '预览'], ['系統', '系统'], ['終點', '终点'], ['實體', '实体'],
    ['結構', '结构'], ['關聯', '关联'], ['邏輯', '逻辑'], ['動效', '动效'],
    ['動畫', '动画'], ['進度', '进度'], ['階段', '阶段'], ['路線', '路线'],
    ['演播', '演播'], ['標註', '标注'], ['聯署', '联署'], ['核准', '核准'],
    ['調度', '调度'], ['管線', '管线'], ['總責', '总责'], ['現行', '现行'],
    ['唯一', '唯一'], ['量產', '量产'], ['型號', '型号'], ['封存', '封存'],
    ['研發', '研发'], ['測試', '测试'], ['驗證', '验证'], ['實地', '实地'],
    ['審批', '审批'], ['層級', '层级'], ['架構', '架构'], ['基礎設施', '基础设施'],
    ['維多利亞港', '维多利亚港'], ['中國香港', '中国香港'], ['地球', '地球'],
    ['請', '请'], ['於', '于'], ['與', '与'], ['為', '为'], ['無', '无'],
    ['從', '从'], ['對', '对'], ['時', '时'], ['間', '间'], ['開', '开'],
    ['關', '关'], ['門', '门'], ['問', '问'], ['聞', '闻'], ['聽', '听'],
    ['說', '说'], ['話', '话'], ['語', '语'], ['讀', '读'], ['寫', '写'],
    ['記', '记'], ['議', '议'], ['論', '论'], ['證', '证'], ['識', '识'],
    ['試', '试'], ['驗', '验'], ['設', '设'], ['計', '计'], ['許', '许'],
    ['訴', '诉'], ['譯', '译'], ['該', '该'], ['詳', '详'], ['調', '调'],
    ['談', '谈'], ['變', '变'], ['讓', '让'], ['觀', '观'], ['見', '见'],
    ['視', '视'], ['覺', '觉'], ['覽', '览'], ['規', '规'], ['親', '亲'],
    ['現', '现'], ['環', '环'], ['電', '电'], ['機', '机'], ['構', '构'],
    ['標', '标'], ['檔', '档'], ['檢', '检'], ['權', '权'], ['條', '条'],
    ['極', '极'], ['樣', '样'], ['橋', '桥'], ['櫃', '柜'], ['槍', '枪'],
    ['樹', '树'], ['樓', '楼'], ['欄', '栏'], ['氣', '气'], ['決', '决'],
    ['沒', '没'], ['測', '测'], ['濟', '济'], ['淺', '浅'], ['潛', '潜'],
    ['滅', '灭'], ['災', '灾'], ['點', '点'], ['熱', '热'], ['燒', '烧'],
    ['燈', '灯'], ['營', '营'], ['獨', '独'], ['獵', '猎'], ['獻', '献'],
    ['狀', '状'], ['猶', '犹'], ['產', '产'], ['畢', '毕'], ['畫', '画'],
    ['異', '异'], ['當', '当'], ['療', '疗'], ['監', '监'], ['蓋', '盖'],
    ['盤', '盘'], ['眾', '众'], ['確', '确'], ['碼', '码'], ['礙', '碍'],
    ['離', '离'], ['種', '种'], ['積', '积'], ['稱', '称'], ['穩', '稳'],
    ['窮', '穷'], ['筆', '笔'], ['簽', '签'], ['簡', '简'], ['節', '节'],
    ['範', '范'], ['類', '类'], ['斷', '断'], ['舊', '旧'], ['歷', '历'],
    ['歸', '归'], ['殘', '残'], ['毀', '毁'], ['殺', '杀'], ['歲', '岁'],
    ['驅', '驱'], ['駐', '驻'], ['驚', '惊'], ['魚', '鱼'], ['鮮', '鲜'],
    ['鳴', '鸣'], ['齊', '齐'], ['龍', '龙'], ['嚴', '严'], ['喪', '丧'],
    ['臨', '临'], ['舉', '举'], ['義', '义'], ['樂', '乐'], ['習', '习'],
    ['鄉', '乡'], ['書', '书'], ['買', '买'], ['亂', '乱'], ['爭', '争'],
    ['虧', '亏'], ['雲', '云'], ['僅', '仅'], ['儀', '仪'], ['們', '们'],
    ['價', '价'], ['優', '优'], ['會', '会'], ['偉', '伟'], ['傳', '传'],
    ['傷', '伤'], ['倫', '伦'], ['偽', '伪'], ['體', '体'], ['餘', '余'],
    ['偵', '侦'], ['側', '侧'], ['債', '债'], ['傾', '倾'], ['償', '偿'],
    ['儲', '储'], ['兒', '儿'], ['興', '兴'], ['養', '养'], ['內', '内'],
    ['冊', '册'], ['軍', '军'], ['衝', '冲'], ['況', '况'], ['凍', '冻'],
    ['淨', '净'], ['準', '准'], ['涼', '凉'], ['減', '减'], ['幾', '几'],
    ['憑', '凭'], ['擊', '击'], ['鑿', '凿'], ['劃', '划'], ['則', '则'],
    ['剛', '刚'], ['創', '创'], ['刪', '删'], ['別', '别'], ['劍', '剑'],
    ['剝', '剥'], ['劇', '剧'], ['勸', '劝'], ['辦', '办'], ['務', '务'],
    ['動', '动'], ['勵', '励'], ['勁', '劲'], ['勞', '劳'], ['勢', '势'],
    ['區', '区'], ['醫', '医'], ['華', '华'], ['協', '协'], ['單', '单'],
    ['賣', '卖'], ['衛', '卫'], ['卻', '却'], ['廠', '厂'], ['廳', '厅'],
    ['厲', '厉'], ['壓', '压'], ['厭', '厌'], ['參', '参'], ['雙', '双'],
    ['發', '发'], ['敘', '叙'], ['疊', '叠'], ['隻', '只'], ['臺', '台'],
    ['葉', '叶'], ['號', '号'], ['嘆', '叹'], ['啟', '启'], ['員', '员'],
    ['響', '响'], ['喚', '唤'], ['團', '团'], ['園', '园'], ['圍', '围'],
    ['圖', '图'], ['圓', '圆'], ['聖', '圣'], ['場', '场'], ['壞', '坏'],
    ['塊', '块'], ['堅', '坚'], ['壇', '坛'], ['墜', '坠'], ['報', '报'],
    ['執', '执'], ['擴', '扩'], ['掃', '扫'], ['揚', '扬'], ['聲', '声'],
    ['處', '处'], ['備', '备'], ['複', '复'], ['夠', '够'], ['頭', '头'],
    ['奪', '夺'], ['奮', '奋'], ['獎', '奖'], ['奧', '奥'], ['學', '学'],
    ['寧', '宁'], ['寶', '宝'], ['實', '实'], ['審', '审'], ['憲', '宪'],
    ['宮', '宫'], ['寬', '宽'], ['尋', '寻'], ['導', '导'], ['壽', '寿'],
    ['將', '将'], ['爾', '尔'], ['塵', '尘'], ['嘗', '尝'], ['盡', '尽'],
    ['層', '层'], ['屆', '届'], ['屬', '属'], ['屢', '屡'], ['嶼', '屿'],
    ['豈', '岂'], ['島', '岛'], ['嶺', '岭'], ['峽', '峡'], ['帶', '带'],
    ['幀', '帧'], ['幫', '帮'], ['廣', '广'], ['莊', '庄'], ['慶', '庆'],
    ['庫', '库'], ['應', '应'], ['廢', '废'], ['棄', '弃'], ['張', '张'],
    ['彌', '弥'], ['彎', '弯'], ['彈', '弹'], ['強', '强'], ['錄', '录'],
    ['徹', '彻'], ['徑', '径'], ['總', '总'], ['態', '态'], ['憐', '怜'],
    ['惡', '恶'], ['懸', '悬'], ['懼', '惧'], ['慘', '惨'], ['懲', '惩'],
    ['願', '愿'], ['戲', '戏'], ['戰', '战'], ['戶', '户'], ['擾', '扰'],
    ['護', '护'], ['擬', '拟'], ['擁', '拥'], ['攔', '拦'], ['擇', '择'],
    ['擠', '挤'], ['揮', '挥'], ['損', '损'], ['換', '换'], ['據', '据'],
    ['擺', '摆'], ['搖', '摇'], ['攝', '摄'], ['敵', '敌'], ['斂', '敛'],
    ['數', '数'], ['斬', '斩'], ['曠', '旷'], ['晉', '晋'], ['曉', '晓'],
    ['暫', '暂'], ['術', '术'], ['雜', '杂'], ['來', '来'], ['傑', '杰'],
    ['棧', '栈'], ['棟', '栋'], ['棲', '栖'], ['歡', '欢'], ['歐', '欧'],
    ['殲', '歼'], ['匯', '汇'], ['漢', '汉'], ['溝', '沟'], ['滄', '沧'],
    ['渾', '浑'], ['濃', '浓'], ['塗', '涂'], ['湧', '涌'], ['濤', '涛'],
    ['漲', '涨'], ['潤', '润'], ['澱', '淀'], ['淵', '渊'], ['漸', '渐'],
    ['滲', '渗'], ['滯', '滞'], ['滿', '满'], ['濾', '滤'], ['濱', '滨'],
    ['靈', '灵'], ['燦', '灿'], ['爐', '炉'], ['煉', '炼'], ['熾', '炽'],
    ['爛', '烂'], ['愛', '爱'], ['牆', '墙'], ['牽', '牵'], ['犧', '牺'],
    ['狹', '狭'], ['獄', '狱'], ['瑣', '琐'], ['暢', '畅'], ['疇', '畴'],
    ['皺', '皱'], ['睜', '睁'], ['矚', '瞩'], ['矯', '矫'], ['礦', '矿'],
    ['磚', '砖'], ['碩', '硕'], ['禮', '礼'], ['穢', '秽'], ['稅', '税'],
    ['竊', '窃'], ['窺', '窥'], ['競', '竞'], ['築', '筑'], ['篩', '筛'],
    ['籌', '筹'], ['籃', '篮'], ['糧', '粮'], ['緊', '紧'], ['糾', '纠'],
    ['紅', '红'], ['纖', '纤'], ['約', '约'], ['級', '级'], ['紀', '纪'],
    ['緯', '纬'], ['純', '纯'], ['綱', '纲'], ['納', '纳'], ['縱', '纵'],
    ['紛', '纷'], ['紙', '纸'], ['紋', '纹'], ['紐', '纽'], ['線', '线'],
    ['練', '练'], ['組', '组'], ['細', '细'], ['織', '织'], ['終', '终'],
    ['經', '经'], ['結', '结'], ['繞', '绕'], ['繪', '绘'], ['給', '给'],
    ['絡', '络'], ['絕', '绝'], ['絞', '绞'], ['統', '统'], ['繼', '继'],
    ['績', '绩'], ['緒', '绪'], ['續', '续'], ['繩', '绳'], ['維', '维'],
    ['綿', '绵'], ['綜', '综'], ['綠', '绿'], ['緩', '缓'], ['編', '编'],
    ['緣', '缘'], ['縫', '缝'], ['縮', '缩'], ['繳', '缴'], ['網', '网'],
    ['羅', '罗'], ['罰', '罚'], ['罷', '罢'], ['職', '职'], ['聯', '联'],
    ['聰', '聪'], ['肅', '肃'], ['膚', '肤'], ['腫', '肿'], ['脅', '胁'],
    ['勝', '胜'], ['脈', '脉'], ['臟', '脏'], ['腦', '脑'], ['脫', '脱'],
    ['臉', '脸'], ['騰', '腾'], ['艦', '舰'], ['艙', '舱'], ['艱', '艰'],
    ['藝', '艺'], ['蘆', '芦'], ['蒼', '苍'], ['蘇', '苏'], ['薦', '荐'],
    ['蕩', '荡'], ['榮', '荣'], ['藥', '药'], ['獲', '获'], ['藍', '蓝'],
    ['蘊', '蕴'], ['慮', '虑'], ['蟲', '虫'], ['雖', '虽'], ['蝕', '蚀'],
    ['補', '补'], ['襯', '衬'], ['裝', '装'], ['襲', '袭'], ['觸', '触'],
    ['譽', '誉'], ['訂', '订'], ['認', '认'], ['討', '讨'], ['訓', '训'],
    ['訊', '讯'], ['講', '讲'], ['諱', '讳'], ['訪', '访'], ['評', '评'],
    ['詐', '诈'], ['診', '诊'], ['詞', '词'], ['詩', '诗'], ['誠', '诚'],
    ['誕', '诞'], ['詢', '询'], ['誤', '误'], ['誘', '诱'], ['諸', '诸'],
    ['諾', '诺'], ['課', '课'], ['誰', '谁'], ['諒', '谅'], ['謀', '谋'],
    ['謂', '谓'], ['謎', '谜'], ['謝', '谢'], ['謹', '谨'], ['譜', '谱'],
    ['譴', '谴'], ['貝', '贝'], ['貞', '贞'], ['負', '负'], ['貢', '贡'],
    ['財', '财'], ['責', '责'], ['賢', '贤'], ['敗', '败'], ['貨', '货'],
    ['質', '质'], ['貧', '贫'], ['購', '购'], ['貫', '贯'], ['貼', '贴'],
    ['貴', '贵'], ['貸', '贷'], ['貿', '贸'], ['費', '费'], ['賀', '贺'],
    ['資', '资'], ['賦', '赋'], ['賭', '赌'], ['賞', '赏'], ['賜', '赐'],
    ['賠', '赔'], ['賴', '赖'], ['賺', '赚'], ['賽', '赛'], ['讚', '赞'],
    ['贈', '赠'], ['贏', '赢'], ['趕', '赶'], ['趨', '趋'], ['躍', '跃'],
    ['踐', '践'], ['蹤', '踪'], ['軀', '躯'], ['車', '车'], ['軌', '轨'],
    ['轉', '转'], ['輪', '轮'], ['軟', '软'], ['轟', '轰'], ['輕', '轻'],
    ['載', '载'], ['較', '较'], ['輔', '辅'], ['輛', '辆'], ['輩', '辈'],
    ['輝', '辉'], ['輯', '辑'], ['輸', '输'], ['轄', '辖'], ['辭', '辞'],
    ['辯', '辩'], ['邊', '边'], ['遼', '辽'], ['達', '达'], ['遷', '迁'],
    ['過', '过'], ['邁', '迈'], ['運', '运'], ['還', '还'], ['這', '这'],
    ['進', '进'], ['遠', '远'], ['違', '违'], ['連', '连'], ['遲', '迟'],
    ['跡', '迹'], ['適', '适'], ['選', '选'], ['遞', '递'], ['邏', '逻'],
    ['遺', '遗'], ['遙', '遥'], ['郵', '邮'], ['鄰', '邻'], ['釋', '释'],
    ['裡', '里'], ['裏', '里'], ['鑑', '鉴'], ['針', '针'], ['釘', '钉'],
    ['鐘', '钟'], ['鋼', '钢'], ['錄', '录'], ['鈴', '铃'], ['鐵', '铁'],
    ['鏈', '链'], ['銷', '销'], ['鎖', '锁'], ['鏽', '锈'], ['鋒', '锋'],
    ['銳', '锐'], ['錯', '错'], ['錦', '锦'], ['鍵', '键'], ['鍛', '锻'],
    ['鎮', '镇'], ['鏡', '镜'], ['長', '长'], ['閃', '闪'], ['閉', '闭'],
    ['闖', '闯'], ['閒', '闲'], ['悶', '闷'], ['鬧', '闹'], ['閥', '阀'],
    ['閣', '阁'], ['閱', '阅'], ['闊', '阔'], ['隊', '队'], ['陽', '阳'],
    ['陰', '阴'], ['陣', '阵'], ['階', '阶'], ['際', '际'], ['陸', '陆'],
    ['陳', '陈'], ['險', '险'], ['隨', '随'], ['隱', '隐'], ['隸', '隶'],
    ['難', '难'], ['霧', '雾'], ['靜', '静'], ['韻', '韵'], ['頁', '页'],
    ['頂', '顶'], ['頃', '顷'], ['項', '项'], ['順', '顺'], ['須', '须'],
    ['頑', '顽'], ['顧', '顾'], ['頓', '顿'], ['頒', '颁'], ['頌', '颂'],
    ['預', '预'], ['領', '领'], ['頗', '颇'], ['頻', '频'], ['顆', '颗'],
    ['題', '题'], ['顏', '颜'], ['額', '额'], ['顛', '颠'], ['風', '风'],
    ['飄', '飘'], ['飛', '飞'], ['飯', '饭'], ['飲', '饮'], ['飾', '饰'],
    ['飽', '饱'], ['館', '馆'], ['馬', '马'], ['駕', '驾'], ['駛', '驶'],
    ['黃', '黄'], ['齒', '齿'], ['齡', '龄'], ['龜', '龟'], ['幹', '干'],
    ['為', '为'], ['麼', '么'], ['於', '于'], ['劃', '划'], ['複', '复'],
    ['個', '个'], ['後', '后'], ['業', '业'], ['兩', '两'], ['橫', '横'],
    ['帳', '帐'], ['晝', '昼'], ['壯', '壮'], ['師', '师'], ['盞', '盏'],
    ['盪', '荡'], ['徵', '征'], ['專', '专'], ['檻', '槛'], ['倉', '仓'],
    ['燼', '烬'], ['澤', '泽'], ['裏', '里'], ['裡', '里'], ['彙', '汇'],
    ['登入', '登录'], ['並', '并'], ['誌', '志'], ['攜', '携'], ['築', '筑']
  ];

  function toSC(str) {
    if (!str || typeof str !== 'string') return str;
    let out = str;
    for (let i = 0; i < T2S_PHRASES.length; i++) {
      const [tc, sc] = T2S_PHRASES[i];
      if (out.includes(tc)) out = out.split(tc).join(sc);
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // 17 PLANETARY 3D BRANCHES UNDER 4D HEADQUARTERS (TC + EN; SC derived cleanly)
  // --------------------------------------------------------------------------
  const BRANCHES_17 = [
    {
      code: '3D-01', status: 'active', isHK: true,
      tc: { planet: '地球 · 中國香港部（地球唯一分部）', sector: '太陽系 Sol-III · 維多利亞港岸', statusLbl: '雙向通明 · 現行主值守', note: '開發部於地球設立之唯一三維分部（直屬四維總部調度）。全面接管公開發佈、EM-05 試驗驗證與雙向郵路重啟任務。', ping: '0.02s // LIVE' },
      en: { planet: 'Earth · Hong Kong Branch (Sole Earth Node)', sector: 'Sol-III · Victoria Harbour', statusLbl: 'BIDIRECTIONAL · PRIMARY WATCH', note: 'The sole 3D Development Department branch on Earth, reporting directly to 4D Headquarters. Commands public broadcasts, EM-05 calibration, and two-way postal restoration.', ping: '0.02s // LIVE' }
    },
    {
      code: '3D-02', status: 'degraded',
      tc: { planet: '火星軌道 · 奧林帕斯環站', sector: '太陽系 Sol-IV · 同步軌環', statusLbl: '單向降級', note: '早期太陽系備援校時中繼，大黃昏後僅能向香港部傳送單向校準信標。', ping: '14m 18s (ONE-WAY)' },
      en: { planet: 'Mars Orbit · Olympus Ring', sector: 'Sol-IV · Synchronous Ring', statusLbl: 'ONE-WAY DEGRADED', note: 'Early Sol backup chronometry relay. Since the Great Dusk, transmits one-way calibration pings only toward Hong Kong Branch.', ping: '14m 18s (ONE-WAY)' }
    },
    {
      code: '3D-03', status: 'silent',
      tc: { planet: '木衛二 · 歐羅巴冰下站', sector: '太陽系 Sol-V-b · 冰蓋下 18km', statusLbl: '靜默待覆', note: '深層低溫時細胞冷存庫，自第二紀元起未回傳聲學確認；依值守鐵律不得輕判罹難。', ping: 'SILENT // PENDING' },
      en: { planet: 'Europa · Sub-Ice Cold Vault', sector: 'Sol-V-b · 18 km Sub-Glacial', statusLbl: 'SILENT · AWAITING', note: 'Cryogenic Chronocell cold archive beneath the ice crust. Acoustic handshake absent since Epoch II; held pending under watch law.', ping: 'SILENT // PENDING' }
    },
    {
      code: '3D-04', status: 'degraded',
      tc: { planet: '比鄰星 b · 晨昏帶觀測部', sector: '半人馬座 · 潮汐鎖定晨昏線', statusLbl: '單向降級', note: '建於永晝與永夜狹長交界，持續監測外環大黃昏波前擴散率並定期向四維總部回傳。', ping: '4.24 ly (DRIFT)' },
      en: { planet: 'Proxima Cen b · Terminator Post', sector: 'Alpha Centauri · Twilight Belt', statusLbl: 'ONE-WAY DEGRADED', note: 'Anchored along the narrow twilight terminator. Monitors outer-rim Great Dusk front expansion and relays telemetry toward 4D HQ.', ping: '4.24 ly (DRIFT)' }
    },
    {
      code: '3D-05', status: 'rebuilding',
      tc: { planet: '天倉五 e · 鏽海錨點部', sector: '鯨魚座 · 淺海鐵質盆地', statusLbl: '巨爆後重建中', note: '巨爆大黃昏中遺失繼電器聲學調諧師的舊骨幹分部，現依四維總部下發圖紙重建線路。', ping: 'RE-WIRING 41%' },
      en: { planet: 'Tau Ceti e · Rust-Sea Anchor', sector: 'Cetus · Ferrous Basin', statusLbl: 'REBUILDING', note: 'Former trunk station whose acoustic relay tuners were lost in the Cataclysmic Dusk. Rebuilding relays from 4D HQ blueprints.', ping: 'RE-WIRING 41%' }
    },
    {
      code: '3D-06', status: 'silent',
      tc: { planet: '開普勒-186f · 紅矮林分部', sector: '天鵝座 · 紅光植被原址', statusLbl: '靜默待覆', note: '早期遠距郵路轉運站，最後一筆回執停留在「接管憑證已確認，開始撤離」。', ping: 'LAST HANDOFF SAVED' },
      en: { planet: 'Kepler-186f · Crimson Canopy', sector: 'Cygnus · Red-Dwarf Rim', statusLbl: 'SILENT · AWAITING', note: 'Early deep-space postal junction. Final logged receipt reads: "Takeover credential confirmed; commencing evacuation."', ping: 'LAST HANDOFF SAVED' }
    },
    {
      code: '3D-07', status: 'blind',
      tc: { planet: 'TRAPPIST-1e · 潮汐鎖分部', sector: '寶瓶座 · 七星共振內環', statusLbl: '盲續警戒', note: '每隔 73 標準時仍自動寄出舊制氣象簽收單，原班員額狀態無法證實，已列盲續觀測。', ping: '73h BLIND ECHO' },
      en: { planet: 'TRAPPIST-1e · Tidal Lock Relay', sector: 'Aquarius · Resonant Chain', statusLbl: 'BLIND CONTINUANCE', note: 'Continues dispatching legacy weather receipts every 73 standard hours while crew survival remains unverified. Flagged for blind continuance.', ping: '73h BLIND ECHO' }
    },
    {
      code: '3D-08', status: 'degraded',
      tc: { planet: '天狼星 B 軌 · 白矮餘燼站', sector: '大犬座 · 高重力深井軌', statusLbl: '單向降級', note: '依託強重力場執行極端時細胞偏序壓縮實驗的高壓測試外站。', ping: 'GRAV-SYNC ONLY' },
      en: { planet: 'Sirius B Orbit · Ember Array', sector: 'Canis Major · High-G Well', statusLbl: 'ONE-WAY DEGRADED', note: 'Extreme gravitational-well laboratory conducting high-compression Chronocell partial-order trials.', ping: 'GRAV-SYNC ONLY' }
    },
    {
      code: '3D-09', status: 'silent',
      tc: { planet: '織女一塵環 · 鏡面測繪部', sector: '天琴座 · 碎屑帶內緣', statusLbl: '靜默待覆', note: '昔日手工銅板航道測繪總站，巨爆大黃昏時完成全圖回傳四維總部後徹底靜默。', ping: 'MAPS RETURNED' },
      en: { planet: 'Vega Debris Belt · Mirror Cartography', sector: 'Lyra · Inner Dust Ring', statusLbl: 'SILENT · AWAITING', note: 'Historic copper-plate corridor cartography center. Went silent immediately after uploading complete charts back to 4D HQ.', ping: 'MAPS RETURNED' }
    },
    {
      code: '3D-10', status: 'active',
      tc: { planet: '半人馬座 α B · 雙星校時部', sector: '南門二雙星軌道', statusLbl: '低頻雙向通明', note: '藉雙星軌道週期維持極低頻脈衝握手，是目前少數能與香港部互換驗證碼的存續友站。', ping: 'INTERMITTENT 2-WAY' },
      en: { planet: 'Alpha Cen B · Binary Chronometer', sector: 'Rigil Kentaurus System', statusLbl: 'LOW-BAND 2-WAY', note: 'Maintains ultra-low-frequency binary-orbit pulse handshakes; one of the few surviving branches exchanging verification codes with Hong Kong.', ping: 'INTERMITTENT 2-WAY' }
    },
    {
      code: '3D-11', status: 'rebuilding',
      tc: { planet: '格利澤 667Cc · 三日裂谷分部', sector: '天蠍座 · 三星系統裂谷', statusLbl: '重建中', note: '先導試驗 GROUP 多層立體重力構造實測基地，現正重修跨層升降中繼。', ping: 'RE-WIRING 62%' },
      en: { planet: 'Gliese 667Cc · Tri-Sun Rift', sector: 'Scorpius · Triple-Star Rift', statusLbl: 'REBUILDING', note: 'Original field testbed for GROUP multi-axis gravitational puzzles. Currently restoring vertical shaft relays.', ping: 'RE-WIRING 62%' }
    },
    {
      code: '3D-12', status: 'active',
      tc: { planet: '羅斯 128b · 靜潮歸檔部', sector: '室女座 · 低耀斑宜居帶', statusLbl: '低頻雙向通明', note: '恆星輻射平穩，完整保存早期歸檔所（ARC-01）大黃昏前的離線索引複本。', ping: 'SYNC VERIFIED' },
      en: { planet: 'Ross 128b · Quiet Tide Branch', sector: 'Virgo · Low-Flare Zone', statusLbl: 'LOW-BAND 2-WAY', note: 'Quiet red-dwarf world preserving the most intact pre-Dusk offline archive mirrors inherited from ARC-01.', ping: 'SYNC VERIFIED' }
    },
    {
      code: '3D-13', status: 'blind',
      tc: { planet: '沃爾夫 1061c · 硫雲中繼站', sector: '蛇夫座 · 高空懸浮塔', statusLbl: '盲續警戒', note: '多次攔截無寄件地址之孤信殘包，現已交由複核室（REV-02）遠距隔離監控。', ping: 'REV-02 MONITORED' },
      en: { planet: 'Wolf 1061c · Sulfur Cloud Spire', sector: 'Ophiuchus · Aerostat Tower', statusLbl: 'BLIND CONTINUANCE', note: 'Repeatedly intercepts unaddressed orphan mail packets; placed under remote REV-02 quarantine monitoring.', ping: 'REV-02 MONITORED' }
    },
    {
      code: '3D-14', status: 'silent',
      tc: { planet: '魯坦 b · 灰晝校勘分部', sector: '小犬座 · 靜默文獻窖', statusLbl: '靜默待覆', note: '專責《灰晝校勘本》多語計數殘段交叉核對的遠端文獻校勘站。', ping: 'SILENT // SEALED' },
      en: { planet: 'Luyten b · Grey-Day Collation Post', sector: 'Canis Minor · Text Vault', statusLbl: 'SILENT · AWAITING', note: 'Remote philological outpost dedicated to cross-collating multi-radix fragments of the Grey-Day Collation.', ping: 'SILENT // SEALED' }
    },
    {
      code: '3D-15', status: 'degraded',
      tc: { planet: '蒂加登 b · 深紅地平線站', sector: '白羊座 · 紅矮星近軌', statusLbl: '單向降級', note: 'EM-05 早期低維投影代理隔離演練站，僅保留單向日誌回傳通道。', ping: 'LOG STREAM ONLY' },
      en: { planet: 'Teegarden b · Deep Horizon', sector: 'Aries · Inner Orbit', statusLbl: 'ONE-WAY DEGRADED', note: 'Early low-dimensional proxy containment range for EM-05 trials; maintains a one-way telemetry log downlink.', ping: 'LOG STREAM ONLY' }
    },
    {
      code: '3D-16', status: 'silent',
      tc: { planet: '鯨魚座 YZ c · 脈衝燈塔部', sector: '鯨魚座 · 外疆航標', statusLbl: '靜默待覆', note: '大黃昏前最後一班值守組全數選擇留守發射撤離航標，為後撤艦隊換取三小時窗口。', ping: 'MEMORIAL BEACON' },
      en: { planet: 'YZ Ceti c · Pulse Lighthouse', sector: 'Cetus · Frontier Beacon', statusLbl: 'SILENT · AWAITING', note: 'Its final watch shift remained on-post to hold the evacuation beacon open, buying three decisive hours for retreating crews.', ping: 'MEMORIAL BEACON' }
    },
    {
      code: '3D-17', status: 'rebuilding',
      tc: { planet: 'TOI-700 d · 終界邊哨部', sector: '劍魚座 · 三維空間最遠支點', statusLbl: '重建中', note: '三維空間編號末位分部，正由四維總部與地球香港部聯合鋪設全新 RETURN 歸返郵路。', ping: 'RETURN LINK 28%' },
      en: { planet: 'TOI-700 d · Outer Rim Watch', sector: 'Dorado · Farthest 3D Node', statusLbl: 'REBUILDING', note: 'Farthest of the 17 three-dimensional branches. Jointly laying a new RETURN postal corridor with 4D HQ and Earth Hong Kong Branch.', ping: 'RETURN LINK 28%' }
    }
  ];

  // --------------------------------------------------------------------------
  // UI STRINGS: TRADITIONAL CHINESE (SOURCE) + NATIVE ENGLISH (SC auto-mapped)
  // --------------------------------------------------------------------------
  const UI = {
    'zh-Hant': {
      pageTitle: '檔案文明 · 開發部｜DEV-03 四維總部 × 地球唯一分部・中國香港部',
      bootMetaL: 'ARCHIVE CIVILISATION // DEV-03 · 4D HQ → HK 3D-01',
      bootMetaR: '4D HEADQUARTERS · 17 PLANETARY 3D BRANCHES',
      bootDept1: 'ARC-01 歸檔所',
      bootDept2: 'REV-02 複核室',
      bootDept3: 'DEV-03 開發部（四維總部直轄）',
      bootTitle: '檔案文明 · 開發部',
      devSlogan: '共赴澄澈地平線，攜手共築新紀元',
      bootBadge4: '→ BLACK · RETURN（忠誠・歸返）',
      bootDesc: '開發部總部錨定於<strong>四維空間</strong>，於三維空間不同星球佈建共 <strong>17 個分部</strong>；在地球上僅設有唯一一個分部——<strong>中國香港部（3D-01）</strong>。本站已公開<strong>三色合黑 RETURN</strong> 原則、唯一量產型號<strong>抹除體 EM-05</strong>、<strong>時細胞</strong>文庫與大黃昏遷徙紀錄。',
      bootEnter: '立即進入系統並啟動原聲',
      bootMute: '靜音進入終端',
      authLabel: '派別身份核驗 // FACTION CLEARANCE',
      authReqBadge: '必須登入',
      authPassBadge: 'G.O.D. 已認證',
      authPlaceholder: '請輸入所屬派別……',
      authSubmit: '核驗派別並登入',
      authPrompt: '進入檔案文明開發部系統前須先核驗所屬派別。',
      authSealIdle: 'SIGIL STANDBY',
      authSealDenied: 'UNRECOGNIZED',
      authSealGod: 'G.O.D. // PHANES',
      authDenied: '✖ 無法識別所填派別。很遺憾，本系統暫未對不可信任或不明來源者開放訪問權限。',
      authSuccess: '✔ 已識別 G.O.D. 派別（Phanes）—— 標誌點亮，訪問權限已核准，正在接入開發部系統……',
      bootLines: [
        '[01/04] 核驗四維總部下發授權 → 地球唯一三維分部：中國香港部（3D-01）……',
        '[02/04] 移交確認：ARC-01 歸檔所 / REV-02 複核室 → DEV-03 開發部',
        '[03/04] 載入三色合黑 RETURN 規程、十七星球分部星圖與唯一產品 EM-05……',
        '[04/04] 七頻道動態系統就緒。接入香港部值守頻道。'
      ],
      brandMain: '檔案文明 · 開發部',
      brandSub: '4D HQ // EARTH 3D-01 HONG KONG',
      nav: ['總覽', '三色合黑', '抹除體', '時細胞文庫', '大黃昏遷徙紀', '分部簡報', '四維與17分部'],
      audioStart: '啟動原聲',
      audioPlaying: '原聲播放中',
      sfxOn: '音效 ON',
      sfxOff: '音效 OFF',
      dockAudioOn: 'SYMPHONY LOOP // 02:43',
      dockAudioOff: 'SYMPHONY PAUSED',
      dockKeys: 'KEYS [1-7 / ← →]',

      mastheads: [
        { code: 'CH 01 // 4D HEADQUARTERS × 地球唯一分部・中國香港部', word: '開發部', stroke: 'DEV-03 // 4D HQ' },
        { code: 'CH 02 // SUBTRACTIVE DOCTRINE · 紅綠黃三色合為黑', word: '忠誠歸返', stroke: 'BLACK // RETURN' },
        { code: 'CH 03 // SOLE PUBLIC MODEL · 第五維精神傳導介質', word: '抹除體', stroke: 'MODEL // EM-05' },
        { code: 'CH 04 // CONTINUITY WITNESS · 拓撲偏序技術白皮書', word: '時細胞', stroke: 'SIGMA-5 // LAB' },
        { code: 'CH 05 // SIX-EPOCH RECORD · 躲避大黃昏與文明衰減史', word: '大黃昏', stroke: 'EXODUS // 01-06' },
        { code: 'CH 06 // OFFICIAL DISPATCH · 公報與三階段部署路線', word: '分部簡報', stroke: 'DISPATCH // HK' },
        { code: 'CH 07 // 4D HQ + 17 PLANETARY 3D BRANCHES · 地球唯一：香港部', word: '十七分部', stroke: '3D-01 // HONG KONG' },
      ],
      footerTitle: '檔案文明 · 開發部',
      footerSub: '三色合黑 · 忠誠於檔案文明 · 四維總部直轄 × 地球唯一分部・香港部',
      footerLine1: '<strong>檔案文明 · 開發部（DEV-03｜四維空間總部 · 三維十七星球分部 · 地球唯一分部：中國香港部）</strong> —— 唯一公開型號「抹除體 EM-05」，其餘產品序列正在不斷的研發，你們的支持與反對是開發部不斷創新和突破的動力。',
      footerLine2: '三色原則：紅（GROUP 編組實作）⊗ 綠（REVIEW 實證複核）⊗ 黃（TRADE 對價守恆）══▶ 黑（RETURN 忠誠與歸返）。',

      // CH 01 Hero
      hTag1: 'DEV-03 // 四維總部統籌',
      hTag2: '地球唯一三維分部 · 中國香港部 (3D-01)',
      hTag3: '三維共 17 星球分部',
      hTitle: '檔案文明<br>開發部',
      hLead: '開發部總部矗立於<strong>四維空間</strong>，於三維宇宙不同行星佈設 <strong>17 座區域分部</strong>；而在地球上僅設有唯一一座前線分部——<strong>中國香港部（3D-01）</strong>。紅（<code>GROUP</code>）・綠（<code>REVIEW</code>）・黃（<code>TRADE</code>）<strong>三色合為黑（<code>RETURN</code>）</strong>，以對檔案文明的終極忠誠與唯一公開型號<strong>抹除體 EM-05</strong>，點亮第五維新紀元。',
      hBtn1: '啟動 EM-05 五維傳導試驗台',
      hBtn2: '檢閱三色合黑 · RETURN 原則',
      hBtn3: '四維總部與 17 分部星圖',
      hModes: ['00 三色合黑', '01 紅 GROUP', '02 綠 REVIEW', '03 黃 TRADE'],
      hMonoTitle: 'DEV-03 · 香港部 (3D-01)',
      hMonoSub: '4D HQ DIRECTIVE // SOLE EARTH BRANCH',
      hTele: [
        ['HEADQUARTERS LOCATION', '四維空間總部（無三維座標）'],
        ['3D PLANETARY NETWORK', '三維共 17 分部 · 地球僅香港部'],
        ['CHROMATIC SYNTHESIS', '紅·綠·黃 → 黑 RETURN（忠誠）'],
        ['PUBLIC PRODUCT LINE', '01 唯一型號：EM-05 抹除體'],
        ['5D PROTOCOL PARTNER', 'G.O.D. // AR-Σ-000?'],
        ['R&D CATALOGUE', '其餘槽位封存研發中']
      ],
      hMonoFoot: '● 點擊畫布激發雷達波紋',
      portals: [
        ['CH 02 // DOCTRINE', '三色合黑 · RETURN'],
        ['CH 03 // MODEL 01', '抹除體 EM-05 影像'],
        ['CH 03 // LIVE LAB', '五維傳導試驗台'],
        ['CH 04 // SCIENCE', '時細胞動態白皮書'],
        ['CH 05 // HISTORY', '大黃昏六紀元史'],
        ['CH 07 // 4D + 17 3D', '四維總部與香港部']
      ],

      // CH 02 Doctrine
      dTitle: '三色原則 · 三色合為黑 RETURN',
      dLead: '開發部以<strong>紅（GROUP）・綠（REVIEW）・黃（TRADE）</strong>三組先導試驗鑄成工程三大準則；而依顏料減色疊印律，三色交匯收束為第四色——<strong>純黑（RETURN／歸返）</strong>。它象徵開發部最高鋼鐵意志：<strong>絕對忠誠於檔案文明、絕不遺棄郵路、無論漂泊幾重星球與錨點必將圖紙與燈火帶回歸返</strong>。',
      dPosters: [
        { code: '01 // 紅 · 熱、切割、推進', title: '編組實作 · 絕不空談', creed: '「無路則鑿出實體通路；一次成局，不留退路。」', desc: '<strong>先導工程（GROUP）：</strong>驗證多組執行單位在無回檔條件下的行為順序、規則貫徹與實體協作能力；透過 4 層 16 室三軸立體機關與逐層剝離之 <code>r.y.g.k</code> 色譜序列校驗 8 位門禁 <code>28409163</code>，確證實作紀律。', foot: '點擊啟動 GROUP 校準演練' },
        { code: '02 // 綠 · 生長、接續、修補', title: '實證複核 · 凡歧必止', creed: '「未經雙重交叉核驗，絕不下斷語；寧封存，不偽證。」', desc: '<strong>先導工程（REVIEW）：</strong>對應複核室「判定對象是否仍具存續資格」之核心職能；在 <strong>2D 平面藍圖 ⇄ 3D 空間投影</strong>間切換，逐項清查 80+14 份跨錨點錯置與失效紀錄，凡見時序矛盾一律截停隔離。', foot: '點擊啟動 REVIEW 投影演練' },
        { code: '03 // 黃 · 照明、見證、投影通路', title: '對價守恆 · 不可逆清算', creed: '「所有跨越必有代價；雙邊記帳、絕不虛貸。」', desc: '<strong>先導工程（TRADE）：</strong>建立四色等價置換與雙邊權重互抵模型，嚴格限定跨階段 3×5＝30 份檔案館備用配額上限；確保一切跨維度操作均納入不可逆帳簿清算，杜絕無代價越界。', foot: '點擊啟動 TRADE 清算演練' }
      ],
      retFormula: 'BLACK · RETURN（第四色終極收束）',
      retTitle: '三色合為黑 · RETURN：忠誠於檔案文明',
      retDesc: '紅、綠、黃單行皆有偏鋒——有實作而無複核則盲動，有複核而無對價則空轉，有對價而無忠誠則背棄文明。唯有三色疊印合為純黑<strong>「RETURN（歸返）」</strong>，方構成四維總部與三維 17 分部不可動搖的最高準則與高階繼承考核（索引 <code>#TRUTH-3927840</code>）：',
      retPillars: [
        ['一 · 忠誠於檔案文明', '並非盲從命令，而是如巨爆大黃昏中死守原址的最後一班值守組——明知衰減與犧牲，仍把存在索引與生機獻回文明本身。'],
        ['二 · 歸返而不遺棄', '與早年棄置實驗 ABANDON 相對：無論航路中斷幾度晝夜、接納它的海岸是否已經改變，開發部誓將紀錄、錨點與同僚帶回檔案。'],
        ['三 · 沉默承載與接班', '黑即吸收、容納與遮蔽（BLACK）——承接外部一切支持與反對，讓每一代新人在香港部親手接通線路。']
      ],
      retBtn: '執行三色合黑共振 · SYNTHESIZE RETURN',
      retWait: '等待三色信標校準……',
      retDone: '✔ 三色疊印收束完成：BLACK · RETURN — 忠誠於檔案文明，永不遺棄郵路。',
      sbTitle: '先導工程規程互動演練台',
      sbTabs: ['🔴 GROUP 色彩鎖', '🟢 REVIEW 2D⇄3D 投影', '🟡 TRADE 對價清算'],
      sbGroupHint: '依序點選四色完成 <code>r.y.g.k</code> 遞交並以 8 位門禁 <code>28409163</code> 觸發 AES-256-GCM 憑證核驗：',
      sbGroupBtns: ['紅 R', '黃 Y', '綠 G', '黑 K', '重置'],
      sbGroupInit: '// STATUS: AWAITING 4-COLOR SEQUENCE<br>// HINT: 依四色退色次序「紅 → 黃 → 綠 → 黑」點選，驗證門禁 28409163。',
      sbRevDesc: '演練 <code>REVIEW</code> 空間複核機制：於二維平面藍圖對齊檔案櫃接口，切換至三維立體投影並核查跨錨點案卷時序矛盾。',
      sbRevBtn1: '切換 2D / 3D 投影視角',
      sbRevBtn2: '執行案卷矛盾複核',
      sbRevInit: '// MODE: 2D BLUEPRINT — 平面校準、推櫃對齊通路接口。',
      sbTradeDesc: '演練 <code>TRADE</code> 雙邊等價權重（<code>SIGMA-A</code> ⇄ <code>SIGMA-B</code>）之「全場最大點數＋1」與雙權重互抵規則，並監控檔案館 30 份備用配額上限。',
      sbTradeBtn1: '執行對價核驗 · SETTLE',
      sbTradeBtn2: '調撥檔案館配額 (-5)',
      sbTradeInit: '// ARCHIVE RESERVE: 30 / 30 單位（剩餘 3 次調撥額度；配額耗盡觸發強制清算）',
      tradeCardA: '執行端權重',
      tradeCardB: '對衝端權重',
      handover: [
        ['ARC-01 // FIRST ERA', '歸檔所', '建立早期跨星錨點名冊與時細胞索引存根。現轉入歷史封存支援，公開發佈權已完成移交。'],
        ['REV-02 // SECOND ERA', '複核室', '核對多版本檔案矛盾與盲續孤信來源。現專司接收 EM-05 冪等閘門截停之歧義隔離案件。'],
        ['DEV-03 // CURRENT LEAD', '開發部（四維總部 × 香港部）', '總部坐鎮四維空間，透過三維 17 星球分部與地球唯一香港部執行實幹交付，帶領文明跨越第五維門檻。']
      ],

      // CH 03 Products
      pTitle: '產品目錄 · 抹除體 EM-05',
      pLead: '開發部目前僅公開<strong>唯一一款量產型號</strong>——由四維總部原研、香港部（3D-01）執行三維實地校準之第五維適配型精神傳導介質<strong>抹除體 EM-05</strong>。',
      pTabs: ['01 官方發佈影像與規格檔案', '02 EM-05 × 時細胞五維傳導試驗台', '03 封存研發序列（SLOT 02–04）'],
      pMonitorBar: 'OFFICIAL BROADCAST // 抹除體 EM-05 正式發佈影像',
      pMonitorFoot: '播放影片時自動暫停背景原聲，結束後自動恢復循環',
      pName: '抹除體',
      pSpecs: [
        ['產品定位', '第五維適配型精神傳導介質（唯一公開型號）'],
        ['執行機制', '<strong>無知情執行（Unknowing Execution）</strong>：代理動作經同構轉換，免除高維派員'],
        ['高維授權', 'G.O.D. 第五維全時態映射歸併截面 Σ<sub>5</sub>'],
        ['冪等保證', '唯一回執核銷；重播或時序歧義自動轉入 <code>REV-02</code> 隔離'],
        ['雙邊帳簿', '檔案文明 <code>+1 次死亡</code>｜G.O.D. <code>求生意願 → +1 次祈禱</code>'],
        ['歷史保留', '切斷未來盲續延展態，既往信件、相片與記憶全數守恆']
      ],
      pBoundTitle: 'STRICT PRODUCT BOUNDARY // 硬邊界聲明',
      pBoundBody: '抹除體<strong>並非標記器</strong>，無權主動建立越界標記（MMP）；對無既有 <code>M_open</code> 映射索引之對象一律於邊界直接拒收。',
      simTitle: 'EM-05 × 時細胞五維傳導實時試驗台',
      simScens: ['01 合法越界歸併', '02 重播／歧義攔截', '03 未標記邊界拒收', '04 亞閾值映射衰減'],
      simExec: '執行人類輸入',
      simExecSub: 'TRIGGER SIDE-A PROXY // CLICK TO DISPATCH',
      simArcLbl: 'ARCHIVE LEDGER · 檔案文明',
      simGodLbl: 'G.O.D. LEDGER · 虔誠結算',
      simArcIdle: '待命 · 00 次死亡',
      simGodIdle: '待命 · 00 次祈禱',
      vaultBannerH: '其餘產品序列 · 內部研發封存槽位（SLOT 02 — SLOT 04）',
      vaultQuote: '正在不斷的研發，你們的支持與反對是開發部不斷創新和突破的動力。',
      vaultSlots: [
        ['雙向長距校時中繼核心（未定型）', '正在不斷的研發，你們的支持與反對是開發部不斷創新和突破的動力。對準三維 17 星球分部間單向退化航道之聲學與相位重建，尚未公開測試。'],
        ['多錨點盲續隔離濾波陣列（未定型）', '正在不斷的研發，你們的支持與反對是開發部不斷創新和突破的動力。旨在降低複核室對孤信與殘響包裹之人工負擔，規格加密迭代中。'],
        ['四維總部冗餘見證載體（未定型）', '正在不斷的研發，你們的支持與反對是開發部不斷創新和突破的動力。所有前瞻架構均須通過三色合黑 RETURN 壓力驗收方得公開。']
      ],

      // CH 04 Chronocell
      cTitle: '時細胞與抹除體運行原理文庫',
      cLead: '點擊左側章節索引，上方 60fps 拓撲繪圖引擎將即時切換對應物理結構演示，並同步載入時細胞、抹除體 EM-05 與錨點同步技術白皮書。',
      cIndex: [
        ['PAPER 01 // MMP', '未經許可越界與映射標記附著'],
        ['PAPER 02 // PROXY', '投影裝置同構與無知情執行'],
        ['PAPER 03 // IDEMPOTENCY', '冪等閘門與 REV-02 隔離仲裁'],
        ['PAPER 04 // SIGMA-5', '第五維全時態映射歸併截面 Σ₅'],
        ['PAPER 05 // BLIND CUTOFF', '盲續動力學與歷史守恆邊界'],
        ['PAPER 06 // DUAL LEDGER', '虔誠值張量與雙邊原子清算'],
        ['PAPER 07 // ANCHOR SYNC', '錨點存在核對與大黃昏同步規程']
      ],

      // CH 05 Exodus
      eTitle: '遷徙紀 · 躲避大黃昏的漫長黑夜',
      eAutoStart: '▶ 自動演播六紀元',
      eAutoStop: '■ 停止演播',
      eMetrics: ['ACTIVE ANCHORS // 存續錨點', 'OPERATIONAL STAFF // 專業員額', 'POSTAL PROTOCOL // 郵路狀態', 'CIVILISATIONAL DECAY // 衰減度'],
      eTabNames: ['一 · 全網通明', '二 · 大黃昏', '三 · 巨爆大黃昏', '四 · 員額複核', '五 · 盲續', '六 · 香港部值守'],

      // CH 06 Dispatch
      nTitle: '開發部公報與三階段部署路線',
      nLead: '由四維總部聯署授權、地球唯一分部中國香港部（3D-01）對外發佈。所有技術推進與十七分部重連進度一律以實證編號公開留存。',
      nCards: [
        ['DEV-HK-001', 'ENACTED', '四維總部確立中國香港部為地球唯一三維分部', '經四維空間總部與值守委員會聯署核准，中國香港部（編號 3D-01）正式列為地球唯一分部，與其餘 16 座外星分部共組三維十七分部網並承接公開發佈權。', '● SIGNED BY 4D HQ & HK 3D-01'],
        ['DEV-HK-002', 'MODEL EM-05', '抹除體 EM-05 與時細胞白皮書全文解封', '唯一公開產品型號完成第五維全時態歸併適配驗證，開放實時試驗台與技術原理供全網檢閱；其餘後續研發槽位維持加密推進態。', '● ONLY PUBLIC MODEL RELEASED'],
        ['DEV-HK-003', 'R·G·Y → BLACK', '三色合黑 RETURN 寫入十七分部全體值守誓約', '將 GROUP（紅）、REVIEW（綠）、TRADE（黃）三色合成純黑 RETURN（忠誠於檔案文明・歸返本位）正式列為四維總部與三維 17 分部考核最高準則。', '● BLACK RETURN DOCTRINE ACTIVE']
      ],
      nSteps: [
        ['STAGE 01 // RED · GROUP', '100% COMPLETED', '接通香港部 · 核對時細胞索引', '完成地球唯一分部中國香港部（3D-01）雙向點火，與四維總部完成偏序索引同步。'],
        ['STAGE 02 // GREEN · REVIEW', '84% IN PROGRESS', '隔離代理 · 驗證冪等回執', '由測試組檢驗投影同構率、重播攔截與 REV-02 轉介延遲，確保零重複死亡、零未標記誤觸。'],
        ['STAGE 03 // BLACK · RETURN', 'NEXT PHASE', '重連三維 17 星球分部郵路', '以香港部與 3D-10／3D-12 為支點，逐步修復失聯與盲續外星分部，迎接下一次天亮。']
      ],

      // CH 07 4D HQ + 17 3D Branches + HK Earth Branch
      hqTitle: '四維總部 · 三維十七分部 · 地球香港部',
      hqLead: '開發部總部坐鎮<strong>四維空間</strong>，於三維宇宙不同行星共設 <strong>17 個分部（3D-01 至 3D-17）</strong>。在地球上，開發部僅有唯一一個分部——<strong>中國香港分部（簡稱香港部 · 3D-01）</strong>。',
      hqTabs: ['01 四維總部與地球唯一分部（香港部）', '02 三維空間 17 星球分部星圖名錄', '03 香港部緊缺招聘與離線意見匯出'],
      hq4dTitle: '四維空間總部 · 4D HEADQUARTERS',
      hq4dDesc: '開發部最高統籌中樞並不依附於任何三維星體，而是錨定於四維拓撲空間內：統管時細胞主索引、G.O.D. 第五維協議介面與全部 17 座三維行星分部之圖紙下發。巨爆大黃昏後，因外環大量分部失聯，四維總部特授地球唯一存續全雙向節點——<strong>中國香港部（3D-01）</strong>——全面代理對外公開發佈與跨錨點值守。',
      hqImgCap: '地球唯一分部 · 中國香港部（3D-01）',
      hqTriTag: 'HK BRANCH 3D-01 // 香港部三組編制',
      hqTriDesc: '作為地球唯一分部，香港部直通四維總部指令，摒棄臃腫層級，僅設三支緊密咬合的一線實幹班組：',
      hqTeams: [
        ['UNIT 01 // RED', '研發組', '承接四維總部原研圖紙，專攻時細胞模型與 EM-05 實地校準。'],
        ['UNIT 02 // GREEN', '測試組', '執行投影隔離壓力測試、冪等閘門滲透與 REV-02 矛盾聯審。'],
        ['UNIT 03 // YELLOW', '值守組', '24 小時維運地球香港錨點與對外星分部握手，實作親手接線交班。']
      ],
      hqQuote: '「總部在四維守望全局；香港部在地球守住這盞燈。」',
      brFilters: [
        ['all', '全部 17 個三維分部'],
        ['active', '雙向通明 (3)'],
        ['degraded', '單向降級 (4)'],
        ['rebuilding', '重建中 (3)'],
        ['blind', '盲續警戒 (2)'],
        ['silent', '靜默待覆 (5)']
      ],
      brBanner: '三維空間 17 分部總覽：3 座維持雙向通明（含地球唯一分部香港部 3D-01）、4 座單向降級、3 座重建中、2 座盲續警戒、5 座自大黃昏以來靜默待覆。',
      recTitle: '香港部（3D-01）· 緊缺工程職位',
      recRoles: [
        ['繼電器聲學調諧學徒（已失傳三代）', '於 0.03 秒停頓間辨識外星分部失步特徵', '極度緊缺', false],
        ['時細胞偏序驗證工程師（測試組）', '熟稔拓撲不變量、冪等帳簿與 REV-02 隔離', '常年招募', true],
        ['盲續郵路夜班值守員（值守組）', '嚴守線路靜默不得誤判罹難鐵律，實作接線', '常年招募', true],
        ['跨維投影裝置交互設計師（研發組）', '設計符合三色合黑 RETURN 原則之低維執行介面', '開放投遞', true]
      ],
      fbTitle: '匯出本機技術意見草稿',
      fbDesc: '<strong>你們的支持與反對，是開發部不斷創新和突破的動力。</strong>純本機離線匯出 <code>.txt</code>，不向任何外部伺服器傳送資料。',
      fbCatLbl: '回報類別',
      fbCats: ['EM-05 技術勘誤與邏輯質疑', '時細胞與四維總部架構補充', '支持或反對開發部公開路線', '香港部（3D-01）職位與值守聯絡'],
      fbNodeLbl: '關聯分部／試驗編號',
      fbNodePh: '例如：3D-01 HK / EM-05 / RETURN',
      fbNoteLbl: '具體觀察或意見',
      fbNotePh: '請輸入您的支持、反對或技術勘誤……',
      fbBtn: '匯出本機意見檔 (.TXT)',
      fbWarn: '⚠ 請先填寫具體觀察紀錄、支持或反對意見。',
      fbOk: '✓ 已匯出本機技術草稿檔（離線儲存，未傳送至伺服器）。',
      contactUsLbl: '聯絡我們 CONTACT US:',
      contactUsSub: '檔案文明開發部官方公開影音頻道 // @DEV-03-ARCHIVE',
      emblems: [
        ['檔案文明', 'ARCHIVE CIV.'],
        ['歸檔所', 'ARC-01'],
        ['複核室', 'REV-02'],
        ['開發部', '4D HQ · HK 3D-01'],
        ['G.O.D.', 'AR-Σ-000?']
      ]
    },

    'en': {
      pageTitle: 'Archive Civilisation · Development Dept. | DEV-03 4D HQ × Earth Sole Branch Hong Kong',
      bootMetaL: 'ARCHIVE CIVILISATION // DEV-03 · 4D HQ → EARTH 3D-01 HK',
      bootMetaR: '4D HEADQUARTERS · 17 PLANETARY 3D BRANCHES',
      bootDept1: 'ARC-01 FILING',
      bootDept2: 'REV-02 REVIEW',
      bootDept3: 'DEV-03 DEVELOPMENT (4D HQ DIRECTIVE)',
      bootTitle: 'ARCHIVE CIVILISATION · DEV-03',
      devSlogan: 'TOWARD THE CLARIFIED HORIZON, WE FORGE THE NEW ERA TOGETHER.',
      bootBadge4: '→ BLACK · RETURN (LOYALTY)',
      bootDesc: 'Headquartered in <strong>Fourth-Dimensional Space</strong>, the Development Department operates <strong>17 planetary branches across 3D Space</strong>—with <strong>Hong Kong Branch (3D-01)</strong> serving as the <strong>sole branch on Earth</strong>. Access the Tri-Color-to-Black <strong>RETURN</strong> doctrine, sole public model <strong>Erasure Medium EM-05</strong>, the Chronocell Monograph, and the Great Dusk Chronicle.',
      bootEnter: 'ENTER CONSOLE & PLAY SYMPHONY',
      bootMute: 'ENTER SILENTLY',
      authLabel: 'FACTION CLEARANCE // SIGN-IN REQUIRED',
      authReqBadge: 'LOCKED',
      authPassBadge: 'G.O.D. VERIFIED',
      authPlaceholder: 'Enter faction designation...',
      authSubmit: 'VERIFY & SIGN IN',
      authPrompt: 'Faction identification is required prior to accessing the DEV-03 console.',
      authSealIdle: 'SIGIL STANDBY',
      authSealDenied: 'UNRECOGNIZED',
      authSealGod: 'G.O.D. // PHANES',
      authDenied: '✖ UNRECOGNIZED FACTION. Regrettably, access is not yet open to untrusted or unidentified sources.',
      authSuccess: '✔ FACTION RECOGNIZED: G.O.D. (Phanes) — Sigil illuminated, clearance granted. Entering console...',
      bootLines: [
        '[01/04] VERIFYING 4D HQ MANDATE → SOLE EARTH BRANCH: HONG KONG (3D-01)...',
        '[02/04] HANDOVER CONFIRMED: ARC-01 / REV-02 PUBLIC AUTHORITY → DEV-03',
        '[03/04] LOADING BLACK·RETURN DOCTRINE, 17-PLANET 3D MATRIX & SOLE MODEL EM-05...',
        '[04/04] 7-CHANNEL AEROSPACE CONSOLE READY. LINKED TO HONG KONG WATCH.'
      ],
      brandMain: 'ARCHIVE CIV. · DEV-03',
      brandSub: '4D HQ // EARTH 3D-01 HONG KONG',
      nav: ['OVERVIEW', 'RETURN', 'EM-05', 'CHRONOCELL', 'EXODUS', 'DISPATCH', '4D HQ & 17 3D'],
      audioStart: 'PLAY AUDIO',
      audioPlaying: 'SYMPHONY ON',
      sfxOn: 'SFX ON',
      sfxOff: 'SFX OFF',
      dockAudioOn: 'SYMPHONY LOOP // 02:43',
      dockAudioOff: 'SYMPHONY PAUSED',
      dockKeys: 'KEYS [1-7 / ← →]',

      mastheads: [
        { code: 'CH 01 // 4D HEADQUARTERS × SOLE EARTH BRANCH HONG KONG (3D-01)', word: 'DEV-03', stroke: '4D HQ // ARCHIVE' },
        { code: 'CH 02 // SUBTRACTIVE DOCTRINE · RED · GREEN · YELLOW → BLACK', word: 'RETURN', stroke: 'LOYALTY // BLACK' },
        { code: 'CH 03 // SOLE PUBLIC RELEASE · 5D CONDUCTION MEDIUM', word: 'EM-05', stroke: 'ERASURE // MEDIUM' },
        { code: 'CH 04 // CONTINUITY WITNESS · TOPOLOGICAL MONOGRAPH', word: 'CHRONOCELL', stroke: 'SIGMA-5 // LAB' },
        { code: 'CH 05 // SIX-EPOCH EXODUS · SURVIVING THE GREAT DUSK', word: 'EXODUS', stroke: 'DUSK // 01-06' },
        { code: 'CH 06 // OFFICIAL DISPATCH · BULLETINS & 3-STAGE ROLLOUT', word: 'DISPATCH', stroke: 'BULLETIN // 3D-01' },
        { code: 'CH 07 // 4D HQ + 17 PLANETARY 3D BRANCHES · SOLE EARTH: HK', word: '17 BRANCHES', stroke: '3D-01 // HONG KONG' },
      ],
      footerTitle: 'ARCHIVE CIV. · DEV-03',
      footerSub: 'TRI-COLOR TO BLACK · LOYALTY TO THE ARCHIVE · 4D HQ × HONG KONG 3D-01',
      footerLine1: '<strong>Archive Civilisation · Development Department (DEV-03 | 4D Headquarters · 17 Planetary 3D Branches · Sole Earth Branch: Hong Kong, China)</strong> — Sole public model: Erasure Medium EM-05. All other catalogued projects remain in continuous R&D; both your support and opposition fuel our innovation and breakthroughs.',
      footerLine2: 'Doctrine Synthesis: RED (GROUP Execution) ⊗ GREEN (REVIEW Verification) ⊗ YELLOW (TRADE Equivalence) ══▶ BLACK (RETURN Loyalty & Bearing).',

      hTag1: 'DEV-03 // 4D HEADQUARTERS',
      hTag2: 'SOLE EARTH BRANCH · HONG KONG (3D-01)',
      hTag3: '17 PLANETARY 3D BRANCHES',
      hTitle: 'DEVELOPMENT<br>DEPARTMENT',
      hLead: 'Anchored in <strong>Fourth-Dimensional Space</strong>, DEV-03 maintains <strong>17 regional branches across 3D worlds</strong>—with <strong>Hong Kong Branch (3D-01)</strong> standing as our <strong>sole station on Earth</strong>. Red (<code>GROUP</code>), Green (<code>REVIEW</code>), and Yellow (<code>TRADE</code>) converge into <strong>Black (<code>RETURN</code>)</strong>: absolute loyalty to the Archive Civilisation, delivered through our sole public model <strong>Erasure Medium EM-05</strong>.',
      hBtn1: 'LAUNCH EM-05 5D SIMULATOR',
      hBtn2: 'INSPECT BLACK · RETURN DOCTRINE',
      hBtn3: '4D HQ & 17-PLANET DIRECTORY',
      hModes: ['00 ALL / BLACK', '01 RED GROUP', '02 GREEN REVIEW', '03 YELLOW TRADE'],
      hMonoTitle: 'DEV-03 · HK BRANCH (3D-01)',
      hMonoSub: '4D HQ DIRECTIVE // SOLE EARTH NODE',
      hTele: [
        ['HEADQUARTERS', '4D Space (Non-3D Coordinate)'],
        ['3D PLANETARY GRID', '17 Branches · Earth Sole: HK'],
        ['DOCTRINE SYNTHESIS', 'R·G·Y → BLACK RETURN (LOYALTY)'],
        ['PUBLIC PRODUCT LINE', '01 Sole Model: EM-05 Medium'],
        ['5D PROTOCOL PARTNER', 'G.O.D. // AR-Σ-000?'],
        ['R&D CATALOGUE', 'Other Slots Classified']
      ],
      hMonoFoot: '● CLICK STAGE FOR RADAR PING',
      portals: [
        ['CH 02 // DOCTRINE', 'BLACK · RETURN'],
        ['CH 03 // MODEL 01', 'EM-05 BROADCAST'],
        ['CH 03 // LIVE LAB', '5D CONDUCTION SIM'],
        ['CH 04 // SCIENCE', 'CHRONOCELL LAB'],
        ['CH 05 // HISTORY', 'GREAT DUSK EXODUS'],
        ['CH 07 // 4D + 17 3D', '4D HQ & 17 BRANCHES']
      ],

      dTitle: 'TRI-COLOR TO BLACK · RETURN DOCTRINE',
      dLead: 'Three precursor field modules—<strong>Red (GROUP)</strong>, <strong>Green (REVIEW)</strong>, and <strong>Yellow (TRADE)</strong>—forged our engineering pillars. Under subtractive chromatic synthesis, all three converge into the fourth color: <strong>Pure Black (RETURN)</strong>, embodying unshakable <strong>loyalty to the Archive Civilisation</strong>, refusal to abandon any postal route, and the silent burden of carrying every record home.',
      dPosters: [
        { code: '01 // RED · HEAT, CUT, ADVANCE', title: 'FORMATION & EXECUTION', creed: '"Never theorize in emptiness; carve a physical path with no checkpoints."', desc: '<strong>Precursor Protocol (GROUP):</strong> Evaluates action sequencing, procedural discipline, and multi-unit execution under zero-rollback constraints across 16 multi-axis chambers—verifying chromatic sequence <code>r.y.g.k</code> and gate <code>28409163</code>.', foot: 'LOAD GROUP CALIBRATION' },
        { code: '02 // GREEN · GROWTH, CONTINUITY, REPAIR', title: 'EMPIRICAL ZERO-AMBIGUITY', creed: '"Never commit without dual verification; quarantine doubt, never fabricate proof."', desc: '<strong>Precursor Protocol (REVIEW):</strong> Mirrors the Review Chamber’s core mandate to determine whether records retain valid existence grounds—toggling <strong>2D floorplan ⇄ 3D spatial projection</strong> to audit 80+14 mismatched dossiers and quarantine all timing anomalies.', foot: 'LOAD REVIEW PROJECTION' },
        { code: '03 // YELLOW · LIGHT, WITNESS, CONDUIT', title: 'EQUIVALENT SETTLEMENT', creed: '"Every crossing carries a cost; bilateral ledgers admit neither credit nor reversal."', desc: '<strong>Precursor Protocol (TRADE):</strong> Establishes four-color equivalence accounting, bilateral weight cancellation, and a strict 3×5=30 Archive reserve ceiling—guaranteeing every inter-dimensional operation settles irreversibly.', foot: 'LOAD TRADE SETTLEMENT' }
      ],
      retFormula: 'BLACK · RETURN (FOURTH-COLOR SYNTHESIS)',
      retTitle: 'TRI-COLOR INTO BLACK · RETURN: LOYALTY TO THE ARCHIVE',
      retDesc: 'Execution without audit turns reckless; audit without equivalence stalls; equivalence without loyalty betrays the civilisation itself. When Red, Green, and Yellow overprint into <strong>Black (RETURN)</strong>, they forge the binding oath and high-tier succession mandate of 4D Headquarters and all 17 3D branches (Index <code>#TRUTH-3927840</code>):',
      retPillars: [
        ['I · LOYALTY TO THE ARCHIVE', 'Not blind servitude, but the resolve of the final watch shifts who held dying stations in the Cataclysmic Dusk until existence indexes reached safety.'],
        ['II · RETURN, NEVER ABANDON', 'In direct contrast to early abandonment protocol ABANDON: even when the receiving shore has changed beyond recognition, we carry every record and anchor home.'],
        ['III · SILENT BEARING & HANDOFF', 'Black absorbs, contains, and shields—bearing all praise and opposition alike so each incoming shift at Hong Kong Branch wires the line firsthand.']
      ],
      retBtn: 'SYNTHESIZE BLACK · RETURN',
      retWait: 'Awaiting tri-color harmonic alignment...',
      retDone: '✔ SYNTHESIS LOCKED: BLACK · RETURN — LOYALTY TO THE ARCHIVE CIVILISATION.',
      sbTitle: 'PRECURSOR PROTOCOL VERIFICATION BENCH',
      sbTabs: ['🔴 GROUP COLOR LOCK', '🟢 REVIEW 2D⇄3D FOLD', '🟡 TRADE SETTLEMENT'],
      sbGroupHint: 'Select the four fading hues in sequence <code>r.y.g.k</code> to validate gate <code>28409163</code> and verify the AES-256-GCM credential:',
      sbGroupBtns: ['RED R', 'YLW Y', 'GRN G', 'BLK K', 'RESET'],
      sbGroupInit: '// STATUS: AWAITING 4-COLOR SEQUENCE<br>// HINT: Click RED → YELLOW → GREEN → BLACK to verify gate 28409163.',
      sbRevDesc: 'Simulates the <code>REVIEW</code> spatial verification workflow: align archive stacks in 2D blueprint mode, unfold into 3D elevation, and audit cross-anchor dossier contradictions.',
      sbRevBtn1: 'TOGGLE 2D / 3D PROJECTION',
      sbRevBtn2: 'AUDIT DOSSIER CONTRADICTION',
      sbRevInit: '// MODE: 2D BLUEPRINT — Slide stacks and align flat corridor junctions.',
      sbTradeDesc: 'Simulates bilateral equivalence weights (<code>SIGMA-A</code> ⇄ <code>SIGMA-B</code>) under Max+1 override and mutual cancellation rules, tracking the strict 30-unit Archive reserve ceiling.',
      sbTradeBtn1: 'SETTLE EQUIVALENCE',
      sbTradeBtn2: 'DRAW ARCHIVE QUOTA (-5)',
      sbTradeInit: '// ARCHIVE RESERVE: 30 / 30 UNITS (3 allocations remaining; depletion triggers mandatory settlement)',
      tradeCardA: 'EXECUTOR WEIGHT',
      tradeCardB: 'COUNTER WEIGHT',
      handover: [
        ['ARC-01 // FIRST ERA', 'Filing Office', 'Compiled early cross-planetary anchor registries and Chronocell stubs. Public authority formally handed over.'],
        ['REV-02 // SECOND ERA', 'Review Chamber', 'Audits multi-version contradictions and orphan blind mail. Now serves as isolation arbiter for ambiguous EM-05 triggers.'],
        ['DEV-03 // CURRENT LEAD', 'Development Dept. (4D HQ × HK)', 'Commanded from 4D Headquarters across 17 planetary 3D branches, with Earth Hong Kong Branch leading public deployment.']
      ],

      pTitle: 'PRODUCT CATALOGUE · ERASURE MEDIUM EM-05',
      pLead: 'The Development Department currently releases <strong>only one production model</strong>: <strong>Erasure Medium EM-05</strong>, engineered at 4D Headquarters and field-calibrated by Hong Kong Branch (3D-01) for Fifth-Dimensional non-local conduction.',
      pTabs: ['01 OFFICIAL BROADCAST & SPECS', '02 EM-05 × CHRONOCELL 5D LAB', '03 CLASSIFIED R&D SLOTS (02–04)'],
      pMonitorBar: 'OFFICIAL BROADCAST // ERASURE MEDIUM EM-05 MASTER FILM',
      pMonitorFoot: 'Background symphony pauses automatically during video playback and resumes afterward',
      pName: 'ERASURE MEDIUM',
      pSpecs: [
        ['CLASS', '5D-Adapted Non-Physical Cognitive Conduction Medium (Sole Public Model)'],
        ['MECHANISM', '<strong>Unknowing Execution</strong>: 3D proxy input maps isomorphically with zero high-dimensional personnel'],
        ['5D LICENSE', 'G.O.D. Fifth-Dimensional Trans-Temporal Convergence Plane Σ<sub>5</sub>'],
        ['IDEMPOTENCY', 'Single-receipt settlement; replays or partial-order ambiguity auto-route to <code>REV-02</code>'],
        ['DUAL LEDGER', 'Archive: <code>+1 Death / Map Closed</code> | G.O.D.: <code>Will to Survive → +1 Prayer</code>'],
        ['CONSERVATION', 'Terminates future Blind Continuance while leaving past letters, photos & memories untouched']
      ],
      pBoundTitle: 'STRICT PRODUCT BOUNDARY',
      pBoundBody: 'EM-05 is <strong>NOT a marker</strong> and holds zero authority to write Mapping Mark Protocol (MMP) tags. Requests lacking an existing anchor-written <code>M_open</code> index are rejected outright at the gate.',
      simTitle: 'EM-05 × CHRONOCELL 5D CONDUCTION LAB BENCH',
      simScens: ['01 VALID 5D CONVERGENCE', '02 REPLAY / AMBIGUITY HOLD', '03 UNMARKED REJECT', '04 SUB-THRESHOLD ATTENUATION'],
      simExec: 'EXECUTE HUMAN INPUT',
      simExecSub: 'TRIGGER SIDE-A PROXY // CLICK TO DISPATCH',
      simArcLbl: 'ARCHIVE LEDGER',
      simGodLbl: 'G.O.D. LEDGER',
      simArcIdle: 'STANDBY · 00 DEATHS',
      simGodIdle: 'STANDBY · 00 PRAYERS',
      vaultBannerH: 'REMAINING CATALOGUE SLOTS · CLASSIFIED R&D (SLOT 02 — SLOT 04)',
      vaultQuote: 'Continuously under active R&D — both your support and your opposition are the driving force behind the Development Department’s innovation and breakthroughs.',
      vaultSlots: [
        ['Bidirectional Long-Range Chronometry Core (Classified)', 'Continuously under active R&D — both your support and your opposition are the driving force behind our innovation and breakthroughs. Targeted at rebuilding degraded corridors across the 17 3D branches.'],
        ['Multi-Anchor Blind Continuance Filter Array (Classified)', 'Continuously under active R&D — both your support and your opposition are the driving force behind our innovation and breakthroughs. Designed to relieve REV-02 orphan-mail overload.'],
        ['4D HQ Redundant Witness Carrier Module (Classified)', 'Continuously under active R&D — both your support and your opposition are the driving force behind our innovation and breakthroughs. Must pass Black·RETURN stress trials before disclosure.']
      ],

      cTitle: 'CHRONOCELL & EM-05 TECHNICAL MONOGRAPH',
      cLead: 'Select any section on the left to drive the live 60fps topological canvas above and read the formal technical specification for Chronocells, EM-05, and Anchor Synchronization.',
      cIndex: [
        ['PAPER 01 // MMP', 'Unauthorized Crossing & Mapping Marks'],
        ['PAPER 02 // PROXY', 'Projection Isomorphism & Unknowing Execution'],
        ['PAPER 03 // IDEMPOTENCY', 'Idempotency Gate & REV-02 Arbitration'],
        ['PAPER 04 // SIGMA-5', '5D Trans-Temporal Convergence Plane Σ₅'],
        ['PAPER 05 // BLIND CUTOFF', 'Blind Continuance & Past Conservation'],
        ['PAPER 06 // DUAL LEDGER', 'Devotion Tensor & Bilateral Settlement'],
        ['PAPER 07 // ANCHOR SYNC', 'Anchor Existence Audit & Great Dusk Protocol']
      ],

      eTitle: 'THE EXODUS CHRONICLE · EVADING THE GREAT DUSK',
      eAutoStart: '▶ AUTO-PLAY 6 EPOCHS',
      eAutoStop: '■ STOP AUTO-PLAY',
      eMetrics: ['ACTIVE ANCHOR NODES', 'OPERATIONAL STAFF', 'POSTAL ROUTE PROTOCOL', 'CIVILISATIONAL DECAY'],
      eTabNames: ['I · Full Light', 'II · Great Dusk', 'III · Cataclysm', 'IV · Headcount', 'V · Blind Cont.', 'VI · HK Watch'],

      nTitle: 'OFFICIAL BULLETINS & 3-STAGE DEPLOYMENT',
      nLead: 'Authorized by 4D Headquarters and published via Earth’s sole 3D station, Hong Kong Branch (3D-01). Every engineering milestone and reconnection report is logged verbatim.',
      nCards: [
        ['DEV-HK-001', 'ENACTED', '4D HQ Designates Hong Kong Branch (3D-01) as Sole Earth Node', 'By joint decree of 4D Headquarters and the Watch Council, Hong Kong Branch (3D-01) stands as Earth’s sole Development Department branch within the 17-planet 3D network, assuming public broadcast authority.', '● SIGNED BY 4D HQ & HK 3D-01'],
        ['DEV-HK-002', 'MODEL EM-05', 'EM-05 Spec & Chronocell Technical Monograph Declassified', 'Sole public model EM-05 passes 5D convergence verification; live lab bench and scientific monograph are now open for audit while future R&D slots remain sealed.', '● ONLY PUBLIC MODEL RELEASED'],
        ['DEV-HK-003', 'R·G·Y → BLACK', 'Tri-Color-to-Black RETURN Enshrined Across All 17 Branches', 'Red (GROUP), Green (REVIEW), and Yellow (TRADE) converging into Black (RETURN — Loyalty to the Archive Civilisation) is now mandatory doctrine across 4D HQ and all 17 planetary 3D branches.', '● BLACK RETURN DOCTRINE ACTIVE']
      ],
      nSteps: [
        ['STAGE 01 // RED · GROUP', '100% COMPLETED', 'Ignite Hong Kong 3D-01 & Sync Index', 'Bidirectional ignition achieved on Earth’s sole branch, synchronizing surviving Chronocell partial-order indexes with 4D HQ.'],
        ['STAGE 02 // GREEN · REVIEW', '84% IN PROGRESS', 'Isolate Proxies & Verify Idempotency', 'Testing Unit audits projection isomorphism, replay blocks, and REV-02 handoff latency to ensure zero duplicate deaths.'],
        ['STAGE 03 // BLACK · RETURN', 'NEXT PHASE', 'Reconnect the 17 Planetary 3D Branches', 'Using Hong Kong (3D-01), Alpha Cen B (3D-10), and Ross 128b (3D-12) as relays, restore degraded and silent exoplanet stations.']
      ],

      hqTitle: '4D HEADQUARTERS · 17 PLANETARY 3D BRANCHES · HONG KONG',
      hqLead: 'The Development Department’s <strong>Headquarters resides in 4D Space</strong>, coordinating <strong>17 planetary branches across 3D Space (3D-01 to 3D-17)</strong>. On Earth, only one branch exists: <strong>Hong Kong Branch (3D-01)</strong>.',
      hqTabs: ['01 4D HQ & SOLE EARTH BRANCH (HONG KONG)', '02 17 PLANETARY 3D BRANCHES DIRECTORY', '03 HK RECRUITMENT & OFFLINE ERRATA'],
      hq4dTitle: 'FOURTH-DIMENSIONAL HEADQUARTERS // HQ-4D',
      hq4dDesc: 'DEV-03’s supreme command does not sit on any 3D planet. Anchored in a non-Euclidean 4D topological hub, 4D Headquarters governs the master Chronocell index, G.O.D.’s 5D protocol bridge, and engineering blueprints for all 17 planetary 3D branches. Following Great Dusk attrition, 4D HQ empowered Earth’s sole bidirectional node—<strong>Hong Kong Branch (3D-01)</strong>—to lead external broadcasts and field operations.',
      hqImgCap: 'Sole Earth Branch · Hong Kong (3D-01)',
      hqTriTag: 'HK BRANCH 3D-01 // TRI-UNIT FIELD STRUCTURE',
      hqTriDesc: 'Operating directly under 4D Headquarters as Earth’s sole station, Hong Kong Branch strips away pre-Dusk bureaucracy into three pragmatic field units:',
      hqTeams: [
        ['UNIT 01 // RED', 'R&D Unit', 'Adapts 4D HQ master blueprints into Chronocell models and EM-05 field calibrations.'],
        ['UNIT 02 // GREEN', 'Testing Unit', 'Stress-tests projection isolation, idempotency boundaries, and REV-02 contradiction audits.'],
        ['UNIT 03 // YELLOW', 'Watch Unit', 'Runs 24/7 Earth anchor watch and cross-branch handshakes, enforcing hands-on shift wiring.']
      ],
      hqQuote: '"4D Headquarters watches the whole; Hong Kong Branch keeps Earth’s lantern lit."',
      brFilters: [
        ['all', 'ALL 17 3D BRANCHES'],
        ['active', 'BIDIRECTIONAL (3)'],
        ['degraded', 'ONE-WAY DEGRADED (4)'],
        ['rebuilding', 'REBUILDING (3)'],
        ['blind', 'BLIND CONTINUANCE (2)'],
        ['silent', 'SILENT / AWAITING (5)']
      ],
      brBanner: '3D Space Planetary Network (17 Branches): 3 Bidirectional (led by Earth’s sole branch, Hong Kong 3D-01), 4 One-Way Degraded, 3 Rebuilding, 2 Blind Continuance, 5 Silent since the Great Dusk.',
      recTitle: 'Hong Kong Branch (3D-01) · Urgent Vacancies',
      recRoles: [
        ['Acoustic Relay Tuner Apprentice (Lost 3 Generations)', 'Identify off-world station desync within a 0.03s relay pause', 'CRITICAL', false],
        ['Chronocell Partial-Order Engineer (Testing Unit)', 'Master topological invariants, idempotency ledgers & REV-02 holds', 'OPEN', true],
        ['Blind Continuance Night Watch Officer (Watch Unit)', 'Enforce silent-line law and hands-on shift wiring handoffs', 'OPEN', true],
        ['Projection Apparatus UX Engineer (R&D Unit)', 'Design low-dimensional unknowing-execution interfaces under Black·RETURN', 'OPEN', true]
      ],
      fbTitle: 'Export Local Technical Errata Dossier',
      fbDesc: '<strong>Both your support and opposition drive our innovation and breakthroughs.</strong> Exports a clean offline <code>.txt</code> dossier locally—zero remote server transmission.',
      fbCatLbl: 'REPORT CATEGORY',
      fbCats: ['EM-05 Technical Errata & Audit', 'Chronocell & 4D HQ Architecture Note', 'Support or Opposition to DEV-03 Roadmap', 'Hong Kong Branch (3D-01) Inquiries'],
      fbNodeLbl: 'BRANCH / MODULE REFERENCE',
      fbNodePh: 'e.g., 3D-01 HK / EM-05 / RETURN',
      fbNoteLbl: 'OBSERVATION, SUPPORT OR OPPOSITION',
      fbNotePh: 'Enter your verifiable observations, objections, or technical notes...',
      fbBtn: 'EXPORT LOCAL DOSSIER (.TXT)',
      fbWarn: '⚠ Please enter concrete observations, support, or errata before exporting.',
      fbOk: '✓ Local offline dossier exported (.txt) — zero data sent to any server.',
      contactUsLbl: 'CONTACT US:',
      contactUsSub: 'DEV-03 Official Public Video Broadcast Channel // @DEV-03-ARCHIVE',
      emblems: [
        ['Archive Civ.', 'ARCHIVE CIV.'],
        ['Filing Office', 'ARC-01'],
        ['Review Chamber', 'REV-02'],
        ['Development Dept.', '4D HQ · HK 3D-01'],
        ['G.O.D.', 'AR-Σ-000?']
      ]
    }
  };

  // --------------------------------------------------------------------------
  // ENGLISH CHRONOCELL PAPERS & EXODUS EPOCHS (TC lives in app.js, SC auto-converted)
  // --------------------------------------------------------------------------
  const PAPERS_EN = [
    {
      viz: 'LIVE TOPOLOGY // PAPER 01 — MAPPING MARK PROTOCOL (MMP)',
      num: 'PAPER 01 // MAPPING MARK PROTOCOL (MMP)',
      title: 'Unauthorized Crossing & Mapping Mark Attachment',
      accent: 'var(--red)',
      body: `<p>Compliant anchor crossings stitch consecutive Chronocells cleanly. When an entity crosses without protocol clearance, the anchor triggers the <strong>Mapping Mark Protocol (MMP)</strong>, capturing its cross-dimensional continuity invariant as an open mapping <code>M_open</code>—classifying the entity as a <strong>Mapper</strong>.</p>
             <p>A <strong>Chronocell</strong> is neither biological nor tied to a universal clock; it decouples <strong>who</strong> (continuity hash <code>σ</code>) from <strong>when</strong> (causal partial order <code>≺</code>). Changing bodies, wiping memories, or crossing again cannot strip the mark; low-dimensional physical anomalies such as unexplained scars are termed <strong>Manifestations of Mapping</strong>.</p>`,
      eq: 'C<sub>k</sub> = ⟨ <b>σ</b>(subject), <b>α</b>(anchor), <b>≺</b>(causal_poset), <em>W</em><sub>k</sub>, <em>M</em><sub>open</sub>, <b>∂Ω</b><sub>blind</sub> ⟩ · ∀T ∈ {BodySwap, MemWipe} : σ(T(x)) ≡ σ(x)'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 02 — UNKNOWING EXECUTION & MAPPED PROXY',
      num: 'PAPER 02 // UNKNOWING EXECUTION & MAPPED PROXY',
      title: 'Projection Apparatus Isomorphism & Unknowing Execution',
      accent: 'var(--yellow)',
      body: `<p>Legacy disposal demanded anchor localization, intervention clearance, high-dimensional execution units, and reality repair. <strong>EM-05</strong> embeds into an ordinary <strong>Projection Apparatus</strong>—a job, ritual, audit dossier, or structured simulation—spawning an interactive <strong>Mapped Proxy</strong> (such as an ordinary silverfish).</p>
             <p>Low-dimensional operators simply follow the rules in front of them; each proxy action translates isomorphically into <strong>Mapping Attenuation</strong> on the target. Executive personnel required: zero.</p>`,
      eq: 'ISOMORPHISM: Φ(action<sub>3D</sub> on proxy p̃) ──[ EM-05 ]──▶ ΔAttenuation(C<sub>k</sub>) · Executive Personnel = 0'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 03 — IDEMPOTENCY GATE & REV-02 ARBITRATION',
      num: 'PAPER 03 // IDEMPOTENCY & REV-02 ARBITRATION',
      title: 'Idempotency Gate & Zero-Duplicate Constraint',
      accent: 'var(--green)',
      body: `<p>Inheriting <code>GREEN · REVIEW</code> discipline, every Side-A input carries a unique cryptographic nonce <code>ε</code> checked against the receipt ledger. Strict <strong>Idempotency</strong> guarantees one pending mapping is never settled as two deaths.</p>
             <p>On replay detection, causal partial-order collision, or surface-similar records lacking identical topological hashes, conduction halts immediately and routes to <strong>Review Chamber (REV-02)</strong> for manual isolation.</p>`,
      eq: 'GATE LAW: if <b>ε</b> ∈ ReceiptLedger ∨ ambiguous(<b>≺</b>) ⇒ ABORT &amp; ROUTE(<em>REV-02</em>) · Never Commit 2×Death'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 04 — TRANS-TEMPORAL CONVERGENCE ON SIGMA-5',
      num: 'PAPER 04 // TRANS-TEMPORAL CONVERGENCE Σ₅',
      title: 'Fifth-Dimensional Trans-Temporal Convergence Plane Σ<sub>5</sub>',
      accent: 'var(--red)',
      body: `<p>Low-dimensional disposal alone suffered a fatal bottleneck: a Mapper’s Chronocell residues span multiple planetary anchors and non-synchronized time slices, allowing continuity to re-assemble elsewhere.</p>
             <p>Under <strong>G.O.D.</strong>’s Fifth-Dimensional technical license, EM-05 lifts scattered <code>C₀, C₁, C₂[open]</code> simultaneously onto the transverse plane <strong>Σ<sub>5</sub></strong> for <strong>Trans-Temporal Mapping Convergence</strong>—closing every remaining path of future return in one atomic step.</p>`,
      eq: 'CONVERGENCE: ⋃<sub>i∈Anchors</sub> C<sub>i</sub>(<b>σ</b>) ──[ Lift <b>Σ<sub>5</sub></b> ]──▶ Single Atomic Closure Surface <em>∂Ω<sub>close</sub></em>'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 05 — BLIND CONTINUANCE CUTOFF',
      num: 'PAPER 05 // BLIND CONTINUANCE CUTOFF',
      title: 'Blind Continuance Dynamics & Historical Conservation',
      accent: 'var(--yellow)',
      body: `<p><strong>"Erasure does not mean this person never existed."</strong> The closure boundary <code>∂Ω_close</code> zeroes future <strong>Blind Continuance</strong> extensions so the subject can never return or reply—without rewriting a single byte of the past.</p>
             <p>Every mailed letter, photograph, and human memory remains intact. Historic cases where decommissioned subjects continued filing administrative petitions proved why low-dimensional disposal alone was insufficient; EM-05 closes future causal extension without erasing the past.</p>`,
      eq: 'CONSERVATION: Past(t ≤ t<sub>close</sub>) ≡ <em>Unchanged</em> · Future Extension C<sub>t &gt; t_close</sub> = <b>∅</b> (No Return)'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 06 — DUAL-LEDGER ATOMIC SETTLEMENT',
      num: 'PAPER 06 // DUAL-LEDGER ATOMIC SETTLEMENT',
      title: 'Devotion Tensor & Bilateral Atomic Settlement',
      accent: 'var(--green)',
      body: `<p>At the final instant before continuity dissolves, a self-aware being emits a cognitive residue: <strong>an urgent refusal to cease existing</strong>. Under G.O.D.’s specification, this survival will is quantified as <strong>Devotion</strong>—requiring neither faith nor awareness of G.O.D. Refusing oblivion counts as a valid prayer.</p>
             <p>Settlement commits atomically and irreversibly across independent ledgers: <strong>+1 Death & Map Closed</strong> for the Archive Civilisation; <strong>+1 Prayer</strong> credited unconditionally to G.O.D.</p>`,
      eq: 'ATOMIC LEDGER: Commit(<em>ARC</em>: +1 Death) ⟺ Commit(<b>G.O.D.</b>: Ψ<sub>survive</sub> ↦ +1 Prayer) · Non-Invertible'
    },
    {
      viz: 'LIVE TOPOLOGY // PAPER 07 — ANCHOR EXISTENCE AUDIT & GREAT DUSK SYNC',
      num: 'PAPER 07 // ANCHOR NETWORK & GREAT DUSK PROTOCOL',
      title: 'Anchor Existence Audits & Great Dusk Synchronization Windows',
      accent: 'var(--red)',
      body: `<div class="sf-quote-grid">
               <div class="sf-mini-card">
                 <small>FOUNDATIONAL MANDATE // ANCHOR VERIFICATION</small>
                 <h4>Origin of Anchor Facilities</h4>
                 <blockquote>"Anchors were not built merely for transit—they were engineered to prove that reality continues to run on valid causal grounds."</blockquote>
                 <p>Without periodic multi-anchor reconciliation, sectors whose original grounds have collapsed can persist in Blind Continuance for centuries. Even the Mapping Mark Protocol (MMP) originated as a safeguard against transit loss before evolving into a containment ledger.</p>
               </div>
               <div class="sf-mini-card">
                 <small>SYNCHRONIZATION // THE GREAT DUSK</small>
                 <h4>Periodic Pause & Cataclysmic Outburst</h4>
                 <blockquote>"When accumulated divergence exceeds reconciliation limits, base stations and existence indexes must be evacuated before sunset."</blockquote>
                 <p>During routine audits (the Great Dusk), cross-anchor links suspend temporarily to freeze state drift. When irreversible divergence triggers a Cataclysmic Outburst, unmigrated regions do not vanish instantly—they descend into unverified Blind Continuance.</p>
               </div>
               <div class="sf-mini-card">
                 <small>FOURTH-DIMENSIONAL GOVERNANCE // DEV-03</small>
                 <h4>5D Convergence & Non-Anthropomorphic Standard</h4>
                 <blockquote>"4D Headquarters holds the master partial-order registry; Hong Kong Branch (3D-01) leads earthbound execution and branch reconnection."</blockquote>
                 <p>Under the joint 5D protocol with G.O.D., DEV-03 eliminates cross-anchor Blind Continuance at scale while strictly enforcing non-anthropomorphic geometric notation across all technical documentation.</p>
               </div>
             </div>`,
      eq: 'ANCHOR LAW: Reality Continuity ≡ Verified Causal Audit · Unmigrated Sector ⇒ Blind Continuance · 4D HQ ⇄ 17×3D'
    }
  ];

  const EPOCHS_EN = [
    {
      code: 'EPOCH I', title: 'Full Light',
      lead: 'In the beginning, even the night answered back. Every anchor held three full shifts.',
      prose: 'Cartographers etched cross-dimensional corridors onto copper plates; chronometrists tuned neighboring anchors to the same beat; someone always steadied the courier’s cart before departure. It was not our most advanced age—only the last era when every desk was staffed and every letter received a living receipt.',
      memTitle: 'HEADCOUNT LOG // FULL COMPLEMENT',
      memText: 'Cartography, chronometry, acoustic relay tuning, and three-shift watches operated at 100% across 4D HQ and all 3D stations.',
      anchors: '10,482', anchorsSub: 'Full Bidirectional Network', staff: '100.0%', staffSub: '3-Shift Full Complement',
      proto: 'Full-Mesh Sync', protoSub: 'Copper Charts · Live Receipts', decay: '0.0% Decay', decaySub: 'Golden Civilisation Baseline', isHK: false
    },
    {
      code: 'EPOCH II', title: 'The Great Dusk',
      lead: 'The farthest lights failed first. Whenever the Great Dusk fell, outer anchors went dark.',
      prose: 'Frontier planetary branches slipped into silence without warning. Watch rooms engraved one iron law in ink: never rewrite "no answer" into "all lost." At first, waiting until dawn cleared the pending list; then names and badge numbers began waiting across multiple dawns—until dawn stopped coming.',
      memTitle: 'ATTRITION LOG // FIRST SILENT WATCHES',
      memText: 'Over 6,200 outer anchors dropped into periodic blackout; veteran cartographers and chronometrists vanished awaiting replies.',
      anchors: '3,190', anchorsSub: '70%+ Outer Nodes Silent', staff: '64.2%', staffSub: 'Severe Frontier Losses',
      proto: 'Intermittent Blackout', protoSub: 'Pending Ledgers Accumulating', decay: '38.4% Decay', decaySub: 'Long-Range Sync Fractured', isHK: false
    },
    {
      code: 'EPOCH III', title: 'Cataclysmic Dusk',
      lead: 'We dismantled an entire civilisation into whatever human hands could carry.',
      prose: 'When the blood-sun rose, old coordinates refused new existence witnesses. Engineers tore base cores free bare-handed, hauling overheated Chronocell registries through collapsing corridors back toward 4D HQ. The final watch shift refused to power down until distant takeover credentials arrived—even as crimson darkness swallowed their floors.',
      memTitle: 'MEMORIAL LOG // THE FINAL WATCH SHIFT',
      memText: 'Rearguard crews lost local coordinates moments after confirming handover. Their loyalty—RETURN—carried the Archive’s core indexes out of the Dusk.',
      anchors: '412', anchorsSub: 'Mass Site Abandonment', staff: '18.7%', staffSub: 'Catastrophic Specialist Loss',
      proto: 'Emergency Handover Chain', protoSub: 'No Shutdown Without Receipt', decay: '79.6% Decay', decaySub: 'Physical Domain Shattered', isHK: false
    },
    {
      code: 'EPOCH IV', title: 'Headcount Audit',
      lead: 'We saved every blueprint—yet lost the people who could hear the machines.',
      prose: 'The post-evacuation audit cut deeper than the disaster. A veteran acoustic tuner could tell which off-world branch was drifting merely from the 0.03-second pause between two relay clicks. She left every drawing behind—yet three generations of engineers could never write that instinct into a manual. Today many grand planetary corridors carry one-way traffic only.',
      memTitle: 'GENERATIONAL LOSS // EXTINCT CRAFTS',
      memText: 'Acoustic relay tuners, hand-plate corridor cartographers, and instantaneous multi-anchor chronometrists disappeared from living ranks.',
      anchors: '27', anchorsSub: 'Surviving Trunk Nodes', staff: '4.3%', staffSub: 'Veteran Trades Exhausted',
      proto: 'One-Way Degradation', protoSub: 'Blueprints Without Hands', decay: '93.8% Decay', decaySub: 'Irreversible Craft Fracture', isHK: false
    },
    {
      code: 'EPOCH V', title: 'Blind Continuance',
      lead: 'Places long dead are still mailing letters home.',
      prose: 'An old index delivered a private envelope addressed simply to "Home." Inside sat a slip of paper: "Pick up bread on your way back tomorrow." Its originating post office had been decommissioned before the Great Dusk. Review could verify its historical origin, never whether the writer still lived. That cruel residual inertia is Blind Continuance.',
      memTitle: 'CAUSAL ECHO // ORPHAN MAIL ARCHIVE',
      memText: 'Origin grounds dropped to zero while old routes kept firing. To contain runaway Blind Continuance, 4D HQ authorized EM-05.',
      anchors: '04', anchorsSub: 'Silent Listening Relays', staff: '1.1%', staffSub: 'Residual Audit & Postal Crew',
      proto: 'Blind Continuance Drift', protoSub: 'Sender Status Unverifiable', decay: '98.4% Decay', decaySub: 'Near-Silence Threshold', isHK: false
    },
    {
      code: 'EPOCH VI · NOW', title: 'Hong Kong Watch',
      lead: 'Tonight we take the next shift. 4D Headquarters lights Earth’s sole branch: Hong Kong (3D-01).',
      prose: 'We paid entire star sectors and generations of watchmen to win back a single bidirectional postal route. Now, under 4D Headquarters’ direct mandate and the Black·RETURN oath of loyalty, Hong Kong Branch (3D-01) stands lit on Earth to reconnect the 17 planetary 3D branches—requiring every new shift to wire one live line firsthand so we can answer when dawn returns.',
      memTitle: 'EARTH 3D-01 OATH // BLACK · RETURN',
      memText: 'No endless mourning, no empty ritual. Pragmatic engineering and unyielding loyalty to the Archive Civilisation—carrying the lantern into the Fifth Dimension.',
      anchors: '17 (3 LIVE)', anchorsSub: '4D HQ + HK 3D-01 Ignited', staff: 'REBUILDING', staffSub: 'R&D · Test · Watch Active',
      proto: '2-Way Route Restored', protoSub: 'DEV-03 × EM-05 Field Rollout', decay: 'STABILIZING', decaySub: 'Earth Anchor 3D-01 Online', isHK: true
    }
  ];

  // Auto-generate crisp zh-Hans dictionary from zh-Hant via phrase/char converter!
  function convertDeep(obj) {
    if (typeof obj === 'string') return toSC(obj);
    if (Array.isArray(obj)) return obj.map(convertDeep);
    if (obj && typeof obj === 'object') {
      const out = {};
      for (const k of Object.keys(obj)) out[k] = convertDeep(obj[k]);
      return out;
    }
    return obj;
  }

  UI['zh-Hans'] = convertDeep(UI['zh-Hant']);
  // Ensure authentic Simplified Chinese specific overrides
  UI['zh-Hans'].bootDesc = UI['zh-Hans'].bootDesc.replace('檢閱', '检阅');
  UI['zh-Hans'].contactUsLbl = '联系我们 CONTACT US:';

  function getLangPack(lang) {
    return UI[lang] || UI['zh-Hant'];
  }

  function getBranches(lang) {
    return BRANCHES_17.map(b => {
      const raw = lang === 'en' ? b.en : (lang === 'zh-Hans' ? convertDeep(b.tc) : b.tc);
      return { code: b.code, status: b.status, isHK: !!b.isHK, ...raw };
    });
  }

  return { UI, toSC, convertDeep, getLangPack, getBranches, PAPERS_EN, EPOCHS_EN };
})();
