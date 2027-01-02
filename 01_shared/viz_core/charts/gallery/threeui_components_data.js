// threeui_components_data.js — ThreeUI 7 大分類 × tech 技術標籤（2026-11-29 方案2：第 8 類「底層技術」改標籤、重複項封存不刪）與主畫面預覽渲染器
(function(){
  var THREEUI_CATS = [
    { idx: 0, num: 1, id: "sections",    title: "網頁區塊元件",         shortTitle: "網頁區塊",   icon: "🧩", desc: "從完整頁面拆出、可獨立重用的區塊元件", repChartId: 34 },
    { idx: 1, num: 2, id: "templates",   title: "完整頁面 / 模板",      shortTitle: "完整頁面",   icon: "🚀", desc: "可直接替換文案與圖片的完整 3D Landing Page", repChartId: 20 },
    { idx: 2, num: 3, id: "models",      title: "3D 模型 / 單一物件",   shortTitle: "3D 模型",    icon: "🗿", desc: "獨立拆出的 GLB / Three.js 單一 3D 物件", repChartId: 78 },
    { idx: 3, num: 4, id: "backgrounds", title: "背景 / Shader / 動態場景", shortTitle: "背景場景", icon: "🌌", desc: "純視覺背景、CRT 磷光與 GLSL 粒子流場", repChartId: 23 },
    { idx: 4, num: 5, id: "buttons",     title: "按鈕 / UI 光影與材質互動", shortTitle: "UI 與按鈕", icon: "🔘", desc: "最小、最容易直接套用的 Shader、光影線條插圖與材質微互動元件", repChartId: 79 },
    { idx: 5, num: 6, id: "cards-books", title: "卡片 / 書 / 紙張展示物", shortTitle: "卡片與書本", icon: "📖", desc: "壓紋燙金卡、全像閃粉卡與可翻頁 3D 書本", repChartId: 81 },
    { idx: 6, num: 7, id: "motion",      title: "動態影片 / 展示",      shortTitle: "動態影片",   icon: "🎬", desc: "品牌發表影片與產品巡覽動畫", repChartId: 64 },
    { idx: 7, num: 8, id: "tech-stack",  title: "以底層技術來分",       shortTitle: "底層技術",   icon: "⚙️", desc: "Three.js / Raw WebGL / GLSL / GLB+PBR / DOM+CSS 3D 技術分層", repChartId: 75 }
  ];

  var THREEUI_ITEMS = [
    // 0. Three.js 核心概念與功能（ThreeUI Landing 主畫面預設）
    { idx: 0,  cat: 7, id: "threejs-core-overview", motif: "threejs_core", name: "Three.js 核心概念與功能", zh: "四大基礎元素（Scene/Camera/Mesh/Renderer）· 燈光陰影與 PBR/GLSL · glTF/OBJ/USDZ 模型載入與 WebXR", desc: "① 四大基礎元素：透過 Scene（場景）、Camera（攝影機，如透視攝影機）、Mesh（由幾何形狀 Geometry 與材質 Material 組成）以及 Renderer（渲染器）建構 3D 畫面，並用動畫迴圈更新狀態。② 燈光、陰影與材質：支援環境光、聚光燈等光源、陰影計算、PBR（基於物理的渲染），以及自訂著色器（GLSL）與後處理特效。③ 模型載入與互動：可匯入／匯出 glTF、OBJ、USDZ 等 3D 模型格式，搭配鏡頭控制器與 WebXR 支援 VR/AR 體驗。", pro: false, url: "https://threeui.com/three-js", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    // 1. 網頁區塊元件
    { idx: 1,  cat: 0, id: "testimonials", motif: "section_cards", name: "Testimonials", zh: "客戶見證，例如 Kairo、Meridian、RenderLab 的版本", desc: "客戶見證，例如 Kairo、Meridian、RenderLab 的版本", pro: false, url: "https://threeui.com/sections/testimonials", intent: {"layer":"敘事","use":["見證"],"load":"低"} },
    { idx: 2,  cat: 0, id: "footers", motif: "section_footer", name: "Footers", zh: "頁尾，例如 NEST 的 Request a Viewing", desc: "頁尾，例如 NEST 的 Request a Viewing", pro: false, url: "https://threeui.com/sections/footer", intent: {"layer":"敘事","use":["頁尾"],"load":"低"} },
    { idx: 3,  cat: 0, id: "pricing", motif: "section_pricing", name: "Pricing", zh: "定價表，例如 ELYTRA 的 Pick Your Shell", desc: "定價表，例如 ELYTRA 的 Pick Your Shell", pro: false, url: "https://threeui.com/sections/pricing", intent: {"layer":"敘事","use":["定價表"],"load":"低"} },
    { idx: 4,  cat: 0, id: "features-benefits", motif: "particles", name: "Features & Benefits", zh: "功能介紹，例如 Fathomless 用粒子做的海洋生物展示", desc: "功能介紹，例如 Fathomless 用粒子做的海洋生物展示", pro: false, url: "https://threeui.com/sections/features", intent: {"layer":"敘事","use":["功能介紹"],"load":"低"} },
    { idx: 5,  cat: 0, id: "how-it-works", motif: "section_flow", name: "How It Works", zh: "流程說明，例如 ELYTRA 的 First Scan to Full Shell", desc: "流程說明，例如 ELYTRA 的 First Scan to Full Shell", pro: false, url: "https://threeui.com/sections/how-it-works", intent: {"layer":"敘事","use":["流程說明"],"load":"低"} },
    { idx: 6,  cat: 0, id: "call-to-action", motif: "buttons", name: "Call to Action", zh: "行動呼籲，例如 ELYTRA 的 Slip Into the Shell", desc: "行動呼籲，例如 ELYTRA 的 Slip Into the Shell", pro: false, url: "https://threeui.com/sections/call-to-action", intent: {"layer":"敘事","use":["行動呼籲"],"load":"低"} },
    { idx: 7,  cat: 0, id: "about-story", motif: "section_cards", name: "About & Story", zh: "品牌故事，例如 Morrow 的 Story", desc: "品牌故事，例如 Morrow 的 Story", pro: false, url: "https://threeui.com/sections/about", intent: {"layer":"敘事","use":["品牌故事"],"load":"低"} },
    { idx: 8,  cat: 0, id: "product-showcases", motif: "globe", name: "Product Showcases", zh: "產品展示，例如 Workshop Codex 的水晶球展示", desc: "產品展示，例如 Workshop Codex 的水晶球展示", pro: false, url: "https://threeui.com/sections", intent: {"layer":"敘事","use":["產品展示"],"load":"低"} },
    { idx: 9,  cat: 0, id: "contact-faq-team", motif: "section_cards", name: "Contact / FAQ / Services / Team", zh: "聯絡、問答、服務、團隊，例如 Turun 的 Reserve a Morning、ELYTRA 的 FAQ、Volta Atelier 的 Services 和 Team", desc: "聯絡、問答、服務、團隊，例如 Turun 的 Reserve a Morning、ELYTRA 的 FAQ、Volta Atelier 的 Services 和 Team", pro: false, url: "https://threeui.com/sections/faq", intent: {"layer":"敘事","use":["聯絡","問答","服務"],"load":"低"} },
    { idx: 10, cat: 0, id: "configurators-chapters", motif: "turntable", name: "Logo Clouds / Awards / Work / Configurators / Timelines / Chapters", zh: "客戶 Logo 牆、獎項、案例、文章、規格表、配置器、時間軸、電影式章節，例如 Rondel One 的轉盤配置器、Corvane Vault 的五章電影式下降", desc: "客戶 Logo 牆、獎項、案例、文章、規格表、配置器、時間軸、電影式章節，例如 Rondel One 的轉盤配置器、Corvane Vault 的五章電影式下降", pro: true, url: "https://threeui.com/sections/chapters", intent: {"layer":"敘事","use":["配置器","章節"],"load":"低"} },

    // 2. 完整頁面 / 模板
    { idx: 11, cat: 1, id: "dayward", motif: "lamp_3d", name: "Dayward", zh: "五款可互動 3D 燈具的燈具系列頁", desc: "五款可互動 3D 燈具的燈具系列頁", pro: false, url: "https://threeui.com/landing-pages", intent: {"layer":"敘事","use":["3D燈具展示"],"load":"低"} },
    { idx: 12, cat: 1, id: "drift", motif: "headphones_3d", name: "DRIFT", zh: "可互動 3D 耳機、材質配置、工程細節的穿戴裝置頁", desc: "可互動 3D 耳機、材質配置、工程細節的穿戴裝置頁", pro: false, url: "https://threeui.com/landing-pages", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 13, cat: 1, id: "oblo", motif: "sculpture_3d", name: "OBLO", zh: "互動 3D 雕塑、陶土材質的品牌體驗頁", desc: "互動 3D 雕塑、陶土材質的品牌體驗頁", pro: false, url: "https://threeui.com/landing-pages", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 14, cat: 1, id: "tandem-rondel-umbra-aureon-kibori", motif: "turntable", name: "Tandem / Rondel One / Umbra / Aureon / Kibori", zh: "從產品工作室、黑膠唱盤、設計系統、科技生態系到京都木工坊的完整頁面", desc: "從產品工作室、黑膠唱盤、設計系統、科技生態系到京都木工坊的完整頁面", pro: true, url: "https://threeui.com/landing-pages", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },

    // 3. 3D 模型 / 單一物件
    { idx: 15, cat: 2, id: "aural-headphones", motif: "headphones_3d", name: "AURAL Headphones", zh: "原始 GLB 幾何和基礎 PBR 材質的耳機", desc: "原始 GLB 幾何和基礎 PBR 材質的耳機", pro: false, url: "https://threeui.com/3d-assets/aural-headphones", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 16, cat: 2, id: "xgimi-projector", motif: "projector_3d", name: "XGIMI Portable Projector", zh: "原始 GLB 幾何和基礎 PBR 材質的投影機", desc: "原始 GLB 幾何和基礎 PBR 材質的投影機", pro: false, url: "https://threeui.com/3d-assets", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 17, cat: 2, id: "dayward-beam-ember", motif: "lamp_3d", name: "Dayward BEAM Field / EMBER Cove", zh: "帶自有幾何、塗裝和材質程式的燈具模型", desc: "帶自有幾何、塗裝和材質程式的燈具模型", pro: false, url: "https://threeui.com/3d-assets/dayward-assets", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 18, cat: 2, id: "drift-rondel-umbra", motif: "turntable", name: "Drift / Rondel One Turntable / Umbra Book", zh: "帶可重用 Three.js 工廠的穿戴裝置、唱盤和書本模型", desc: "帶可重用 Three.js 工廠的穿戴裝置、唱盤和書本模型", pro: false, url: "https://threeui.com/3d-assets/drift-assets", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },

    // 4. 背景 / Shader / 動態場景
    { idx: 19, cat: 3, id: "crt", motif: "crt", name: "CRT", zh: "Terminal、Cinematic、Blue Screen、Nintendo 四種變體，例如 Terminal 是 19 行 Zion 開機日誌打在綠色磷光螢幕上", desc: "Terminal、Cinematic、Blue Screen、Nintendo 四種變體，例如 Terminal 是 19 行 Zion 開機日誌打在綠色磷光螢幕上", pro: false, url: "https://threeui.com/backgrounds/cathode", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 20, cat: 3, id: "globe", motif: "globe", name: "Globe", zh: "Energy Orb、Network Globe 等地球儀背景", desc: "Energy Orb、Network Globe 等地球儀背景", pro: false, url: "https://threeui.com/backgrounds", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 21, cat: 3, id: "ascii-field", motif: "ascii", name: "ASCII Field", zh: "用文字排成 Vortex、Tide、Ridge、Canopy 四種立體場景", desc: "用文字排成 Vortex、Tide、Ridge、Canopy 四種立體場景", pro: false, url: "https://threeui.com/backgrounds/ascii-page-transition", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 22, cat: 3, id: "shader-fields", motif: "warp", name: "Structure Flow / Warp Field / Constellation Field / Portal Field", zh: "粒子、流體、星空、傳送門等 Shader 場景，例如 Ember Storm 是 12,000 顆粒子的餘燼漩渦，Warp Field 是 400 條翡翠光 streak 加 40 塊發光磚的穿越感", desc: "粒子、流體、星空、傳送門等 Shader 場景，例如 Ember Storm 是 12,000 顆粒子的餘燼漩渦，Warp Field 是 400 條翡翠光 streak 加 40 塊發光磚的穿越感", pro: false, url: "https://threeui.com/backgrounds", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },

    // 5. 按鈕 / UI 光影與材質互動
    { idx: 23, cat: 4, id: "shader-buttons", motif: "buttons", name: "Shader Buttons", zh: "Star Portal、Ignition、Plasma 等帶 Shader 的按鈕", desc: "Star Portal、Ignition、Plasma 等帶 Shader 的按鈕", pro: false, url: "https://threeui.com/buttons", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 24, cat: 4, id: "rectangle-buttons", motif: "buttons", name: "Rectangle Buttons", zh: "Dark Glass、Launch Button 等矩形 CTA", desc: "Dark Glass、Launch Button 等矩形 CTA", pro: false, url: "https://threeui.com/buttons", intent: {"layer":"敘事","use":["啟動","互動"],"load":"低"} },
    { idx: 25, cat: 4, id: "circle-liquid-metal", motif: "buttons", name: "Circle Buttons / Liquid Metal Button", zh: "圓形按鈕和液態金屬按鈕，例如 Sign up Pill 帶完整的光譜場和按壓漣漪", desc: "圓形按鈕和液態金屬按鈕，例如 Sign up Pill 帶完整的光譜場和按壓漣漪", pro: false, url: "https://threeui.com/buttons/circle-buttons", intent: {"layer":"敘事","use":["註冊","互動"],"load":"低"} },
    { idx: 26, cat: 4, id: "brand-buttons", motif: "buttons", name: "Dayward / Oblo / Rondel Buttons", zh: "從各品牌頁拆出來的專屬按鈕互動", desc: "從各品牌頁拆出來的專屬按鈕互動", pro: false, url: "https://threeui.com/buttons", intent: {"layer":"敘事","use":["品牌展示","互動"],"load":"低"} },
    // 線條插圖 9 系列（響應式陰影與表面著色）
    { idx: 27, cat: 4, id: "line-illustrations", motif: "lamp_3d", name: "線條插圖 9 (Line Illustrations)", zh: "帶有響應式陰影和表面著色的環繞光源裝置系列總覽", desc: "帶有響應式陰影和表面著色的環繞光源裝置系列總覽", pro: true, url: "https://threeui.com/ui-elements/line-illustrations", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 28, cat: 4, id: "line-illus-lighting", motif: "lamp_3d", name: "燈光 專業版 (Lighting Pro)", zh: "線條插圖 9 變體：帶有響應式陰影和表面著色的環繞光源裝置", desc: "線條插圖 9 變體：帶有響應式陰影和表面著色的環繞光源裝置", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/lighting", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 29, cat: 4, id: "line-illus-keyboard", motif: "section_cards", name: "鍵盤 專業版 (Keyboard Pro)", zh: "線條插圖 9 變體：機械鍵盤動態光影線條插圖", desc: "線條插圖 9 變體：機械鍵盤動態光影線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/keyboard", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 30, cat: 4, id: "line-illus-design", motif: "card_book", name: "設計工具 專業版 (Design Pro)", zh: "線條插圖 9 變體：設計工具響應式光影線條插圖", desc: "線條插圖 9 變體：設計工具響應式光影線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/design", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 31, cat: 4, id: "line-illus-globe", motif: "globe", name: "地球 專業版 (Globe Pro)", zh: "線條插圖 9 變體：環繞光源地球線條插圖", desc: "線條插圖 9 變體：環繞光源地球線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/globe", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 32, cat: 4, id: "line-illus-code", motif: "crt", name: "程式碼工具 專業版 (Code Pro)", zh: "線條插圖 9 變體：程式碼工具表面著色線條插圖", desc: "線條插圖 9 變體：程式碼工具表面著色線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/code", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 33, cat: 4, id: "line-illus-codex", motif: "card_book", name: "法典 專業版 (Codex Pro)", zh: "線條插圖 9 變體：Codex 光影線條插圖", desc: "線條插圖 9 變體：Codex 光影線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/codex", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 34, cat: 4, id: "line-illus-claude", motif: "particles", name: "克勞德·科德 專業版 (Claude Pro)", zh: "線條插圖 9 變體：Claude 互動光影線條插圖", desc: "線條插圖 9 變體：Claude 互動光影線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/claude", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 35, cat: 4, id: "line-illus-airpods", motif: "headphones_3d", name: "AirPods 專業版 (AirPods Pro)", zh: "線條插圖 9 變體：AirPods 表面著色與陰影線條插圖", desc: "線條插圖 9 變體：AirPods 表面著色與陰影線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/airpods", intent: {"layer":"敘事","use":["展示","互動"],"load":"中"} },
    { idx: 36, cat: 4, id: "line-illus-model", motif: "sculpture_3d", name: "3D模型 專業版 (3D Model Pro)", zh: "線條插圖 9 變體：3D 模型響應式陰影線條插圖", desc: "線條插圖 9 變體：3D 模型響應式陰影線條插圖", pro: true, url: "https://threeui.com/ui-elements/line-illustrations/model", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    // 同區「使用者介面元素」
    { idx: 37, cat: 4, id: "sunset-3d-energy-chart", motif: "particles", name: "日落3D能量圖 (Sunset 3D Energy Chart)", zh: "3D 立體日落能量視覺化圖表", desc: "3D 立體日落能量視覺化圖表", pro: false, url: "https://threeui.com/ui-elements/sunset-3d-energy-chart", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 38, cat: 4, id: "sunseto-energy-chart", motif: "particles", name: "日落能量圖 (Sunseto Energy Chart)", zh: "Sunseto 動態能量數據圖表", desc: "Sunseto 動態能量數據圖表", pro: false, url: "https://threeui.com/ui-elements/sunseto-energy-chart", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 39, cat: 5, id: "sunseto-phone-card", motif: "card_book", name: "Sunseto 電話卡 (Sunseto Phone Card)", zh: "Sunseto 互動式 3D 行動裝置卡片", desc: "Sunseto 互動式 3D 行動裝置卡片", pro: false, url: "https://threeui.com/ui-elements/sunseto-phone-card", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 40, cat: 4, id: "sunseto-navigation", motif: "section_cards", name: "日落導航 (Sunseto Navigation)", zh: "Sunseto 漸層光影導航列元件", desc: "Sunseto 漸層光影導航列元件", pro: false, url: "https://threeui.com/ui-elements/sunseto-navigation", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 41, cat: 4, id: "orb-gallery", motif: "globe", name: "奧布畫廊 (Orb Gallery)", zh: "球體空間視角互動畫廊", desc: "球體空間視角互動畫廊", pro: false, url: "https://threeui.com/ui-elements/orb-gallery", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 42, cat: 4, id: "skeuomorphic-toggle", motif: "buttons", name: "擬物化切換 4 (Skeuomorphic Toggle)", zh: "具備實體按壓光影的擬物化開關切換器", desc: "具備實體按壓光影的擬物化開關切換器", pro: false, url: "https://threeui.com/ui-elements/skeuomorphic-toggle", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 43, cat: 4, id: "wireframe-forms", motif: "section_cards", name: "線框圖 3 (Wireframe Forms)", zh: "3D 線框表單與空間輸入元件", desc: "3D 線框表單與空間輸入元件", pro: false, url: "https://threeui.com/ui-elements/wireframe-forms", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 44, cat: 4, id: "diagnostics-panel", motif: "crt", name: "診斷面板 3 (Diagnostics Panel)", zh: "系統遙測與即時診斷面板", desc: "系統遙測與即時診斷面板", pro: false, url: "https://threeui.com/ui-elements/diagnostics-panel", intent: {"layer":"治理","use":["健康度"],"load":"中"} },
    { idx: 45, cat: 4, id: "ui-gallery", motif: "section_cards", name: "畫廊 (Gallery)", zh: "動態視覺與材質展示畫廊", desc: "動態視覺與材質展示畫廊", pro: false, url: "https://threeui.com/ui-elements/gallery", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 46, cat: 4, id: "character-carousel", motif: "turntable", name: "角色旋轉木馬 2 (Character Carousel)", zh: "3D 角色旋轉木馬展示元件", desc: "3D 角色旋轉木馬展示元件", pro: false, url: "https://threeui.com/ui-elements/character-carousel", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 47, cat: 4, id: "brand-orbs", motif: "globe", name: "品牌球 23 (Brand Orbs)", zh: "23 款發光品牌球體與材質反射元件", desc: "23 款發光品牌球體與材質反射元件", pro: false, url: "https://threeui.com/ui-elements/brand-orbs", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 48, cat: 5, id: "engraved-certificate", motif: "card_book", name: "刻字證書 (Engraved Certificate)", zh: "壓紋與燙金表面著色刻字證書", desc: "壓紋與燙金表面著色刻字證書", pro: false, url: "https://threeui.com/ui-elements/engraved-certificate", intent: {"layer":"敘事","use":["品牌展示"],"load":"低"} },
    // 著色器與光影效果 / 材質與表面反射
    { idx: 49, cat: 4, id: "star-portal-btn", motif: "buttons", name: "著色器按鈕 28 (Star Portal)", zh: "Star Portal 星門著色器動態按鈕", desc: "Star Portal 星門著色器動態按鈕", pro: false, url: "https://threeui.com/buttons/star-portal", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 50, cat: 4, id: "sunseto-buttons", motif: "buttons", name: "Sunseto Shader 按鈕", zh: "Sunseto 系列暖色光影 Shader 按鈕", desc: "Sunseto 系列暖色光影 Shader 按鈕", pro: false, url: "https://threeui.com/buttons/sunseto-buttons", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 51, cat: 3, id: "matrix-field-laser", motif: "warp", name: "雷射 4 (Matrix Field)", zh: "矩陣雷射光束與動態掃描場", desc: "矩陣雷射光束與動態掃描場", pro: false, url: "https://threeui.com/backgrounds/matrix-field", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 52, cat: 3, id: "sunset-3d-backgrounds", motif: "particles", name: "日落3D背景 5 (Sunset 3D Backgrounds)", zh: "5 款立體日落光影 Shader 背景", desc: "5 款立體日落光影 Shader 背景", pro: false, url: "https://threeui.com/backgrounds/sunset-3d-backgrounds", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 53, cat: 3, id: "sunseto-backgrounds", motif: "particles", name: "日落背景 17 (Sunseto Backgrounds)", zh: "17 款 Sunseto 光影流動背景場", desc: "17 款 Sunseto 光影流動背景場", pro: false, url: "https://threeui.com/backgrounds/sunseto-backgrounds", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 54, cat: 4, id: "liquid-metal-button", motif: "buttons", name: "液態金屬按鈕 3 (Liquid Metal Button)", zh: "高反射液態金屬表面互動按鈕", desc: "高反射液態金屬表面互動按鈕", pro: false, url: "https://threeui.com/buttons/liquid-metal-button", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 55, cat: 4, id: "glass-ai-button", motif: "buttons", name: "玻璃 AI 按鈕 (Glass AI Button)", zh: "毛玻璃折射與邊緣高光 AI 按鈕", desc: "毛玻璃折射與邊緣高光 AI 按鈕", pro: false, url: "https://threeui.com/buttons/glass-ai-button", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 56, cat: 4, id: "umbra-chrome-button", motif: "buttons", name: "Umbra Chrome 按鈕", zh: "鉻金屬鏡面反射互動按鈕", desc: "鉻金屬鏡面反射互動按鈕", pro: false, url: "https://threeui.com/buttons/umbra-chrome-button", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 57, cat: 4, id: "aureon-crystal-button", motif: "buttons", name: "奧雷昂水晶按鈕 (Aureon Crystal Button)", zh: "水晶色散與光影折射按鈕", desc: "水晶色散與光影折射按鈕", pro: false, url: "https://threeui.com/buttons/aureon-crystal-button", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 58, cat: 4, id: "nest-cta-button", motif: "buttons", name: "NEST 玻璃 CTA (NEST CTA Button)", zh: "NEST 玻璃質感行動呼籲按鈕", desc: "NEST 玻璃質感行動呼籲按鈕", pro: false, url: "https://threeui.com/buttons/nest-cta-button", intent: {"layer":"敘事","use":["品牌展示"],"load":"低"} },

    // 6. 卡片 / 書 / 紙張等展示物
    { idx: 27, cat: 5, id: "halcyon-card", motif: "card_book", name: "Halcyon Card", zh: "壓紋、燙金的卡片展示", desc: "壓紋、燙金的卡片展示", pro: false, url: "https://threeui.com/three-js/halcyon-card/reserve", intent: {"layer":"敘事","use":["品牌展示"],"load":"低"} },
    { idx: 28, cat: 5, id: "holo-paper-books", motif: "card_book", name: "Holographic Glitter Card / 3D Paper / Books", zh: "全像閃粉卡、會翻動的 3D 紙、可以翻頁的書本系列", desc: "全像閃粉卡、會翻動的 3D 紙、可以翻頁的書本系列", pro: false, url: "https://threeui.com/three-js/3d-paper", intent: {"layer":"敘事","use":["3D視覺","品牌展示"],"load":"低"} },

    // 7. 動態影片 / 展示
    { idx: 29, cat: 6, id: "motion-launch-film", motif: "motion_film", name: "Motion Design / Perspective UI / ThreeUI Launch Film", zh: "41 秒的品牌發表影片、產品巡覽動畫等", desc: "41 秒的品牌發表影片、產品巡覽動畫等", pro: true, url: "https://threeui.com/motion-design", intent: {"layer":"敘事","use":["品牌發表","產品巡覽"],"load":"低"} },

    // 8. 以底層技術來分
    { idx: 30, cat: 7, id: "tech-threejs", motif: "globe", name: "Three.js", zh: "大部分 3D 模型、產品展示、粒子場景", desc: "大部分 3D 模型、產品展示、粒子場景", pro: false, url: "https://threeui.com/three-js", intent: {"layer":"敘事","use":["3D模型","產品展示"],"load":"中"} },
    { idx: 31, cat: 7, id: "tech-raw-webgl", motif: "crt", name: "Raw WebGL + Canvas 2D", zh: "像 CRT 這種講究像素控制和效能的背景", desc: "像 CRT 這種講究像素控制和效能的背景", pro: false, url: "https://threeui.com/backgrounds/cathode", intent: {"layer":"敘事","use":["像素控制","效能背景"],"load":"中"} },
    { idx: 32, cat: 7, id: "tech-glsl", motif: "warp", name: "WebGL2 ShaderMaterial / GLSL", zh: "Structure Flow、Portal Field 這類自寫 Shader 的場景", desc: "Structure Flow、Portal Field 這類自寫 Shader 的場景", pro: false, url: "https://threeui.com/backgrounds", intent: {"layer":"敘事","use":["自寫Shader"],"load":"高"} },
    { idx: 33, cat: 7, id: "tech-glb-pbr", motif: "headphones_3d", name: "GLB + PBR", zh: "從 Blender 等工具匯入的真實產品模型", desc: "從 Blender 等工具匯入的真實產品模型", pro: false, url: "https://threeui.com/3d-assets", intent: {"layer":"敘事","use":["真實模型"],"load":"低"} },
    { idx: 34, cat: 7, id: "tech-dom-css3d", motif: "card_book", name: "DOM + CSS 3D", zh: "有些卡片、書本、時間軸是用 DOM 和 CSS 做的互動，不是 3D", desc: "有些卡片、書本、時間軸是用 DOM 和 CSS 做的互動，不是 3D", pro: false, url: "https://threeui.com/css", intent: {"layer":"敘事","use":["互動卡片"],"load":"低"} },
    { idx: 68, cat: 2, id: "telemetry-gauge-3d", motif: "turntable", three3d: "gauge", origin: "自製", tech: ["Three.js"], techSrc: "實測", name: "Telemetry Gauge 3D", zh: "即時 3D 遙測儀表轉盤（Three.js ACL 單渲染器）", desc: "即時 3D 遙測儀表轉盤，支援指標偏航與阻尼回位，載入失敗自動退回 2D motif", pro: false, url: "https://threeui.com/3d-assets", intent: {"layer":"執行","use":["3D儀表"],"load":"中"} },
    { idx: 69, cat: 2, id: "stem-scan-hud", motif: "turntable", origin: "自製", tech: ["Three.js"], techSrc: "實測", name: "STEM//SCAN Cutaway HUD", zh: "植物莖環扇剖面 3D＋HUD 標註線（Three.js＋GSAP＋D3）", desc: "程序化環扇柱剖面（無外部模型）、3D 錨點跟隨標註線、GSAP 逐層輪播、D3 色素吸收光譜；技術指引 00_notes/n07", pro: false, url: "../demo/stem_scan_hud.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"中"} },
    { idx: 70, cat: 3, id: "liquid-refraction-lens", motif: "warp", origin: "自製", tech: ["Raw WebGL","GLSL"], techSrc: "實測", name: "Liquid Refraction Lens", zh: "液態折射聚焦鏡：metaball 透鏡折射底圖，導引注意力到關鍵詞（S4 視覺傳達）", desc: "零依賴 Raw WebGL＋GLSL；兩顆 metaball smooth-min 融合、SDF 梯度折射＋中心放大＋RGB 色散；步驟按鈕滑到 S4 六步任一詞；含 reduced-motion、Context Lost 恢復。概念借鏡 Jehad123-lab/Liquid-Refraction，程式自寫", pro: false, url: "../demo/liquid_refraction_lens.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 71, cat: 3, id: "text-dissolve", motif: "particles", origin: "自製", tech: ["Raw WebGL","GLSL"], techSrc: "實測", name: "Text Dissolve", zh: "文字消散／粒子化：舊決策被粒子吹散、新決策重組（S4 視覺傳達）", desc: "零依賴 Raw WebGL＋GLSL；格點粒子隨機噴散＋重組，對應 decisions.md 取代鏈；滑鼠可吹散；含 reduced-motion、Context Lost 恢復。程式自寫", pro: false, url: "../demo/text_dissolve.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 72, cat: 3, id: "fluid-sim", motif: "warp", origin: "自製", tech: ["Raw WebGL","GLSL"], techSrc: "實測", name: "Fluid Sim (Stable Fluids)", zh: "流體模擬：攪動染料，流場折射底下的知識詞（S4 視覺傳達）", desc: "零依賴 Raw WebGL＋GLSL；自寫 Stable Fluids（多 pass FBO＋半精度浮點貼圖、壓力 Jacobi 投影）；含浮點格式探測、reduced-motion、Context Lost 恢復。演算法公開、程式自寫", pro: false, url: "../demo/fluid_sim.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"中"} },
    { idx: 73, cat: 3, id: "image-transition", motif: "warp", origin: "自製", tech: ["Raw WebGL","GLSL"], techSrc: "實測", name: "Image Transition", zh: "圖片轉場／位移扭曲：噪聲位移＋色散溶接兩張畫面（S4 視覺傳達）", desc: "零依賴 Raw WebGL＋GLSL；雙貼圖、fbm 位移貼圖驅動掃過式溶接＋RGB 色散；步驟按鈕切換；含 reduced-motion、Context Lost 恢復。程式自寫", pro: false, url: "../demo/image_transition.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 74, cat: 3, id: "liquid-glass", motif: "warp", origin: "自製", tech: ["Raw WebGL","GLSL"], techSrc: "實測", name: "Liquid Glass Panel", zh: "液態玻璃面板：圓角矩形 SDF 邊緣折射＋背景模糊＋高光（S4 視覺傳達）", desc: "零依賴 Raw WebGL＋GLSL；SDF 梯度法線折射、12 點螺旋模糊、飽和度提升、邊緣高光與色散；可拖曳；含 reduced-motion、Context Lost 恢復。程式自寫", pro: false, url: "../demo/liquid_glass.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 75, cat: 3, id: "dither-ascii", motif: "ascii", origin: "自製", tech: ["Raw WebGL","GLSL"], techSrc: "實測", name: "Dithering / ASCII", zh: "抖動與字元藝術：Bayer 抖動、ASCII 字元階調、半色調三模式（S4 視覺傳達）", desc: "零依賴 Raw WebGL＋GLSL；Bayer 8×8 有序抖動、字元圖集 ASCII、半色調網點；含 reduced-motion、Context Lost 恢復。程式自寫", pro: false, url: "../demo/dither_ascii.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 76, cat: 3, id: "mesh-gradient", motif: "particles", origin: "自製", tech: ["Raw WebGL","GLSL"], techSrc: "實測", name: "Mesh Gradient", zh: "網格漸層背景：五色點漂移融合＋噪聲扭曲＋顆粒（S4 視覺傳達）", desc: "零依賴 Raw WebGL＋GLSL；反距離權重融合、fbm 扭曲、三組色盤平滑切換、滑鼠為第六亮點；含 reduced-motion、Context Lost 恢復。程式自寫", pro: false, url: "../demo/mesh_gradient.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"低"} },
    { idx: 77, cat: 3, id: "factory3d-offline-teaching", motif: "turntable", origin: "自製", tech: ["three.js","PWA"], techSrc: "實測", name: "Factory 3D Offline Teaching", zh: "離線 3D 設備教學：輸送帶工站，點零件看教學卡＋SOP 步驟高亮（可安裝、可離線）", desc: "three.js r128 本地版＋Service Worker 離線快取；模擬資料、不接真設備；自寫拖曳旋轉／縮放，含 reduced-motion 暫停。獨立 PWA，放 A06_PWA\\factory3d", pro: false, url: "../../../../../A06_PWA/factory3d/index.html", intent: {"layer":"敘事","use":["3D視覺"],"load":"中"} }
  ];

  // Re-index cleanly 1..N
  // ── 2026-11-29 方案2：底層技術改 tech 標籤；重複／概念卡封存（不刪，仍可由 BY_ID 開啟）──
  var THREEUI_TECH_TAGS = [
    { id: "Three.js",  desc: "Three.js 場景／相機／網格／渲染器（含 glTF 載入、WebXR）" },
    { id: "GLB+PBR",   desc: "從 Blender 等工具匯出的 .glb 真實模型 + PBR 材質" },
    { id: "GLSL",      desc: "WebGL2 ShaderMaterial / 自訂著色器" },
    { id: "Raw WebGL", desc: "Raw WebGL + Canvas 2D（不經 Three.js）" },
    { id: "CSS 3D",    desc: "DOM + CSS 3D transform" }
  ];
  var ARCHIVE_IDS = {
    "threejs-core-overview": "概念卡：改為主畫面預設＋tech 標籤說明",
    "tech-threejs": "第8類退場→tech 標籤 Three.js（與 threejs-core-overview 同網址重複）",
    "tech-raw-webgl": "第8類退場→tech 標籤 Raw WebGL",
    "tech-glsl": "第8類退場→tech 標籤 GLSL",
    "tech-glb-pbr": "第8類退場→tech 標籤 GLB+PBR",
    "tech-dom-css3d": "第8類退場→tech 標籤 CSS 3D",
    "liquid-metal-button": "重複：併入 circle-liquid-metal"
  };
  var THREEUI_ARCHIVED = [];
  THREEUI_ITEMS = THREEUI_ITEMS.filter(function(it){
    if(ARCHIVE_IDS[it.id]){ it.archived = ARCHIVE_IDS[it.id]; THREEUI_ARCHIVED.push(it); return false; }
    return true;
  });
  THREEUI_CATS = THREEUI_CATS.filter(function(c){ return c.id !== "tech-stack"; });
  // tech 依 threeui.com 網址路徑／motif 推定（techSrc="url推定"），實測者另標
  function guessTech(it){
    var u = it.url || "", m = it.motif || "";
    if(/\/3d-assets|\/landing-pages/.test(u) || /_3d$|turntable/.test(m)) return ["Three.js", "GLB+PBR"];
    if(/\/backgrounds\/cathode/.test(u) || m === "crt") return ["Raw WebGL"];
    if(/\/backgrounds|\/buttons/.test(u) || /warp|particles|buttons/.test(m)) return ["GLSL"];
    if(/\/css/.test(u)) return ["CSS 3D"];
    return ["Three.js"];
  }
  THREEUI_ITEMS.forEach(function(it){ if(!it.tech){ it.tech = guessTech(it); it.techSrc = "url推定"; } });
  // 依分類穩定排序，讓編號按分類連續
  THREEUI_ITEMS = THREEUI_ITEMS.map(function(it, i){ return [it, i]; })
    .sort(function(a, b){ return (a[0].cat - b[0].cat) || (a[1] - b[1]); })
    .map(function(x){ return x[0]; });
  THREEUI_ITEMS.forEach(function(it, i){ it.idx = i + 1; });

  function rr(ctx, x, y, w, h, r){
    ctx.beginPath();
    ctx.moveTo(x+r, y);
    ctx.lineTo(x+w-r, y); ctx.quadraticCurveTo(x+w, y, x+w, y+r);
    ctx.lineTo(x+w, y+h-r); ctx.quadraticCurveTo(x+w, y+h, x+w-r, y+h);
    ctx.lineTo(x+r, y+h); ctx.quadraticCurveTo(x, y+h, x, y+h-r);
    ctx.lineTo(x, y+r); ctx.quadraticCurveTo(x, y, x+r, y);
    ctx.closePath();
  }

  function renderThreeUIPreview(ctx, w, h, item, t){
    var p = (typeof t === "number" && isFinite(t)) ? (t % 1 + 1) % 1 : 0;
    var ang = p * Math.PI * 2;
    var pad = Math.round(w * 0.05);
    var cx = w * 0.5, cy = h * 0.54;
    var rad = Math.min(w, h) * 0.25;
    var m = item.motif || "globe";

    ctx.fillStyle = "#050912";
    ctx.fillRect(0, 0, w, h);

    if(m === "threejs_core"){
      // Three.js 核心概念與功能（Landing 主畫面 3 大支柱 + 3D 旋轉 Mesh）
      ctx.strokeStyle = "rgba(56,189,248,0.08)"; ctx.lineWidth = 1;
      var gs = Math.max(24, Math.round(w / 14));
      for(var gx = 0; gx < w; gx += gs){ ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for(var gy = 0; gy < h; gy += gs){ ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      var hFs = Math.max(12, Math.round(h * 0.052));
      ctx.font = "700 " + hFs + "px system-ui, sans-serif";
      ctx.fillStyle = "#38bdf8";
      ctx.textBaseline = "top";
      ctx.fillText("🧊 Three.js 核心概念與功能", pad, pad * 0.7);

      // Left: 3 pillar cards
      var cardW = w * 0.56;
      var cardX = pad;
      var startY = pad * 0.7 + hFs + 12;
      var cardH = (h - startY - pad * 0.9 - 16) / 3;
      var pillars = [
        { t: "1. 四大基礎元素", b: "Scene · Camera · Mesh (Geometry + Material) · Renderer", c: "#38bdf8" },
        { t: "2. 燈光、陰影與材質", b: "環境光 / 聚光燈 · 陰影 · PBR · GLSL 著色器 & 後處理", c: "#f59e0b" },
        { t: "3. 模型載入與互動", b: "glTF / OBJ / USDZ 匯入匯出 · 鏡頭控制器 · WebXR", c: "#10b981" }
      ];
      var tFs = Math.max(10, Math.round(h * 0.04));
      var bFs = Math.max(9, Math.round(h * 0.033));
      pillars.forEach(function(pl, idx){
        var py = startY + idx * (cardH + 8);
        rr(ctx, cardX, py, cardW, cardH, 8);
        ctx.fillStyle = "rgba(15,23,42,0.92)"; ctx.fill();
        ctx.strokeStyle = pl.c; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = pl.c; ctx.font = "700 " + tFs + "px system-ui, sans-serif";
        ctx.fillText(pl.t, cardX + 12, py + Math.max(6, cardH * 0.16));
        ctx.fillStyle = "#cbd5e1"; ctx.font = "500 " + bFs + "px system-ui, sans-serif";
        ctx.fillText(pl.b, cardX + 12, py + Math.max(22, cardH * 0.54));
      });

      // Right: Live rotating 3D Mesh + Camera frustum + Light cone
      var rcx = w * 0.79, rcy = h * 0.55, rrad = Math.min(w, h) * 0.16;
      var ca = Math.cos(ang), sa = Math.sin(ang), cb = Math.cos(ang*0.5), sb = Math.sin(ang*0.5);
      // Spotlight cone
      var lGrad = ctx.createRadialGradient(rcx, rcy - rrad*1.4, 2, rcx, rcy, rrad*1.6);
      lGrad.addColorStop(0, "rgba(251,191,36,0.28)"); lGrad.addColorStop(1, "rgba(251,191,36,0)");
      ctx.fillStyle = lGrad;
      ctx.beginPath(); ctx.moveTo(rcx, rcy - rrad*1.4); ctx.lineTo(rcx - rrad*1.1, rcy + rrad*0.9); ctx.lineTo(rcx + rrad*1.1, rcy + rrad*0.9); ctx.closePath(); ctx.fill();
      var pts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
      var proj = pts.map(function(v){
        var x1 = v[0]*ca - v[2]*sa, z1 = v[0]*sa + v[2]*ca;
        var y2 = v[1]*cb - z1*sb, z2 = v[1]*sb + z1*cb;
        var sc = rrad * 1.15 / (2.4 + z2 * 0.4);
        return [rcx + x1 * sc, rcy + y2 * sc];
      });
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.8;
      [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(function(e){
        ctx.beginPath(); ctx.moveTo(proj[e[0]][0], proj[e[0]][1]); ctx.lineTo(proj[e[1]][0], proj[e[1]][1]); ctx.stroke();
      });
      ctx.font = "600 " + Math.max(9, Math.round(h * 0.032)) + "px ui-monospace, monospace";
      ctx.fillStyle = "#94a3b8"; ctx.textAlign = "center";
      ctx.fillText("Scene / Camera / Mesh / Renderer", rcx, rcy + rrad * 1.25);
      ctx.textAlign = "left";
      return;
    }

    if(m === "crt"){
      // 19-line Zion green phosphor CRT boot log + scanlines
      ctx.fillStyle = "#031208";
      rr(ctx, pad, pad, w - pad*2, h - pad*2, 14); ctx.fill();
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2; ctx.stroke();
      var logs = [
        "[ZION-OS v4.2] BIOS CHECK ... OK",
        "MOUNT /dev/phosphor_p39 -> /crt0",
        "INIT SCANLINE_SYNC 60.00Hz",
        "LOAD SHADER: bloom_curvature.glsl",
        "MEM 640K OK | VRAM 16384K OK",
        "NET: NEBUCHADNEZZAR_UPLINK UP",
        "VARIANT: Terminal | Cinematic | BSOD | NES",
        "STREAM: 19_LINE_BOOT_SEQUENCE [LIVE]"
      ];
      var fsz = Math.max(9, Math.round(h * 0.045));
      ctx.font = "600 " + fsz + "px ui-monospace, Consolas, monospace";
      ctx.textBaseline = "top";
      var visLines = Math.max(2, Math.floor((p * 1.15) * logs.length) % (logs.length + 1) || logs.length);
      for(var i = 0; i < logs.length; i++){
        var alpha = i < visLines ? 0.92 : 0.16;
        ctx.fillStyle = "rgba(52,211,153," + alpha + ")";
        ctx.fillText("> " + logs[i], pad + 14, pad + 14 + i * (fsz + 6));
      }
      // Scanlines
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      for(var sy = pad; sy < h - pad; sy += 4){ ctx.fillRect(pad, sy, w - pad*2, 1.5); }
      return;
    }

    if(m === "ascii"){
      // 3D ASCII Field (Vortex / Tide / Ridge / Canopy)
      var chars = ".:-=+*#%@";
      var cols = Math.min(28, Math.max(16, Math.floor(w / 18)));
      var rows = Math.min(14, Math.max(8, Math.floor(h / 20)));
      var af = Math.max(9, Math.round(h * 0.044));
      ctx.font = "700 " + af + "px ui-monospace, monospace";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for(var ry = 0; ry < rows; ry++){
        for(var rx = 0; rx < cols; rx++){
          var nx = (rx / (cols - 1)) * 2 - 1;
          var ny = (ry / (rows - 1)) * 2 - 1;
          var dist = Math.sqrt(nx*nx + ny*ny);
          var wave = Math.sin(dist * 5.0 - ang * 2.0 + Math.atan2(ny, nx) * 2.0);
          var ci = Math.max(0, Math.min(chars.length - 1, Math.floor((wave * 0.5 + 0.5) * chars.length)));
          ctx.fillStyle = wave > 0.2 ? "#38bdf8" : "rgba(148,163,184,0.45)";
          ctx.fillText(chars[ci], pad + 14 + (rx / (cols - 1)) * (w - pad*2 - 28), pad + 34 + (ry / (rows - 1)) * (h - pad*2 - 48));
        }
      }
      ctx.textAlign = "left";
      return;
    }

    if(m === "warp"){
      // Warp Field: emerald streaks + glowing tiles
      var streaks = 48;
      for(var s = 0; s < streaks; s++){
        var a = (s / streaks) * Math.PI * 2 + (s % 5) * 0.13;
        var r0 = ((p + s * 0.07) % 1) * rad * 1.9;
        var r1 = r0 + rad * 0.45;
        ctx.strokeStyle = s % 3 === 0 ? "#10b981" : "rgba(52,211,153,0.45)";
        ctx.lineWidth = s % 4 === 0 ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 0.68);
        ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 * 0.68);
        ctx.stroke();
      }
      for(var tl = 0; tl < 8; tl++){
        var ta = ang + tl * (Math.PI / 4);
        var tx = cx + Math.cos(ta) * rad * 0.9, ty = cy + Math.sin(ta) * rad * 0.55;
        ctx.fillStyle = "rgba(16,185,129,0.28)";
        ctx.strokeStyle = "#34d399";
        rr(ctx, tx - 10, ty - 6, 20, 12, 2); ctx.fill(); ctx.stroke();
      }
      return;
    }

    if(m === "particles"){
      // Fathomless / Ember particle swarm
      for(var pt = 0; pt < 64; pt++){
        var pa = ang + pt * 0.35;
        var pr = (0.2 + 0.8 * ((pt * 17 % 100) / 100)) * rad * 1.4;
        var px = cx + Math.cos(pa) * pr * 1.25;
        var py = cy + Math.sin(pa * 1.3) * pr * 0.65;
        ctx.fillStyle = pt % 3 === 0 ? "#38bdf8" : (pt % 2 === 0 ? "#818cf8" : "#f59e0b");
        ctx.beginPath(); ctx.arc(px, py, pt % 5 === 0 ? 3 : 1.8, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // Common subtle grid for remaining scenes
    ctx.strokeStyle = "rgba(56,189,248,0.07)"; ctx.lineWidth = 1;
    var gstep = Math.max(22, Math.round(w / 14));
    for(var gx = 0; gx < w; gx += gstep){ ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for(var gy = 0; gy < h; gy += gstep){ ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    if(m === "headphones_3d" || m === "lamp_3d" || m === "turntable" || m === "projector_3d" || m === "sculpture_3d"){
      // 3D Product Wireframe / PBR silhouette
      var ca = Math.cos(ang), sa = Math.sin(ang);
      ctx.strokeStyle = m === "lamp_3d" ? "#fbbf24" : "#38bdf8";
      ctx.lineWidth = 2;
      if(m === "turntable"){
        ctx.beginPath(); ctx.ellipse(cx, cy, rad * 1.25, rad * 0.65, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy, rad * 0.45, rad * 0.22, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#f59e0b";
        ctx.beginPath(); ctx.moveTo(cx + rad * 1.1, cy - rad * 0.45); ctx.lineTo(cx + Math.cos(ang) * rad * 0.35, cy + Math.sin(ang) * rad * 0.15); ctx.stroke();
      } else if(m === "headphones_3d"){
        ctx.beginPath(); ctx.arc(cx, cy - rad*0.1, rad * 0.85, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = "rgba(56,189,248,0.22)";
        ctx.beginPath(); ctx.ellipse(cx - rad*0.85*ca, cy + rad*0.2, rad*0.28, rad*0.42, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + rad*0.85*ca, cy + rad*0.2, rad*0.28, rad*0.42, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      } else {
        // Lamp / Projector / Sculpture glowing polyhedron
        var pts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
        var cb = Math.cos(ang*0.5), sb = Math.sin(ang*0.5);
        var proj = pts.map(function(v){
          var x1 = v[0]*ca - v[2]*sa, z1 = v[0]*sa + v[2]*ca;
          var y2 = v[1]*cb - z1*sb, z2 = v[1]*sb + z1*cb;
          var sc = rad * 1.2 / (2.5 + z2 * 0.4);
          return [cx + x1 * sc, cy + y2 * sc];
        });
        [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(function(e){
          ctx.beginPath(); ctx.moveTo(proj[e[0]][0], proj[e[0]][1]); ctx.lineTo(proj[e[1]][0], proj[e[1]][1]); ctx.stroke();
        });
      }
    } else if(m === "buttons"){
      // Shader Pill + Liquid Metal Ripple
      var bw = Math.min(w * 0.56, 220), bh = Math.max(36, h * 0.18);
      var grad = ctx.createLinearGradient(cx - bw/2, cy, cx + bw/2, cy);
      grad.addColorStop(0, "#38bdf8"); grad.addColorStop(0.5, "#818cf8"); grad.addColorStop(1, "#ec4899");
      rr(ctx, cx - bw/2, cy - bh/2, bw, bh, bh/2);
      ctx.fillStyle = "rgba(15,23,42,0.9)"; ctx.fill();
      ctx.strokeStyle = grad; ctx.lineWidth = 2.5; ctx.stroke();
      // Ripple ring
      var rProg = (p * 1.5) % 1;
      ctx.strokeStyle = "rgba(56,189,248," + (1 - rProg) * 0.6 + ")";
      ctx.lineWidth = 1.5;
      rr(ctx, cx - bw/2 - rProg*22, cy - bh/2 - rProg*14, bw + rProg*44, bh + rProg*28, bh/2 + rProg*14);
      ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.font = "700 " + Math.max(11, Math.round(h*0.055)) + "px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(item.name.slice(0, 18), cx, cy);
      ctx.textAlign = "left";
    } else if(m === "card_book"){
      // Halcyon / Holographic / 3D Book flip
      var cw = rad * 1.6, ch = rad * 1.1;
      var tilt = Math.sin(ang) * 0.22;
      ctx.save(); ctx.translate(cx, cy); ctx.transform(1, tilt, -tilt*0.5, 1, 0, 0);
      var hGrad = ctx.createLinearGradient(-cw/2, -ch/2, cw/2, ch/2);
      hGrad.addColorStop(0, "#fbbf24"); hGrad.addColorStop(0.5, "#38bdf8"); hGrad.addColorStop(1, "#a855f7");
      rr(ctx, -cw/2, -ch/2, cw, ch, 10);
      ctx.fillStyle = "rgba(15,23,42,0.92)"; ctx.fill();
      ctx.strokeStyle = hGrad; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = "rgba(251,191,36,0.22)";
      ctx.fillRect(-cw*0.36, -ch*0.2, cw*0.72, 4);
      ctx.fillStyle = "rgba(226,232,240,0.45)";
      ctx.fillRect(-cw*0.36, 0, cw*0.52, 4);
      ctx.restore();
    } else if(m === "motion_film"){
      // 41s Launch Film timeline bar
      rr(ctx, pad*1.5, cy - rad*0.65, w - pad*3, rad*1.1, 10);
      ctx.fillStyle = "rgba(15,23,42,0.85)"; ctx.fill();
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.moveTo(cx - 10, cy - rad*0.1 - 12); ctx.lineTo(cx + 14, cy - rad*0.1); ctx.lineTo(cx - 10, cy - rad*0.1 + 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#1e293b"; ctx.fillRect(pad*2.2, cy + rad*0.65, w - pad*4.4, 6);
      ctx.fillStyle = "#f59e0b"; ctx.fillRect(pad*2.2, cy + rad*0.65, (w - pad*4.4) * p, 6);
    } else {
      // Globe / Section UI cards
      for(var k = 0; k < 3; k++){
        var bx = pad * 1.4 + k * ((w - pad*2.8) / 3);
        var bw2 = ((w - pad*2.8) / 3) - 8;
        var lift = Math.sin(ang + k * 1.4) * 5;
        rr(ctx, bx, cy - rad*0.55 + lift, bw2, rad * 1.1, 8);
        ctx.fillStyle = "rgba(15,23,42,0.9)"; ctx.fill();
        ctx.strokeStyle = k === 1 ? "#38bdf8" : "rgba(148,163,184,0.3)"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = k === 1 ? "#38bdf8" : "rgba(226,232,240,0.5)";
        ctx.fillRect(bx + 10, cy - rad*0.32 + lift, bw2 * 0.65, 5);
        ctx.fillStyle = "rgba(148,163,184,0.35)";
        ctx.fillRect(bx + 10, cy - rad*0.1 + lift, bw2 * 0.8, 4);
      }
    }

    // Top label
    ctx.font = "700 " + Math.max(10, Math.round(h*0.048)) + "px system-ui, sans-serif";
    ctx.fillStyle = "#e2e8f0";
    ctx.textBaseline = "top";
    ctx.fillText(item.name + "：" + item.zh.slice(0, 24) + (item.zh.length > 24 ? "…" : ""), pad + 4, pad + 2);
  }

  var CAT_REP = THREEUI_CATS.map(function(c){ return c.repChartId; });
  window.A23_THREEUI_DATA = {
    CATS: THREEUI_CATS,
    CAT_REP: CAT_REP,
    DEFAULT_ITEM_ID: "tu:threejs-core-overview",
    ITEMS: THREEUI_ITEMS,
    ARCHIVED: THREEUI_ARCHIVED,
    TECH_TAGS: THREEUI_TECH_TAGS,
    BY_ID: THREEUI_ITEMS.concat(THREEUI_ARCHIVED).reduce(function(m, it){ m[it.id] = it; return m; }, {}),
    render: renderThreeUIPreview
  };
})();
