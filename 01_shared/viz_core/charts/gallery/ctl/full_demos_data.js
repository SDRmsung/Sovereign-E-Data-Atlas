// full_demos_data.js — 「完整版」獨立分頁（#tab=full）卡片縮圖資料清單
(function(){
  var CATS = [
    { id: "warroom", icon: "🛰️", title: "戰情室套組", desc: "多維度整合遙測與 Agentic OS 戰情室" },
    { id: "webgl",   icon: "✨", title: "WebGL / 3D 互動", desc: "Raw WebGL、GLSL Shader 與 Three.js 互動體驗" },
    { id: "system",  icon: "⚙️", title: "模擬與系統入口", desc: "多代理互動模擬、實資料示範與系統中樞" },
    { id: "biz",     icon: "🧩", title: "業務垂直原型", desc: "CRM、製造排程、財務現金流、服務業與庫存垂直原型" }
  ];

  var ITEMS = [
    {
      id: "codex_plugins_warroom",
      cat: "warroom",
      icon: "🌐",
      title: "CODEX 戰情室",
      desc: "CODEX // PLUGINS 3D 測地線星系與 2×3 遙測戰情室",
      href: "../demo/codex_plugins_warroom.html",
      thumb: "thumbs/codex_plugins_warroom.webp",
      tech: ["3D 星系", "2×3 遙測"]
    },
    {
      id: "yc_second_brain_warroom",
      cat: "warroom",
      icon: "🧠",
      title: "YC Brain 6合1戰情室",
      desc: "YC CEO'S BRAIN · 6 合 1 動態第二大腦與 Agentic OS 戰情室",
      href: "../demo/yc_second_brain_warroom.html",
      thumb: "thumbs/yc_second_brain_warroom.webp",
      tech: ["6 合 1", "Second Brain"]
    },
    {
      id: "stanford_discovery_warroom",
      cat: "warroom",
      icon: "🧬",
      title: "Stanford 戰情室",
      desc: "STANFORD AI LAB // DISCOVERY ARCHITECTURE · 14K-Node 逆向還原戰情室",
      href: "../demo/stanford_discovery_warroom.html",
      thumb: "thumbs/stanford_discovery_warroom.webp",
      tech: ["14K-Node", "Discovery"]
    },
    {
      id: "two_brain_desk_warroom",
      cat: "warroom",
      icon: "🔥",
      title: "Two-Brain 雙腦戰情室",
      desc: "TWO-BRAIN DESK · 雙腦交叉質詢與自動執行 9 合 1 戰情室",
      href: "../demo/two_brain_desk_warroom.html",
      thumb: "thumbs/two_brain_desk_warroom.webp",
      tech: ["9 合 1", "雙腦質詢"]
    },
    {
      id: "omniquant_attention_warroom",
      cat: "warroom",
      icon: "🎯",
      title: "OmniQuant 注意力戰情室",
      desc: "OMNIQUANT AI · 太空艙全開 vs 注意力聚光降噪對照戰情室",
      href: "../demo/omniquant_attention_warroom.html",
      thumb: "thumbs/omniquant_attention_warroom.webp",
      tech: ["注意力對照", "太空艙"]
    },
    {
      id: "signal_throughput_matrix",
      cat: "warroom",
      icon: "🌀",
      title: "Signal Throughput Matrix",
      desc: "OmniQuant 借鏡 · 3D 收斂漏斗主視覺＋周邊元件連線＋儀器風切換（模擬資料）",
      href: "../demo/signal_throughput_matrix.html",
      thumb: "thumbs/signal_throughput_matrix.webp",
      tech: ["Three.js", "主次連線", "儀器風"]
    },
    {
      id: "jev_decision_ring",
      cat: "warroom",
      icon: "🎯",
      title: "決策環 · JEV Decision Ring",
      desc: "8 個 050-Agents 角色並行判斷 → 12 道檢查 → 唯一裁決＋事件帶（模擬資料）",
      href: "#vault-only",
      thumb: "thumbs/jev_decision_ring.webp",
      tech: ["多 agent 收斂", "審計事件帶", "儀器風"]
    },
    {
      id: "stem_scan_hud",
      cat: "webgl",
      icon: "🌿",
      title: "STEM//SCAN 莖剖面 HUD",
      desc: "STEM//SCAN · 植物莖剖面互動 HUD（自製，Three.js＋GSAP＋D3）",
      href: "../demo/stem_scan_hud.html",
      thumb: "thumbs/stem_scan_hud.webp",
      tech: ["Three.js", "GSAP", "D3"]
    },
    {
      id: "liquid_refraction_lens",
      cat: "webgl",
      icon: "💧",
      title: "液態折射聚焦鏡",
      desc: "Liquid Refraction Lens · 液態折射聚焦鏡（自製，Raw WebGL＋GLSL）",
      href: "../demo/liquid_refraction_lens.html",
      thumb: "thumbs/liquid_refraction_lens.webp",
      tech: ["Raw WebGL", "GLSL"]
    },
    {
      id: "text_dissolve",
      cat: "webgl",
      icon: "🔤",
      title: "文字消散",
      desc: "Text Dissolve · 文字消散／粒子化（自製，Raw WebGL＋GLSL）",
      href: "../demo/text_dissolve.html",
      thumb: "thumbs/text_dissolve.webp",
      tech: ["Raw WebGL", "GLSL"]
    },
    {
      id: "fluid_sim",
      cat: "webgl",
      icon: "🌊",
      title: "流體模擬",
      desc: "Fluid Sim · 流體模擬 Stable Fluids（自製，Raw WebGL＋GLSL）",
      href: "../demo/fluid_sim.html",
      thumb: "thumbs/fluid_sim.webp",
      tech: ["Raw WebGL", "GLSL"]
    },
    {
      id: "image_transition",
      cat: "webgl",
      icon: "🖼",
      title: "圖片轉場",
      desc: "Image Transition · 圖片轉場／位移扭曲（自製，Raw WebGL＋GLSL）",
      href: "../demo/image_transition.html",
      thumb: "thumbs/image_transition.webp",
      tech: ["Raw WebGL", "GLSL"]
    },
    {
      id: "liquid_glass",
      cat: "webgl",
      icon: "🪟",
      title: "液態玻璃",
      desc: "Liquid Glass · 液態玻璃面板（自製，Raw WebGL＋GLSL）",
      href: "../demo/liquid_glass.html",
      thumb: "thumbs/liquid_glass.webp",
      tech: ["Raw WebGL", "GLSL"]
    },
    {
      id: "dither_ascii",
      cat: "webgl",
      icon: "▦",
      title: "抖動／ASCII",
      desc: "Dithering / ASCII · 抖動與字元藝術（自製，Raw WebGL＋GLSL）",
      href: "../demo/dither_ascii.html",
      thumb: "thumbs/dither_ascii.webp",
      tech: ["Raw WebGL", "GLSL"]
    },
    {
      id: "mesh_gradient",
      cat: "webgl",
      icon: "🎨",
      title: "網格漸層",
      desc: "Mesh Gradient · 網格漸層背景（自製，Raw WebGL＋GLSL）",
      href: "../demo/mesh_gradient.html",
      thumb: "thumbs/mesh_gradient.webp",
      tech: ["Raw WebGL", "GLSL"]
    },
    {
      id: "factory3d",
      cat: "webgl",
      icon: "🏭",
      title: "離線 3D 教學",
      desc: "Factory 3D · 離線 3D 設備教學（自製，three.js＋PWA；需 8777 白名單）",
      href: "../../../../../A06_PWA/factory3d/index.html",
      thumb: "thumbs/factory3d.webp",
      tech: ["Three.js", "PWA"]
    },
    {
      id: "prismatic_reliquary",
      cat: "webgl",
      icon: "💎",
      title: "Small World Atlas",
      desc: "Prismatic Reliquary · 七波段 GPU 折射／全反射焦散展廳（自製，Three.js＋GLSL）",
      href: "../../../../prismatic_reliquary/dist/index.html",
      thumb: "thumbs/prismatic_reliquary.webp",
      tech: ["Three.js", "GLSL", "WebGL 2"]
    },
    {
      id: "agent_ops_simulator",
      cat: "system",
      icon: "⚖️",
      title: "客服×法務 Agent 模擬室",
      desc: "客服 × 法務審核 · 多 Agent 戰情互動模擬室（新鮮人調度員實戰）",
      href: "../demo/agent_ops_simulator.html",
      thumb: "thumbs/agent_ops_simulator.webp",
      tech: ["互動模擬", "Multi-Agent"]
    },
    {
      id: "chart_demo",
      cat: "system",
      icon: "🚲",
      title: "YouBike 實資料示範",
      desc: "以 YouBike 24h 真實資料播放 13 種基礎圖型",
      href: "../demo/chart_demo.html",
      thumb: "thumbs/chart_demo.webp",
      tech: ["24h 實資料", "13 圖型"]
    },
    {
      id: "atlas_model_demo",
      cat: "system",
      icon: "🎛️",
      title: "atlas_model 示範",
      desc: "同一份 atlas_model 樣本 → 2D 圖／點位地圖／3D 零件／廠區高溫作業區 4 種輸出視圖（IPO 實戰監控）",
      href: "../../atlas_model/atlas_model_demo.html",
      thumb: "thumbs/atlas_model_demo.webp",
      tech: ["IPO 監控", "圖＋地圖＋3D"]
    },
    {
      id: "sim_physics_causal",
      cat: "system",
      icon: "⚙️",
      title: "SimReady 異常因果模擬",
      desc: "用法 2｜physics.usda 蒸餾物理設定檔 × 5 台 SimReady 實抽設備（輸送機／安全閘門／排風機／配電盤／HVAC）IPO 2×2",
      href: "../../atlas_model/sim_physics_causal.html",
      thumb: "thumbs/sim_physics_causal.webp",
      tech: ["SimReady USD", "閉式運動學", "5 設備切換"]
    },
    {
      id: "sim_synthetic_mask",
      cat: "system",
      icon: "🎭",
      title: "SimReady 合成遮罩模擬",
      desc: "用法 4｜Cosmos 工作台：多資產遮蔽 render(t)＋2D BBox＋partId 遮罩＋4 格 Filmstrip＋COCO JSON",
      href: "../../atlas_model/sim_synthetic_mask.html",
      thumb: "thumbs/sim_synthetic_mask.webp",
      tech: ["2D BBox", "partId 遮罩", "Filmstrip"]
    },
    {
      id: "sim_mega_twin",
      cat: "system",
      icon: "🏭",
      title: "SimReady Mega 數位孿生",
      desc: "用法 5｜Mega Blueprint 暗色戰情室 × 7 台工業原色 SimReady 設備 3D 孿生＋投影 HUD＋Metropolis VSS",
      href: "../../atlas_model/sim_mega_twin.html",
      thumb: "thumbs/sim_mega_twin.webp",
      tech: ["Mega Twin", "Metropolis VSS", "3D HUD"]
    },
    {
      id: "050_agents",
      cat: "system",
      icon: "🤖",
      title: "050-Agents",
      desc: "050-Agents 代理系統（Mission Control 指揮艙）",
      href: "#vault-only",
      thumb: "thumbs/050_agents.webp",
      tech: ["系統中樞", "050-Agents"]
    },
    { id: "biz_deal_board", cat: "biz", icon: "📊", title: "業務成交看板", desc: "五欄拖拉換階段、佣金試算、我的/全員篩選", href: "../demo/biz_deal_board.html", thumb: "thumbs/biz_deal_board.webp", tech: ["CRM", "拖拉看板"] },
    { id: "biz_lead_rank", cat: "biz", icon: "🎯", title: "名單排序與原因", desc: "分數排序、為什麼排這裡展開、權重滑桿", href: "../demo/biz_lead_rank.html", thumb: "thumbs/biz_lead_rank.webp", tech: ["可解釋推薦", "CRM"] },
    { id: "biz_lead_history", cat: "biz", icon: "🗂️", title: "客戶歷程與重複合併", desc: "時間軸、疑似重複並排比對、合併確認", href: "../demo/biz_lead_history.html", thumb: "thumbs/biz_lead_history.webp", tech: ["CRM", "名單治理"] },
    { id: "biz_prod_plan", cat: "biz", icon: "🏭", title: "生產計畫拖拉排程", desc: "工單條拖拉換機台/日期、產能超載警示", href: "../demo/biz_prod_plan.html", thumb: "thumbs/biz_prod_plan.webp", tech: ["製造 SME", "排程"] },
    { id: "biz_cash_planner", cat: "biz", icon: "💰", title: "現金流規劃", desc: "收支移日、餘額曲線即時重算、低水位警示", href: "../demo/biz_cash_planner.html", thumb: "thumbs/biz_cash_planner.webp", tech: ["ERP 財務", "現金流"] },
    { id: "biz_floor_plan", cat: "biz", icon: "🗺️", title: "即時平面圖", desc: "房間格狀平面、設備開關/狀態燈、點房間側欄", href: "../demo/biz_floor_plan.html", thumb: "thumbs/biz_floor_plan.webp", tech: ["空間監控", "IoT"] },
    { id: "biz_order_track", cat: "biz", icon: "📦", title: "出貨揀貨追蹤", desc: "訂單階段欄、揀貨清單、箱型建議", href: "../demo/biz_order_track.html", thumb: "thumbs/biz_order_track.webp", tech: ["ERP 物流", "追蹤"] },
    { id: "biz_flow_builder", cat: "biz", icon: "🔀", title: "視覺化流程編排", desc: "節點選取、連線、節點屬性側欄、試跑動畫", href: "../demo/biz_flow_builder.html", thumb: "thumbs/biz_flow_builder.webp", tech: ["Agentic", "工作流"] },
    { id: "biz_pos_members", cat: "biz", icon: "💆", title: "收銀與會員（美容院）", desc: "品項點選、會員折扣、錢櫃結帳、當日小計", href: "../demo/biz_pos_members.html", thumb: "thumbs/biz_pos_members.webp", tech: ["SimReady", "POS"] },
    { id: "biz_appointment", cat: "biz", icon: "📅", title: "預約排程與回診", desc: "時段格改約、服務人員欄、回診提醒", href: "../demo/biz_appointment.html", thumb: "thumbs/biz_appointment.webp", tech: ["SimReady", "預約"] },
    { id: "biz_shift_rota", cat: "biz", icon: "👥", title: "多店排班", desc: "人員×日期格、調班支援、工時加總", href: "../demo/biz_shift_rota.html", thumb: "thumbs/biz_shift_rota.webp", tech: ["HR", "排班"] },
    { id: "biz_inventory_register", cat: "biz", icon: "🏷️", title: "庫存與收銀", desc: "品項庫存表、低庫存燈、收銀扣庫存連動", href: "../demo/biz_inventory_register.html", thumb: "thumbs/biz_inventory_register.webp", tech: ["ERP 庫存", "收銀"] }
  ];

  window.A23_FULL_DEMOS = { CATS: CATS, ITEMS: ITEMS };
})();
