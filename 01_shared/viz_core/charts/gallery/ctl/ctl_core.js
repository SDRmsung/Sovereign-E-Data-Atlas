// ctl_core.js — A23 動態圖表型錄核心控制器（分頁/hash/畫布生命週期/排序）
// chart_grid_controller.js — A23 動態圖表型錄主控邏輯（分類目錄／子母畫面／篩選／交集自動播放）
// 由 chart_grid.html 原 <body> 內嵌主 <script>（L456-L2719）原文搬出，2026-11-22 Tier 2 #5。
// 須保持同步載入（無 defer/async/module），位於 chart_registry.js 之後、data-u 雙棲轉址 script 之前。

/* 雙協議：file:// 開啟時把站內根路徑換成本機絕對路徑 */

var __A23_VAULT_ROOT = "";
if(location.protocol==="file:"){var idx=location.href.indexOf("/35-Areas/");if(idx!==-1){__A23_VAULT_ROOT=location.href.slice(0,idx);document.querySelectorAll('a[href^="/"]').forEach(function(a){a.href=__A23_VAULT_ROOT+a.getAttribute("href");});}}
function resolveDualHref(u){ return (__A23_VAULT_ROOT && u && u.charAt(0)==="/") ? (__A23_VAULT_ROOT + u) : u; }

/* 頂部下拉選單：點外面關閉、Esc 關閉、互斥展開 */

document.querySelectorAll(".nav-dd").forEach(function(dd){
  dd.addEventListener("toggle",function(){
    if(dd.open)document.querySelectorAll(".nav-dd").forEach(function(o){if(o!==dd)o.removeAttribute("open");});
  });
});
document.addEventListener("click",function(e){
  document.querySelectorAll(".nav-dd[open]").forEach(function(dd){if(!dd.contains(e.target))dd.removeAttribute("open");});
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape")document.querySelectorAll(".nav-dd[open]").forEach(function(dd){dd.removeAttribute("open");});
});

var R = window.A23_REGISTRY;
var D = window.A23_DEMO_S02, B4 = window.A23_DEMO_B4, B5 = window.A23_DEMO_B5, C = window.A23Charts;
var X = R.X, LIVE = R.LIVE, CONT = R.CONT, T = R.T, SH = R.SH, SRC = R.SRC, GEO = R.GEO, CODEX_30 = R.CODEX_30;
var VOCAB = R.VOCAB || { purpose: {}, form: {}, kit: {} }, PURPOSE = R.PURPOSE || {}, FORM = R.FORM || {}, NAME_ZH = R.NAME_ZH || {}, KIT = R.KIT || {};

SRC[17]="OECD Better Life Index 各國多維福祉指標：生活滿意、就業率、空氣品質、人均居室、自覺健康、高教普及、治安指數。";

SRC[21]="US NOAA MarineCadastre AIS（2024-01-01）：美國港區船舶即時動態與歷史航跡。";

SRC[22]="OpenFlights（routes.dat、airports.dat）：全球前 20 大航線記錄數與正交投影大圓弧航線。";

SRC[23]="USGS Earthquake Hazards Program Feed（最近 15 日）：全球規模 4.0+ 地震點事件分佈與淡出波紋。";

SRC[25]="US Federal Register Rules API（最新法規）：政策標題詞頻分佈×日。";

SRC[26]="專案治理日誌（progress.md，2026-11）：專案演進里程碑與關鍵功能落地事件序。";

SRC[27]="場景開發排程（各 s0x 目錄檔案實際 mtime 與 feed 檔案大小）：s01–s09 場景開發甘特圖排程與時間游標。";

SRC[28]=R.S06+"；氣溫、體感、濕度、風速、日低溫皮爾森相關矩陣。";

SRC[29]="US Department of the Treasury Daily Par Yield Curve（2024）：各期限（1M 至 30Y）公債殖利率曲線 2.5D 曲面。";

SRC[30]="CODEX // PLUGINS 3D 測地線星系（Fibonacci 球面網格＋星團粒子＋弧線＋避讓標籤），<a href='../demo/codex_plugins_warroom.html'>開啟完整 2×3 遙測戰情室 ↗</a>。";

SRC[31]="YC CEO'S BRAIN #01 GRAPH：760 節點 × 2,400 連線 × 7 大知識星團（Claude Code / codex / telegram voice / people / companies / meetings / sources）與動態浮窗 Callout，<a href='../demo/yc_second_brain_warroom.html'>開啟 6 合 1 戰情室 ↗</a>。";

SRC[32]="YC CEO'S BRAIN #02 LLM-WIKI：左側 7 條架構原則 ＋ 中央 G 節點向右放射 7 條貝茲曲線（軌道粒子流）連接 7 大 Second Brain 倉庫。";

SRC[33]="YC CEO'S BRAIN #03 AI-MEMORY：Claude Code (橘) 與 Codex (藍) 雙 Agent Context 水位同步 ＋ 底部 4 大核心 Markdown 記憶槽（decisions / progress / open-questions / context-rules）。";

SRC[34]="YC CEO'S BRAIN #04 AGENT-SECOND-BRAIN：左側手機 UI 與 0:38 動態語音聲波頻譜（Audio Waveform）→ 右側即時結構化轉譯筆記與 [Done] [Sync] 狀態流。";

SRC[35]="YC CEO'S BRAIN #05 OMNI-SECOND-BRAIN：02:00 夜間反思睡眠排程圓盤雷達（Nightly Pass）＋ 圓點計數條（Dot-matrix counters）＋ rules.md 規則收斂。";

SRC[36]="YC CEO'S BRAIN #06 CDE · CLAUDE-SECOND-BRAIN · MKLINK：頂部 CLI 掛載指令 ＋ 中層 14 Skills 紫色方格熱力矩陣 × 12 Agents 圓點燈號 ＋ 底層 Symlink PR 規則樹。";

SRC[37]="庫存戰情組件 #37 INV 01 現金循環方程式條（模擬資料，seed=20261116，12 個月）：一條橫軸上 DIO、DSO 向右接續，DPO 向左抵扣，餘段＝CCC，逐月推進並標示 DIO + DSO − DPO = CCC。";

SRC[38]="庫存戰情組件 #38 INV 02 柏拉圖 ABC 累積曲線（模擬資料，seed=20261116，120 SKU）：依年消耗金額降冪長條＋累積百分比折線（終點=100%），畫 80%/95% 截斷線並以 A/B/C 分色，長條依序長出越過截斷線時閃爍提示。";

SRC[39]="庫存戰情組件 #39 INV 03 ABC×XYZ 九宮格策略矩陣（模擬資料，seed=20261116，120 SKU × 12 月）：3×3 格顯示 SKU 數與金額佔比、底色深淺對應金額，格內散點隨月 CV 推進跨格移動留軌跡，角落標註建議補貨策略。";

SRC[40]="庫存戰情組件 #40 INV 04 子彈補貨預警牆（模擬資料，seed=20261116，120 SKU × 4 倉）：可用量 = 現有 + 在途 − 已分配（尾端淡色延伸段為在途量），同時繪製 SS 白色實線、ROP 虛線，右側狀態膠囊標示緊急採購／補貨預警／調撥。";

SRC[41]="庫存戰情組件 #41 INV 05 儲位熱力＋揀貨動線（模擬資料，seed=20261116，2D 倉庫平面）：儲位以單一青色深淺表示 FMR（F 最亮、R 最暗），揀貨動線以細線加方向箭頭沿走道通往出貨口，遠區錯放格以虛線框標示。";

SRC[42]="庫存戰情組件 #42 INV 06 What-If 取捨曲線（模擬資料，seed=20261116，服務水準 90%–99.9%）：雙軸繪製庫存持有成本 vs 缺貨風險曲線與建議區，動態游標即時顯示「釋放資金／增加缺貨率」（支援傳入固定服務水準）。";

SRC[43]="Stanford Discovery 缺口補齊 #43：3D 腦皮層／C 型環面邊捆綁網路與極區熱點，<a href='../demo/stanford_discovery_warroom.html'>開啟 1:1 逆向還原戰情室 ↗</a>。";
SRC[44]="Stanford Discovery 缺口補齊 #44：雙層有向膠囊狀態機管線圖（system_query → act_verify）。";
SRC[45]="Stanford Discovery 缺口補齊 #45：Before/After 前後對比水平啞鈴游標圖（基準空心圓 → 優化實心圓＋Δ%）。";
SRC[46]="Stanford Discovery 缺口補齊 #46：多列不等寬 Marimekko 層級注意力狀態條碼。";
SRC[47]="量化終端 QNT #47（模擬資料，seed=20261116）：偽 3D 混合高斯尾部機率山脊圖與 strike 尾部積分提示。";
SRC[48]="量化終端 QNT #48（模擬資料，seed=20261116）：12 列 Galton 機率晶格落球與紅綠盈虧直方圖。";
SRC[49]="群集調度戰情 SWM #49（模擬資料，seed=20261116）：720 條負載放射刺芒＋內環 8 節點狀態＋W1–W8 衛星迷你直條＋底部成本跑馬燈。";
SRC[50]="群集調度戰情 SWM #50（模擬資料，seed=20261116）：左側直立 6 階 Stepper（SCOUT→FIX）＋右側逐字打字與自動上捲終端串流。";
SRC[51]="群集調度戰情 SWM #51（模擬資料，seed=20261116）：頂部 5 格 KPI 條＋單位格 Waffle 對比柱（$6 vs $40）＋6.7x 倍率環＋差值表。";
SRC[52]="群集調度戰情 SWM #52（模擬資料，seed=20261116）：5 格小倍數組合框（橫條／欄位點陣／1M 上下文／三態衝突矩陣／8+1 拓撲）。";
SRC[53]="增長閉環戰情 LOP #53（模擬資料，seed=20261116）：~3k Fibonacci 點雲球＋3 條傾斜軌道環＋外緣放射頻譜輪廓＋support/auth/RESULT 引線註解與 BUG/MEASURED 狀態牌。";
SRC[54]="增長閉環戰情 LOP #54（模擬資料，seed=20261116）：SIGNAL→DECISION→CHANGE→RESULT→LOOP 五階橫向刷軸＋播放頭＋REQUEST HEAT 一維熱帶＋32 根橘藍訊號頻譜。";
SRC[55]="增長閉環戰情 LOP #55（模擬資料，seed=20261116）：01 SIGNAL INBOX（彩色標籤）→ 02 DECISION LOG（規則紅框）→ 03 PRODUCT DIFF（+/− 綠紅行）因果三欄。";
SRC[56]="增長閉環戰情 LOP #56（模擬資料，seed=20261116）：頂部 8 格 KPI 狀態色條＋06 AD TEST 迷你直條與 STOPPED BY THE AGENT 熔斷橫幅＋07 SIGNUP FUNNEL 流失劃線與 7-day trial。";
SRC[57]="引證閱讀戰情 RDR #57（模擬資料，seed=20261116）：題卡與 QUEUE 佇列＋claim_email.md 文件掃描游標與答案句金色高亮＋答案卡折線引線＋SPAN CHECK 四列逐項驗證。";
SRC[58]="引證閱讀戰情 RDR #58（模擬資料，seed=20261116）：POINTER CORE 發光黑洞核心與 ~360 放射光芒＋傾斜軌道盤＋Reader/Model-H/Model-O 衛星依延遲競速並標記 first token。";
SRC[59]="引證閱讀戰情 RDR #59（模擬資料，seed=20261116）：3 張模型價格卡＋LANES·RUNS 進度道＋9 模型對數成本排名橫條與「N× cheaper」倍率＋LATENCY 橫條與 saved 條。";
SRC[60]="決策星球戰情 ORB #60（模擬資料，seed=20261116）：左側 OBSERVABLES 8 列迷你走勢＋貝茲束（左金右青）收斂到中央 ~1,200 點粒子雲 STATE＋扇出到右側 DECISION STACK 10 列（最高分洋紅高亮）。";
SRC[61]="決策星球戰情 ORB #61（模擬資料，seed=20261116）：頂部跑馬燈＋供給×價格指數曲線與暗→金漸層面積＋~24 個買點逐一落點（最新放大＋BUY @ 標籤）＋YOU ARE HERE 垂直虛線與右側 4 列數值。";
SRC[62]="決策星球戰情 ORB #62（模擬資料，seed=20261116）：圓形同心圈與放射分格＋~120 星點近鄰連線成 7 個彩色星座（CLUSTER A–G）＋旋轉掃描扇形掃過短暫變亮。";
SRC[63]="決策星球戰情 ORB #63（模擬資料，seed=20261116）：6 個幾何圖示代理框（SCOUT→EXECUTOR）與水平匯流排脈衝光點＋左下 LAST ACTIONS 6 行日誌＋右下 STATE BUILDER 8 列正負權重條。";

SRC[64]="製片管線戰情 STU #64（模擬資料，seed=20261116）：3×3 角色工作站卡（illustrator→editor），紫色單色系；標題列 done/進行中%/queued、作用卡紫底標題＋整列光暈；4 列虛點引導鍵值規格＋左緣埠點依進度點亮；中段角色插畫預覽（人形、骨架清單、洋蔥皮、聚光燈、馬賽克、片頭字、樂譜、擬音、剪輯層）；底部輸出路徑＋細進度條。";

SRC[65]="製片管線戰情 STU #65（模擬資料，seed=20261116）：PCB 電路正交（曼哈頓）圓角走線匯流排、SMD 標籤小晶片（BUS-A/POSE-12/SYNC-48）、沿線移動封包、卡片埠點與作用中群組外框光暈。";

SRC[66]="製片管線戰情 STU #66（模擬資料，seed=20261116）：非線性剪輯 5 軌時間軸（字幕/分鏡/背景/配樂波形/擬音刻點）、片段塊、垂直播放頭、SMPTE 時間碼＋傳輸鍵與上方麵包屑工序（完成打勾粗體／目前高亮）。";

SRC[67]="製片管線戰情 STU #67（模擬資料，seed=20261116）：舊價刪除線 → 新價大字倒數（$4,800 → $96）、節省條與三大成本拆解（TALENT/RENDER/AUDIO）、底部 EXPORT 終端逐行日誌＋進度條。";

SRC[68]="量化終端 QNT #68（模擬資料，seed=20261116）：右欄直列 8 張判決卡（CLEAN/RISKY/DANGER、錢包短碼、理由列、0–100 分數方塊）＋三態計數條，新卡由頂推入並閃框。";

SRC[69]="量化終端 QNT #69（模擬資料，seed=20261116）：頂部根節點「6 項檢查」正交圓角括號樹分岔至 6 張圖示磚（持有人/關聯錢包/首批買家/綁定/流動性/賣壓），含 canvas 線條圖示、數值與迷你長條，掃描脈衝依序點亮後出現總判決徽章。";

SRC[70]="量化終端 QNT #70（模擬資料，seed=20261116）：左區 20 個持有人小圓（H01–H20）依共同資金來源連線並收斂合併為 5 個實體大圓（N 錢包），右側對照小表隨合併逐列填入。";
SRC[71]="玻璃魔方 MNL #71（純代碼程序化渲染，來源 10-Inbox/Monolith.md）：3×3×3 導角方塊、畫家排序＋背面剔除、每 1/4 週期單層轉動 90°；四材質狀態機 OBSIDIAN/GLASS/AURORA/CHROME（Lambert＋Fresnel 邊光＋條紋折射偽影）；外表面邊緣行進波流光、斜六角光軌熱封包；底座光盤＋水平光束＋神經垂絲；右側材質列（唯一作用列光暈）、Fresnel×邊緣遮罩顯影、管線鍵值。";
SRC[72]="量化終端 QNT #72（Polymarket bot 借鏡，模擬資料 seed=20261117）：log n 軸上 12 條樣本累積均值在 ±1σ/±2σ/√n 收斂錐內收斂；作用路徑 z 檢定（雜訊內→觀察中→EDGE 顯著），右上分佈顯影、右下鍵值列。用途：判斷樣本數夠不夠下結論。";
SRC[73]="量化終端 QNT #73（Polymarket bot 借鏡，模擬資料 seed=20261117）：UP/FLAT/DOWN 三狀態馬可夫鏈，雙向弧粗細＝轉移機率、自迴圈＝停留率、熱封包沿本步轉移弧前進；右上轉移矩陣（理論＋實測）、底部方向帶、右下 argmax 預測命中率。";
SRC[74]="量化終端 QNT #74（Polymarket bot 借鏡，模擬資料 seed=20261117）：左 K 線＋量能＋最新價籤，右買賣雙向掛單階梯（單價位量條＋累積深度淡底＋價差列），右下 mid／失衡比鍵值列。";
SRC[75]="戰術 HUD #75（Game UI Database 借鏡，模擬資料）：3 條分段資源槽條（CTX / VRAM / Token）＋延遲扣損殘影＋80% 紅線熔斷光暈＋4 格圓形扇形冷卻倒數槽＋右側遙測鍵值列。";
SRC[76]="戰術 HUD #76（Game UI Database 借鏡，模擬資料）：2×2 裝備／模型配置槽＋正交匯流排熱封包＋5 項指標綠增／紅減 Δ 對比條與淨分裁決卡。";
SRC[77]="戰術 HUD #77（Game UI Database 借鏡，模擬資料）：4 層 9 節點能力解鎖狀態機 DAG（ACTIVE / AVAIL / LOCKED / BLOCKED 四態）＋前置依賴正交脈衝流＋點數消耗與進度列。";
SRC[78]="戰術 HUD #78（Game UI Database 借鏡，模擬資料）：雷達距離環＋移動異常目標＋四角收斂鎖定準星＋旋轉虛線環＋正交引線連接之空間遙測浮卡。";
SRC[79]="戰術 HUD #79（Game UI Database 借鏡，模擬資料）：6 扇區放射環形指令輪盤（LIVE / DIFF / WHAT-IF / TRACE / FREEZE / EXPORT）＋選中彈出偏移與熱鍵中樞。";
SRC[80]="戰術 HUD #80（Game UI Database 借鏡，模擬資料）：頂部 1D 捲動方位羅盤條（含主方位與錨點釘）＋視窗外 4 目標動態投影至邊緣之方向箭頭與距離標籤。";
SRC[81]="戰術 HUD #81（Game UI Database 借鏡，模擬資料）：門禁連擊數與衰減環（Rank A/S/S+）＋develop 掃描線顯影進度條＋右側 4 級嚴重度交錯滑入通知堆疊。";
SRC[82]="玻璃魔方／Shader 層 MNL #82（MengTo/Skills 核心機制 ACL 重現）：離屏 WebGL GLSL 24×16 網格頂點擾動＋3-Octave FBM Noise Mask 像素級消散＋512 環形 GPU 粒子池，支援滑鼠懸停即時接管消散場。";
SRC[83]="量化終端 QNT #83（Two-Brain Desk 借鏡，模擬資料 seed=20261129）：左側 4 路訊號源匯入審判腦 FABLE 交叉質詢（OBJECT/PASS 攔截膠囊＋Conviction 閾值條）扇出執行腦 GROK 與 4 工具＋底部 5 列訊號對齊矩陣，<a href='../demo/two_brain_desk_warroom.html'>開啟雙腦交叉質詢戰情室 ↗</a>。";
SRC[84]="量化終端 QNT #84（Two-Brain Desk 借鏡，模擬資料 seed=20261129）：風控腦護欄淨值實線 vs Solo 裸奔基準虛線反事實對照＋沿線 × KILLED 避損錨點＋右側 SAVED BY JUDGE 歸因帳本與避損顯影條。";
SRC[85]="量化終端 QNT #85（Two-Brain Desk 借鏡，模擬資料 seed=20261129）：左側 EXECUTOR 提案 ↔ JUDGE 質詢雙 Agent 即時辯論氣泡串＋右側 WIN / STOP / KILLED (saved $) 判決帳本。";
SRC[86]="量化終端 QNT #86（OMNIQUANT AI 借鏡，模擬資料 seed=20261129）：Taker 指數衰減半衰期實線 vs Passive 逆選擇損失虛線＋64 筆散點成交殘差＋t½=4.45s 錨點與 1s/3s 剩餘優勢遙測，<a href='../demo/omniquant_attention_warroom.html'>開啟太空艙×注意力戰情室 ↗</a>。";
SRC[87]="量化終端 QNT #87（OMNIQUANT AI 借鏡，模擬資料 seed=20261129）：56 條蒙地卡羅模擬路徑扇形分位帶（P10/P50/P90）＋LIVE PATH 實時追蹤＋右緣綠盈紅虧邊際直方圖，<a href='../demo/omniquant_attention_warroom.html'>開啟太空艙×注意力戰情室 ↗</a>。";
SRC[88]="量化終端 QNT #88（OMNIQUANT AI × Threads 注意力治理，模擬資料 seed=20261129）：6 格太空艙資訊過載（全亮競爭）自動切換為注意力聚光燈（壓暗 5 格正常雜訊至 18%，僅鎖定唯一破防焦點並拉出行動處方），<a href='../demo/omniquant_attention_warroom.html'>開啟太空艙×注意力戰情室 ↗</a>。";
SRC[89]="量化終端 QNT #89（OMNIQUANT AI × Threads HjP0dMop3「最好的交易時段常是你跳過的那一個」，模擬資料 seed=20261129）：6 市場×24 小時淨邊際熱度格（價差捕獲−手續費/滑價），流動性低於門檻自動 SKIP 壓暗斜紋；best window 說明框（UP/DOWN/Σ/COST/NET）＋Top8 排名＋Always-on vs Gated 成交量對照；3 種流動性情境輪播，最佳時段隨數值自動輪換。";
SRC[90]="群集調度戰情 SWM #90（#49 加粗輝光版，模擬資料）：神經樹狀分支外暈＋點亮段發光＋樹突加粗，8 六角節點＋右側說明面板，首幀覆蓋率補強；原 #49 細線版保留。";
SRC[91]="S1×S2 代理樹終端 SWM #91（Antigravity /swarm 借鏡，模擬資料）：階段條×Carbon 三關口×JEV/LAYA S1 機率分流×S2 三泳道×時間軸×日誌×用量；data 可注入，供決策環與 050-Agents 共用。";
SRC[92]="訊號殼體樞紐 SWM #92（OmniQuant 14/17 借鏡，模擬資料）：雙瓣點雲體×左右各 8 具名埠位×束狀光纖與流動光點；data 可注入 ins／outs。";

var GROUPS=[

 ["一、排名與趨勢","n05 #1–#7",[1,2,3,4,5,6,7]],

 ["二、關聯、分佈與結構","n05 #8–#18",[8,9,10,11,12,13,14,15,16,17,18]],

 ["三、地理與流動","n05 #19–#23",[19,20,21,22,23]],

 ["四、即時監控與高階","n05 #24–#30",[24,25,26,27,28,29,30]],

 ["五、Second Brain 戰情組件","YC #31–#36",[31,32,33,34,35,36]],

 ["六、庫存戰情組件","INV #37–#42",[37,38,39,40,41,42]],

 ["七、Discovery 缺口補齊","Stanford #43–#46",[43,44,45,46]],

 ["八、量化終端","QNT #47–#48、#68–#70、#72–#74、#83–#89",[47,48,68,69,70,72,73,74,83,84,85,86,87,88,89]],

 ["九、群集調度","SWM #49–#52、#90–#92、#99",[49,50,51,52,90,91,92,99]],

 ["十、增長閉環","LOP #53–#56",[53,54,55,56]],

 ["十一、引證閱讀","RDR #57–#59",[57,58,59]],

 ["十二、決策星球","ORB #60–#63",[60,61,62,63]],

 ["十三、製片管線","STU #64–#67",[64,65,66,67]],

 ["十四、玻璃魔方","MNL #71、#82",[71,82]],

 ["十五、戰術 HUD","HUD #75–#81",[75,76,77,78,79,80,81]],

 ["十六、流向與存量平衡分析","基礎擴充 #93–#98",[93,94,95,96,97,98]],

 ["十七、代理安全治理","SEC #100–#103",[100,101,102,103]],

 ["十八、空間動線與旅遊","SPA #104–#106",[104,105,106]]

];

var CAT={};GROUPS.forEach(function(G,gi){G[2].forEach(function(n){CAT[n]=gi;});});

/* 空間技法維度標註（map_technique） */

var MAP_TECH={

  10:["heat_density"],

  19:["choropleth"],

  20:["flow_map"],

  21:["flow_map"],

  22:["globe_3d"],

  23:["heat_density"]

};

var TECH_META={

  "basemap_switch":{name:"底圖切換",desc:"多來源底圖（OSM/CARTO/ESRI/OpenFreeMap），沿用 01_shared\\basemaps\\basemap_switcher.js",cards:[]},

  "point_filter":{name:"點位篩選＋分組清單",desc:"地圖＋依行政區分組的無 JS 備援清單",cards:[]},

  "choropleth":{name:"分級設色",desc:"行政區面量圖",cards:[19]},

  "flow_map":{name:"流向/軌跡",desc:"已在 29 型中，加掛此標籤",cards:[20,21]},

  "globe_3d":{name:"3D 地球",desc:"3D 地球弧線（空間資訊含 3D）",cards:[22]},

  "heat_density":{name:"熱區/密度",desc:"已在 29 型中，加掛此標籤",cards:[10,23]},

  "terrain_3d":{name:"3D 地形/DEM",desc:"沿用 n02 DEM20m 資料",cards:[]},

  "projection_trap":{name:"投影陷阱（反例卡）",desc:"Web Mercator 高緯放大；真實面積比較",cards:[]},

  "reverse_geocode":{name:"座標反查",desc:"點選回傳縣市/鄉鎮/地段（WGS84）",cards:[]}

};

var CUR_TECH="all";



/* 待實作：[台灣現有資料, 國際開放資料候選（美／歐／日）, 建議] */

var TODO={

 6:["s02 全市可借車 起點→各區增減→終點（現有）","US Treasury 月報 收入／支出各項；JP 財務省 一般會計歲出","用台灣"],

 7:["無（s07 充電站為空殼）","EU Eurostat 數位使用漏斗：上網→網購→跨境網購（各國×年）","用國際"],

 9:["s02 站點 容量×滿載率×時（現有）","World Bank 人均 GDP×平均壽命×年（Gapminder 式）","兩者皆可"],

 17:["無（s09 租屋為空殼）","OECD Better Life Index 各國多指標；US College Scorecard 大學多維","用國際"],

 21:["無（s03 公車為空殼；可抓 TDX 公車動態）","US NOAA MarineCadastre AIS 船舶航跡","先國際"],

 22:["無","US BTS T-100 國際航段旅客；EU Eurostat 國與國航空旅客","用國際"],

 23:["無（s08 事故為空殼）","US USGS 即時地震 feed（全球點位×時）；NYC Open Data 車禍點位","用國際"],

 25:["無","GDELT 全球新聞主題詞頻×日；US Federal Register 標題詞頻","用國際"],

 26:["專案事件軸（progress.md 可轉，現有）","US USGS 重大地震事件序列","用台灣"],

 27:["場景開發排程（可自 progress 轉）","US ClinicalTrials.gov 試驗起訖日期","兩者皆可"],

 28:["s06 溫度／濕度／風速相關×時（需確認欄位）","US FRED 總體指標滾動相關×月","用國際"],

 29:["s06 溫度內插面（點→面，需內插）","US Treasury 殖利率曲線（期限×日期→殖利率）；JP 財務省國債金利","用國際"]

};

var TOTAL_N=GROUPS.reduce(function(acc,G){return acc+G[2].length;},0);
var LIVE_N=Object.keys(LIVE).map(Number).sort(function(a,b){return a-b;});
var KIT_ORDER = R.KIT_ORDER || [];
var KIT_RANK = {};
KIT_ORDER.forEach(function(id, idx){ KIT_RANK[id] = idx; });
function sortKitIds(ids){
  return ids.slice().sort(function(a, b){
    var ra = (a in KIT_RANK) ? KIT_RANK[a] : 1e9;
    var rb = (b in KIT_RANK) ? KIT_RANK[b] : 1e9;
    return ra !== rb ? ra - rb : a - b;
  });
}
var TAB_BASE_IDS = LIVE_N.filter(function(n){ return !KIT[n]; });
var TAB_KIT_IDS  = LIVE_N.filter(function(n){ return !!KIT[n]; });
var GRID_ORDER   = TAB_BASE_IDS.concat(TAB_KIT_IDS);

var $=function(id){return document.getElementById(id);};






/* ================= 播放管理：只播放「可見且未被使用者暫停」的控制器 ================= */

var PLAYING=new Set();

var REDUCE_MOTION=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;


function mk(n,cv,x){
  var catRes = resolveCatalogItem(n);
  var raw = catRes ? mkCatalogRunner(catRes.item, catRes.data, cv, x) : LIVE[n](cv,x);
  var c=raw,p=c.play,q=c.pause;c.play=function(){PLAYING.add(c);p();};c.pause=function(){PLAYING.delete(c);q();};c.vis=false;c.user=!REDUCE_MOTION;return c;
}

function sync(c){if(!c)return;if(REDUCE_MOTION){c.pause();if(c.seek&&!c._rmEnd){c._rmEnd=true;c.seek(Math.max(0,(c.n||1)-1));}return;}(c.vis&&c.user&&!document.hidden)?c.play():c.pause();}

var io=new IntersectionObserver(function(es){es.forEach(function(e){var c=e.target.__ctl;if(c){c.vis=e.isIntersecting;sync(c);}});},{rootMargin:"60px"});

function watch(el,c){el.__ctl=c;io.observe(el);}

function kill(el){if(!el||!el.__ctl)return;el.__ctl.pause();io.unobserve(el);el.__ctl=null;}



/* ================= 縮圖格（動態排版） ================= */

var grid=$("grid"),cells={},FILTER=-1;

function kitBadge(n){var k=KIT[n];return k?"<span class='kit-badge "+k.toLowerCase()+"'>"+k+"</span>":"";}
function cellTagsHtml(n){
  var tags=[];
  (FORM[n]||[]).forEach(function(f){tags.push("<span class='ctag' data-f='form' data-v='"+f+"' title='篩選形狀："+(VOCAB.form[f]||f)+"'>"+(VOCAB.form[f]||f)+"</span>");});
  (PURPOSE[n]||[]).forEach(function(p){tags.push("<span class='ctag' data-f='purpose' data-v='"+p+"' title='篩選用途："+(VOCAB.purpose[p]||p)+"'>"+(VOCAB.purpose[p]||p)+"</span>");});
  return "<div class='cell-tags'>"+tags.join("")+"</div>";
}



/* ================= 母畫面 ================= */

var CUR=0,stUser=true;

function newCanvas(old,w,h){var cv=document.createElement("canvas");cv.id=old.id;cv.dataset.w=w;cv.dataset.h=h;old.replaceWith(cv);return cv;}

function load(n){

  var catRes = resolveCatalogItem(n);
  var isCat = !!catRes;
  if(!isCat && !LIVE[n])return;
  if(isCat && !catRes.item)return;
  CUR=n;

  var customEl = $("stCustom");

  if(customEl){

    if(window.A23_RENDER_TECH_STAGE && window.A23_RENDER_TECH_STAGE(n, customEl)){
    } else if(window.A23_RENDER_AGENT_STAGE && window.A23_RENDER_AGENT_STAGE(n, customEl)){
    } else {
      customEl.style.display = 'none';
    }
  }
  var hideBottom = (typeof AG_CAT1_IDS !== "undefined" && AG_CAT1_IDS.indexOf(n) !== -1);
  var _boardEl = document.querySelector("section.board");
  if(_boardEl) _boardEl.style.display = hideBottom ? "none" : "";
  if($("gH")) $("gH").style.display = hideBottom ? "none" : "";
  if($("grid")) $("grid").style.display = hideBottom ? "none" : "";
  if($("t1DistrictGroup")) $("t1DistrictGroup").style.display = hideBottom ? "none" : "";
  if($("stCv")) $("stCv").style.display = hideBottom ? "none" : "";
  if($("stRg") && $("stRg").parentElement) $("stRg").parentElement.style.display = hideBottom ? "none" : "";
  if($("stSrc")) $("stSrc").style.display = hideBottom ? "none" : "";

  var st=$("stage");if(st)st.style.display="";kill(st);

  var cv=newCanvas($("stCv"),960,540),rg=$("stRg"),lab=$("stLab");
  if(cv) cv.style.display = hideBottom ? "none" : "";

  var c=mk(n,cv,{onTick:function(t){rg.value=t;lab.textContent=fmt(c,t);}});

  rg.max=Math.max(1,(c.n||1)-1);rg.value=0;c.user=stUser;watch(st,c);if(c.seek)c.seek(0);lab.textContent=fmt(c,0);

  if(catRes && catRes.item){
    var agItem = catRes.item;
    var agCat = catRes.data.CATS[agItem.cat];
    var agBadge = agItem.pro ? "<span class='ag-badge pro'>Pro</span>" : "<span class='ag-badge oss'>" + catRes.freeBadge + "</span>";
    $("stT").innerHTML = "#" + String(agItem.idx).padStart(3,"0") + " " + agItem.name + " " + agBadge + " <a class='ag-stage-link' href='" + agItem.url + "' target='_blank' rel='noopener'>" + catRes.extLabel + " ↗</a>";
    $("stC").textContent = agItem.desc || (agCat.num + ". " + agCat.title);
    $("stC").style.cssText = "font-size:14px;font-weight:600;color:#f1f5f9;background:rgba(15,23,42,.88);border:1px solid rgba(56,189,248,.32);padding:4px 12px;border-radius:7px;letter-spacing:.01em;";
    $("stSrc").innerHTML = "預設內容：<b>" + agItem.name + "：</b>" + agItem.desc + " · 參考：<a href='" + agItem.url + "' target='_blank' rel='noopener'>" + agItem.url + "</a>";
  } else {
    var isTech = (typeof n === "string" && n[0] === "T");

    $("stT").innerHTML = (isTech ? n : "#" + n) + " " + (NAME_ZH[n] || T[n]) + kitBadge(n);

    var kitLabel = KIT[n] ? ("套組：" + (VOCAB.kit[KIT[n]] || KIT[n]) + "（" + KIT[n] + "）") : (isTech ? "空間技法實例" : "基礎圖表");

    $("stC").style.cssText = "";
    $("stC").textContent = T[n] + " · " + kitLabel + " · " + (CONT[n] ? "連續動畫（滑桿＝相位）" : (isTech ? "空間技法實測實例" : "共 " + (c.n || 1) + " 幅"));

    $("stSrc").innerHTML="資料來源：<b>"+(SRC[n]||"—")+"</b>";
  }

  Object.keys(cells).forEach(function(k){cells[k].classList.toggle("cur",k==n);});
  if(typeof agCells !== "undefined"){ Object.keys(agCells).forEach(function(k){agCells[k].classList.toggle("cur",("ag:"+k)==n);}); }
  if(typeof tuCells !== "undefined"){ Object.keys(tuCells).forEach(function(k){tuCells[k].classList.toggle("cur",("tu:"+k)==n);}); }
  document.querySelectorAll(".ag-upset-chip").forEach(function(ch){ ch.classList.toggle("cur", ("ag:"+ch.dataset.id)===n); });

  document.querySelectorAll("#toc li").forEach(function(li){li.classList.toggle("cur",li.dataset.n==n);});

}

function fmt(c,t){if(isCatalogId(CUR))return "相位 "+Math.round(t/Math.max(1,(c.n||60)-1)*100)+"%";if(typeof CUR==="string"&&CUR[0]==="T")return "互動卡";if(!c||!c.n)return "互動卡";return CONT[CUR]?"相位 "+Math.round(t/(c.n-1)*100)+"%":"幀 "+(Math.round(t)+1)+" / "+c.n;}

$("stPlay").onclick=function(){stUser=!stUser;var c=$("stage").__ctl;if(c){c.user=stUser;sync(c);}this.textContent=stUser?"⏸ 暫停":"▶ 播放";};

$("stRg").oninput=function(){var c=$("stage").__ctl;if(!c)return;stUser=false;c.user=false;sync(c);$("stPlay").textContent="▶ 播放";if(c.seek) c.seek(+this.value);$("stLab").textContent=fmt(c,+this.value);};

$("stPin").onclick=function(){if(CUR)pin(CUR);};



/* ================= 子畫面（📌） ================= */

var PIN=0,pUser=true;

function pin(n){

  var pp=$("pip");kill(pp);PIN=n;pp.classList.add("on");

  var c=mk(n,newCanvas($("pCv"),480,360));c.user=pUser;watch(pp,c);if(c.seek)c.seek(0);

  var catPin = resolveCatalogItem(n);
  if(catPin && catPin.item){
    var agIt = catPin.item;
    $("pT").innerHTML = "📌 #" + String(agIt.idx).padStart(3,"0") + " " + agIt.name;
  } else {
    $("pT").innerHTML="📌 "+(typeof n==="string"&&n[0]==="T"?n:"#"+n)+" "+(NAME_ZH[n]||T[n])+kitBadge(n);
  }

}

$("pX").onclick=function(){var pp=$("pip");kill(pp);pp.classList.remove("on");PIN=0;};

$("pPlay").onclick=function(){pUser=!pUser;var c=$("pip").__ctl;if(c){c.user=pUser;sync(c);}this.textContent=pUser?"⏸":"▶";};

$("pSwap").onclick=function(){var a=CUR,b=PIN;if(!b)return;load(b);pin(a);};




function tabIds(tab){ return (tab || CUR_TAB) === "kit" ? TAB_KIT_IDS : TAB_BASE_IDS; }

function countFacet(ids, facet, val){
  var c = 0;
  ids.forEach(function(n){
    if(facet === "kit"){ if(KIT[n] === val) c++; }
    else if(facet === "form"){ if((FORM[n]||[]).indexOf(val) >= 0) c++; }
    else if(facet === "purpose"){ if((PURPOSE[n]||[]).indexOf(val) >= 0) c++; }
  });
  return c;
}

function renderFacetSec(title, facet, vocabObj, ids, allowSelect){
  var keys = Object.keys(vocabObj).filter(function(k){ return countFacet(ids, facet, k) > 0; });
  if(!keys.length) return "";
  if(allowSelect && keys.length > 8){
    var opts = "<option value=''>全部" + title + " (" + ids.length + ")</option>" +
      keys.map(function(k){ return "<option value='" + k + "'" + (SEL[facet].has(k)?" selected":"") + ">" + vocabObj[k] + " (" + k + " · " + countFacet(ids, facet, k) + ")</option>"; }).join("");
    return "<div class='facet-sec'><div class='facet-h'><span>" + title + "</span></div><select class='kit-sel' data-f='" + facet + "'>" + opts + "</select></div>";
  }
  var allOn = SEL[facet].size === 0 ? " on" : "";
  var chips = "<button type='button' class='chip" + allOn + "' data-f='" + facet + "' data-v='__all__'>全部<small>" + ids.length + "</small></button>";
  keys.forEach(function(k){
    var cnt = countFacet(ids, facet, k);
    var on = SEL[facet].has(k) ? " on" : "";
    var lbl = facet === "kit" ? (vocabObj[k] + " " + k) : vocabObj[k];
    chips += "<button type='button' class='chip" + on + "' data-f='" + facet + "' data-v='" + k + "'>" + lbl + "<small>" + cnt + "</small></button>";
  });
  return "<div class='facet-sec'><div class='facet-h'><span>" + title + "</span></div><div class='chip-wrap'>" + chips + "</div></div>";
}

function matchesFacets(n){
  var inTab = CUR_TAB === "kit" ? !!KIT[n] : !KIT[n];
  if(!inTab) return false;
  if(CUR_TAB === "kit" && SEL.kit.size && !SEL.kit.has(KIT[n])) return false;
  if(SEL.form.size && !(FORM[n]||[]).some(function(f){ return SEL.form.has(f); })) return false;
  if(SEL.purpose.size && !(PURPOSE[n]||[]).some(function(p){ return SEL.purpose.has(p); })) return false;
  if(CUR_TECH !== "all"){
    var tArr = MAP_TECH[n] || [];
    if(tArr.indexOf(CUR_TECH) < 0) return false;
  }
  return true;
}

var toc = $("toc"), sel = $("tocSel");


var FULL_DATA = window.A23_FULL_DEMOS || { CATS: [], ITEMS: [] };
var FULL_CAT = "all", FULL_QUERY = "", fullCards = {}, fullBuilt = false;
if($("fullCount") && FULL_DATA.ITEMS.length) $("fullCount").textContent = "(" + FULL_DATA.ITEMS.length + ")";

function fullCatMeta(catId){
  for(var i=0;i<FULL_DATA.CATS.length;i++){ if(FULL_DATA.CATS[i].id===catId) return FULL_DATA.CATS[i]; }
  return null;
}

function matchesFullDemo(it){
  if(FULL_CAT !== "all" && it.cat !== FULL_CAT) return false;
  if(FULL_QUERY){
    var hay = (it.title + " " + it.desc + " " + (it.tech||[]).join(" ")).toLowerCase();
    if(hay.indexOf(FULL_QUERY.toLowerCase()) < 0) return false;
  }
  return true;
}

function ensureFullCards(){
  if(fullBuilt || !FULL_DATA.ITEMS.length) return;
  fullBuilt = true;
  FULL_DATA.ITEMS.forEach(function(it){
    var cm = fullCatMeta(it.cat);
    var catLbl = cm ? cm.title.replace(/套組|互動|入口/g, "") : it.cat;
    var a = document.createElement("a");
    a.className = "full-card-link";
    a.href = resolveDualHref(it.href);
    a.target = "_blank";
    a.rel = "noopener";
    a.dataset.fullId = it.id;
    a.dataset.fullCat = it.cat;
    a.style.display = "none";
    var techHtml = (it.tech || []).map(function(tg){ return "<span>" + tg + "</span>"; }).join("");
    a.innerHTML = "<article class='full-card'>" +
      "<img src='" + it.thumb + "' alt='" + it.title + " 畫面縮圖' loading='lazy' decoding='async' onerror=\"this.style.visibility='hidden'\">" +
      "<header><h3><span aria-hidden='true'>" + it.icon + "</span> " + it.title + "</h3><span class='full-cat-badge'>" + catLbl + "</span></header>" +
      "<p>" + it.desc + "</p>" +
      "<footer><div class='full-techs'>" + techHtml + "</div><span class='full-open'>開啟 ↗</span></footer>" +
      "</article>";
    grid.appendChild(a);
    fullCards[it.id] = a;
  });
}

function hideFullCards(){
  for(var k in fullCards){ fullCards[k].style.display = "none"; }
  if(grid) grid.classList.remove("full-grid");
}

function renderAside(){
  if(CUR_TAB === "full"){
    var catBtns = "<button type='button' class='full-cat-btn" + (FULL_CAT === "all" ? " on" : "") + "' data-full-cat='all'><span>🚀 全部完整頁面</span><small>" + FULL_DATA.ITEMS.length + "</small></button>";
    FULL_DATA.CATS.forEach(function(c){
      var cnt = FULL_DATA.ITEMS.filter(function(it){ return it.cat === c.id; }).length;
      catBtns += "<button type='button' class='full-cat-btn" + (FULL_CAT === c.id ? " on" : "") + "' data-full-cat='" + c.id + "'><span>" + c.icon + " " + c.title + "</span><small>" + cnt + "</small></button>";
    });
    var matchedFull = FULL_DATA.ITEMS.filter(matchesFullDemo);
    var listHtml = "<div class='facet-h' style='margin-top:6px'><span>頁面快速開啟</span><small>" + matchedFull.length + " / " + FULL_DATA.ITEMS.length + "</small></div><ul>" +
      matchedFull.map(function(it){
        return "<li class='live' data-full-href='" + resolveDualHref(it.href) + "' title='" + it.desc + "'><i>" + it.icon + "</i><span class='nz'>" + it.title + "</span></li>";
      }).join("") + "</ul>";
    var fSearchEl = $("fullSearch");
    if(fSearchEl && $("fullCatList")){
      $("fullCatList").innerHTML = catBtns + listHtml;
      return;
    }
    var fqEsc = FULL_QUERY.replace(/"/g, "&quot;");
    toc.innerHTML = "<input type='search' class='ag-search' id='fullSearch' placeholder='🔍 搜尋完整頁面 (" + FULL_DATA.ITEMS.length + ")...' value='" + fqEsc + "'>" +
      "<div id='fullCatList'>" + catBtns + listHtml + "</div>";
    var fInp = $("fullSearch");
    if(fInp){
      fInp.addEventListener("input", function(){
        FULL_QUERY = fInp.value.trim();
        applyFilter();
      });
    }
    return;
  }
  if(isCatalogTab(CUR_TAB)){
    var cfg = getCatalogCfg(CUR_TAB);
    var searchEl = $("agSearch");
    if(searchEl && searchEl.dataset.tab === CUR_TAB && $("agCatList")){
      $("agCatList").innerHTML = renderCatalogCatsHtml(cfg);
      return;
    }
    var valEsc = cfg.getQuery().replace(/"/g, "&quot;");
    toc.innerHTML = "<input type='search' class='ag-search' id='agSearch' data-tab='" + CUR_TAB + "' placeholder='🔍 搜尋 " + cfg.data.ITEMS.length + " 個元件...' value='" + valEsc + "'>" +
      "<div id='agCatList'>" + renderCatalogCatsHtml(cfg) + "</div>";
    var inp = $("agSearch");
    if(inp){
      inp.addEventListener("input", function(){
        getCatalogCfg(CUR_TAB).setQuery(inp.value.trim());
        applyFilter();
      });
    }
    return;
  }
  var ids = tabIds(CUR_TAB);
  var h = "";
  if(CUR_TAB === "kit") h += renderFacetSec("套組", "kit", VOCAB.kit, ids, true);
  h += renderFacetSec("用途", "purpose", VOCAB.purpose, ids, false);
  h += renderFacetSec("形狀", "form", VOCAB.form, ids, false);
  var matched = ids.filter(matchesFacets);
  h += "<div class='facet-h' style='margin-top:4px'><span>圖表清單</span><small>" + matched.length + " / " + ids.length + "</small></div><ul>";
  matched.forEach(function(n){
    var L = !!LIVE[n];
    var cur = (n == CUR) ? " cur" : "";
    h += "<li class='" + (L?"live":"todo") + cur + "' data-n='" + n + "' title='#" + n + " " + T[n] + "'><i>#" + n + "</i><span class='nz'>" + (NAME_ZH[n]||T[n]) + "</span>" + kitBadge(n) + "</li>";
  });
  h += "</ul>";
  toc.innerHTML = h;
}

function renderMobile(){
  var so = "<option value='tab:base'>📊 基礎圖表 (" + TAB_BASE_IDS.length + ")</option>" +
           "<option value='tab:kit'>🎛️ 戰情組件 (" + TAB_KIT_IDS.length + ")</option>" +
           "<option value='tab:agent'>🧩 Agent 組件 (" + AG_DATA.ITEMS.length + ")</option>" +
           "<option value='tab:threeui'>🧊 ThreeUI 組件 (" + TU_DATA.ITEMS.length + ")</option>" +
           "<option value='tab:full'>🚀 完整頁面 (" + FULL_DATA.ITEMS.length + ")</option>" +
           "<optgroup label='戰情套組'>";
  Object.keys(VOCAB.kit).forEach(function(k){
    var cnt = countFacet(TAB_KIT_IDS, "kit", k);
    if(cnt > 0) so += "<option value='kit:" + k + "'>🧩 " + VOCAB.kit[k] + " " + k + " (" + cnt + ")</option>";
  });
  so += "</optgroup>";
  sel.innerHTML = so;
  if(CUR_TAB === "kit" && SEL.kit.size === 1){
    var onlyK = Array.from(SEL.kit)[0];
    sel.value = "kit:" + onlyK;
  } else {
    sel.value = "tab:" + CUR_TAB;
  }
  var mb = $("mobileFacetsBody");
  if(mb){
    if(CUR_TAB === "full"){
      mb.innerHTML = "<div class='chip-wrap'><button type='button' class='chip" + (FULL_CAT === "all" ? " on" : "") + "' data-full-cat='all'>全部<small>" + FULL_DATA.ITEMS.length + "</small></button>" +
        FULL_DATA.CATS.map(function(c){
          var cnt = FULL_DATA.ITEMS.filter(function(it){ return it.cat === c.id; }).length;
          return "<button type='button' class='chip" + (FULL_CAT === c.id ? " on" : "") + "' data-full-cat='" + c.id + "'>" + c.icon + " " + c.title + "<small>" + cnt + "</small></button>";
        }).join("") + "</div>";
      return;
    }
    if(isCatalogTab(CUR_TAB)){
      var cfg = getCatalogCfg(CUR_TAB);
      var curCat = cfg.getCat();
      mb.innerHTML = "<div class='chip-wrap'><button type='button' class='chip" + (curCat === -1 ? " on" : "") + "' data-ag-cat='-1'>全部<small>" + cfg.data.ITEMS.length + "</small></button>" +
        cfg.data.CATS.map(function(c){
          var cnt = cfg.data.ITEMS.filter(function(it){ return it.cat === c.idx; }).length;
          return "<button type='button' class='chip" + (curCat === c.idx ? " on" : "") + "' data-ag-cat='" + c.idx + "'>" + c.icon + " " + c.shortTitle + "<small>" + cnt + "</small></button>";
        }).join("") + "</div>";
      return;
    }
    var ids = tabIds(CUR_TAB);
    mb.innerHTML = (CUR_TAB === "kit" ? renderFacetSec("套組", "kit", VOCAB.kit, ids, true) : "") +
      renderFacetSec("用途", "purpose", VOCAB.purpose, ids, false) +
      renderFacetSec("形狀", "form", VOCAB.form, ids, false);
  }
}

function syncHash(){
  var parts = ["tab=" + CUR_TAB];
  if(CUR_TAB === "full"){
    if(FULL_CAT !== "all") parts.push("fcat=" + FULL_CAT);
  } else if(CUR_TAB === "kit" && SEL.kit.size) parts.push("kit=" + Array.from(SEL.kit).join(","));
  if(isCatalogTab(CUR_TAB)){
    var cfg = getCatalogCfg(CUR_TAB);
    if(cfg.getCat() >= 0) parts.push("cat=" + cfg.getCat());
    if(typeof CUR === "string" && CUR.indexOf(cfg.prefix) === 0) parts.push(cfg.hashKey + "=" + CUR.slice(cfg.prefix.length));
  } else if(CUR_TAB !== "full"){
    if(SEL.form.size) parts.push("form=" + Array.from(SEL.form).join(","));
    if(SEL.purpose.size) parts.push("purpose=" + Array.from(SEL.purpose).join(","));
  }
  var next = "#" + parts.join("&");
  if(location.hash !== next){
    try{ history.replaceState(null, "", next); }catch(e){ location.hash = next; }
  }
}

function toggleFacet(facet, val){
  if(!SEL[facet]) return;
  if(val === "__all__"){ SEL[facet].clear(); }
  else if(SEL[facet].has(val)){ SEL[facet].delete(val); }
  else { SEL[facet].add(val); }
  if(facet === "form" && !SEL.form.has("maps") && CUR_TECH !== "all"){
    CUR_TECH = "all";
    document.querySelectorAll(".sp-pill").forEach(function(b){
      var on = b.dataset.tech === "all";
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  applyFilter();
}

function setTab(tab, keepFilters){
  var nextTab = (tab === "kit") ? "kit" : (tab === "agent" ? "agent" : (tab === "threeui" ? "threeui" : (tab === "full" ? "full" : "base")));
  if(isCatalogTab(nextTab) && typeof ensureCatalogTabLoaded === "function" && (!window.__A23_TAB_LOADED || !window.__A23_TAB_LOADED[nextTab])){
    CUR_TAB = nextTab;
    ensureCatalogTabLoaded(nextTab, function(){ setTab(nextTab, keepFilters); });
    return;
  }
  CUR_TAB = nextTab;
  if(!keepFilters){
    SEL.form.clear(); SEL.purpose.clear(); SEL.kit.clear();
    CUR_TECH = "all";
    document.querySelectorAll(".sp-pill").forEach(function(b){
      var on = b.dataset.tech === "all";
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  } else if(CUR_TAB === "base"){
    SEL.kit.clear();
  }
  if(CUR_TAB === "full"){
    var stFull = $("stage"); if(stFull){ kill(stFull); stFull.style.display = "none"; }
    applyFilter();
    return;
  }
  if(isCatalogTab(CUR_TAB)){
    var cfg = getCatalogCfg(CUR_TAB);
    ensureCatalogCatCells(cfg);
    ensureCatalogCells(cfg);
    var curCat = cfg.getCat();
    if(CUR_TAB === "agent" && curCat === -1 && !(typeof CUR === "string" && CUR.indexOf(cfg.prefix) === 0)){
      var st = $("stage"); if(st){ kill(st); st.style.display = "none"; }
    } else {
      var defRep = (curCat === -1 && cfg.data.DEFAULT_ITEM_ID) ? cfg.data.DEFAULT_ITEM_ID : ((curCat >= 0 && cfg.data.CATS[curCat]) ? cfg.data.CATS[curCat].repChartId : (cfg.data.CATS[0] ? cfg.data.CATS[0].repChartId : null));
      if(!(typeof CUR === "string" && CUR.indexOf(cfg.prefix) === 0) && defRep && (isCatalogId(defRep) || LIVE[defRep])){
        load(defRep);
      }
    }
  } else if(isCatalogId(CUR) || !tabIds(CUR_TAB).includes(CUR)){
    var defIds = tabIds(CUR_TAB);
    if(defIds.length) load(defIds[0]);
  }
  applyFilter();
}

function applyFilter(){
  document.querySelectorAll("#tabsBar .tab-btn").forEach(function(b){
    var on = b.dataset.tab === CUR_TAB;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });

  hideCatalogCells(getCatalogCfg("agent"));
  hideCatalogCells(getCatalogCfg("threeui"));
  hideFullCards();
  if(typeof renderAgentUpSet === 'function') renderAgentUpSet();
  else { var upEl = $('agUpsetPanel'); if(upEl) upEl.style.display = 'none'; }

  if(CUR_TAB === "full"){
    ensureFullCards();
    var stEl = $("stage"); if(stEl){ kill(stEl); stEl.style.display = "none"; }
    var sbFull = $("spatialBar"); if(sbFull) sbFull.style.display = "none";
    var tbFull = $("todoB"); if(tbFull) tbFull.style.display = "none";
    var t1Full = $("t1DistrictGroup"); if(t1Full) t1Full.style.display = "none";
    var boardFull = document.querySelector("section.board"); if(boardFull) boardFull.style.display = "";
    if($("gH")) $("gH").style.display = "";
    if(grid){ grid.style.display = ""; grid.classList.add("full-grid"); }
    for(var id in cells){ cells[id].style.display = "none"; }
    var kFull = 0;
    FULL_DATA.ITEMS.forEach(function(it){
      var on = matchesFullDemo(it);
      var cEl = fullCards[it.id];
      if(cEl) cEl.style.display = on ? "" : "none";
      if(on) kFull++;
    });
    var cm = FULL_CAT === "all" ? null : fullCatMeta(FULL_CAT);
    var catLabel = cm ? (cm.icon + " " + cm.title) : "全部完整頁面";
    var qFullInfo = FULL_QUERY ? (" · 搜尋: " + FULL_QUERY) : "";
    $("gH").innerHTML = "🚀 完整頁面獨立分頁 · " + catLabel + qFullInfo + " <small>" + kFull + " 個完整頁面縮圖卡片 · 點擊卡片另開互動完整頁 ↗</small>";
    var emFull = $("gEmpty"); if(emFull) emFull.remove();
    if(!kFull){
      emFull = document.createElement("p"); emFull.id = "gEmpty";
      emFull.style.cssText = "color:var(--dim);font-size:13px;padding:20px";
      emFull.textContent = "此分類或搜尋條件下無符合的完整頁面頁面。";
      grid.parentNode.appendChild(emFull);
    }
    renderAside();
    renderMobile();
    syncHash();
    return;
  }

  if(isCatalogTab(CUR_TAB)){
    var cfg = getCatalogCfg(CUR_TAB);
    ensureCatalogCatCells(cfg);
    ensureCatalogCells(cfg);
    var sb = $("spatialBar"); if(sb) sb.style.display = "none";
    var tbEl = $("todoB"); if(tbEl) tbEl.style.display = "none";
    var t1El = $("t1DistrictGroup"); if(t1El) t1El.style.display = "none";
    for(var id in cells){ cells[id].style.display = "none"; }

    var curCat = cfg.getCat();
    var q = cfg.getQuery();
    var isOverview = (curCat === -1 && !q);
    var kAg = 0;
    if(isOverview){
      for(var ck in cfg.catCells){ cfg.catCells[ck].style.display = ""; kAg++; }
      $("gH").innerHTML = cfg.title + " · " + cfg.data.CATS.length + " 大分類總覽 <small>" + kAg + " 大分類（共 " + cfg.data.ITEMS.length + " 個元件）· 點擊分類卡下鑽、📌 釘子畫面</small>";
    } else {
      cfg.data.ITEMS.forEach(function(it){
        var on = matchesCatalog(cfg, it);
        var cEl = cfg.cells[it.id];
        if(cEl) cEl.style.display = on ? "" : "none";
        if(on) kAg++;
      });
      var catTitle = curCat >= 0 ? (cfg.data.CATS[curCat].num + ". " + cfg.data.CATS[curCat].title) : ("全部 " + cfg.data.CATS.length + " 大分類");
      var qInfo = q ? (" · 搜尋: " + q) : "";
      $("gH").innerHTML = cfg.title + " · " + catTitle + qInfo + " <small>" + kAg + " 個元件卡片 · 點縮圖放大、↗ 開啟" + cfg.extLabel + "</small>";
      if(cfg.tab === "threeui" && curCat === 2 && window.A23_THREEUI_ON_CAT2) window.A23_THREEUI_ON_CAT2(cfg);
    }
    var em = $("gEmpty"); if(em) em.remove();
    if(!kAg){
      em = document.createElement("p"); em.id = "gEmpty";
      em.style.cssText = "color:var(--dim);font-size:13px;padding:20px";
      em.textContent = "此分類或搜尋條件下無符合的 " + cfg.title + " 元件。";
      grid.parentNode.appendChild(em);
    }
    renderAside();
    renderMobile();
    syncHash();
    return;
  }

  var tbShow = $("todoB"); if(tbShow) tbShow.style.display = "";

  var showSpatial = (CUR_TAB === "base" && SEL.form.has("maps")) || CUR_TECH !== "all";
  var sb = $("spatialBar");
  if(sb) sb.style.display = showSpatial ? "flex" : "none";

  var k = 0;
  for(var id in cells){
    var cell = cells[id];
    var on = false;
    if(cell.classList.contains("tech-cell")){
      var showTechCards = (CUR_TAB === "base" && SEL.form.has("maps") && !SEL.purpose.size) || CUR_TECH !== "all";
      if(showTechCards){
        on = (CUR_TECH === "all") || ((MAP_TECH[id] || []).indexOf(CUR_TECH) >= 0);
      }
    } else {
      var nid = +id;
      on = matchesFacets(nid);
    }
    cell.style.display = on ? "" : "none";
    if(on) k++;
  }

  document.querySelectorAll("#todoT tbody tr").forEach(function(tr){
    var nid = +tr.id.replace("todo-","");
    tr.style.display = matchesFacets(nid) ? "" : "none";
  });

  document.querySelectorAll(".cell .ctag").forEach(function(tg){
    var f = tg.dataset.f, v = tg.dataset.v;
    tg.classList.toggle("on", !!(SEL[f] && SEL[f].has(v)));
  });

  var tabTitle = CUR_TAB === "kit" ? "戰情組件" : "基礎圖表";
  var activeParts = [];
  if(CUR_TAB === "kit" && SEL.kit.size) activeParts.push("套組:" + Array.from(SEL.kit).join("/"));
  if(SEL.form.size) activeParts.push("形狀:" + Array.from(SEL.form).map(function(x){return VOCAB.form[x]||x;}).join("/"));
  if(SEL.purpose.size) activeParts.push("用途:" + Array.from(SEL.purpose).map(function(x){return VOCAB.purpose[x]||x;}).join("/"));
  if(CUR_TECH !== "all") activeParts.push("技法:" + (TECH_META[CUR_TECH]?TECH_META[CUR_TECH].name:CUR_TECH));
  var subInfo = activeParts.length ? (" · " + activeParts.join(" × ")) : "";
  $("gH").innerHTML = tabTitle + subInfo + " <small>" + k + " 個圖表卡片 · 點縮圖放大、📌 釘子畫面</small>";

  var em = $("gEmpty"); if(em) em.remove();
  if(!k){
    em = document.createElement("p"); em.id = "gEmpty";
    em.style.cssText = "color:var(--dim);font-size:13px;padding:20px";
    em.textContent = "此篩選條件交集下無圖表，請調整左側面向標籤。";
    grid.parentNode.appendChild(em);
  }

  renderAside();
  renderMobile();
  syncHash();
}

function filt(gi){
  if(gi === undefined || gi < 0){ SEL.form.clear(); SEL.purpose.clear(); SEL.kit.clear(); applyFilter(); return; }
  applyFilter();
}

$("tabsBar").addEventListener("click", function(e){
  var b = e.target.closest(".tab-btn");
  if(b) setTab(b.dataset.tab);
});

/* 空間技法 Pill 點擊事件 */
document.querySelectorAll(".sp-pill").forEach(function(btn){
  btn.addEventListener("click",function(){
    document.querySelectorAll(".sp-pill").forEach(function(b){b.classList.remove("on");b.setAttribute("aria-pressed","false");});
    btn.classList.add("on");
    btn.setAttribute("aria-pressed","true");
    CUR_TECH=btn.dataset.tech;
    applyFilter();
  });
});

function goTodo(n){var tr=$("todo-"+n);if(!tr)return;if(tr.style.display==="none"){SEL.form.clear();SEL.purpose.clear();SEL.kit.clear();applyFilter();}tr.scrollIntoView({behavior:"smooth",block:"center"});tr.classList.remove("flash");void tr.offsetWidth;tr.classList.add("flash");}

function handleFacetContainerClick(e){
  var ch = e.target.closest(".chip");
  if(ch){ toggleFacet(ch.dataset.f, ch.dataset.v); return true; }
  return false;
}

toc.addEventListener("click",function(e){
  if(CUR_TAB === "full"){
    var fBtn = e.target.closest(".full-cat-btn");
    if(fBtn){
      FULL_CAT = fBtn.dataset.fullCat || "all";
      applyFilter();
      return;
    }
    var fLi = e.target.closest("li[data-full-href]");
    if(fLi){
      window.open(fLi.dataset.fullHref, "_blank", "noopener");
      return;
    }
    return;
  }
  if(isCatalogTab(CUR_TAB)){
    var cfg = getCatalogCfg(CUR_TAB);
    var techBtn = e.target.closest(".tu-tech");
    if(techBtn){
      if(techBtn.dataset.techInfo){ if(cfg.data.DEFAULT_ITEM_ID) load(cfg.data.DEFAULT_ITEM_ID); return; }
      if(cfg.setTech) cfg.setTech(cfg.getTech() === techBtn.dataset.tech ? "" : techBtn.dataset.tech);
      applyFilter(); return;
    }
    var allBtn = e.target.closest(".ag-all-btn");
    if(allBtn){
      cfg.setCat(-1); cfg.setQuery(""); if(cfg.setTech) cfg.setTech("");
      var sEl = $("agSearch"); if(sEl) sEl.value = "";
      var rep0 = cfg.data.CATS[0] ? cfg.data.CATS[0].repChartId : null;
      if(rep0 && LIVE[rep0]) load(rep0);
      applyFilter(); return;
    }
    var sum = e.target.closest(".ag-cat > summary");
    if(sum){
      e.preventDefault();
      var det = sum.parentElement;
      var ci = +det.dataset.cat;
      if(cfg.openCats.has(ci)) cfg.openCats.delete(ci); else cfg.openCats.add(ci);
      cfg.setCat(ci);
      var repC = cfg.data.CATS[ci] ? cfg.data.CATS[ci].repChartId : null;
      if(repC && LIVE[repC]) load(repC);
      applyFilter();
      return;
    }
    var agLi = e.target.closest("li");
    if(agLi && agLi.dataset.n){
      load(agLi.dataset.n);
      scrollStageIfNeeded();
      return;
    }
    return;
  }
  if(handleFacetContainerClick(e)) return;
  var li=e.target.closest("li");if(!li)return;var n=+li.dataset.n;
  if(LIVE[n]){load(n);scrollStageIfNeeded();}else goTodo(n);
});

toc.addEventListener("change", function(e){
  var ks = e.target.closest(".kit-sel");
  if(!ks) return;
  SEL.kit.clear();
  if(ks.value) SEL.kit.add(ks.value);
  applyFilter();
});

var mobileBody = $("mobileFacetsBody");
if(mobileBody){
  mobileBody.addEventListener("click", function(e){
    var fullChip = e.target.closest("[data-full-cat]");
    if(fullChip && CUR_TAB === "full"){ FULL_CAT = fullChip.dataset.fullCat || "all"; applyFilter(); return; }
    var agChip = e.target.closest("[data-ag-cat]");
    if(agChip && isCatalogTab(CUR_TAB)){ getCatalogCfg(CUR_TAB).setCat(+agChip.dataset.agCat); applyFilter(); return; }
    handleFacetContainerClick(e);
  });
}

sel.addEventListener("change",function(){
  var v=sel.value.split(":");
  if(v[0]==="tab"){ setTab(v[1]); }
  else if(v[0]==="kit"){
    CUR_TAB = "kit"; SEL.kit.clear(); SEL.kit.add(v[1]); SEL.form.clear(); SEL.purpose.clear();
    applyFilter();
  }
});

/* ================= 型錄資料總表（29 型全數上線） ================= */

var rows="",todoN=0;

GROUPS.forEach(function(G,gi){

  G[2].forEach(function(n){

    if(!LIVE[n]){

      todoN++;var r=TODO[n]||["","",""];

      var cls=r[2]==="用台灣"?"tw":(r[2]==="兩者皆可"?"both":"intl");

      rows+="<tr id='todo-"+n+"' data-cat='"+gi+"'><td class='n'>○ #"+n+"</td><td><b>"+T[n]+"</b><br><span class='dim'>"+(SH[n]||"")+"</span></td><td>"+G[0].slice(2)+"</td><td>"+r[0]+"</td><td>"+r[1]+"</td><td><span class='tag "+cls+"'>"+r[2]+"</span></td></tr>";

    } else {

      var isEst=(n===12||n===13||n===20),isSim=(n>=37);

      var srcText=SRC[n]||"實測開放資料";

      rows+="<tr id='todo-"+n+"' data-cat='"+gi+"' style='cursor:pointer' title='點擊放大至母畫面播放'><td class='n' style='color:var(--ok)'>● #"+n+"</td><td><b>"+T[n]+"</b><br><span class='dim'>"+(SH[n]||"")+"</span></td><td>"+G[0].slice(2)+"</td><td colspan='2' style='line-height:1.5'>"+srcText+"</td><td><span class='tag "+(isEst||isSim?"both":"tw")+"'>"+(isSim?"模擬資料":(isEst?"推估流向":"已實測"))+"</span></td></tr>";

    }

  });

});

var pendingTechHtml = "<h2 style='margin-top:24px'>🗺️ 空間技法儲備 · 待補技法清單 <small>未於 29 型硬塞空格之空間擴充技法</small></h2>" +

  "<p class='dim' style='margin:0 0 8px'>依規範不硬塞空卡片，專列待補清單作為後續空間視覺化擴充依據：</p>" +

  "<div class='tblw'><table id='pendingTechT'><thead><tr><th>技法 Key</th><th>名稱</th><th>規格說明</th><th>狀態</th></tr></thead><tbody>" +

  "<tr><td colspan='4' style='text-align:center;color:var(--ok);padding:16px;font-weight:700;'>🎉 目前無待補（T1–T5 實例卡已全數實作上線）</td></tr>" +

  "</tbody></table></div>";



if(todoN>0){

  $("todoB").innerHTML="<h2>"+LIVE_N.length+" / "+TOTAL_N+" 型已上線（待實作 "+todoN+" 型：#38、#39、#42） <small>S1 已上線 #37、#40、#41（模擬資料）；#38、#39、#42 待 S2 階段實作</small></h2>"+

   "<p class='dim' style='margin:0 0 8px'>點擊已上線列（●）可直接載入母畫面播放；未上線項目（○）誠實標示為待實作。</p>"+

   "<div class='tblw'><table id='todoT'><thead><tr><th>#</th><th>圖型／資料形狀</th><th>類別</th><th>台灣／模擬資料</th><th>狀態與階段說明</th><th>分類</th></tr></thead><tbody>"+rows+"</tbody></table></div>" + pendingTechHtml;

} else {

  $("todoB").innerHTML="<h2>"+LIVE_N.length+" / "+TOTAL_N+" 型動態圖表 · 全數上線 🎉 <small>全 "+TOTAL_N+" 型皆具備真實實測開放資料或複合示範，支援子母畫面與自適應縮圖</small></h2>"+

   "<p class='dim' style='margin:0 0 8px'>點擊表格任意列可直接載入母畫面播放。左欄分類目錄篩選時，下方表格同步連動篩選。</p>"+

   "<div class='tblw'><table id='todoT'><thead><tr><th>#</th><th>圖型／資料形狀</th><th>類別</th><th colspan='2'>資料來源與特徵說明</th><th>實測狀態</th></tr></thead><tbody>"+rows+"</tbody></table></div>" + pendingTechHtml;

}



var tb=document.querySelector('#todoT tbody');

if(tb){

  tb.addEventListener('click', function(ev){

    var tr=ev.target.closest('tr');if(!tr)return;

    var nid=+tr.id.replace('todo-','');

    if(LIVE[nid]){load(nid);scrollStageIfNeeded();}

  });

}



/* ================= 啟動 ================= */

if($("mainH1"))$("mainH1").textContent="📊 動態圖表型錄"+(todoN>0?("（"+todoN+" 型未上線）"):"");
$("legend").innerHTML="已上線 <b>"+LIVE_N.length+"</b> / "+TOTAL_N+" 型（未上線 "+todoN+" 型）　·　模組 "+C.version+"　·　含實測開放資料、Second Brain 與庫存戰情組件（模擬資料）";

window.A23_UPDATE_HDR_TOTAL = function(){
  function parseCnt(el){
    if(!el) return 0;
    var m = (el.textContent || "").match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }
  var nBase = TAB_BASE_IDS.length;
  var nKit  = TAB_KIT_IDS.length;
  var nAg   = (window.A23_AGENT_DATA && window.A23_AGENT_DATA.ITEMS && window.A23_AGENT_DATA.ITEMS.length) || parseCnt($("agentCount"));
  var nTu   = (window.A23_THREEUI_DATA && window.A23_THREEUI_DATA.ITEMS && window.A23_THREEUI_DATA.ITEMS.length) || parseCnt($("threeuiCount"));
  var nFull = (window.A23_FULL_DEMOS && window.A23_FULL_DEMOS.ITEMS && window.A23_FULL_DEMOS.ITEMS.length) || parseCnt($("fullCount"));
  var nSup  = (window.A23_UI_GAP && window.A23_UI_GAP.items && window.A23_UI_GAP.items.length) || parseCnt($("supplyCount"));
  var nComp = nBase + nKit + nAg + nTu + nSup;
  var nAll  = nComp + nFull;
  var el = $("hdrTotal");
  if(el){
    el.textContent = "總計 " + nAll + " 項（" + nComp + " 元件＋" + nFull + " 頁面）";
    el.title = "基礎圖表 " + nBase + " + 戰情組件 " + nKit + " + Agent 組件 " + nAg + " + ThreeUI 組件 " + nTu + " + 補缺組件 " + nSup + " = " + nComp + " 元件；另含完整頁面 " + nFull + " 項";
  }
};
if(window.A23_UPDATE_HDR_TOTAL) window.A23_UPDATE_HDR_TOTAL();

function hh(){if($("hdr"))document.documentElement.style.setProperty("--hh",($("hdr").offsetHeight+8)+"px");}
function scrollStageIfNeeded(){
  var st=$("stage"),hdr=$("hdr");if(!st)return;
  var r=st.getBoundingClientRect(),topMin=(hdr?hdr.offsetHeight+8:120);
  if(r.top < topMin - 10 || r.top > window.innerHeight * 0.72){
    st.scrollIntoView({behavior:"smooth",block:"start"});
  }
}

hh();if(window.ResizeObserver&&$("hdr"))new ResizeObserver(hh).observe($("hdr"));/* 檢查 URL 參數 ?tech= 與 URL hash */

function applyHashState(){
  var raw = (location.hash || "").replace(/^#/, "");
  var loadId = null;
  if(/^\d+$/.test(raw)){
    var nid = +raw;
    if(LIVE[nid]){
      CUR_TAB = KIT[nid] ? "kit" : "base";
      loadId = nid;
    }
  } else if(raw){
    var hp = new URLSearchParams(raw);
    var tParam = hp.get("tab");
    if(tParam === "kit" || tParam === "base" || tParam === "agent" || tParam === "threeui" || tParam === "full") CUR_TAB = tParam;
    SEL.form.clear(); SEL.purpose.clear(); SEL.kit.clear();
    if(CUR_TAB === "full"){
      var fc = hp.get("fcat");
      FULL_CAT = (fc && fullCatMeta(fc)) ? fc : "all";
    } else if(isCatalogTab(CUR_TAB)){
      var cfg = getCatalogCfg(CUR_TAB);
      var catP = hp.get("cat");
      var parsedCat = (catP !== null && catP !== "" && !isNaN(+catP)) ? +catP : -1;
      cfg.setCat(parsedCat);
      if(parsedCat >= 0) cfg.openCats.add(parsedCat);
      var acP = hp.get(cfg.hashKey);
      if(acP && cfg.data.BY_ID[acP]) loadId = cfg.prefix + acP;
    } else {
      (hp.get("form")||"").split(",").filter(Boolean).forEach(function(v){ if(VOCAB.form[v]) SEL.form.add(v); });
      (hp.get("purpose")||"").split(",").filter(Boolean).forEach(function(v){ if(VOCAB.purpose[v]) SEL.purpose.add(v); });
      if(CUR_TAB === "kit")(hp.get("kit")||"").split(",").filter(Boolean).forEach(function(v){ if(VOCAB.kit[v]) SEL.kit.add(v); });
    }
  }
  return loadId;
}

window.A23_BOOT = function(){
GRID_ORDER.forEach(function(n){

  var el=document.createElement("div");el.className="cell";el.dataset.n=n;el.dataset.cat=CAT[n];el.dataset.tab=KIT[n]?"kit":"base";

  if(MAP_TECH[n])el.dataset.tech=MAP_TECH[n].join(",");

  el.title="#"+n+" "+T[n]+"（"+GROUPS[CAT[n]][0]+"）：點擊放大到母畫面";

  el.innerHTML="<div class='t'><i>#"+n+"</i>"+(NAME_ZH[n]||T[n])+kitBadge(n)+"</div><button class='pin' title='釘到子畫面'>📌</button><canvas data-w='440' data-h='330'></canvas>"+cellTagsHtml(n)+"<span class='st'>● 已上線</span>";

  grid.appendChild(el);cells[n]=el;

  try{watch(el,mk(n,el.querySelector("canvas")));}catch(e){console.error("#"+n,e);}

  el.addEventListener("click",function(ev){
    var tg=ev.target.closest(".ctag");
    if(tg){ev.stopPropagation();toggleFacet(tg.dataset.f,tg.dataset.v);return;}
    if(ev.target.classList.contains("pin")){ev.stopPropagation();pin(n);}else{load(n);scrollStageIfNeeded();}
  });

});



/* 空間技法實例卡 T1–T5 格位渲染 */

TECH_KEYS.forEach(function(k){

  var el=document.createElement("div");el.className="cell tech-cell";el.dataset.n=k;el.dataset.cat="spatial";

  el.dataset.tech=MAP_TECH[k].join(",");

  el.title=k+" "+T[k]+"（空間技法實例）：點擊放大到母畫面";

  el.innerHTML="<div class='t'><i style='color:var(--acc)'>"+k+"</i>"+T[k]+"</div><button class='pin' title='釘到子畫面'>📌</button><canvas data-w='440' data-h='330'></canvas><span class='st' style='color:var(--acc)'>● 空間技法實例</span>";

  grid.appendChild(el);cells[k]=el;

  try{watch(el,mk(k,el.querySelector("canvas")));}catch(e){console.error("#"+k,e);}

  el.addEventListener("click",function(ev){if(ev.target.classList.contains("pin")){ev.stopPropagation();pin(k);}else{load(k);scrollStageIfNeeded();}});

});

var urlParams = new URLSearchParams(window.location.search);

var techQuery = urlParams.get("tech");

if(techQuery && TECH_META[techQuery]){

  CUR_TECH = techQuery;
  CUR_TAB = "base";

  document.querySelectorAll(".sp-pill").forEach(function(b){

    var active = b.dataset.tech === techQuery;

    b.classList.toggle("on", active);

    b.setAttribute("aria-pressed", active ? "true" : "false");

  });

  applyFilter();

  if(TECH_META[techQuery].cards && TECH_META[techQuery].cards.length){

    load(TECH_META[techQuery].cards[0]);

  }

} else {

  var hashLoadId = applyHashState();
  if(isCatalogTab(CUR_TAB) && typeof ensureCatalogTabLoaded === 'function' && (!window.__A23_TAB_LOADED || !window.__A23_TAB_LOADED[CUR_TAB])){
    ensureCatalogTabLoaded(CUR_TAB, function(){
      var nid2 = applyHashState();
      applyFilter();
      var cfgInit2 = getCatalogCfg(CUR_TAB);
      var catInit2 = cfgInit2.getCat();
      var defRepInit2 = (catInit2 === -1 && cfgInit2.data.DEFAULT_ITEM_ID) ? cfgInit2.data.DEFAULT_ITEM_ID : ((CUR_TAB === 'agent' && catInit2 === -1) ? 'ag:avatar' : ((catInit2 >= 0 && cfgInit2.data.CATS[catInit2]) ? cfgInit2.data.CATS[catInit2].repChartId : (cfgInit2.data.CATS[0] ? cfgInit2.data.CATS[0].repChartId : LIVE_N[0])));
      load(nid2 || defRepInit2);
    });
    return;
  }
  applyFilter();
  if(CUR_TAB === "full"){
    /* full tab hides stage and displays full-page thumbnail grid */
  } else if(isCatalogTab(CUR_TAB)){
    var cfgInit = getCatalogCfg(CUR_TAB);
    var catInit = cfgInit.getCat();
    var defRepInit = (catInit === -1 && cfgInit.data.DEFAULT_ITEM_ID) ? cfgInit.data.DEFAULT_ITEM_ID : ((CUR_TAB === "agent" && catInit === -1) ? "ag:avatar" : ((catInit >= 0 && cfgInit.data.CATS[catInit]) ? cfgInit.data.CATS[catInit].repChartId : (cfgInit.data.CATS[0] ? cfgInit.data.CATS[0].repChartId : LIVE_N[0])));
    load(hashLoadId || defRepInit);
  } else {
    var defIds = tabIds(CUR_TAB);
    load(hashLoadId || defIds[0] || LIVE_N[0]);
  }

}

window.addEventListener("hashchange", function(){
  var nid = applyHashState();
  if(isCatalogTab(CUR_TAB) && typeof ensureCatalogTabLoaded === "function" && (!window.__A23_TAB_LOADED || !window.__A23_TAB_LOADED[CUR_TAB])){
    ensureCatalogTabLoaded(CUR_TAB, function(){ var nid2 = applyHashState(); applyFilter(); if(nid2) load(nid2); });
    return;
  }
  applyFilter();
  if(nid) load(nid);
});
};

document.addEventListener("visibilitychange",function(){PLAYING.forEach(function(c){c.pause();});document.querySelectorAll(".cell,#stage,#pip").forEach(function(el){sync(el.__ctl);});});

var rz;window.addEventListener("resize",function(){clearTimeout(rz);rz=setTimeout(function(){hh();document.querySelectorAll(".cell,#stage,#pip").forEach(function(el){if(el.__ctl)el.__ctl.redraw();});},120);});

/* 驗收用：可見控制器數 */

window.A23G={playing:function(){return PLAYING.size;},load:load,pin:pin,filt:filt,setTab:setTab,applyFilter:applyFilter};

