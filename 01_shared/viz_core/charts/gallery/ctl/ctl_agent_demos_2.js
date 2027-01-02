// ctl_agent_demos_2.js — Agent Components 舞台展示資料（分片 2/3）
window.A23_AG_CAT1_DEMOS = Object.assign(window.A23_AG_CAT1_DEMOS || {}, {
        "ag:reaction-bar": {
          title: "Reaction Bar 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>輕量表情回饋列</div><div class='ag-sub'>單擊切換投票計數</div></div><div class='ag-row'><span style='padding:3px 9px;border-radius:999px;background:rgba(56,189,248,.16);border:1px solid #38bdf8;color:#7dd3fc;font-size:12px;'>👍 12</span><span style='padding:3px 9px;border-radius:999px;background:#020617;border:1px solid #334155;color:#cbd5e1;font-size:12px;'>🚀 5</span><span style='padding:3px 9px;border-radius:999px;background:#020617;border:1px solid #334155;color:#cbd5e1;font-size:12px;'>💡 3</span></div></div>",
          when: ["對團隊協作訊息、Agent 產出或提案進行低摩擦的快速情緒回饋或投票。", "希望以極小版面呈現群體共識。"],
          notWhen: ["需要精確的 1–5 星級評分：請改用 <code>Rating</code>。", "針對 AI 回答執行複製／重跑／分享等功能動作：請改用 <code>Message Actions</code>。"]
        },
        "ag:setup-guide": {
          title: "Setup Guide Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>新手啟用檢查清單</span><span style='font-size:12px;color:#34d399;'>已完成 2 / 3</span></div><div style='font-size:12px;color:#cbd5e1;line-height:1.7;'>✅ 1. 連結知識庫目錄<br>✅ 2. 設定預設模型 API Key<br>⬜ 3. 執行首次健康檢查</div></div>",
          when: ["新使用者首次進入系統，需要明確的 3–5 步啟用引導檢查清單。", "各步驟可獨立跳轉完成並即時勾選保留進度。"],
          notWhen: ["單次性、必須嚴格依序填寫送出的多頁表單：請改用 <code>Stepper Form</code>。", "背景自動執行的進度條：請改用 <code>Progress Tracker</code>。"]
        },
        "ag:skeleton": {
          title: "Skeleton 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'><div><div class='ag-label'>骨架屏佔位預載 (Shimmer Placeholder)</div><div class='ag-sub'>模擬真實版面輪廓，減少載入跳動</div></div><div style='display:flex;align-items:center;gap:10px;'><div style='width:32px;height:32px;border-radius:999px;background:#1e293b;'></div><div style='flex:1;display:flex;flex-direction:column;gap:5px;'><div style='height:10px;width:60%;border-radius:4px;background:#1e293b;'></div><div style='height:8px;width:90%;border-radius:4px;background:#0f172a;'></div></div></div></div>",
          when: ["頁面或卡片首次載入資料需要 0.5–3 秒，預先佔位穩定排版（CLS = 0）。", "比純轉圈更能降低使用者的主觀等待焦慮。"],
          notWhen: ["按鈕點擊後的短暫送出中狀態：請改用 <code>Spinner</code>。", "AI 逐字推理中的動態文字：請改用 <code>Thinking Loader</code>。"]
        },
        "ag:smart-recommendation": {
          title: "Smart Recommendation 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;align-items:center;'><span class='ag-label'>✨ 下一步建議行動</span><span style='font-size:11px;color:#7dd3fc;'>信心度 92%</span></div><div style='font-size:12px;color:#cbd5e1;'>偵測到 3 個測試失敗，建議立即執行 <code>Root Cause Tree</code> 定位錯誤源。</div><div class='ag-row'><span style='padding:3px 10px;border-radius:5px;background:#2563eb;color:#fff;font-size:12px;'>套用建議</span><span style='padding:3px 10px;border-radius:5px;border:1px solid #334155;color:#94a3b8;font-size:12px;'>忽略</span></div></div>",
          when: ["依據目前系統上下文主動推薦下一步最佳操作，縮短使用者決策路徑。", "提供「一鍵套用」與「忽略」的低侵入式橫幅。"],
          notWhen: ["必須強制使用者選擇才能繼續的阻斷決策：請改用 <code>Decision Inbox</code> 或 <code>Approval Card</code>。", "固定不變的靜態說明文字：請改用 <code>Tips Panel</code>。"]
        },
        "ag:spinner": {
          title: "Spinner 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>精簡載入指示器 (Loading Spinner)</div><div class='ag-sub'>按鈕內嵌或局部小區塊等待回饋</div></div><div class='ag-row'><span style='display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:6px;background:#1e293b;color:#e2e8f0;font-size:12px;'><span style='width:12px;height:12px;border:2px solid #38bdf8;border-top-color:transparent;border-radius:50%;display:inline-block;'></span>處理中...</span></div></div>",
          when: ["按鈕點擊、局部欄位驗證或無法預估進度百分比的短暫等待（< 3 秒）。", "空間極度受限（如表格儲存格、按鈕內部）。"],
          notWhen: ["整頁或大型卡片載入：請改用 <code>Skeleton</code>。", "超過 5 秒的長程任務：請改用 <code>Progress Tracker</code>。"]
        },
        "ag:stepper-form": {
          title: "Stepper Form Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:12px;'><span style='padding:2px 8px;border-radius:999px;background:#2563eb;color:#fff;font-weight:700;'>1 基本設定</span><span style='color:#475569;'>→</span><span style='padding:2px 8px;border-radius:999px;background:#1e293b;color:#cbd5e1;'>2 權限範圍</span><span style='color:#475569;'>→</span><span style='padding:2px 8px;border-radius:999px;background:#020617;color:#64748b;'>3 確認送出</span></div><div class='ag-sub'>將高認知負荷表單拆分為循序步驟，支援上一步檢視與驗證</div></div>",
          when: ["建立新 Agent、部署管線或開通帳號等包含 10+ 欄位的複雜流程。", "前一步的選擇會決定後一步的欄位內容。"],
          notWhen: ["欄位少於 5 個的簡單表單：直接單頁呈現即可。", "允許自由跳序完成的長期任務清單：請改用 <code>Setup Guide</code>。"]
        },
        "ag:tips-panel": {
          title: "Tips Panel 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;align-items:center;'><span class='ag-label'>💡 最佳實踐提示</span><span style='font-size:11px;color:#64748b;'>可收合</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border-left:3px solid #f59e0b;'>按下 <code>Cmd+K</code> 可隨時叫出全域指令面板，快速切換模型與視圖。</div></div>",
          when: ["在工作區旁提供不打斷操作的操作訣竅、快捷鍵提醒或設計建議。", "協助使用者發掘進階功能。"],
          notWhen: ["依據即時錯誤動態生成的智慧修正動作：請改用 <code>Smart Recommendation</code>。", "針對單一按鈕的懸停簡短說明：請改用 <code>Tooltip</code>。"]
        },
        "ag:toaster": {
          title: "Toaster Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>非侵入式角落通知 (Toast)</div><div class='ag-sub'>自動倒數消失，支援復原（Undo）動作按鈕</div></div><div style='display:flex;align-items:center;justify-content:space-between;background:#020617;border:1px solid #34d399;border-radius:7px;padding:7px 12px;font-size:12px;color:#f1f5f9;'><span>✅ 已儲存設定變更</span><span style='color:#7dd3fc;font-weight:600;cursor:pointer;'>復原 Undo</span></div></div>",
          when: ["複製成功、儲存完成、刪除可復原等即時操作結果的短暫反饋。", "不需要使用者停下來點擊確認即可自動消退。"],
          notWhen: ["包含重要錯誤訊息或需要長期留存查閱的通知：請改用 <code>Notification Stack</code>。", "高風險不可逆操作前確認：請改用 <code>Dialog</code>。"]
        },
        "ag:ai-answer": {
          title: "AI Answer Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;align-items:center;gap:6px;'><span style='font-size:12px;padding:1px 6px;border-radius:4px;background:rgba(56,189,248,.16);color:#7dd3fc;'>AI</span><span class='ag-label'>結構化串流回答容器</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:8px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.5;'>建議採用雙重鎖定檢查：<br><code>if (!ready) return;</code></div><div class='ag-row' style='font-size:11px;color:#94a3b8;'><span>📋 複製</span><span>🔄 重試</span><span>👍 有幫助</span></div></div>",
          when: ["呈現 AI 生成的完整回覆，包含 Markdown 排版、程式碼區塊與底部操作列。", "需要統一管理回覆的串流狀態與再生動作。"],
          notWhen: ["僅需要顯示底層逐字打字動畫引擎：請改用 <code>Response Stream</code>。", "必須強制附上可點擊來源編號的 RAG 問答：請改用 <code>Cited Answer</code>。"]
        },
        "ag:chat-composer": {
          title: "Chat Composer Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>多模態對話輸入台 (Composer)</div><div class='ag-sub'>整合附件、<code>/</code> 指令、模型切換與送出鍵</div></div><div style='background:#020617;border:1px solid #334155;border-radius:8px;padding:8px 10px;'><div style='font-size:12px;color:#94a3b8;margin-bottom:6px;'>輸入問題或輸入 / 呼叫技能...</div><div style='display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#cbd5e1;'><span>📎 附件 · 🧠 Gemini 4</span><span style='padding:2px 9px;border-radius:5px;background:#2563eb;color:#fff;'>送出 ↵</span></div></div></div>",
          when: ["AI 對話系統的主輸入區，需要附加檔案、切換模型或輸入斜線指令。", "支援 Shift+Enter 換行與 Enter 送出的高效互動。"],
          notWhen: ["一般表單內的純多行備註欄位：請改用 <code>Text Area</code>。", "僅用於單行搜尋關鍵字：請改用 <code>Text Field</code>。"]
        },
        "ag:cited-answer": {
          title: "Cited Answer Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>可溯源引證回答 (RAG Citations)</div><div class='ag-sub'>內嵌來源編號，懸停或點擊可預覽原文</div></div><div style='font-size:12px;color:#e2e8f0;background:#020617;padding:8px 10px;border-radius:6px;border:1px solid #1e293b;'>MOC 容量上限為 100 條 Wiki-links <span style='padding:0 5px;border-radius:4px;background:rgba(56,189,248,.2);color:#7dd3fc;font-size:11px;'>[1]</span>，超過時需自動分池 <span style='padding:0 5px;border-radius:4px;background:rgba(56,189,248,.2);color:#7dd3fc;font-size:11px;'>[2]</span>。</div></div>",
          when: ["RAG 知識檢索、法規查詢或研究報告，必須讓每句論斷可追溯至原始文件。", "降低 AI 幻覺信任門檻，方便人工查核。"],
          notWhen: ["純創意發想或無外部引用來源的日常對話：請改用 <code>AI Answer</code>。"]
        },
        "ag:collaboration-stream": {
          title: "Collaboration Stream Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>人機混合協作動態流</div><div class='ag-sub'>時間序整合人類留言、Agent 動作與系統事件</div></div><div style='font-size:12px;color:#cbd5e1;line-height:1.6;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;'>👤 <b>Alex</b>：請優先修復登入逾時<br>🤖 <b>Coder</b>：已建立分支並修改 2 個檔案<br>⚙ <b>CI</b>：單元測試全部通過 (14/14)</div></div>",
          when: ["人類與多個 Agent 在同一任務或專案中交替發言與執行動作。", "需要單一時間軸同時追蹤對話與系統事件。"],
          notWhen: ["純粹針對某一行程式碼的巢狀討論串：請改用 <code>Comment Thread</code>。", "只追蹤背景自動化日誌：請改用 <code>Agent Trail</code>。"]
        },
        "ag:comment-thread": {
          title: "Comment Thread 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>巢狀批註討論串</span><span style='font-size:11px;color:#34d399;'>✓ 已解決</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border-left:2px solid #38bdf8;'><div><b>Reviewer</b>：這裡應加上空值防護</div><div style='margin-left:12px;margin-top:4px;color:#94a3b8;'>↳ <b>Agent</b>：已於 commit #a4f 補上 guard。</div></div></div>",
          when: ["針對文件的特定段落、程式碼某一行或 Agent 輸出進行局部討論與標記解決。", "需要保留對話脈絡但不想干擾主內容。"],
          notWhen: ["需要一次俯瞰整份文件所有未解決批註的清單：請改用 <code>Comments Panel</code>。"]
        },
        "ag:comments-panel": {
          title: "Comments Panel Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>全域批註側邊面板</span><span style='font-size:11px;color:#fbbf24;'>3 未解決</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>• L42：補充型別註解（未解決）<br>• L88：確認效能邊界（未解決）</div></div>",
          when: ["集中檢視、篩選並跳轉至整份文件或 PR 中所有的批註與待解決事項。", "審核人員快速清點尚有多少討論未收斂。"],
          notWhen: ["只顯示單一區塊底下的回覆內容：請改用 <code>Comment Thread</code>。"]
        },
        "ag:context-map": {
          title: "Context Map Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>任務上下文關聯圖譜</div><div class='ag-sub'>視覺化目前載入的檔案、規則與外部資料</div></div><div style='display:flex;align-items:center;justify-content:center;gap:8px;font-size:12px;background:#020617;padding:8px;border-radius:6px;border:1px solid #1e293b;'><span style='padding:3px 8px;border-radius:5px;border:1px solid #38bdf8;color:#7dd3fc;'>📜 規則檔</span><span style='color:#64748b;'>—</span><span style='padding:4px 10px;border-radius:6px;background:#1e293b;color:#f8fafc;font-weight:700;'>🎯 當前任務</span><span style='color:#64748b;'>—</span><span style='padding:3px 8px;border-radius:5px;border:1px solid #34d399;color:#34d399;'>📄 3 個檔案</span></div></div>",
          when: ["讓使用者看懂 Agent 當下「讀了哪些檔案與規則」才做出這個回答。", "排查上下文漏載或無關雜訊干擾。"],
          notWhen: ["單純計算 Token 剩餘額度百分比：請改用 <code>Context Window</code>。", "跨對話的長期記憶實體圖譜：請改用 <code>Memory Graph</code>。"]
        },
        "ag:context-window": {
          title: "Context Window Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;font-size:12px;'><span class='ag-label'>Context Window 用量</span><span style='color:#fbbf24;'>74k / 128k (58%)</span></div><div style='height:8px;background:#020617;border-radius:999px;overflow:hidden;display:flex;border:1px solid #1e293b;'><div style='width:18%;background:#38bdf8;' title='System'></div><div style='width:28%;background:#a78bfa;' title='Files'></div><div style='width:12%;background:#34d399;' title='History'></div></div><div class='ag-sub'>System 18% · 檔案 28% · 對話歷史 12%</div></div>",
          when: ["長對話或大型專案分析時，即時監控 Token 佔比與各類上下文組成。", "提醒使用者何時該壓縮（Compact）或開啟新 Session。"],
          notWhen: ["追蹤跨月帳單計費或總金額：請改用 <code>Usage Meter</code> 或 <code>Cost Waterfall</code>。"]
        },
        "ag:memory-graph": {
          title: "Memory Graph Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>長期記憶知識圖譜</div><div class='ag-sub'>實體、偏好與跨對話事實的關聯網路</div></div><div style='display:flex;justify-content:space-around;align-items:center;background:#020617;padding:8px;border-radius:6px;border:1px solid #1e293b;font-size:11px;'><span style='padding:3px 7px;border-radius:999px;background:rgba(167,139,250,.18);color:#c4b5fd;'>偏好：繁體中文</span><span style='color:#475569;'>↔</span><span style='padding:3px 7px;border-radius:999px;background:rgba(56,189,248,.18);color:#7dd3fc;'>專案：AI_TRIZ</span><span style='color:#475569;'>↔</span><span style='padding:3px 7px;border-radius:999px;background:rgba(16,185,129,.18);color:#34d399;'>規範：CRLF</span></div></div>",
          when: ["探索 Agent 跨越多個 Session 累積的結構化記憶與實體關聯。", "視覺化驗證知識抽取是否正確連結。"],
          notWhen: ["需要逐條編輯或刪除某項記憶文字：請改用 <code>Memory Panel</code>。"]
        },
        "ag:memory-panel": {
          title: "Memory Panel Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>記憶管理側邊面板 (CRUD)</div><div class='ag-sub'>檢視、修改或遺忘已儲存的使用者偏好</div></div><div style='display:flex;justify-content:space-between;align-items:center;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;font-size:12px;color:#cbd5e1;'><span>• 回覆一律使用繁體中文與條列</span><span style='color:#f87171;cursor:pointer;'>刪除</span></div></div>",
          when: ["賦予使用者對 Agent 長期記憶的完全控制權（檢視、編輯、刪除過時記憶）。", "符合隱私透明與可控性要求。"],
          notWhen: ["呈現記憶實體之間的網狀關聯結構：請改用 <code>Memory Graph</code>。"]
        },
        "ag:message-actions": {
          title: "Message Actions 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>訊息快捷操作列</div><div class='ag-sub'>懸浮或固定於 AI 回覆底部</div></div><div class='ag-row' style='background:#020617;padding:4px 8px;border-radius:6px;border:1px solid #1e293b;font-size:12px;color:#cbd5e1;'><span>📋 複製</span><span>🔄 重新生成</span><span>👍</span><span>👎</span><span>🔗 分享</span></div></div>",
          when: ["為每則 AI 回覆提供複製、重新生成、回饋評價與分享等標準操作。", "搭配 <code>AI Answer</code> 形成完整對話體驗。"],
          notWhen: ["群組聊天的純表情投票計數：請改用 <code>Reaction Bar</code>。"]
        },
        "ag:reasoning-summary": {
          title: "Reasoning Summary Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;font-size:12px;'><span class='ag-label'>▾ 思考過程摘要 (耗時 4.2s)</span><span style='color:#7dd3fc;'>3 個關鍵步驟</span></div><div style='font-size:12px;color:#94a3b8;background:#020617;padding:7px 10px;border-radius:6px;border-left:2px solid #a78bfa;'>1. 比對 138 筆元件清單 → 2. 檢查 CSS 單一真理源 → 3. 確認無語法衝突</div></div>",
          when: ["將推理模型冗長的 Chain-of-Thought 折疊濃縮為 3–5 條關鍵脈絡。", "讓使用者能驗證邏輯而不被大量文字淹沒。"],
          notWhen: ["模型還在推理中尚未產出結論：請改用 <code>Thinking State</code> 或 <code>Thinking Loader</code>。"]
        },
        "ag:response-stream": {
          title: "Response Stream Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>平滑串流打字引擎</div><div class='ag-sub'>處理 Markdown 漸進渲染、閃爍游標與自動捲動</div></div><div style='font-size:12px;color:#e2e8f0;background:#020617;padding:8px 10px;border-radius:6px;border:1px solid #1e293b;'>正在分析拓撲結構並生成修補程式<span style='display:inline-block;width:7px;height:13px;background:#38bdf8;vertical-align:middle;margin-left:3px;'></span></div></div>",
          when: ["透過 SSE / WebSocket 即時接收 LLM token，需要平滑逐字輸出與防閃爍排版。", "處理長回覆時的智慧自動捲動（使用者上捲時暫停鎖定）。"],
          notWhen: ["靜態已完成的完整回覆容器：請改用 <code>AI Answer</code>。"]
        },
        "ag:thinking-loader": {
          title: "Thinking Loader 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>推理動態載入指示器</div><div class='ag-sub'>首個 Token 抵達前的輕量呼吸脈動</div></div><div style='display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:#020617;border:1px solid #334155;font-size:12px;color:#7dd3fc;'>✨ 正在思考中 •••</div></div>",
          when: ["送出提問後、模型尚未吐出第一個字元的 TTFT 等待空窗期。", "僅需簡單表示「正在運算」而無細部階段資訊。"],
          notWhen: ["需要明確區分「正在搜尋／呼叫工具／寫檔」等細部狀態：請改用 <code>Thinking State</code>。"]
        },
        "ag:thinking-state": {
          title: "Thinking State Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>細粒度推理狀態標示</div><div class='ag-sub'>明確區分思考、檢索與工具呼叫階段</div></div><div class='ag-row' style='font-size:12px;'><span style='padding:3px 9px;border-radius:6px;background:rgba(16,185,129,.15);color:#34d399;'>✓ 讀取規範</span><span style='padding:3px 9px;border-radius:6px;background:rgba(56,189,248,.18);border:1px solid #38bdf8;color:#7dd3fc;'>⟳ 搜尋圖譜 (2/3)</span><span style='padding:3px 9px;border-radius:6px;background:#020617;color:#64748b;'>○ 彙整回答</span></div></div>",
          when: ["多步驟 Agent 執行期間，讓使用者清楚知道目前正在進行哪一類操作。", "降低長延遲任務的不確定性與焦慮感。"],
          notWhen: ["任務結束後提供完整的思考摘要折疊：請改用 <code>Reasoning Summary</code>。"]
        },
        "ag:cost-waterfall": {
          title: "Cost Waterfall Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>單次執行成本瀑布圖</span><span style='font-size:12px;color:#34d399;font-weight:700;'>總計 $0.042</span></div><div style='font-size:11px;color:#cbd5e1;display:flex;flex-direction:column;gap:4px;'><div style='display:flex;align-items:center;gap:6px;'><span style='width:70px;'>規劃階段</span><div style='height:8px;width:25%;background:#38bdf8;border-radius:3px;'></div><span>$0.011</span></div><div style='display:flex;align-items:center;gap:6px;'><span style='width:70px;'>程式碼生成</span><div style='height:8px;width:55%;margin-left:15%;background:#a78bfa;border-radius:3px;'></div><span>$0.024</span></div><div style='display:flex;align-items:center;gap:6px;'><span style='width:70px;'>驗證審查</span><div style='height:8px;width:18%;margin-left:50%;background:#34d399;border-radius:3px;'></div><span>$0.007</span></div></div></div>",
          when: ["拆解單次複雜工作流中各步驟、模型或工具呼叫所貢獻的 Token 與金額累加。", "找出最燒錢的瓶頸步驟以進行成本優化。"],
          notWhen: ["只看單一時間軸的Span耗時延遲而非費用：請改用 <code>Trace Waterfall</code>。", "觀看整個月的趨勢變化：請改用 <code>Metering Chart</code>。"]
        },
        "ag:decision-card": {
          title: "Decision Card Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>架構決策建議卡 (Pros / Cons)</div><div class='ag-sub'>封裝選項、利弊與影響範圍供拍板</div></div><div style='display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;'><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;'><b style='color:#7dd3fc;'>方案 A：SQLite 沙盒</b><br><span style='color:#94a3b8;'>零依賴 / 本機極速</span></div><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;'><b style='color:#cbd5e1;'>方案 B：Postgres</b><br><span style='color:#94a3b8;'>高併發 / 需維運</span></div></div></div>",
          when: ["Agent 針對複雜問題提出 2–3 個可行方案，並整理好利弊與風險供人類拍板。", "適合搭配 <code>Decision Inbox</code> 作為單筆詳情頁。"],
          notWhen: ["呈現多層條件嵌套的分支邏輯：請改用 <code>Decision Tree</code>。"]
        },
        "ag:decision-tree": {
          title: "Decision Tree Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>條件分支決策樹</div><div class='ag-sub'>視覺化不同判斷條件下的路徑與預期結果</div></div><div style='font-size:11px;color:#cbd5e1;background:#020617;padding:8px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.6;'>◆ <b>上下文 &gt; 55%？</b><br>├─ 是 → <span style='color:#fbbf24;'>觸發 Handoff 交接</span><br>└─ 否 → <span style='color:#34d399;'>繼續執行當前子步驟</span></div></div>",
          when: ["呈現多層 if-else 規則、分類決策路徑或故障排查判斷樹。", "讓使用者清楚看到「為什麼最後走到這個結果」。"],
          notWhen: ["單純比較幾個並列方案的優缺點：請改用 <code>Decision Card</code>。"]
        },
        "ag:model-picker": {
          title: "Model Picker Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>AI 模型選擇器 (能力 / 價格 / 延遲)</div><div class='ag-sub'>於選單內直接比較關鍵規格標籤</div></div><div style='background:#020617;border:1px solid #38bdf8;border-radius:6px;padding:6px 10px;font-size:12px;display:flex;justify-content:space-between;'><span style='color:#f8fafc;'><b>Gemini 4 Medium</b> · 1M ctx</span><span style='color:#34d399;'>快 · 低成本</span></div><div style='background:#020617;border:1px solid #1e293b;border-radius:6px;padding:6px 10px;font-size:12px;display:flex;justify-content:space-between;color:#94a3b8;'><span>Claude Opus 4 · 200k ctx</span><span>深度推理</span></div></div>",
          when: ["讓使用者依任務需求手動切換推理模型，並參考延遲、上下文長度與費率。", "比一般文字下拉選單提供更豐富的決策依據。"],
          notWhen: ["系統全自動依規則分派模型無須人工選取：請改用 <code>Model Router</code>。"]
        },
        "ag:model-router": {
          title: "Model Router Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>自動模型路由規則引擎</div><div class='ag-sub'>依任務複雜度動態分派至最適模型</div></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.6;'>• 簡單摘要 → <span style='color:#34d399;'>Flash-Lite ($0.07)</span><br>• 程式重構 → <span style='color:#7dd3fc;'>Pro / Sonnet ($3.00)</span></div></div>",
          when: ["展示與配置系統如何根據意圖分類或難度門檻自動分配請求給不同模型。", "在效能與 API 成本之間取得最佳平衡。"],
          notWhen: ["分派目標是「不同功能的專業 Agent」而非「底層模型」：請改用 <code>Agent Router</code>。"]
        },
        "ag:plan-vs-actual": {
          title: "Plan vs Actual Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>預估 vs 實際執行對照</div><div class='ag-sub'>精準揭露步驟數、耗時與成本偏差</div></div><div style='display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;'><div style='color:#94a3b8;'>預估：4 步 · 12s · $0.02</div><div style='color:#fbbf24;'>實際：6 步 · 19s · $0.035</div></div></div>",
          when: ["任務完成後進行復盤，檢視 Agent 實際執行是否超出原本規劃的預算或步數。", "協助校準未來的任務拆解與超時閾值。"],
          notWhen: ["任務尚未開始前展示執行計畫清單：請改用 <code>Agent Plan</code>。"]
        },
        "ag:rate-limit-planner": {
          title: "Rate Limit Planner Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;font-size:12px;'><span class='ag-label'>API 速率配額規劃 (RPM / TPM)</span><span style='color:#38bdf8;'>併發 8x 安全</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>上限 1,000 RPM · 預估峰值 640 RPM（餘裕 36%）</div></div>",
          when: ["設定批次扇出（Fan-out）或高併發工作流前，預估是否會觸發 429 Too Many Requests。", "調整並發數與退避重試間隔。"],
          notWhen: ["觀看過去實際已經消耗的用量歷史：請改用 <code>Metering Chart</code>。"]
        },
        "ag:repo-map": {
          title: "Repo Map Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>程式碼儲存庫符號地圖</div><div class='ag-sub'>濃縮呈現目錄結構與關鍵函式依賴</div></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;font-family:monospace;line-height:1.5;'>📁 src/core/<br>  └─ engine.ts (runTask, verify)<br>📁 src/adapters/<br>  └─ sqlite.ts (backup, commit)</div></div>",
          when: ["讓開發者或 Agent 在不讀取完整檔案的前提下，快速掌握大型專案的核心模組與符號簽名。", "輔助定位需要修改的檔案範圍。"],
          notWhen: ["單純的檔案系統資料夾展開瀏覽：請改用 <code>Tree View</code>。"]
        },
        "ag:tool-access-map": {
          title: "Tool Access Map Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>Agent 工具權限邊界矩陣</div><div class='ag-sub'>一目了然誰能讀、寫或執行外部指令</div></div><div style='font-size:11px;background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;color:#cbd5e1;display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:4px;'><span style='color:#64748b;'>角色 \\ 工具</span><span style='color:#64748b;'>Read</span><span style='color:#64748b;'>Shell</span><span>Researcher</span><span style='color:#34d399;'>✓ 允許</span><span style='color:#f87171;'>✕ 禁止</span><span>Builder</span><span style='color:#34d399;'>✓ 允許</span><span style='color:#34d399;'>✓ 允許</span></div></div>",
          when: ["多 Agent 系統的安全審計，確保最小權限原則（Least Privilege）落實。", "快速排查為何某個子 Agent 無法呼叫特定工具。"],
          notWhen: ["即時請求單次危險指令授權：請改用 <code>Permission Request</code>。"]
        },
        "ag:tool-call-card": {
          title: "Tool Call Card 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;font-size:12px;'><span class='ag-label'>⚙ read_file(\"config.json\")</span><span style='color:#34d399;'>✓ 18ms</span></div><div style='font-size:11px;color:#94a3b8;background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;'>輸入：<code>{StartLine: 1, EndLine: 40}</code> → 回傳 40 行</div></div>",
          when: ["在對話串中折疊或展開呈現單次工具呼叫的名稱、參數、執行狀態與回傳摘要。", "維持對話主軸清晰同時保留除錯透明度。"],
          notWhen: ["分析整個請求底下數十個巢狀 Span 的時間軸效能：請改用 <code>Trace Waterfall</code>。"]
        },
        "ag:writing-assistant": {
          title: "Writing Assistant Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>行內 AI 寫作輔助選單</div><div class='ag-sub'>選取段落後提供改寫、精簡、擴寫與語氣調整</div></div><div class='ag-row' style='background:#020617;padding:5px 8px;border-radius:6px;border:1px solid #38bdf8;font-size:12px;color:#e2e8f0;'><span>✨ 潤飾語氣</span><span>✂ 精簡 30%</span><span>🌐 譯為英文</span></div></div>",
          when: ["內嵌於文件編輯器中，針對使用者反白選取的文字進行局部改寫或翻譯。", "保留原文脈絡直接替換或比對。"],
          notWhen: ["純對話式問答交流：請改用 <code>Chat Composer</code>。"]
        },
        "ag:agent-crew": {
          title: "Agent Crew Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>多 Agent 團隊協作總覽 (3 成員)</div><div class='ag-sub'>呈現角色分工、即時狀態與進度</div></div><div style='display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11px;'><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #34d399;'><b style='color:#f8fafc;'>Planner</b><br><span style='color:#34d399;'>✓ 已完成</span></div><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;'><b style='color:#f8fafc;'>Builder</b><br><span style='color:#7dd3fc;'>⟳ 寫碼中</span></div><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;'><b style='color:#94a3b8;'>Auditor</b><br><span style='color:#64748b;'>○ 待命</span></div></div></div>",
          when: ["呈現 3–8 個有明確角色分工（如規劃、執行、審查）的協作團隊狀態。", "讓使用者一眼看清目前哪個角色正在運作。"],
          notWhen: ["管理數十至上百個同質化 Agent 實例的批次啟停：請改用 <code>Agent Fleet</code>。", "需要精細呈現呼叫邊線拓撲：請改用 <code>Agent Graph</code>。"]
        },
        "ag:agent-fleet": {
          title: "Agent Fleet Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>Agent 艦隊監控 (24 實例)</span><span style='font-size:11px;color:#34d399;'>22 健康 · 2 限流</span></div><div style='display:flex;gap:4px;flex-wrap:wrap;'><span style='padding:2px 7px;border-radius:4px;background:rgba(16,185,129,.16);color:#34d399;font-size:11px;'>Worker-01..22 ●</span><span style='padding:2px 7px;border-radius:4px;background:rgba(245,158,11,.16);color:#fbbf24;font-size:11px;'>Worker-23..24 ⚠</span></div></div>",
          when: ["管理大規模併發運行的同質化 Worker / Agent 艦隊，支援批次啟停與健康度巡檢。", "需要監控整體負載與異常節點比例。"],
          notWhen: ["僅有少數異質角色進行線性或網狀協作：請改用 <code>Agent Crew</code>。"]
        },
        "ag:agent-graph": {
          title: "Agent Graph Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>Agent 呼叫拓撲圖</div><div class='ag-sub'>節點與有向邊呈現資料流與依賴關係</div></div><div style='display:flex;align-items:center;justify-content:center;gap:8px;background:#020617;padding:8px;border-radius:6px;border:1px solid #1e293b;font-size:12px;'><span style='padding:3px 9px;border-radius:6px;border:1px solid #38bdf8;color:#7dd3fc;'>Router</span><span style='color:#64748b;'>→</span><span style='padding:3px 9px;border-radius:6px;border:1px solid #a78bfa;color:#c4b5fd;'>Coder</span><span style='color:#64748b;'>⇄</span><span style='padding:3px 9px;border-radius:6px;border:1px solid #34d399;color:#34d399;'>Tester</span></div></div>",
          when: ["存在雙向迴圈、條件跳轉或網狀呼叫關係的多 Agent 拓撲架構。", "需要視覺化確認無孤立節點或死鎖環路。"],
          notWhen: ["嚴格的上下級樹狀拆解委派：請改用 <code>Agent Tree</code>。", "依時間先後順序展開訊息傳遞：請改用 <code>Agent Sequence</code>。"]
        },
        "ag:agent-handoff": {
          title: "Agent Handoff Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;align-items:center;gap:6px;font-size:12px;'><span style='color:#94a3b8;'>Researcher</span><span style='color:#38bdf8;'>➔ 交接上下文</span><span style='color:#34d399;font-weight:700;'>Implementer</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>交接包：已定位 2 個目標函式，剩餘 1 項邊界測試待補。</div></div>",
          when: ["任務控制權從一個專業 Agent 正式移交給下一個 Agent 時，呈現交接摘要與狀態切換。", "確保上下文交接零失真且可被人類審閱。"],
          notWhen: ["跨時間軸追蹤多個交接點的等待耗時：請改用 <code>Handoff Swimlanes</code>。"]
        },
        "ag:agent-lanes": {
          title: "Agent Lanes Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>多 Agent 平行泳道 (Parallel Lanes)</div><div class='ag-sub'>水平泳道各自呈現獨立軌跡</div></div><div style='font-size:11px;display:flex;flex-direction:column;gap:4px;background:#020617;padding:7px 9px;border-radius:6px;border:1px solid #1e293b;'><div><span style='color:#7dd3fc;'>Lane A (UI)</span>：█████░░░░ 建置元件中</div><div><span style='color:#34d399;'>Lane B (API)</span>：█████████ ✓ 測試通過</div></div></div>",
          when: ["多個 Agent 同時平行推進各自子任務，需要分開對齊檢視各自進度。", "減少單一混合時間軸造成的閱讀混亂。"],
          notWhen: ["重點在追蹤「角色之間交接點」與等待時間：請改用 <code>Handoff Swimlanes</code>。"]
        },
        "ag:agent-overlap-map": {
          title: "Agent Overlap Map Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>資源與檔案重疊偵測圖</span><span style='font-size:11px;color:#fbbf24;'>1 處重疊</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #f59e0b;'>⚠ <code>controller.js</code> 同時被 Agent-A 與 Agent-B 鎖定編輯範圍</div></div>",
          when: ["多 Agent 平行修改同一個程式碼庫或資料集時，提早標示重疊區域避免覆寫衝突。", "輔助協調者進行工作區切分（Sharding）。"],
          notWhen: ["衝突已經實際發生並需要合併解決：請改用 <code>Conflict Radar</code>。"]
        },
        "ag:agent-plan": {
          title: "Agent Plan Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>多步驟執行計畫 (3 / 4)</span><span style='font-size:11px;color:#38bdf8;'>進行中</span></div><div style='font-size:12px;color:#cbd5e1;line-height:1.6;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;'>✅ 1. 讀取交接文件<br>✅ 2. 注入 Category 3–5 元件<br>⟳ 3. 補齊 Category 6–8<br>○ 4. 執行語法與閘門驗證</div></div>",
          when: ["長程任務開始前或執行中，向使用者展示結構化步驟清單、相依性與完成狀態。", "建立人機對齊共識，避免 Agent 偏離目標。"],
          notWhen: ["任務完成後檢視預估與實際落差：請改用 <code>Plan vs Actual</code>。"]
        },
        "ag:agent-queue": {
          title: "Agent Queue Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>待執行任務佇列 (4 筆)</span><span style='font-size:11px;color:#7dd3fc;'>支援插隊排序</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.6;'>1. <span style='color:#f87171;'>[P0]</span> 修復線上 Auth 錯誤<br>2. <span style='color:#94a3b8;'>[P2]</span> 產生週報摘要</div></div>",
          when: ["管理等待執行的非同步 Agent 任務，支援調整優先序、插隊或取消。", "當併發額度滿載時清楚交代排隊位置。"],
          notWhen: ["顯示正在執行中的即時任務：請改用 <code>Running Now</code>。", "固定時間週期觸發的 Cron 排程：請改用 <code>Scheduled Runs</code>。"]
        },
        "ag:agent-router": {
          title: "Agent Router Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>意圖分類與 Agent 路由</div><div class='ag-sub'>依請求類型分派至專業領域 Agent</div></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>「SQL 慢查詢」 → <span style='color:#34d399;'>DB-Optimizer Agent</span> (信心 96%)</div></div>",
          when: ["前端單一入口接收混合意圖請求，需要視覺化分派規則與路由命中結果。", "排查請求是否被錯誤分派給了不適合的 Agent。"],
          notWhen: ["決定同一任務要呼叫哪個底層 LLM 模型：請改用 <code>Model Router</code>。"]
        },
        "ag:agent-sequence": {
          title: "Agent Sequence Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>多 Agent 互動時序圖</div><div class='ag-sub'>依時間軸呈現請求、工具呼叫與回傳順序</div></div><div style='font-size:11px;font-family:monospace;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.5;'>User ──(prompt)──▶ Coord<br>Coord ──(delegate)─▶ Searcher<br>Searcher ──(hits)──▶ Coord</div></div>",
          when: ["分析多個 Agent 與外部工具之間來回傳遞訊息的嚴格先後時序。", "除錯死鎖、重複呼叫或非預期回呼順序。"],
          notWhen: ["關注整體網路拓撲結構而非時間順序：請改用 <code>Agent Graph</code>。"]
        },
        "ag:agent-tree": {
          title: "Agent Tree Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>階層式委派樹 (Parent-Child Tree)</div><div class='ag-sub'>展開主 Agent 拆解出的各層子任務</div></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.5;'>🌳 <b>Coordinator</b><br>├─ <b>Research-1</b> (已完成)<br>└─ <b>Coder-1</b> → <b>Tester-1</b> (執行中)</div></div>",
          when: ["任務採用嚴格的由上而下（Top-down）樹狀遞迴拆解與子 Agent 委派模式。", "需要計算整棵委派樹的總成本或阻斷點。"],
          notWhen: ["同級 Agent 之間網狀互調無固定上下級：請改用 <code>Agent Graph</code>。"]
        },
        "ag:agent-workbench": {
          title: "Agent Workbench Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>一站式 Agent 工作台容器</div><div class='ag-sub'>整合對話、檔案樹、工具日誌與即時預覽</div></div><div style='display:grid;grid-template-columns:1fr 2fr 1.2fr;gap:4px;font-size:11px;text-align:center;'><div style='background:#020617;padding:8px 4px;border-radius:5px;border:1px solid #1e293b;color:#94a3b8;'>檔案 / 上下文</div><div style='background:#020617;padding:8px 4px;border-radius:5px;border:1px solid #38bdf8;color:#7dd3fc;'>對話與串流區</div><div style='background:#020617;padding:8px 4px;border-radius:5px;border:1px solid #1e293b;color:#34d399;'>預覽 / 產物</div></div></div>",
          when: ["建置類 IDE 或全功能 AI 協作桌面應用，需要多欄聯動的主工作區框架。", "整合多個細粒度元件於單一視窗。"],
          notWhen: ["僅需嵌入式小聊天視窗或單一元件：避免過度重量級容器。"]
        },
        "ag:delegate-board": {
          title: "Delegate Board Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>子任務委派看板 (Kanban)</div><div class='ag-sub'>依狀態欄追蹤各子 Agent 領取的任務卡</div></div><div style='display:grid;grid-template-columns:repeat(3,1fr);gap:5px;font-size:11px;'><div style='background:#020617;padding:5px 7px;border-radius:5px;border:1px solid #1e293b;'><b style='color:#94a3b8;'>待辦 (2)</b><br>• 補單元測試</div><div style='background:#020617;padding:5px 7px;border-radius:5px;border:1px solid #38bdf8;'><b style='color:#7dd3fc;'>進行中 (1)</b><br>• 重構 API</div><div style='background:#020617;padding:5px 7px;border-radius:5px;border:1px solid #34d399;'><b style='color:#34d399;'>已審核 (4)</b><br>• Schema 遷移</div></div></div>",
          when: ["以看板視角管理大量平行委派給不同子 Agent 的離散工作票（Tickets）。", "方便人類主管拖曳調整或介入卡關卡片。"],
          notWhen: ["注重嚴格先後順序的單一任務執行計畫：請改用 <code>Agent Plan</code>。"]
        },
        "ag:fallback-chain": {
          title: "Fallback Chain Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>容錯降級備援鏈路</div><div class='ag-sub'>主節點逾時或限流時自動切換至次級備援</div></div><div style='display:flex;align-items:center;gap:6px;font-size:12px;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;'><span style='color:#f87171;text-decoration:line-through;'>Primary (429)</span><span style='color:#fbbf24;'>➔</span><span style='color:#34d399;font-weight:700;'>Backup-Local (Active)</span><span style='color:#64748b;'>➔ Rule-Based</span></div></div>",
          when: ["設計高可用（HA）AI 管線，清楚定義並監控 API 失敗時的逐級降級策略。", "事後檢視本次請求是否走了備援路徑。"],
          notWhen: ["依業務意圖分類進行正常分派：請改用 <code>Agent Router</code>。"]
        },
        "ag:fan-out-grid": {
          title: "Fan-out Grid Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>扇出平行結果網格 (4 實例)</div><div class='ag-sub'>單一指令同時派發給多筆資料平行處理</div></div><div style='display:grid;grid-template-columns:repeat(2,1fr);gap:5px;font-size:11px;'><div style='background:#020617;padding:5px 8px;border-radius:5px;border:1px solid #34d399;'>#1 doc_a.md · ✓ 1.2s</div><div style='background:#020617;padding:5px 8px;border-radius:5px;border:1px solid #34d399;'>#2 doc_b.md · ✓ 1.4s</div><div style='background:#020617;padding:5px 8px;border-radius:5px;border:1px solid #38bdf8;'>#3 doc_c.md · ⟳ 處理中</div><div style='background:#020617;padding:5px 8px;border-radius:5px;border:1px solid #f87171;'>#4 doc_d.md · ✕ 重試中</div></div></div>",
          when: ["Map-Reduce 模式下將 1 個工作扇出（Fan-out）給 N 個同構子任務平行處理並即時彙整。", "快速掃視哪些分片成功、哪些失敗需重試。"],
          notWhen: ["比較同一題目的不同解法優劣：請改用 <code>Parallel Attempts</code>。"]
        },
        "ag:flow-builder": {
          title: "Flow Builder Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>可視化工作流編排畫布</div><div class='ag-sub'>拖拽連接觸發器、Agent 節點與條件閘門</div></div><div style='display:flex;align-items:center;gap:6px;font-size:11px;background:#020617;padding:8px 10px;border-radius:6px;border:1px dashed #334155;'><span style='padding:3px 7px;border-radius:4px;background:#1e293b;color:#f8fafc;'>⚡ Webhook</span><span>→</span><span style='padding:3px 7px;border-radius:4px;background:rgba(56,189,248,.16);color:#7dd3fc;'>🤖 分類</span><span>→</span><span style='padding:3px 7px;border-radius:4px;background:rgba(16,185,129,.16);color:#34d399;'>🛡 審批</span></div></div>",
          when: ["提供 Low-Code / No-Code 介面讓使用者自行組裝與修改多步驟 Agent 工作流。", "需要即時驗證節點連線合法性。"],
          notWhen: ["僅供唯讀觀看執行中拓撲，無須編輯：請改用 <code>Agent Graph</code>。"]
        },
        "ag:handoff-swimlanes": {
          title: "Handoff Swimlanes Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>跨角色交接時序泳道</div><div class='ag-sub'>結合時間軸追蹤交接點與等待延遲</div></div><div style='font-size:11px;color:#cbd5e1;background:#020617;padding:7px 9px;border-radius:6px;border:1px solid #1e293b;line-height:1.6;'>PM：████ ➔ (交接 0.2s)<br>Dev：&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;███████ ➔ (交接 0.4s)<br>QA：&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;████ ✓</div></div>",
          when: ["分析多階段接力任務中，各角色交接邊界的等待耗時與責任歸屬。", "找出跨 Agent 交接瓶頸。"],
          notWhen: ["各自平行獨立運作無交接依賴：請改用 <code>Agent Lanes</code>。"]
        },
        "ag:parallel-attempts": {
          title: "Parallel Attempts Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>平行多解方案對比 (Best-of-N)</div><div class='ag-sub'>同時生成多個候選解法供評選採納</div></div><div style='display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;'><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #34d399;'><b style='color:#34d399;'>嘗試 #1 (推薦)</b><br>O(N) 雙指標 · 測試全過</div><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;color:#94a3b8;'><b>嘗試 #2</b><br>O(N log N) 排序 · 較慢</div></div></div>",
          when: ["高難度程式修復或文案創作時，讓多個 Agent / 溫度參數平行產出候選方案並排挑選。", "結合自動化測試分數選出最佳結果。"],
          notWhen: ["多輪淘汰賽樹狀評審：請改用 <code>Judge Bracket</code>。"]
        },
        "ag:agent-checkpoints": {
          title: "Agent Checkpoints Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>執行檢查點快照 (Checkpoints)</span><span style='font-size:11px;color:#7dd3fc;'>支援時光回溯</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>● <b>cp-03</b> 修改前快照 (19:12) <span style='color:#38bdf8;margin-left:8px;'>↺ 回溯至此</span></div></div>",
          when: ["長程任務每完成關鍵階段即建立狀態快照，失敗時可精準回溯重跑（Time-travel）。", "避免從頭重跑浪費 Token 與時間。"],
          notWhen: ["純唯讀的歷史動作流水帳：請改用 <code>Agent Trail</code>。"]
        },
        "ag:agent-cursors": {
          title: "Agent Cursors Pro 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>多 Agent 即時協作游標</div><div class='ag-sub'>標示各 Agent 正在讀取或編輯的檔案位置</div></div><div class='ag-row' style='font-size:11px;'><span style='padding:2px 8px;border-radius:999px;background:#2563eb;color:#fff;'>↖ Coder @ L42</span><span style='padding:2px 8px;border-radius:999px;background:#7c3aed;color:#fff;'>↖ Reviewer @ L108</span></div></div>",
          when: ["在共用編輯器或畫布中即時呈現人類與多個 Agent 的當前焦點位置。", "增強臨場感並減少誤觸正在被 AI 修改的區域。"],
          notWhen: ["非即時、事後檢視的差異比較：請改用 <code>Inline Diff</code>。"]
        },
        "ag:agent-findings": {
          title: "Agent Findings Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>掃描發現項目 (Findings)</span><span style='font-size:11px;color:#f87171;'>1 高風險 · 2 警告</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border-left:3px solid #f87171;'><b>[HIGH]</b> SQL 字串拼接存在注入風險 · <code>db.py:84</code></div></div>",
          when: ["安全審計、程式碼審查或資料體檢後，條列結構化的發現事項、嚴重度與證據位置。", "支援一鍵跳轉至對應行號或套用修復。"],
          notWhen: ["追蹤錯誤背後的因果關聯樹：請改用 <code>Root Cause Tree</code>。"]
        },
        "ag:agent-inbox": {
          title: "Agent Inbox Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>Agent 待辦審閱信箱</span><span style='font-size:11px;color:#fbbf24;'>3 則待處理</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>📩 <b>Nightly-QA</b>：發現 2 個 Flaky Tests，請確認是否略過？</div></div>",
          when: ["背景自治 Agent 需要向人類請示、回報待審閱產物或請求補充資訊的統一收件匣。", "適合非同步人機協作模式。"],
          notWhen: ["僅用於二選一或三選一的策略決策拍板：請改用 <code>Decision Inbox</code>。"]
        },
        "ag:agent-ledger": {
          title: "Agent Ledger Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>不可竄改審計帳本 (Ledger)</div><div class='ag-sub'>逐筆記錄動作 Hash、資源消耗與授權簽章</div></div><div style='font-size:11px;font-family:monospace;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>#891 | 19:14:02 | write_file | $0.004 | sig:9f2a ✓</div></div>",
          when: ["企業合規、財務或高風險自動化系統，需要可驗證且不可竄改的完整操作帳本。", "追蹤每筆動作背後的授權人與資源成本。"],
          notWhen: ["開發階段輕量除錯追蹤：請改用 <code>Trace Waterfall</code> 或 <code>Agent Trail</code>。"]
        },
        "ag:agent-monitor": {
          title: "Agent Monitor Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>即時健康度監控面板</span><span style='font-size:11px;color:#34d399;'>SLA 99.9%</span></div><div style='display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11px;text-align:center;background:#020617;padding:7px;border-radius:6px;border:1px solid #1e293b;'><div><b style='color:#f8fafc;'>142 rpm</b><br><span style='color:#64748b;'>吞吐量</span></div><div><b style='color:#7dd3fc;'>1.1s</b><br><span style='color:#64748b;'>P95 延遲</span></div><div><b style='color:#34d399;'>0.2%</b><br><span style='color:#64748b;'>錯誤率</span></div></div></div>",
          when: ["線上生產環境持續監控 Agent 服務的吞吐量、延遲、錯誤率與健康警報。", "SRE 或維運團隊的第一道預警儀表。"],
          notWhen: ["深入單一請求的執行明細除錯：請改用 <code>Trace Waterfall</code>。"]
        },
        "ag:agent-recap": {
          title: "Agent Recap Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>任務結案復盤摘要卡 (Recap)</div><div class='ag-sub'>濃縮成果亮點、耗時與後續建議</div></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #34d399;'>🏁 本次共完成 17 個元件展示、通過語法檢查，總耗時 3m 12s。</div></div>",
          when: ["長程任務或自動化排程結束後，自動生成一份精煉的成果復盤卡片。", "方便團隊快速同步執行成效。"],
          notWhen: ["列出所有程式碼檔案增刪細節：請改用 <code>Change Summary</code>。"]
        },
        "ag:agent-steering": {
          title: "Agent Steering Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>執行中即時轉向控制 (Steering)</div><div class='ag-sub'>不中斷工作流前提下動態注入新約束</div></div><div style='display:flex;gap:6px;background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;font-size:12px;'><span style='color:#cbd5e1;flex:1;'>補充指令：請改用原生 CSS，勿引入套件</span><span style='padding:2px 8px;border-radius:4px;background:#2563eb;color:#fff;'>注入</span></div></div>",
          when: ["發現運行中的 Agent 方向略微偏離時，即時微調目標或補充限制條件而不必重頭再來。", "實現高互動性的人機共駕（Co-piloting）。"],
          notWhen: ["僅需暫停、繼續或強制終止執行：請改用 <code>Run Controls</code>。"]
        }
});
