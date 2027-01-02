// agent_components_data.js — affectUI 8 大分類 × 138 個 Agent & UI Components 目錄與預覽渲染器
// 資料來源：10-Inbox/139 個 Components.md & https://www.affectui.com/components/agent-crew
(function(){
  var AGENT_CATS = [
  {
    "idx": 0,
    "num": 1,
    "id": "navigation",
    "title": "導覽、選單、容器與版面結構",
    "shortTitle": "導覽與版面",
    "icon": "🧭",
    "desc": "指令面板、可調尺寸容器、樹狀檢視、彈窗與導覽結構"
  },
  {
    "idx": 1,
    "num": 2,
    "id": "forms",
    "title": "表單輸入與選擇控制項",
    "shortTitle": "表單與控制",
    "icon": "🎛️",
    "desc": "選單、日期區間、拖放上傳、整合挑選與分段控制項"
  },
  {
    "idx": 2,
    "num": 3,
    "id": "feedback",
    "title": "回饋狀態、工作流卡片、提示與引導",
    "shortTitle": "回饋與引導",
    "icon": "🔔",
    "desc": "變更摘要、決策收件匣、進度追蹤、提示庫與通知堆疊"
  },
  {
    "idx": 3,
    "num": 4,
    "id": "conversation",
    "title": "對話、推理、記憶與上下文",
    "shortTitle": "對話與記憶",
    "icon": "💬",
    "desc": "AI 串流回答、引證來源、推理摘要、上下文視窗與記憶圖譜"
  },
  {
    "idx": 4,
    "num": 5,
    "id": "model-tools",
    "title": "模型、工具、程式碼與寫作輔助",
    "shortTitle": "模型與工具",
    "icon": "🧰",
    "desc": "模型選擇與路由、成本瀑布、速率規劃、Repo 地圖與工具調用"
  },
  {
    "idx": 5,
    "num": 6,
    "id": "multi-agent",
    "title": "多 Agent 拓撲、排程與交接",
    "shortTitle": "拓撲與交接",
    "icon": "🕸️",
    "desc": "多 Agent 協作拓撲、任務排程、路由分派與交接泳道"
  },
  {
    "idx": 6,
    "num": 7,
    "id": "monitoring",
    "title": "執行監控、追蹤、除錯與治理",
    "shortTitle": "監控與治理",
    "icon": "🛡️",
    "desc": "執行檢查點、追蹤瀑布流、Diff 審查、人工審批閘門與除錯"
  },
  {
    "idx": 7,
    "num": 8,
    "id": "dataviz",
    "title": "資料視覺化、用量與統計分析",
    "shortTitle": "視覺化與用量",
    "icon": "📊",
    "desc": "計費排程、拆解圖、KPI 趨勢、用量儀表與資料表"
  }
];

  var AGENT_ITEMS = [
  {
    "id": "avatar",
    "name": "Avatar",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/avatar",
    "intent": {"layer":"執行","use":["線上狀態"],"load":"低"}
  },
  {
    "id": "badge",
    "name": "Badge",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/badge",
    "intent": {"layer":"治理","use":["分類","等級"],"load":"低"}
  },
  {
    "id": "breadcrumb",
    "name": "Breadcrumb",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/breadcrumb",
    "intent": {"layer":"敘事","use":["路徑位置"],"load":"低"}
  },
  {
    "id": "button",
    "name": "Button",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/button",
    "intent": {"layer":"指令","use":["主要操作","幽靈按鈕"],"load":"低"}
  },
  {
    "id": "card",
    "name": "Card",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/card",
    "intent": {"layer":"執行","use":["內容展示"],"load":"低"}
  },
  {
    "id": "command-menu",
    "name": "Command Menu Pro",
    "cat": 0,
    "pro": true,
    "url": "https://www.affectui.com/components/command-menu",
    "intent": {"layer":"指令","use":["全域指令"],"load":"中"}
  },
  {
    "id": "context-menu",
    "name": "Context Menu",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/context-menu",
    "intent": {"layer":"指令","use":["快捷操作"],"load":"低"}
  },
  {
    "id": "dialog",
    "name": "Dialog",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/dialog",
    "intent": {"layer":"執行","use":["確認操作"],"load":"中"}
  },
  {
    "id": "dropdown-menu",
    "name": "Dropdown Menu",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/dropdown-menu",
    "intent": {"layer":"執行","use":["選單操作"],"load":"中"}
  },
  {
    "id": "filter-menu",
    "name": "Filter Menu",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/filter-menu",
    "intent": {"layer":"治理","use":["資料篩選"],"load":"中"}
  },
  {
    "id": "hover-card",
    "name": "Hover Card",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/hover-card",
    "intent": {"layer":"敘事","use":["資訊預覽"],"load":"低"}
  },
  {
    "id": "icon-button",
    "name": "Icon Button",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/icon-button",
    "intent": {"layer":"指令","use":["工具列操作"],"load":"低"}
  },
  {
    "id": "kbd",
    "name": "Kbd",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/kbd",
    "intent": {"layer":"指令","use":["快捷鍵組合"],"load":"低"}
  },
  {
    "id": "pagination",
    "name": "Pagination",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/pagination",
    "intent": {"layer":"執行","use":["頁碼跳轉","每頁筆數切換"],"load":"低"}
  },
  {
    "id": "popover",
    "name": "Popover",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/popover",
    "intent": {"layer":"執行","use":["表單","補充資訊"],"load":"低"}
  },
  {
    "id": "profile-menu",
    "name": "Profile Menu",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/profile-menu",
    "intent": {"layer":"治理","use":["個人帳號","團隊切換","設定與登出"],"load":"低"}
  },
  {
    "id": "resizable",
    "name": "Resizable",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/resizable",
    "intent": {"layer":"執行","use":["彈性版面"],"load":"中"}
  },
  {
    "id": "scroll-area",
    "name": "Scroll Area",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/scroll-area",
    "intent": {"layer":"執行","use":["自訂捲動"],"load":"低"}
  },
  {
    "id": "separator",
    "name": "Separator",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/separator",
    "intent": {"layer":"敘事","use":["視覺分隔"],"load":"低"}
  },
  {
    "id": "toggle-group",
    "name": "Toggle Group",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/toggle-group",
    "intent": {"layer":"指令","use":["切換按鈕"],"load":"低"}
  },
  {
    "id": "tooltip",
    "name": "Tooltip",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/tooltip",
    "intent": {"layer":"執行","use":["文字提示"],"load":"低"}
  },
  {
    "id": "tree-view",
    "name": "Tree View",
    "cat": 0,
    "pro": false,
    "url": "https://www.affectui.com/components/tree-view",
    "intent": {"layer":"執行","use":["階層樹狀列表"],"load":"中"}
  },
  {
    "id": "checkbox",
    "name": "Checkbox",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/checkbox",
    "intent": {"layer":"指令","use":["多選核取"],"load":"低"}
  },
  {
    "id": "color-picker",
    "name": "Color Picker",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/color-picker",
    "intent": {"layer":"治理","use":["顏色選擇"],"load":"中"}
  },
  {
    "id": "combobox",
    "name": "Combobox Pro",
    "cat": 1,
    "pro": true,
    "url": "https://www.affectui.com/components/combobox",
    "intent": {"layer":"指令","use":["搜尋選取"],"load":"低"}
  },
  {
    "id": "date-picker",
    "name": "Date Picker",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/date-picker",
    "intent": {"layer":"指令","use":["日期選擇"],"load":"低"}
  },
  {
    "id": "date-range-picker",
    "name": "Date Range Picker Pro",
    "cat": 1,
    "pro": true,
    "url": "https://www.affectui.com/components/date-range-picker",
    "intent": {"layer":"指令","use":["日期區間選擇"],"load":"低"}
  },
  {
    "id": "dropzone",
    "name": "Dropzone Pro",
    "cat": 1,
    "pro": true,
    "url": "https://www.affectui.com/components/dropzone",
    "intent": {"layer":"指令","use":["檔案上傳"],"load":"中"}
  },
  {
    "id": "form-field",
    "name": "Form Field",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/form-field",
    "intent": {"layer":"指令","use":["表單填寫"],"load":"低"}
  },
  {
    "id": "integration-picker",
    "name": "Integration Picker Pro",
    "cat": 1,
    "pro": true,
    "url": "https://www.affectui.com/components/integration-picker",
    "intent": {"layer":"指令","use":["服務選擇"],"load":"低"}
  },
  {
    "id": "number-input",
    "name": "Number Input",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/number-input",
    "intent": {"layer":"指令","use":["數值輸入"],"load":"低"}
  },
  {
    "id": "otp-input",
    "name": "OTP Input",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/otp-input",
    "intent": {"layer":"指令","use":["驗證碼輸入"],"load":"低"}
  },
  {
    "id": "rating",
    "name": "Rating",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/rating",
    "intent": {"layer":"指令","use":["評分"],"load":"低"}
  },
  {
    "id": "segmented-control",
    "name": "Segmented Control",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/segmented-control",
    "intent": {"layer":"指令","use":["切換模式"],"load":"低"}
  },
  {
    "id": "select",
    "name": "Select",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/select",
    "intent": {"layer":"指令","use":["選擇項目"],"load":"低"}
  },
  {
    "id": "switch",
    "name": "Switch",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/switch",
    "intent": {"layer":"指令","use":["開關設置"],"load":"低"}
  },
  {
    "id": "tag-input",
    "name": "Tag Input",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/tag-input",
    "intent": {"layer":"指令","use":["多選","快速輸入"],"load":"低"}
  },
  {
    "id": "text-area",
    "name": "Text Area",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/text-area",
    "intent": {"layer":"指令","use":["多行輸入","內容編輯"],"load":"低"}
  },
  {
    "id": "text-field",
    "name": "Text Field",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/text-field",
    "intent": {"layer":"指令","use":["快速輸入","搜索"],"load":"低"}
  },
  {
    "id": "time-picker",
    "name": "Time Picker",
    "cat": 1,
    "pro": false,
    "url": "https://www.affectui.com/components/time-picker",
    "intent": {"layer":"指令","use":["時間選擇"],"load":"低"}
  },
  {
    "id": "change-summary",
    "name": "Change Summary",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/change-summary",
    "intent": {"layer":"執行","use":["操作記錄","變更確認"],"load":"中"}
  },
  {
    "id": "decision-inbox",
    "name": "Decision Inbox",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/decision-inbox",
    "intent": {"layer":"執行","use":["決策支持","截止時間提醒"],"load":"中"}
  },
  {
    "id": "email-draft",
    "name": "Email Draft",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/email-draft",
    "intent": {"layer":"指令","use":["郵件編輯","預覽"],"load":"低"}
  },
  {
    "id": "empty-state",
    "name": "Empty State",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/empty-state",
    "intent": {"layer":"治理","use":["引導 newUser","提示"],"load":"低"}
  },
  {
    "id": "experiment-card",
    "name": "Experiment Card Pro",
    "cat": 2,
    "pro": true,
    "url": "https://www.affectui.com/components/experiment-card",
    "intent": {"layer":"治理","use":["測試結果","比較"],"load":"中"}
  },
  {
    "id": "integration-settings",
    "name": "Integration Settings Pro",
    "cat": 2,
    "pro": true,
    "url": "https://www.affectui.com/components/integration-settings",
    "intent": {"layer":"治理","use":["連接管理","設定調整"],"load":"中"}
  },
  {
    "id": "notification-stack",
    "name": "Notification Stack",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/notification-stack",
    "intent": {"layer":"執行","use":["通知管理","重要性排序"],"load":"中"}
  },
  {
    "id": "progress-tracker",
    "name": "Progress Tracker",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/progress-tracker",
    "intent": {"layer":"執行","use":["流程追蹤","進度顯示"],"load":"低"}
  },
  {
    "id": "prompt-library",
    "name": "Prompt Library Pro",
    "cat": 2,
    "pro": true,
    "url": "https://www.affectui.com/components/prompt-library",
    "intent": {"layer":"指令","use":["搜尋套用"],"load":"低"}
  },
  {
    "id": "reaction-bar",
    "name": "Reaction Bar",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/reaction-bar",
    "intent": {"layer":"執行","use":["評價反饋"],"load":"低"}
  },
  {
    "id": "setup-guide",
    "name": "Setup Guide Pro",
    "cat": 2,
    "pro": true,
    "url": "https://www.affectui.com/components/setup-guide",
    "intent": {"layer":"治理","use":["權限授權"],"load":"中"}
  },
  {
    "id": "skeleton",
    "name": "Skeleton",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/skeleton",
    "intent": {"layer":"執行","use":["資料載入"],"load":"低"}
  },
  {
    "id": "smart-recommendation",
    "name": "Smart Recommendation",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/smart-recommendation",
    "intent": {"layer":"指令","use":["智慧推薦"],"load":"低"}
  },
  {
    "id": "spinner",
    "name": "Spinner",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/spinner",
    "intent": {"layer":"執行","use":["讀取狀態"],"load":"低"}
  },
  {
    "id": "stepper-form",
    "name": "Stepper Form Pro",
    "cat": 2,
    "pro": true,
    "url": "https://www.affectui.com/components/stepper-form",
    "intent": {"layer":"執行","use":["多步驟設定"],"load":"中"}
  },
  {
    "id": "tips-panel",
    "name": "Tips Panel",
    "cat": 2,
    "pro": false,
    "url": "https://www.affectui.com/components/tips-panel",
    "intent": {"layer":"敘事","use":["快捷建議"],"load":"低"}
  },
  {
    "id": "toaster",
    "name": "Toaster Pro",
    "cat": 2,
    "pro": true,
    "url": "https://www.affectui.com/components/toaster",
    "intent": {"layer":"執行","use":["非阻塞通知"],"load":"低"}
  },
  {
    "id": "ai-answer",
    "name": "AI Answer Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/ai-answer",
    "intent": {"layer":"執行","use":["結構化回答"],"load":"中"}
  },
  {
    "id": "chat-composer",
    "name": "Chat Composer Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/chat-composer",
    "intent": {"layer":"指令","use":["對話輸入"],"load":"中"}
  },
  {
    "id": "cited-answer",
    "name": "Cited Answer Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/cited-answer",
    "intent": {"layer":"執行","use":["引證回答"],"load":"低"}
  },
  {
    "id": "collaboration-stream",
    "name": "Collaboration Stream Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/collaboration-stream",
    "intent": {"layer":"執行","use":["即時討論"],"load":"低"}
  },
  {
    "id": "comment-thread",
    "name": "Comment Thread",
    "cat": 3,
    "pro": false,
    "url": "https://www.affectui.com/components/comment-thread",
    "intent": {"layer":"執行","use":["回覆與解決"],"load":"中"}
  },
  {
    "id": "comments-panel",
    "name": "Comments Panel Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/comments-panel",
    "intent": {"layer":"執行","use":["未解決評論"],"load":"中"}
  },
  {
    "id": "context-map",
    "name": "Context Map Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/context-map",
    "intent": {"layer":"治理","use":["視覺化"],"load":"高"}
  },
  {
    "id": "context-window",
    "name": "Context Window Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/context-window",
    "intent": {"layer":"治理","use":["Token比例"],"load":"中"}
  },
  {
    "id": "memory-graph",
    "name": "Memory Graph Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/memory-graph",
    "intent": {"layer":"治理","use":["因果連結"],"load":"高"}
  },
  {
    "id": "memory-panel",
    "name": "Memory Panel Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/memory-panel",
    "intent": {"layer":"治理","use":["編輯記憶"],"load":"中"}
  },
  {
    "id": "message-actions",
    "name": "Message Actions",
    "cat": 3,
    "pro": false,
    "url": "https://www.affectui.com/components/message-actions",
    "intent": {"layer":"指令","use":["操作"],"load":"低"}
  },
  {
    "id": "reasoning-summary",
    "name": "Reasoning Summary Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/reasoning-summary",
    "intent": {"layer":"執行","use":["摘要"],"load":"低"}
  },
  {
    "id": "response-stream",
    "name": "Response Stream Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/response-stream",
    "intent": {"layer":"執行","use":["即時渲染"],"load":"低"}
  },
  {
    "id": "thinking-loader",
    "name": "Thinking Loader",
    "cat": 3,
    "pro": false,
    "url": "https://www.affectui.com/components/thinking-loader",
    "intent": {"layer":"執行","use":["狀態傳達"],"load":"低"}
  },
  {
    "id": "thinking-state",
    "name": "Thinking State Pro",
    "cat": 3,
    "pro": true,
    "url": "https://www.affectui.com/components/thinking-state",
    "intent": {"layer":"執行","use":["思考階段"],"load":"中"}
  },
  {
    "id": "cost-waterfall",
    "name": "Cost Waterfall Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/cost-waterfall",
    "intent": {"layer":"治理","use":["成本分析"],"load":"中"}
  },
  {
    "id": "decision-card",
    "name": "Decision Card Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/decision-card",
    "intent": {"layer":"指令","use":["決策建議"],"load":"低"}
  },
  {
    "id": "decision-tree",
    "name": "Decision Tree Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/decision-tree",
    "intent": {"layer":"指令","use":["條件判斷"],"load":"中"}
  },
  {
    "id": "model-picker",
    "name": "Model Picker Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/model-picker",
    "intent": {"layer":"指令","use":["模型選擇"],"load":"低"}
  },
  {
    "id": "model-router",
    "name": "Model Router Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/model-router",
    "intent": {"layer":"指令","use":["模型路由"],"load":"低"}
  },
  {
    "id": "plan-vs-actual",
    "name": "Plan vs Actual Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/plan-vs-actual",
    "intent": {"layer":"執行","use":["績效對比"],"load":"中"}
  },
  {
    "id": "rate-limit-planner",
    "name": "Rate Limit Planner Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/rate-limit-planner",
    "intent": {"layer":"治理","use":["速率限制"],"load":"中"}
  },
  {
    "id": "repo-map",
    "name": "Repo Map Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/repo-map",
    "intent": {"layer":"治理","use":["程式碼結構"],"load":"高"}
  },
  {
    "id": "tool-access-map",
    "name": "Tool Access Map Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/tool-access-map",
    "intent": {"layer":"治理","use":["權限管理"],"load":"中"}
  },
  {
    "id": "tool-call-card",
    "name": "Tool Call Card",
    "cat": 4,
    "pro": false,
    "url": "https://www.affectui.com/components/tool-call-card",
    "intent": {"layer":"執行","use":["工具呼叫"],"load":"低"}
  },
  {
    "id": "writing-assistant",
    "name": "Writing Assistant Pro",
    "cat": 4,
    "pro": true,
    "url": "https://www.affectui.com/components/writing-assistant",
    "intent": {"layer":"指令","use":["文字潤飾"],"load":"低"}
  },
  {
    "id": "agent-crew",
    "name": "Agent Crew Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-crew",
    "intent": {"layer":"治理","use":["協作狀態"],"load":"高"}
  },
  {
    "id": "agent-fleet",
    "name": "Agent Fleet Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-fleet",
    "intent": {"layer":"治理","use":["監控狀態"],"load":"中"}
  },
  {
    "id": "agent-graph",
    "name": "Agent Graph Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-graph",
    "intent": {"layer":"執行","use":["任務依賴"],"load":"高"}
  },
  {
    "id": "agent-handoff",
    "name": "Agent Handoff Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-handoff",
    "intent": {"layer":"執行","use":["交接狀態"],"load":"低"}
  },
  {
    "id": "agent-lanes",
    "name": "Agent Lanes Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-lanes",
    "intent": {"layer":"執行","use":["進度並排"],"load":"中"}
  },
  {
    "id": "agent-overlap-map",
    "name": "Agent Overlap Map Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-overlap-map",
    "intent": {"layer":"治理","use":["資源衝突"],"load":"高"}
  },
  {
    "id": "agent-plan",
    "name": "Agent Plan Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-plan",
    "intent": {"layer":"執行","use":["任務拆解"],"load":"中"}
  },
  {
    "id": "agent-queue",
    "name": "Agent Queue Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-queue",
    "intent": {"layer":"執行","use":["任務管理"],"load":"中"}
  },
  {
    "id": "agent-router",
    "name": "Agent Router Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-router",
    "intent": {"layer":"治理","use":["請求分派"],"load":"低"}
  },
  {
    "id": "agent-sequence",
    "name": "Agent Sequence Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-sequence",
    "intent": {"layer":"執行","use":["時序互動"],"load":"高"}
  },
  {
    "id": "agent-tree",
    "name": "Agent Tree Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-tree",
    "intent": {"layer":"執行","use":["階層檢視"],"load":"中"}
  },
  {
    "id": "agent-workbench",
    "name": "Agent Workbench Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-workbench",
    "intent": {"layer":"執行","use":["整合工作"],"load":"高"}
  },
  {
    "id": "delegate-board",
    "name": "Delegate Board Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/delegate-board",
    "intent": {"layer":"治理","use":["工單追蹤"],"load":"低"}
  },
  {
    "id": "fallback-chain",
    "name": "Fallback Chain Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/fallback-chain",
    "intent": {"layer":"執行","use":["備援切換"],"load":"低"}
  },
  {
    "id": "fan-out-grid",
    "name": "Fan-out Grid Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/fan-out-grid",
    "intent": {"layer":"執行","use":["平行處理"],"load":"中"}
  },
  {
    "id": "flow-builder",
    "name": "Flow Builder Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/flow-builder",
    "intent": {"layer":"執行","use":["流程建構"],"load":"中"}
  },
  {
    "id": "handoff-swimlanes",
    "name": "Handoff Swimlanes Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/handoff-swimlanes",
    "intent": {"layer":"治理","use":["交接點標示"],"load":"低"}
  },
  {
    "id": "parallel-attempts",
    "name": "Parallel Attempts Pro",
    "cat": 5,
    "pro": true,
    "url": "https://www.affectui.com/components/parallel-attempts",
    "intent": {"layer":"執行","use":["平行嘗試"],"load":"中"}
  },
  {
    "id": "agent-checkpoints",
    "name": "Agent Checkpoints Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-checkpoints",
    "intent": {"layer":"治理","use":["歷史快照"],"load":"低"}
  },
  {
    "id": "agent-cursors",
    "name": "Agent Cursors Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-cursors",
    "intent": {"layer":"執行","use":["即時游標"],"load":"低"}
  },
  {
    "id": "agent-findings",
    "name": "Agent Findings Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-findings",
    "intent": {"layer":"治理","use":["洞察卡"],"load":"中"}
  },
  {
    "id": "agent-inbox",
    "name": "Agent Inbox Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-inbox",
    "intent": {"layer":"治理","use":["待辦事項"],"load":"中"}
  },
  {
    "id": "agent-ledger",
    "name": "Agent Ledger Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-ledger",
    "intent": {"layer":"治理","use":["稽核日誌"],"load":"中"}
  },
  {
    "id": "agent-monitor",
    "name": "Agent Monitor Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-monitor",
    "intent": {"layer":"治理","use":["即時監控"],"load":"中"}
  },
  {
    "id": "agent-recap",
    "name": "Agent Recap Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-recap",
    "intent": {"layer":"執行","use":["任務總結"],"load":"低"}
  },
  {
    "id": "agent-steering",
    "name": "Agent Steering Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-steering",
    "intent": {"layer":"指令","use":["修正方向"],"load":"低"}
  },
  {
    "id": "agent-timing",
    "name": "Agent Timing Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-timing",
    "intent": {"layer":"執行","use":["時間佔比"],"load":"中"}
  },
  {
    "id": "agent-trail",
    "name": "Agent Trail Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/agent-trail",
    "intent": {"layer":"執行","use":["執行軌跡"],"load":"中"}
  },
  {
    "id": "approval-card",
    "name": "Approval Card Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/approval-card",
    "intent": {"layer":"治理","use":["風險評估","核准/駁回"],"load":"中"}
  },
  {
    "id": "approval-gates",
    "name": "Approval Gates Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/approval-gates",
    "intent": {"layer":"治理","use":["審批關卡"],"load":"高"}
  },
  {
    "id": "autonomy-dial",
    "name": "Autonomy Dial Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/autonomy-dial",
    "intent": {"layer":"治理","use":["權限調整"],"load":"低"}
  },
  {
    "id": "away-summary",
    "name": "Away Summary Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/away-summary",
    "intent": {"layer":"執行","use":["摘要"],"load":"低"}
  },
  {
    "id": "commit-trail",
    "name": "Commit Trail Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/commit-trail",
    "intent": {"layer":"執行","use":["程式碼提交"],"load":"中"}
  },
  {
    "id": "conflict-radar",
    "name": "Conflict Radar Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/conflict-radar",
    "intent": {"layer":"治理","use":["衝突預警"],"load":"中"}
  },
  {
    "id": "diff-timeline",
    "name": "Diff Timeline Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/diff-timeline",
    "intent": {"layer":"執行","use":["變更檢視"],"load":"中"}
  },
  {
    "id": "inline-diff",
    "name": "Inline Diff Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/inline-diff",
    "intent": {"layer":"執行","use":["差異對照"],"load":"低"}
  },
  {
    "id": "judge-bracket",
    "name": "Judge Bracket Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/judge-bracket",
    "intent": {"layer":"治理","use":["評審選拔"],"load":"高"}
  },
  {
    "id": "permission-request",
    "name": "Permission Request Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/permission-request",
    "intent": {"layer":"治理","use":["權限","授權"],"load":"低"}
  },
  {
    "id": "review-center",
    "name": "Review Center Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/review-center",
    "intent": {"layer":"治理","use":["審核","報告"],"load":"中"}
  },
  {
    "id": "root-cause-tree",
    "name": "Root Cause Tree Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/root-cause-tree",
    "intent": {"layer":"治理","use":["根因","分析"],"load":"高"}
  },
  {
    "id": "run-controls",
    "name": "Run Controls Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/run-controls",
    "intent": {"layer":"執行","use":["啟動","控制"],"load":"低"}
  },
  {
    "id": "running-now",
    "name": "Running Now Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/running-now",
    "intent": {"layer":"執行","use":["任務","進度"],"load":"低"}
  },
  {
    "id": "scheduled-runs",
    "name": "Scheduled Runs Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/scheduled-runs",
    "intent": {"layer":"執行","use":["排程","管理"],"load":"中"}
  },
  {
    "id": "trace-waterfall",
    "name": "Trace Waterfall Pro",
    "cat": 6,
    "pro": true,
    "url": "https://www.affectui.com/components/trace-waterfall",
    "intent": {"layer":"執行","use":["追蹤","延遲"],"load":"高"}
  },
  {
    "id": "billing-schedule",
    "name": "Billing Schedule Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/billing-schedule",
    "intent": {"layer":"治理","use":["計費","排程"],"load":"中"}
  },
  {
    "id": "breakdown-chart",
    "name": "Breakdown Chart Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/breakdown-chart",
    "intent": {"layer":"治理","use":["成本","拆解"],"load":"中"}
  },
  {
    "id": "compact-breakdown",
    "name": "Compact Breakdown Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/compact-breakdown",
    "intent": {"layer":"治理","use":["比例","拆解"],"load":"低"}
  },
  {
    "id": "data-table",
    "name": "Data Table Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/data-table",
    "intent": {"layer":"執行","use":["資料","表"],"load":"中"}
  },
  {
    "id": "kpi-chart",
    "name": "KPI Chart Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/kpi-chart",
    "intent": {"layer":"執行","use":["指標","圖表"],"load":"低"}
  },
  {
    "id": "metering-chart",
    "name": "Metering Chart Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/metering-chart",
    "intent": {"layer":"執行","use":["用量追蹤"],"load":"中"}
  },
  {
    "id": "model-usage",
    "name": "Model Usage Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/model-usage",
    "intent": {"layer":"執行","use":["模型比較"],"load":"中"}
  },
  {
    "id": "project-card",
    "name": "Project Card Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/project-card",
    "intent": {"layer":"執行","use":["專案狀態"],"load":"低"}
  },
  {
    "id": "stat-card",
    "name": "Stat Card Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/stat-card",
    "intent": {"layer":"執行","use":["數據對比"],"load":"低"}
  },
  {
    "id": "trend-chart",
    "name": "Trend Chart Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/trend-chart",
    "intent": {"layer":"執行","use":["趨勢分析"],"load":"中"}
  },
  {
    "id": "usage-meter",
    "name": "Usage Meter Pro",
    "cat": 7,
    "pro": true,
    "url": "https://www.affectui.com/components/usage-meter",
    "intent": {"layer":"執行","use":["資源監控"],"load":"低"}
  }
];

  var ZH_MAP = {
    'avatar': ['Avatar', '使用者或 Agent 頭像元件，支援圖片載入失敗時的文字縮寫與線上狀態點。'],
    'badge': ['Badge', '精簡狀態徽章，用於標示分類、數量、等級或 Pro/Beta 標籤。'],
    'breadcrumb': ['Breadcrumb', '麵包屑導覽列，清楚呈現目前頁面在階層架構中的路徑位置。'],
    'button': ['Button', '基礎操作按鈕，涵蓋主要、次要、幽靈、危險等變體與載入狀態。'],
    'card': ['Card', '通用內容容器卡片，提供標題、內文與頁尾操作區的標準版面結構。'],
    'command-menu': ['Command Menu', '鍵盤優先的全域指令面板（Cmd+K），支援模糊搜尋與快速執行動作。'],
    'context-menu': ['Context Menu', '滑鼠右鍵觸發的上下文選單，提供針對當前目標的快捷操作。'],
    'dialog': ['Dialog', '模態對話框，用於聚焦呈現重要資訊、表單或確認操作。'],
    'dropdown-menu': ['Dropdown Menu', '點擊觸發的浮動下拉選單，支援巢狀子選單、分隔線與快捷鍵標示。'],
    'filter-menu': ['Filter Menu', '專為資料列表設計的多條件篩選選單，支援勾選、搜尋與重置。'],
    'hover-card': ['Hover Card', '滑鼠懸停時延遲彈出的預覽資訊卡片，避免打斷當前閱讀流程。'],
    'icon-button': ['Icon Button', '純圖示按鈕，搭配無障礙標籤與 Tooltip，適用於工具列等緊湊空間。'],
    'kbd': ['Kbd', '以鍵帽樣式視覺化呈現鍵盤快捷鍵組合（如 Ctrl+S）。'],
    'pagination': ['Pagination', '分頁導覽控制項，支援頁碼跳轉、上下頁與每頁筆數切換。'],
    'popover': ['Popover', '依附於觸發元素的輕量浮動氣泡容器，可放置表單或補充資訊。'],
    'profile-menu': ['Profile Menu', '整合個人帳號資訊、團隊切換、設定與登出選項的使用者選單。'],
    'resizable': ['Resizable', '可拖曳分隔線調整雙欄或多欄面板寬高比例的彈性版面容器。'],
    'scroll-area': ['Scroll Area', '跨瀏覽器樣式一致的自訂捲動區域容器，保持版面整潔。'],
    'separator': ['Separator', '水平或垂直視覺分隔線，用於區隔不同內容區塊或選單群組。'],
    'toggle-group': ['Toggle Group', '一組相互關聯的切換按鈕群組，支援單選或多選模式。'],
    'tooltip': ['Tooltip', '滑鼠懸停或聚焦時顯示的簡短文字提示氣泡。'],
    'tree-view': ['Tree View', '可展開收合的階層樹狀列表，適合呈現檔案目錄或分類架構。'],
    'checkbox': ['Checkbox', '標準多選核取方塊，支援勾選、未勾選與部分選取（Indeterminate）狀態。'],
    'color-picker': ['Color Picker', '顏色選擇器，支援色盤選色、Hex/RGB 輸入與預設色票。'],
    'combobox': ['Combobox', '結合文字輸入搜尋與下拉選單的可篩選複合選擇器。'],
    'date-picker': ['Date Picker', '單一日期選擇器，搭配月曆彈窗與快捷日期格式輸入。'],
    'date-range-picker': ['Date Range Picker', '支援起訖日期區間選取的雙月曆元件，常用於報表篩選。'],
    'dropzone': ['Dropzone', '拖曳上傳區域，支援多檔拖放、檔案格式驗證與上傳進度顯示。'],
    'form-field': ['Form Field', '整合標籤、輸入控制項、輔助說明與錯誤驗證訊息的表單欄位包裝器。'],
    'integration-picker': ['Integration Picker', '專為挑選第三方服務串接（如 GitHub、Slack、Notion）設計的圖示選擇器。'],
    'number-input': ['Number Input', '數值輸入框，附帶加減微調按鈕、步進值與上下限驗證。'],
    'otp-input': ['OTP Input', '分段式一次性驗證碼（OTP）輸入框，支援自動跳格與貼上填充。'],
    'rating': ['Rating', '星級或分數評等元件，支援半星、唯讀展示與互動評分。'],
    'segmented-control': ['Segmented Control', '分段切換控制項，適合在 2 至 5 個互斥檢視模式間快速切換。'],
    'select': ['Select', '標準下拉式單選選單，支援鍵盤導航與自訂選項渲染。'],
    'switch': ['Switch', '雙態開關切換鈕，用於即時啟用或停用特定功能設定。'],
    'tag-input': ['Tag Input', '可在輸入框內直接新增、刪除與自動補全多個標籤（Tag）的元件。'],
    'text-area': ['Text Area', '多行純文字輸入框，支援自動高度調整與字數上限提示。'],
    'text-field': ['Text Field', '單行文字輸入框，支援前後綴圖示、清除按鈕與驗證狀態。'],
    'time-picker': ['Time Picker', '時間選擇器，支援小時、分鐘、秒數或 12/24 小時制選取。'],
    'skeleton': ['Skeleton', '資料載入完成前的灰色骨架屏佔位動畫，降低等待焦慮感。'],
    'smart-recommendation': ['Smart Recommendation', '根據目前上下文主動推播下一步建議行動的智慧推薦橫幅。'],
    'agent-crew': ['主導與子 Agent 協作樹 (Agent Crew Pro)', '1:1 對齊 affectUI Agent Crew：root CrewAgent 樹狀卡片、6 態狀態機 (active/idle/paused/waiting/done/failed)、光束交接連線、上下文水位、工具徽章與右側 Steering 抽屜'],
    'agent-fleet': ['Agent 機隊總覽', '監控多組平行運作的 Agent 實例狀態、負載與吞吐量'],
    'agent-graph': ['Agent 有向拓撲圖', '節點與邊呈現 Agent 之間的任務依賴、資料流與呼叫關係'],
    'agent-handoff': ['Agent 交接卡片', '顯示任務從上游 Agent 轉交給下游 Agent 的上下文摘要與交接狀態'],
    'agent-lanes': ['Agent 平行泳道', '以時間軸泳道並排呈現多 Agent 同步執行進度'],
    'agent-overlap-map': ['Agent 重疊衝突圖', '偵測多 Agent 同時編輯相同檔案或資源的潛在重疊區域'],
    'agent-plan': ['Agent 執行計畫板', '結構化展示任務拆解步驟、相依性與完成狀態'],
    'agent-queue': ['Agent 任務佇列', '管理待執行、排隊中與優先序調整的 Agent 工作項目'],
    'agent-router': ['Agent 意圖路由器', '依輸入類型與負載將請求動態分派至最適專業 Agent'],
    'agent-sequence': ['Agent 時序互動圖', '以 Sequence Diagram 呈現 Agent 與工具間的訊息往返時序'],
    'agent-tree': ['Agent 層級樹狀圖', '展開檢視父子 Agent 衍生階層與遞迴執行深度'],
    'agent-workbench': ['Agent 整合工作台', '結合對話、計畫、工具輸出與檔案預覽的單一作業視窗'],
    'delegate-board': ['委派任務看板', '追蹤已委派給各子 Agent 的工單狀態與驗收進度'],
    'fallback-chain': ['容錯降級鏈', '定義主模型／主 Agent 失敗時的自動備援切換順序'],
    'fan-out-grid': ['扇出平行網格', '將批次任務扇出給 N 個 Worker 平行處理並彙整結果'],
    'flow-builder': ['視覺化流程建構器', '拖拉節點與連線編排自動化 Agent 工作流'],
    'handoff-swimlanes': ['交接泳道圖', '清楚標示跨角色交接點、等待時間與責任轉移'],
    'parallel-attempts': ['平行嘗試比較器', '同時啟動多個解法分支並對比輸出品質與耗時'],
    'agent-checkpoints': ['執行檢查點時間軸', '支援回溯、比較與還原至任意歷史安全狀態快照'],
    'agent-cursors': ['多 Agent 即時游標', '在畫布或文件上顯示各 Agent 正在讀寫的位置游標'],
    'agent-findings': ['Agent 發現與洞察卡', '彙整調查型 Agent 回報的異常點、證據與嚴重度'],
    'agent-inbox': ['Agent 收件匣', '集中處理需要人類介入確認、回覆或授權的待辦事項'],
    'agent-ledger': ['Agent 不可變帳本', '記錄每次工具呼叫、狀態變更與資源消耗的稽核日誌'],
    'agent-monitor': ['即時執行監控儀表', '追蹤延遲、成功率、Token 速率與活躍連線數'],
    'agent-recap': ['任務復盤摘要', '執行結束後自動產出耗時、產出物與關鍵決策總結'],
    'agent-steering': ['即時引導控制列', '在 Agent 運行中途注入新指令、暫停或修正方向'],
    'agent-timing': ['階段耗時拆解', '量化規劃、推理、工具等待與生成各階段的時間佔比'],
    'agent-trail': ['完整執行軌跡', '依序還原 Agent 每一步思考、動作與觀察紀錄'],
    'approval-card': ['人工審批卡片', '高風險操作前彈出結構化風險評估與核准/駁回按鈕'],
    'approval-gates': ['多階審批閘門', '設定自動化管線中的強制人工簽核關卡'],
    'autonomy-dial': ['自主權限旋鈕', '動態調整 Agent 在「詢問確認」到「全自動」間的權限等級'],
    'away-summary': ['離線期間摘要', '使用者回來時快速總結背景 Agent 完成的工作與待處理項'],
    'commit-trail': ['程式碼提交軌跡', '串聯 Agent 產生的 Git Commit 與對應任務脈絡'],
    'conflict-radar': ['衝突偵測雷達', '提前預警多 Agent 修改衝突或規則違規風險'],
    'diff-timeline': ['差異變更時間軸', '沿時間軸逐步檢視程式碼或文件的每次增量修改'],
    'inline-diff': ['行內差異對照', '在原始內容中直接高亮新增與刪除片段'],
    'judge-bracket': ['評審對戰晉級表', '多模型或雙代理輸出進行兩兩評審並選出最佳解'],
    'permission-request': ['權限請求彈窗', '明確列出欲存取的路徑、指令或 API 範圍請求授權'],
    'review-center': ['審查中心', '統一檢閱所有待核准的變更、測試結果與審計報告'],
    'root-cause-tree': ['根因分析樹', '從錯誤現象向下展開失敗鏈與潛在根因節點'],
    'run-controls': ['執行控制列', '提供啟動、暫停、單步執行、重試與中止控制'],
    'running-now': ['運行中任務清單', '即時顯示目前正在執行中的 Agent 與進度條'],
    'scheduled-runs': ['排程執行管理', '管理 Cron 週期任務、下次觸發時間與歷史結果'],
    'trace-waterfall': ['分散式追蹤瀑布流', '以 Span 瀑布圖精確定位跨 Agent 與工具的延遲瓶頸'],
    'ai-answer': ['AI 結構化回答', '支援 Markdown、程式碼區塊與展開細節的回應容器'],
    'chat-composer': ['多功能對話輸入框', '整合附件上傳、模型切換、斜線指令與快捷鍵'],
    'cited-answer': ['附引證來源回答', '在回答句尾標註可點擊驗證的原文出處與信心度'],
    'collaboration-stream': ['人機協作訊息流', '混排人類成員與多個 AI Agent 的即時討論串'],
    'comment-thread': ['行內評論討論串', '針對特定段落或 Diff 展開多輪回覆與解決標記'],
    'comments-panel': ['側邊評論面板', '集中瀏覽與篩選整份文件或專案的未解決評論'],
    'context-map': ['上下文關聯地圖', '視覺化目前注入提示詞中的檔案、規則與記憶片段'],
    'context-window': ['上下文視窗水位計', '分區顯示系統提示、對話歷史與工具輸出佔用的 Token 比例'],
    'memory-graph': ['語義記憶圖譜', '探索長期記憶節點之間的因果與概念連結'],
    'memory-panel': ['記憶管理面板', '檢視、編輯或遺忘 Agent 儲存的事實與偏好記憶'],
    'message-actions': ['訊息操作工具列', '提供複製、重新生成、回饋讚/踩與分支對話按鈕'],
    'reasoning-summary': ['推理過程摘要', '可摺疊呈現模型的思考鏈摘要與關鍵判斷依據'],
    'response-stream': ['串流打字機回應', '低延遲即時渲染串流輸出的文字、表格與元件'],
    'thinking-loader': ['思考中動態載入器', '傳達 Agent 正在檢索、推理或等待工具回應的狀態'],
    'thinking-state': ['分階思考狀態指示', '依序顯示讀取、分析、驗證等細粒度思考階段'],
    'cost-waterfall': ['Token 成本瀑布圖', '拆解各模型、快取命中與工具呼叫的費用貢獻'],
    'decision-card': ['決策建議卡片', '呈現問題、候選方案優劣比較與推薦選擇'],
    'decision-tree': ['決策分支樹', '視覺化條件判斷路徑與各分支的預期結果'],
    'model-picker': ['模型挑選器', '依能力、延遲、價格與上下文長度篩選切換模型'],
    'model-router': ['智慧模型路由器', '設定依任務複雜度自動分流至輕量或旗艦模型的規則'],
    'plan-vs-actual': ['計畫與實際對照', '對比預估步驟/成本/時間與實際執行結果的落差'],
    'rate-limit-planner': ['速率限制規劃器', '監控 RPM/TPM 配額並規劃請求排程避免觸發限流'],
    'repo-map': ['程式碼庫結構地圖', '濃縮呈現專案目錄、核心符號與模組依賴關係'],
    'tool-access-map': ['工具存取權限矩陣', '定義各 Agent 角色可呼叫的 MCP 工具與讀寫範圍'],
    'tool-call-card': ['工具呼叫詳情卡', '展開檢視工具輸入參數、回傳 JSON 與執行耗時'],
    'writing-assistant': ['AI 寫作輔助面板', '提供潤飾、摘要、語氣調整與行內改寫建議'],
    'billing-schedule': ['計費與帳單排程', '顯示計費週期、預估帳單與用量警報門檻'],
    'breakdown-chart': ['結構拆解圖', '以堆疊或樹狀比例視覺化成本、時間或類別佔比'],
    'compact-breakdown': ['精簡比例拆解條', '在單行空間內呈現多類別佔比與懸停明細'],
    'data-table': ['高密度資料表', '支援排序、篩選、固定欄位與批次操作的表格元件'],
    'kpi-chart': ['KPI 關鍵指標圖', '結合大字數值、漲跌幅徽章與迷你趨勢線'],
    'metering-chart': ['用量計量圖表', '即時追蹤 API 呼叫次數與配額消耗曲線'],
    'model-usage': ['模型用量分佈', '對比各模型在總請求數與 Token 消耗中的佔比'],
    'project-card': ['專案摘要卡片', '呈現專案狀態、活躍 Agent 數與近期指標'],
    'stat-card': ['統計數據卡', '簡潔展示單一核心指標與前期對比變化'],
    'trend-chart': ['時間序列趨勢圖', '平滑折線與區域圖呈現長短期指標變化'],
    'usage-meter': ['配額用量進度條', '以雙色與警戒閾值顯示目前資源使用飽和度'],
    'change-summary': ['變更摘要面板', '執行後一覽新增、修改與刪除的檔案清單與影響範圍'],
    'decision-inbox': ['待決策收件匣', '彙整需要使用者拍板的多個方案選項與截止時間'],
    'email-draft': ['郵件草稿預覽卡', '讓使用者在發送前直接編輯收件人、主旨與內文'],
    'empty-state': ['空狀態引導頁', '無資料或首次使用時提供清楚說明與下一步行動按鈕'],
    'experiment-card': ['實驗對照卡片', '追蹤 A/B 測試或提示詞實驗的參數與指標勝出率'],
    'integration-settings': ['外部整合設定面板', '管理 API 金鑰、Webhook 與第三方服務連線狀態'],
    'notification-stack': ['分級通知堆疊', '依嚴重度排序並可展開或一鍵已讀的系統通知列'],
    'progress-tracker': ['多步驟進度追蹤器', '顯示長流程目前所在階段、已完成與剩餘步驟'],
    'prompt-library': ['提示詞範本庫', '搜尋、預覽並一鍵套用標準化系統提示詞'],
    'reaction-bar': ['快速回饋列', '收集使用者對輸出品質的評價與標籤反饋'],
    'setup-guide': ['新手引導清單', '引導完成初始環境設定與權限授權的互動步驟卡'],
    'spinner': ['輕量載入旋轉器', '行內或按鈕內的極簡讀取狀態動畫'],
    'stepper-form': ['分步精靈表單', '將複雜設定拆分為多步驟驗證表單'],
    'tips-panel': ['情境提示面板', '依當前畫面提供快捷鍵與最佳實務建議'],
    'toaster': ['非阻塞式吐司通知', '畫面角落短暫彈出操作成功或錯誤提示']
  };

  AGENT_ITEMS.forEach(function(it, i){
    it.idx = i + 1;
    var z = ZH_MAP[it.id];
    it.zh = z ? z[0] : it.name.replace(/ Pro$/,'');
    it.desc = z ? z[1] : (AGENT_CATS[it.cat].shortTitle + '元件 · ' + it.name + '（來源：affectUI）');
  });

  function rr(ctx, x, y, w, h, r){
    ctx.beginPath();
    ctx.moveTo(x+r, y);
    ctx.arcTo(x+w, y, x+w, y+h, r);
    ctx.arcTo(x+w, y+h, x, y+h, r);
    ctx.arcTo(x, y+h, x, y, r);
    ctx.arcTo(x, y, x+w, y, r);
    ctx.closePath();
  }

  function renderAgentPreview(ctx, w, h, item, t){
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#070d1a';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(30,41,59,0.35)';
    ctx.lineWidth = 1;
    var step = Math.max(16, Math.round(w / 18));
    for(var gx = step; gx < w; gx += step){ ctx.beginPath(); ctx.moveTo(gx,0); ctx.lineTo(gx,h); ctx.stroke(); }
    for(var gy = step; gy < h; gy += step){ ctx.beginPath(); ctx.moveTo(0,gy); ctx.lineTo(w,gy); ctx.stroke(); }

    var p = (t || 0) % 1;
    var pad = Math.round(w * 0.06);
    var cw = w - pad * 2, ch = h - pad * 2;
    var cat = item.cat;

    if(item.id === 'agent-crew'){
      // 1:1 對齊 https://www.affectui.com/components/agent-crew
      var big = w >= 480;
      var statusColors = { active:'#10b981', idle:'#64748b', paused:'#94a3b8', waiting:'#eab308', done:'#38bdf8', failed:'#ef4444' };
      var activeIdx = Math.floor(p * 3) % 3;
      var mainW = big ? cw * 0.68 : cw;

      // 頂部 Project Switcher 列
      if(big){
        rr(ctx, pad, pad, cw, 26, 5);
        ctx.fillStyle = '#0b1426'; ctx.fill(); ctx.strokeStyle = '#1e293b'; ctx.stroke();
        ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px system-ui,sans-serif';
        ctx.fillText('Crew: A23-Orchestrator ▾', pad + 10, pad + 17);
        ctx.fillStyle = '#64748b'; ctx.font = '10px system-ui,sans-serif';
        ctx.fillText('root: CrewAgent  |  status: active · waiting · done', pad + 170, pad + 17);
      }

      var topOff = big ? pad + 34 : pad;
      var treeH = big ? ch - 34 : ch;
      var rx = pad + mainW * 0.5, ry = topOff + treeH * 0.16;
      var rw = mainW * 0.44, rh = treeH * 0.25;

      var children = [
        { name:'Researcher', st:'active', act:'Grep codebase...', ctx:0.62, tools:'grep · read', hand:'← spec.md' },
        { name:'Coder', st: activeIdx===1 ? 'active' : 'waiting', act:'Patching AST...', ctx:0.78, tools:'edit · bash', hand:'← plan.json' },
        { name:'Reviewer', st: activeIdx===2 ? 'active' : 'done', act:'Audit passed', ctx:0.34, tools:'pytest · lint', hand:'← diff.patch' }
      ];

      // 連線與光束交接 (Animated Handoff Beam)
      children.forEach(function(chNode, ci){
        var cx = pad + mainW * (0.17 + ci * 0.33);
        var cy = topOff + treeH * 0.58;
        var sw = mainW * 0.29, sh = treeH * 0.30;
        var x0 = rx, y0 = ry + rh * 0.5, x1 = cx, y1 = cy - sh * 0.5;
        var midY = (y0 + y1) * 0.5;

        ctx.strokeStyle = chNode.st === 'active' ? 'rgba(16,185,129,0.55)' : 'rgba(51,65,85,0.8)';
        ctx.lineWidth = chNode.st === 'active' ? 1.8 : 1.2;
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.lineTo(x0, midY); ctx.lineTo(x1, midY); ctx.lineTo(x1, y1);
        ctx.stroke();

        // 光束沿著正交折線移動
        var segT = (p * 1.5 + ci * 0.33) % 1;
        var bx, by;
        if(segT < 0.33){ bx = x0; by = y0 + (midY - y0) * (segT / 0.33); }
        else if(segT < 0.66){ bx = x0 + (x1 - x0) * ((segT - 0.33) / 0.33); by = midY; }
        else { bx = x1; by = midY + (y1 - midY) * ((segT - 0.66) / 0.34); }
        ctx.fillStyle = segT > 0.85 ? '#38bdf8' : '#10b981';
        ctx.beginPath(); ctx.arc(bx, by, big ? 3.5 : 2.2, 0, Math.PI*2); ctx.fill();

        // 子 Agent 卡片
        rr(ctx, cx - sw/2, cy - sh/2, sw, sh, 5);
        ctx.fillStyle = '#0f172a'; ctx.fill();
        ctx.strokeStyle = segT > 0.85 ? '#38bdf8' : statusColors[chNode.st];
        ctx.lineWidth = segT > 0.85 ? 1.8 : 1.1; ctx.stroke();

        // 閃爍狀態像素點
        ctx.fillStyle = statusColors[chNode.st];
        if(chNode.st !== 'active' || Math.floor(p * 12) % 2 === 0){
          ctx.fillRect(cx - sw/2 + 6, cy - sh/2 + 6, big ? 6 : 4, big ? 6 : 4);
        }
        if(big){
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px system-ui,sans-serif';
          ctx.fillText(chNode.name, cx - sw/2 + 16, cy - sh/2 + 13);
          ctx.fillStyle = '#94a3b8'; ctx.font = '10px system-ui,sans-serif';
          ctx.fillText(chNode.act, cx - sw/2 + 8, cy - sh/2 + 30);
          ctx.fillStyle = '#38bdf8'; ctx.font = '9px monospace';
          ctx.fillText(chNode.tools + '  ' + chNode.hand, cx - sw/2 + 8, cy - sh/2 + 45);
        }
        // Context 水位條
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(cx - sw/2 + 6, cy + sh/2 - 9, sw - 12, 4);
        ctx.fillStyle = chNode.ctx > 0.7 ? '#eab308' : '#10b981';
        ctx.fillRect(cx - sw/2 + 6, cy + sh/2 - 9, (sw - 12) * chNode.ctx, 4);
      });

      // 嵌套孫 Agent (hanging under Coder)
      if(big){
        var gx = pad + mainW * 0.5, gy = topOff + treeH * 0.87;
        var gw = mainW * 0.24, gh = treeH * 0.14;
        ctx.strokeStyle = 'rgba(100,116,139,0.6)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(gx, topOff + treeH * 0.73); ctx.lineTo(gx, gy - gh/2); ctx.stroke();
        rr(ctx, gx - gw/2, gy - gh/2, gw, gh, 4);
        ctx.fillStyle = '#0b1426'; ctx.fill(); ctx.strokeStyle = '#334155'; ctx.stroke();
        ctx.fillStyle = '#cbd5e1'; ctx.font = '10px system-ui,sans-serif';
        ctx.fillText('↳ Test-Runner (idle)', gx - gw/2 + 8, gy + 3);
      }

      // Root Lead Agent 卡片
      rr(ctx, rx - rw/2, ry - rh/2, rw, rh, 6);
      ctx.fillStyle = '#0f1d36'; ctx.fill();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#10b981';
      if(Math.floor(p * 10) % 2 === 0) ctx.fillRect(rx - rw/2 + 8, ry - rh/2 + 8, big ? 7 : 4, big ? 7 : 4);
      if(big){
        ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px system-ui,sans-serif';
        ctx.fillText('Lead Coordinator (root)', rx - rw/2 + 20, ry - rh/2 + 16);
        ctx.fillStyle = '#94a3b8'; ctx.font = '10px system-ui,sans-serif';
        ctx.fillText('Orchestrating 3 sub-agents · 48% ctx', rx - rw/2 + 10, ry - rh/2 + 34);
        ctx.fillStyle = '#38bdf8'; ctx.font = '9px monospace';
        ctx.fillText('tools: swarm · read · edit', rx - rw/2 + 10, ry - rh/2 + 50);
      }
      ctx.fillStyle = '#1e293b'; ctx.fillRect(rx - rw/2 + 8, ry + rh/2 - 9, rw - 16, 4);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(rx - rw/2 + 8, ry + rh/2 - 9, (rw - 16) * 0.48, 4);

      // 右側 Interactive Steering Drawer (大畫布顯示)
      if(big){
        var dx = pad + mainW + 12, dw = cw - mainW - 12;
        rr(ctx, dx, topOff, dw, treeH, 6);
        ctx.fillStyle = '#0b1426'; ctx.fill(); ctx.strokeStyle = '#1e293b'; ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 11px system-ui,sans-serif';
        ctx.fillText('Steering Drawer', dx + 12, topOff + 20);
        ctx.fillStyle = '#e2e8f0'; ctx.font = '11px system-ui,sans-serif';
        ctx.fillText('Node: ' + children[activeIdx].name, dx + 12, topOff + 42);
        ctx.fillStyle = '#94a3b8'; ctx.font = '10px system-ui,sans-serif';
        ctx.fillText('Status: ' + children[activeIdx].st, dx + 12, topOff + 60);
        ctx.fillText('Tools: ' + children[activeIdx].tools, dx + 12, topOff + 78);
        ctx.fillText('Payload: ' + children[activeIdx].hand, dx + 12, topOff + 96);
        ['Steer Agent', 'Pause', 'Override'].forEach(function(lbl, bi){
          var by = topOff + 118 + bi * 30;
          rr(ctx, dx + 12, by, dw - 24, 22, 4);
          ctx.fillStyle = bi === 0 ? 'rgba(56,189,248,0.18)' : '#0f172a'; ctx.fill();
          ctx.strokeStyle = bi === 0 ? '#38bdf8' : '#334155'; ctx.stroke();
          ctx.fillStyle = bi === 0 ? '#38bdf8' : '#cbd5e1'; ctx.font = '10px system-ui,sans-serif';
          ctx.fillText(lbl, dx + 20, by + 15);
        });
      }
      return;
    }

    if(cat === 0){
      var lx = w * 0.5, ly = pad + ch * 0.16;
      var bw = cw * 0.34, bh = ch * 0.22;
      var subs = [0.2, 0.5, 0.8];
      subs.forEach(function(sx, si){
        var cx = pad + cw * sx, cy = pad + ch * 0.68;
        ctx.strokeStyle = 'rgba(56,189,248,0.45)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(lx, ly + bh * 0.5);
        ctx.bezierCurveTo(lx, (ly+cy)*0.5, cx, (ly+cy)*0.5, cx, cy - bh * 0.5);
        ctx.stroke();
        var pt = (p + si * 0.33) % 1;
        var px = lx + (cx - lx) * pt;
        var py = (ly + bh*0.5) + ((cy - bh*0.5) - (ly + bh*0.5)) * pt;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(px, py, Math.max(2.2, w*0.008), 0, Math.PI*2); ctx.fill();

        var sw = cw * 0.25, sh = ch * 0.26;
        rr(ctx, cx - sw/2, cy - sh/2, sw, sh, 5);
        ctx.fillStyle = '#0f172a'; ctx.fill();
        ctx.strokeStyle = si === Math.floor(p*3) ? '#10b981' : '#334155';
        ctx.stroke();
        ctx.fillStyle = '#10b981';
        ctx.fillRect(cx - sw*0.36, cy + sh*0.18, sw*0.72 * (0.4 + 0.5*((si+1)/3)), Math.max(2, h*0.02));
      });
      rr(ctx, lx - bw/2, ly - bh/2, bw, bh, 6);
      ctx.fillStyle = '#0f1d36'; ctx.fill();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(lx - bw*0.35, ly - 2, bw*0.7, Math.max(2, h*0.025));
    } else if(cat === 1){
      var rows = 5;
      var rh = (ch * 0.78) / rows;
      for(var r = 0; r < rows; r++){
        var ry = pad + ch*0.12 + r * rh;
        var barX = pad + cw * (0.12 + r * 0.11);
        var barW = cw * (0.28 + ((r*17)%10)*0.03);
        ctx.fillStyle = 'rgba(30,41,59,0.6)';
        rr(ctx, pad, ry, cw, rh*0.7, 3); ctx.fill();
        ctx.fillStyle = r === 2 ? '#eab308' : (r === 4 ? '#10b981' : '#38bdf8');
        rr(ctx, barX, ry + rh*0.16, barW, rh*0.38, 3); ctx.fill();
      }
      var sx = pad + cw * p;
      ctx.strokeStyle = 'rgba(232,121,249,0.75)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(sx, pad); ctx.lineTo(sx, pad+ch); ctx.stroke();
    } else if(cat === 2){
      rr(ctx, pad, pad, cw, ch*0.58, 6);
      ctx.fillStyle = '#0f172a'; ctx.fill();
      ctx.strokeStyle = '#1e293b'; ctx.stroke();
      var lines = 4;
      for(var i=0;i<lines;i++){
        var lw = cw * (i===lines-1 ? (0.3 + 0.5*p) : 0.78);
        ctx.fillStyle = i===0 ? '#38bdf8' : 'rgba(148,163,184,0.45)';
        ctx.fillRect(pad+10, pad+10 + i*(ch*0.11), lw, Math.max(3, h*0.03));
      }
      rr(ctx, pad, pad+ch*0.66, cw, ch*0.28, 6);
      ctx.fillStyle = '#0b1426'; ctx.fill();
      ctx.strokeStyle = '#334155'; ctx.stroke();
      ctx.fillStyle = '#10b981';
      ctx.fillRect(pad+8, pad+ch*0.78, cw*0.55, Math.max(4, h*0.04));
    } else if(cat === 3){
      var cols = 3;
      for(var c=0;c<cols;c++){
        var bx = pad + c * (cw*0.34);
        var bw = cw*0.30;
        rr(ctx, bx, pad+ch*0.1, bw, ch*0.8, 6);
        ctx.fillStyle = '#0f172a'; ctx.fill();
        ctx.strokeStyle = c === Math.floor(p*3) ? '#a78bfa' : '#1e293b';
        ctx.stroke();
        ctx.fillStyle = '#a78bfa';
        ctx.fillRect(bx+8, pad+ch*0.22, bw-16, Math.max(3, h*0.04));
        ctx.fillStyle = 'rgba(148,163,184,0.35)';
        ctx.fillRect(bx+8, pad+ch*0.38, (bw-16)*0.7, Math.max(3, h*0.03));
        ctx.fillRect(bx+8, pad+ch*0.50, (bw-16)*0.85, Math.max(3, h*0.03));
      }
    } else if(cat === 4){
      for(var f=0;f<3;f++){
        var fy = pad + f*(ch*0.33);
        ctx.fillStyle = 'rgba(148,163,184,0.45)';
        ctx.fillRect(pad, fy, cw*0.32, Math.max(3, h*0.03));
        rr(ctx, pad, fy + ch*0.08, cw, ch*0.18, 4);
        ctx.fillStyle = '#0f172a'; ctx.fill();
        ctx.strokeStyle = f===1 ? '#38bdf8' : '#334155'; ctx.stroke();
      }
      var swX = pad + cw*0.78, swY = pad + ch*0.12;
      rr(ctx, swX, swY, cw*0.18, ch*0.12, 99);
      ctx.fillStyle = p > 0.5 ? '#10b981' : '#334155'; ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(swX + (p>0.5 ? cw*0.14 : cw*0.04), swY + ch*0.06, ch*0.045, 0, Math.PI*2); ctx.fill();
    } else if(cat === 5){
      rr(ctx, pad, pad, cw*0.28, ch, 5);
      ctx.fillStyle = '#0f172a'; ctx.fill(); ctx.strokeStyle = '#1e293b'; ctx.stroke();
      rr(ctx, pad+cw*0.32, pad, cw*0.68, ch*0.2, 5);
      ctx.fillStyle = '#0f1d36'; ctx.fill(); ctx.strokeStyle = '#38bdf8'; ctx.stroke();
      rr(ctx, pad+cw*0.32, pad+ch*0.26, cw*0.68, ch*0.74, 5);
      ctx.fillStyle = '#0b1426'; ctx.fill(); ctx.strokeStyle = '#1e293b'; ctx.stroke();
      var ay = pad + ch*0.15 + Math.floor(p*4) * ch*0.18;
      ctx.fillStyle = 'rgba(56,189,248,0.35)';
      ctx.fillRect(pad+4, ay, cw*0.28-8, ch*0.12);
    } else if(cat === 6){
      var bars = 8;
      var bw = cw / (bars * 1.4);
      for(var b=0;b<bars;b++){
        var val = 0.25 + 0.65 * Math.abs(Math.sin((b+1)*0.7 + p*Math.PI*2));
        var bh = ch * 0.72 * val;
        var bx = pad + b * (cw / bars);
        var by = pad + ch * 0.85 - bh;
        ctx.fillStyle = b === bars-1 ? '#38bdf8' : 'rgba(56,189,248,0.45)';
        rr(ctx, bx, by, bw, bh, 2); ctx.fill();
      }
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
      ctx.beginPath();
      for(var b=0;b<bars;b++){
        var lx = pad + b*(cw/bars) + bw*0.5;
        var ly = pad + ch*0.2 + Math.sin(b*0.8 + p*6)*ch*0.15;
        if(b===0) ctx.moveTo(lx,ly); else ctx.lineTo(lx,ly);
      }
      ctx.stroke();
    } else {
      for(var k=0;k<3;k++){
        var ky = pad + k*(ch*0.33);
        var slide = k === 0 ? Math.sin(p*Math.PI)*4 : 0;
        rr(ctx, pad + slide, ky, cw, ch*0.26, 5);
        ctx.fillStyle = '#0f172a'; ctx.fill();
        ctx.strokeStyle = k===0 ? '#10b981' : (k===1 ? '#eab308' : '#334155');
        ctx.stroke();
        ctx.fillStyle = k===0 ? '#10b981' : (k===1 ? '#eab308' : '#38bdf8');
        ctx.beginPath(); ctx.arc(pad + slide + ch*0.12, ky + ch*0.13, Math.max(3, ch*0.045), 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'rgba(226,232,240,0.6)';
        ctx.fillRect(pad + slide + ch*0.24, ky + ch*0.10, cw*0.55, Math.max(3, h*0.03));
      }
    }
  }

  var CAT_REP = [63, 55, 33, 59, 79, 64, 51, 81];
  AGENT_CATS.forEach(function(c, i){ c.repChartId = CAT_REP[i]; });

  var AGENT_DOMAINS = [{"id": "UI", "name": "UI", "zh": "視覺介面元件", "color": "#38bdf8"}, {"id": "UX", "name": "UX", "zh": "使用者體驗", "color": "#34d399"}, {"id": "HAI", "name": "Human-AI Interaction", "zh": "人機協作互動", "color": "#a78bfa"}, {"id": "IxD", "name": "Interaction Design", "zh": "互動行為設計", "color": "#fbbf24"}, {"id": "MMI", "name": "Multimodal Interaction", "zh": "多模態空間互動", "color": "#f472b6"}];
  var AGENT_DOMAIN_MAP = {"avatar": ["UI"], "badge": ["UI"], "breadcrumb": ["UI", "UX"], "button": ["UI", "IxD"], "card": ["UI"], "command-menu": ["IxD", "UX"], "context-menu": ["IxD", "UI"], "dialog": ["UI", "UX", "IxD"], "dropdown-menu": ["UI", "IxD"], "filter-menu": ["UI", "UX", "IxD"], "hover-card": ["UI", "UX", "IxD"], "icon-button": ["UI", "IxD"], "kbd": ["IxD"], "pagination": ["UI", "UX"], "popover": ["UI", "IxD"], "profile-menu": ["UI", "UX"], "resizable": ["IxD", "UI"], "scroll-area": ["UI", "IxD"], "separator": ["UI"], "toggle-group": ["UI", "IxD"], "tooltip": ["UX", "UI"], "tree-view": ["UI", "IxD", "UX"], "checkbox": ["UI", "IxD"], "color-picker": ["UI", "IxD", "MMI"], "combobox": ["UI", "IxD", "UX"], "date-picker": ["UI", "IxD", "UX"], "date-range-picker": ["UI", "IxD", "UX"], "dropzone": ["IxD", "MMI", "UX"], "form-field": ["UI", "UX"], "integration-picker": ["UI", "UX", "HAI"], "number-input": ["UI", "IxD"], "otp-input": ["UI", "UX", "IxD"], "rating": ["UX", "IxD"], "segmented-control": ["UI", "IxD"], "select": ["UI", "IxD"], "switch": ["UI", "IxD"], "tag-input": ["UI", "IxD", "UX"], "text-area": ["UI", "IxD"], "text-field": ["UI", "IxD"], "time-picker": ["UI", "IxD"], "change-summary": ["UX", "HAI"], "decision-inbox": ["UX", "HAI", "IxD"], "email-draft": ["HAI", "UX", "IxD"], "empty-state": ["UX"], "experiment-card": ["UX", "HAI", "UI"], "integration-settings": ["UI", "UX"], "notification-stack": ["UX", "UI"], "progress-tracker": ["UX", "UI"], "prompt-library": ["HAI", "UX", "IxD"], "reaction-bar": ["IxD", "UX"], "setup-guide": ["UX"], "skeleton": ["UX"], "smart-recommendation": ["HAI", "UX"], "spinner": ["UX", "UI"], "stepper-form": ["UX", "IxD", "UI"], "tips-panel": ["UX"], "toaster": ["UX", "UI"], "ai-answer": ["HAI", "UI", "UX"], "chat-composer": ["HAI", "MMI", "IxD", "UX", "UI"], "cited-answer": ["HAI", "UX", "MMI"], "collaboration-stream": ["HAI", "UX", "MMI"], "comment-thread": ["UX", "IxD", "UI"], "comments-panel": ["UX", "UI"], "context-map": ["HAI", "MMI", "UI"], "context-window": ["HAI", "UX", "UI"], "memory-graph": ["HAI", "MMI"], "memory-panel": ["HAI", "UX", "IxD"], "message-actions": ["HAI", "IxD", "UI"], "reasoning-summary": ["HAI", "UX"], "response-stream": ["HAI", "MMI", "UX"], "thinking-loader": ["HAI", "UX"], "thinking-state": ["HAI", "UX"], "cost-waterfall": ["HAI", "UX", "UI"], "decision-card": ["HAI", "UX"], "decision-tree": ["HAI", "IxD", "MMI"], "model-picker": ["HAI", "UX", "UI"], "model-router": ["HAI"], "plan-vs-actual": ["HAI", "UX"], "rate-limit-planner": ["HAI", "UX"], "repo-map": ["HAI", "MMI", "UI"], "tool-access-map": ["HAI", "UI"], "tool-call-card": ["HAI", "UI", "UX"], "writing-assistant": ["HAI", "IxD", "UX"], "agent-crew": ["HAI", "UI"], "agent-fleet": ["HAI", "UI", "IxD"], "agent-graph": ["HAI", "MMI", "IxD"], "agent-handoff": ["HAI", "UX"], "agent-lanes": ["HAI", "MMI", "UI"], "agent-overlap-map": ["HAI", "MMI"], "agent-plan": ["HAI", "UX"], "agent-queue": ["HAI", "IxD", "UI"], "agent-router": ["HAI"], "agent-sequence": ["HAI", "MMI"], "agent-tree": ["HAI", "MMI", "IxD"], "agent-workbench": ["HAI", "MMI", "IxD", "UX", "UI"], "delegate-board": ["HAI", "IxD", "UI"], "fallback-chain": ["HAI"], "fan-out-grid": ["HAI", "UI", "MMI"], "flow-builder": ["HAI", "IxD", "MMI", "UI"], "handoff-swimlanes": ["HAI", "MMI", "UX"], "parallel-attempts": ["HAI", "UX", "IxD"], "agent-checkpoints": ["HAI", "IxD", "UX"], "agent-cursors": ["MMI", "IxD", "HAI"], "agent-findings": ["HAI", "UX", "UI"], "agent-inbox": ["HAI", "UX"], "agent-ledger": ["HAI"], "agent-monitor": ["HAI", "UI", "MMI"], "agent-recap": ["HAI", "UX"], "agent-steering": ["HAI", "IxD", "MMI"], "agent-timing": ["HAI", "UX", "UI"], "agent-trail": ["HAI", "UX"], "approval-card": ["HAI", "UX", "IxD"], "approval-gates": ["HAI", "IxD"], "autonomy-dial": ["HAI", "IxD", "UX"], "away-summary": ["HAI", "UX"], "commit-trail": ["HAI", "UX"], "conflict-radar": ["HAI", "UX", "MMI"], "diff-timeline": ["HAI", "IxD", "MMI"], "inline-diff": ["HAI", "IxD", "UI"], "judge-bracket": ["HAI", "UI", "MMI"], "permission-request": ["HAI", "UX", "IxD"], "review-center": ["HAI", "UX", "IxD", "UI"], "root-cause-tree": ["HAI", "MMI", "UX"], "run-controls": ["HAI", "IxD"], "running-now": ["HAI", "UX", "UI"], "scheduled-runs": ["HAI", "IxD", "UI"], "trace-waterfall": ["HAI", "MMI", "UI"], "billing-schedule": ["UI", "UX"], "breakdown-chart": ["UI", "MMI"], "compact-breakdown": ["UI"], "data-table": ["UI", "IxD", "UX"], "kpi-chart": ["UI", "UX", "MMI"], "metering-chart": ["UI", "MMI", "HAI"], "model-usage": ["HAI", "UI", "MMI"], "project-card": ["UI", "UX"], "stat-card": ["UI"], "trend-chart": ["UI", "MMI"], "usage-meter": ["UI", "UX"]};

  window.A23_AGENT_DATA = {
    CATS: AGENT_CATS,
    CAT_REP: CAT_REP,
    ITEMS: AGENT_ITEMS,
    BY_ID: AGENT_ITEMS.reduce(function(m, it){ m[it.id] = it; return m; }, {}),
    DOMAINS: AGENT_DOMAINS,
    DOMAIN_MAP: AGENT_DOMAIN_MAP,
    render: renderAgentPreview
  };
})();
