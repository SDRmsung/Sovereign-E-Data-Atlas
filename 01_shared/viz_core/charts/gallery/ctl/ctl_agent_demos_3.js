// ctl_agent_demos_3.js — Agent Components 舞台展示資料（分片 3/3）
window.A23_AG_CAT1_DEMOS = Object.assign(window.A23_AG_CAT1_DEMOS || {}, {
        "ag:agent-timing": {
          title: "Agent Timing Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>各階段耗時分佈 (Total 8.4s)</span><span style='font-size:11px;color:#fbbf24;'>LLM 佔 65%</span></div><div style='height:8px;border-radius:999px;overflow:hidden;display:flex;background:#020617;'><div style='width:65%;background:#a78bfa;' title='LLM'></div><div style='width:25%;background:#38bdf8;' title='Tools'></div><div style='width:10%;background:#64748b;' title='Wait'></div></div><div class='ag-sub'>LLM 推理 5.5s · 工具執行 2.1s · 排隊等待 0.8s</div></div>",
          when: ["快速診斷 Agent 回應慢究竟是卡在模型推論、外部工具 API 還是人工等待。", "用於效能調校與延遲預算分配。"],
          notWhen: ["檢視每個獨立 Span 的精確起訖瀑布圖：請改用 <code>Trace Waterfall</code>。"]
        },
        "ag:agent-trail": {
          title: "Agent Trail Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>完整執行足跡時間軸 (Trail)</div><div class='ag-sub'>依序留存思考、工具呼叫與狀態轉換紀錄</div></div><div style='font-size:11px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.6;'>19:10:01 ▸ 接收任務<br>19:10:03 ▸ 呼叫 <code>read_file</code><br>19:10:06 ▸ 寫入變更並驗收</div></div>",
          when: ["事後回放（Replay）或稽核 Agent 從起點到終點的完整行為軌跡。", "協助重現間歇性錯誤。"],
          notWhen: ["僅關注 Git 提交層級的程式碼變更歷史：請改用 <code>Commit Trail</code>。"]
        },
        "ag:approval-card": {
          title: "Approval Card Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>高風險動作人工核准卡</div><div class='ag-sub'>執行不可逆或敏感操作前暫停請求確認</div></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #f59e0b;'>即將刪除 3 張過期資料表：<code>tmp_logs_*</code></div><div class='ag-row'><span style='padding:3px 10px;border-radius:5px;background:#10b981;color:#fff;font-size:12px;'>✓ 核准執行</span><span style='padding:3px 10px;border-radius:5px;background:#ef4444;color:#fff;font-size:12px;'>✕ 拒絕</span></div></div>",
          when: ["Agent 準備執行寄信、付款、刪庫或部署等高風險動作前的 Human-in-the-loop 確認卡。", "清楚交代影響範圍並提供同意／拒絕／修改參數選項。"],
          notWhen: ["設定工作流中多道連續關卡拓撲：請改用 <code>Approval Gates</code>。"]
        },
        "ag:approval-gates": {
          title: "Approval Gates Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>多道人工審查關卡管線</div><div class='ag-sub'>未通過指定閘門前阻斷後續自動執行</div></div><div style='display:flex;align-items:center;gap:6px;font-size:11px;'><span style='padding:3px 8px;border-radius:5px;background:rgba(16,185,129,.16);color:#34d399;'>Gate 1: 測試 ✓</span><span>→</span><span style='padding:3px 8px;border-radius:5px;background:rgba(245,158,11,.16);color:#fbbf24;border:1px solid #f59e0b;'>Gate 2: 主管簽核 ⏳</span><span>→</span><span style='padding:3px 8px;border-radius:5px;background:#020617;color:#64748b;'>部署</span></div></div>",
          when: ["企業級 CI/CD 或法遵流程，需要在多個關鍵里程碑設定強制人工審查關卡。", "清楚標示目前卡在哪一道閘門與簽核人。"],
          notWhen: ["單一臨時性指令授權彈窗：請改用 <code>Permission Request</code>。"]
        },
        "ag:autonomy-dial": {
          title: "Autonomy Dial Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>Agent 自主權調節旋鈕</div><div class='ag-sub'>即時切換人工確認頻率與自動執行權限</div></div><div style='display:inline-flex;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:3px;gap:4px;font-size:11px;'><span style='padding:4px 9px;border-radius:5px;color:#94a3b8;'>1. 純手動</span><span style='padding:4px 9px;border-radius:5px;background:#2563eb;color:#fff;font-weight:600;'>2. 危險動作詢問</span><span style='padding:4px 9px;border-radius:5px;color:#94a3b8;'>3. 全自動</span></div></div>",
          when: ["讓使用者依信任程度或任務風險，動態調整 Agent 可以自動做到哪一步。", "兼顧新手安全性與老手高效率。"],
          notWhen: ["針對單一功能開/關切換：請改用 <code>Switch</code>。"]
        },
        "ag:away-summary": {
          title: "Away Summary Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>離線期間動態摘要 (過去 2 小時)</span><span style='font-size:11px;color:#34d399;'>歡迎回來</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;'>• 完成 12 支測試檔案重構<br>• <b>1 項阻塞</b>：需您確認 API 金鑰權限</div></div>",
          when: ["使用者離開電腦或關閉頁面一段時間後重返，迅速補齊期間背景發生的關鍵進展與待辦。", "避免從頭翻閱數百行執行日誌。"],
          notWhen: ["即時在場監控任務結束後的結案總結：請改用 <code>Agent Recap</code>。"]
        },
        "ag:commit-trail": {
          title: "Commit Trail Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>AI 提交紀錄軌跡 (Git Commits)</div><div class='ag-sub'>將 Agent 變更對應至具體 Commit 與作者</div></div><div style='font-size:11px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.6;'><code>a91c4f</code> feat: 新增 Cat 3–5 元件展示 · <span style='color:#7dd3fc;'>AGY</span><br><code>8b02e1</code> fix: 修正 CSS 單一真理源 · <span style='color:#34d399;'>Human</span></div></div>",
          when: ["區分程式碼儲存庫中哪些提交是由 Agent 產生、哪些由人類修改，支援一鍵還原。", "強化程式變更的責權追蹤。"],
          notWhen: ["記錄非 Git 的對話或工具呼叫步驟：請改用 <code>Agent Trail</code>。"]
        },
        "ag:conflict-radar": {
          title: "Conflict Radar Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>編輯衝突預警雷達</span><span style='font-size:11px;color:#f87171;'>偵測到 1 衝突</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #f87171;'>⚡ <code>routes.ts:45</code> 被兩個平行分支同時修改，建議立即合併或序列執行。</div></div>",
          when: ["多 Agent 或人機平行作業時，主動掃描並警示即將發生的 Git Merge 衝突或邏輯矛盾。", "在覆寫資料發生前介入協調。"],
          notWhen: ["事前規劃工作區範圍劃分：請改用 <code>Agent Overlap Map</code>。"]
        },
        "ag:diff-timeline": {
          title: "Diff Timeline Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>跨步驟漸進差異時間軸</div><div class='ag-sub'>拖曳時間點比較檔案在各階段的演變</div></div><div style='display:flex;align-items:center;gap:8px;font-size:11px;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;'><span style='color:#94a3b8;'>Step 1</span><div style='flex:1;height:4px;background:#1e293b;border-radius:999px;'><div style='width:65%;height:100%;background:#38bdf8;'></div></div><span style='color:#7dd3fc;'>Step 3 (+18 行)</span></div></div>",
          when: ["Agent 歷經多次迭代修改同一份文件或程式碼時，追蹤每一輪具體改了什麼。", "方便找出是哪一次迭代引入了 Bug。"],
          notWhen: ["只比較單一前後版本的行內紅綠標記：請改用 <code>Inline Diff</code>。"]
        },
        "ag:inline-diff": {
          title: "Inline Diff Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>行內增刪差異標記 (Inline Diff)</div><div class='ag-sub'>直接在原始脈絡中以紅綠標示建議修改</div></div><div style='font-size:11px;font-family:monospace;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.5;'><div style='background:rgba(248,113,113,.15);color:#fca5a5;'>- const timeout = 1000;</div><div style='background:rgba(16,185,129,.15);color:#6ee7b7;'>+ const timeout = 5000; // 避免逾時</div></div></div>",
          when: ["程式碼審查或文章修訂時，逐行精確呈現 AI 建議刪除與新增的內容。", "支援區塊級的單鍵採納（Accept）或拒絕（Reject）。"],
          notWhen: ["只需要檔案層級的新增/修改數量總覽：請改用 <code>Change Summary</code>。"]
        },
        "ag:judge-bracket": {
          title: "Judge Bracket Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>LLM-as-a-Judge 淘汰賽對戰表</div><div class='ag-sub'>兩兩比較候選輸出並晉級選出最佳解</div></div><div style='font-size:11px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #1e293b;'>模型 A vs 模型 B → <span style='color:#34d399;font-weight:700;'>模型 A 晉級 (總分 9.2)</span></div></div>",
          when: ["評估多個模型或 Prompt 產出品質時，採用 Pairwise 盲測淘汰賽降低評分偏差。", "視覺化呈現晉級路徑與評審理由。"],
          notWhen: ["單純對照兩個版本的統計指標：請改用 <code>Experiment Card</code>。"]
        },
        "ag:permission-request": {
          title: "Permission Request Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>細粒度權限授權請求</div><div class='ag-sub'>存取敏感資源或執行指令前的安全攔截</div></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #fbbf24;'>🔐 Agent 請求執行：<code>npm publish --access public</code></div><div class='ag-row' style='font-size:11px;'><span style='padding:3px 9px;border-radius:5px;background:#2563eb;color:#fff;'>僅本次允許</span><span style='padding:3px 9px;border-radius:5px;border:1px solid #334155;color:#cbd5e1;'>本次對話皆允許</span><span style='padding:3px 9px;border-radius:5px;color:#f87171;'>拒絕</span></div></div>",
          when: ["沙盒邊界內執行外部 Shell、網路請求或存取敏感檔案時的即時授權提示。", "支援「僅本次」、「記住偏好」與「拒絕」三種粒度。"],
          notWhen: ["預先設定全局角色與工具權限表：請改用 <code>Tool Access Map</code>。"]
        },
        "ag:review-center": {
          title: "Review Center Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>統一審查中心 (Review Center)</span><span style='font-size:11px;color:#7dd3fc;'>5 筆待審</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>集中批閱：3 個檔案 Diff · 1 個權限請求 · 1 份發布報告</div></div>",
          when: ["集中處理多個任務產生的待審查項目（Diff、草稿、發布確認），避免四處跳轉頁面。", "提供批次核准與快捷鍵快速過關。"],
          notWhen: ["單一對話內部的臨時核准彈窗：請改用 <code>Approval Card</code>。"]
        },
        "ag:root-cause-tree": {
          title: "Root Cause Tree Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>異常根因分析樹 (RCA Tree)</div><div class='ag-sub'>從表面錯誤逐層往下定位根本原因</div></div><div style='font-size:11px;color:#cbd5e1;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #f87171;line-height:1.5;'>✕ <b>API 500 錯誤</b><br>└─ 連線逾時 (5000ms)<br>&nbsp;&nbsp;&nbsp;└─ <span style='color:#fbbf24;'>根因：連線池上限僅設為 2</span></div></div>",
          when: ["工作流或測試失敗後，自動將複雜堆疊日誌拆解為結構化的因果根因樹。", "大幅縮短工程師排查故障的時間。"],
          notWhen: ["單純條列掃描出的多個獨立問題清單：請改用 <code>Agent Findings</code>。"]
        },
        "ag:run-controls": {
          title: "Run Controls Pro 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>任務執行控制列</div><div class='ag-sub'>啟動、暫停、單步除錯與緊急中止</div></div><div class='ag-row' style='background:#020617;padding:4px 8px;border-radius:6px;border:1px solid #1e293b;font-size:12px;'><span style='color:#34d399;'>▶ 繼續</span><span style='color:#fbbf24;'>⏸ 暫停</span><span style='color:#7dd3fc;'>⏭ 單步</span><span style='color:#f87171;'>■ 中止</span></div></div>",
          when: ["給予操作者對執行中 Agent 流程的即時生命週期控制權（類似除錯器控制列）。", "隨時可煞車或單步檢視狀態。"],
          notWhen: ["動態修改任務文字方向或約束條件：請改用 <code>Agent Steering</code>。"]
        },
        "ag:running-now": {
          title: "Running Now Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>即時運作中任務 (2)</span><span style='font-size:11px;color:#38bdf8;'>● Live</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>• <b>Doc-Sync</b> (執行 18s · 進度 75%)<br>• <b>Log-Audit</b> (執行 4s · 掃描中)</div></div>",
          when: ["在側邊欄或頂部狀態列顯示當前正在背景或前景運作的 Agent 任務清單。", "讓使用者隨時掌握系統忙碌狀況並可點擊進入。"],
          notWhen: ["尚未開始執行、正在排隊等待的任務：請改用 <code>Agent Queue</code>。"]
        },
        "ag:scheduled-runs": {
          title: "Scheduled Runs Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>定時排程自動化任務 (Cron)</div><div class='ag-sub'>管理觸發週期、上次結果與啟用開關</div></div><div style='display:flex;justify-content:space-between;align-items:center;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;font-size:12px;color:#cbd5e1;'><span>🕒 每日 08:00 · Vault 健康檢查</span><span style='color:#34d399;'>下次 12h 後</span></div></div>",
          when: ["設定與管理週期性背景自動化任務（如每日晨報、每週安全巡檢）。", "支援一鍵立即觸發測試或暫停排程。"],
          notWhen: ["單次即時觸發並排隊的任務：請改用 <code>Agent Queue</code>。"]
        },
        "ag:trace-waterfall": {
          title: "Trace Waterfall Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>分散式追蹤瀑布流 (Trace)</span><span style='font-size:11px;color:#7dd3fc;'>總計 1,420ms</span></div><div style='font-size:11px;color:#cbd5e1;display:flex;flex-direction:column;gap:3px;background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;'><div style='display:flex;align-items:center;gap:6px;'><span style='width:65px;'>LLM Plan</span><div style='height:7px;width:45%;background:#a78bfa;border-radius:3px;'></div><span>620ms</span></div><div style='display:flex;align-items:center;gap:6px;'><span style='width:65px;'>SQL Query</span><div style='height:7px;width:25%;margin-left:45%;background:#38bdf8;border-radius:3px;'></div><span>340ms</span></div></div></div>",
          when: ["以 OpenTelemetry 瀑布圖形式深度剖析單次請求底下所有 LLM 與工具呼叫的精確延遲。", "定位序列化瓶頸與冗餘呼叫。"],
          notWhen: ["關注 Token 與金額成本累加而非時間：請改用 <code>Cost Waterfall</code>。"]
        },
        "ag:billing-schedule": {
          title: "Billing Schedule Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>帳單週期與預估扣款</span><span style='font-size:12px;color:#34d399;font-weight:700;'>$148.50</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>計費週期：11/01 – 11/30 · 下次結算日：12/01（已含 Team 授權）</div></div>",
          when: ["SaaS 或 AI 平台帳務中心，清楚呈現當前計費週期、預估金額與結算日期。", "減少月底帳單突襲（Bill Shock）。"],
          notWhen: ["純即時配額百分比進度條：請改用 <code>Usage Meter</code>。"]
        },
        "ag:breakdown-chart": {
          title: "Breakdown Chart Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>資源佔比拆解圖 (Breakdown)</div><div class='ag-sub'>呈現各類別對總量的貢獻比例</div></div><div style='height:10px;border-radius:999px;overflow:hidden;display:flex;background:#020617;'><div style='width:52%;background:#38bdf8;'></div><div style='width:31%;background:#a78bfa;'></div><div style='width:17%;background:#34d399;'></div></div><div class='ag-sub'>推理 52% · 檢索嵌入 31% · 評估審查 17%</div></div>",
          when: ["分析總費用、總 Token 或總錯誤數是由哪幾個子類別構成。", "替代容易失真的圓餅圖，提供更精確的長度對比。"],
          notWhen: ["嵌入表格儲存格或極窄卡片內的迷你條：請改用 <code>Compact Breakdown</code>。"]
        },
        "ag:compact-breakdown": {
          title: "Compact Breakdown Pro 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>緊湊型迷你拆解條</div><div class='ag-sub'>適合嵌入表格欄或摘要卡</div></div><div style='width:130px;display:flex;flex-direction:column;gap:3px;'><div style='height:6px;border-radius:999px;overflow:hidden;display:flex;'><div style='width:70%;background:#34d399;'></div><div style='width:30%;background:#f87171;'></div></div><div style='font-size:10px;color:#94a3b8;display:flex;justify-content:space-between;'><span>成功 70%</span><span>失敗 30%</span></div></div></div>",
          when: ["空間高度受限的表格欄位或清單項目中，快速展示二元或三元比例分佈。", "不佔用額外標題與圖例空間。"],
          notWhen: ["儀表板主圖表區需要完整圖例與懸停明細：請改用 <code>Breakdown Chart</code>。"]
        },
        "ag:data-table": {
          title: "Data Table Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>企業級資料表格 (排序 / 篩選 / 批次)</div><div class='ag-sub'>支援固定欄與多選操作</div></div><div style='font-size:11px;background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;color:#cbd5e1;display:grid;grid-template-columns:1.2fr 1fr .8fr;gap:4px;'><span style='color:#64748b;'>任務名稱 ▾</span><span style='color:#64748b;'>狀態</span><span style='color:#64748b;'>耗時</span><span>Vault-Lint</span><span style='color:#34d399;'>PASS</span><span>1.2s</span><span>S6-Align</span><span style='color:#7dd3fc;'>RUN</span><span>4.8s</span></div></div>",
          when: ["呈現數十至上千筆結構化紀錄，需要排序、欄位篩選、分頁與批次勾選。", "需要跨欄精確比較數值。"],
          notWhen: ["僅有少量項目且強調視覺卡片排版：請改用 <code>Card</code> 網格。"]
        },
        "ag:kpi-chart": {
          title: "KPI Chart Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;align-items:baseline;'><span class='ag-label'>任務一次通過率</span><span style='font-size:18px;font-weight:800;color:#34d399;'>94.2% <span style='font-size:11px;'>▲ +3.1%</span></span></div><div style='height:24px;display:flex;align-items:flex-end;gap:4px;'><div style='flex:1;height:40%;background:#1e293b;border-radius:2px;'></div><div style='flex:1;height:55%;background:#1e293b;border-radius:2px;'></div><div style='flex:1;height:70%;background:#38bdf8;border-radius:2px;'></div><div style='flex:1;height:95%;background:#34d399;border-radius:2px;'></div></div></div>",
          when: ["儀表板頂部同時呈現核心 KPI 數字、環比漲跌幅與迷你走勢圖（Sparkline）。", "讓決策者兼顧現況與近期方向。"],
          notWhen: ["只需顯示單一數字無須走勢圖：請改用 <code>Stat Card</code>。", "需要精細座標軸與多條線比較：請改用 <code>Trend Chart</code>。"]
        },
        "ag:metering-chart": {
          title: "Metering Chart Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>每日 Token 消耗計量</span><span style='font-size:11px;color:#7dd3fc;'>本月累計 14.2M</span></div><div style='height:28px;display:flex;align-items:flex-end;gap:3px;background:#020617;padding:5px 8px;border-radius:6px;border:1px solid #1e293b;'><div style='flex:1;height:35%;background:#38bdf8;'></div><div style='flex:1;height:60%;background:#38bdf8;'></div><div style='flex:1;height:90%;background:#a78bfa;'></div><div style='flex:1;height:50%;background:#38bdf8;'></div><div style='flex:1;height:75%;background:#38bdf8;'></div></div></div>",
          when: ["追蹤 API 呼叫次數、Token 消耗量或運算秒數隨時間（日/時）的計量長條圖。", "快速識別用量尖峰日。"],
          notWhen: ["事前預估還未發生的速率上限規劃：請改用 <code>Rate Limit Planner</code>。"]
        },
        "ag:model-usage": {
          title: "Model Usage Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>各模型用量與花費分佈</div><div class='ag-sub'>比較呼叫次數、Token 佔比與費用</div></div><div style='font-size:11px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;line-height:1.6;'>• <b>Gemini 4 Medium</b>：64% · $18.20<br>• <b>Claude Sonnet</b>：28% · $24.50<br>• <b>Local Qwen</b>：8% · $0.00</div></div>",
          when: ["盤點多模型架構下各模型的實際調用比例與費用效益，作為路由調整依據。", "驗證高成本模型是否被過度調用。"],
          notWhen: ["讓使用者在對話前挑選要使用哪個模型：請改用 <code>Model Picker</code>。"]
        },
        "ag:project-card": {
          title: "Project Card Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>📁 A23 Data Atlas</span><span style='font-size:11px;padding:1px 7px;border-radius:999px;background:rgba(16,185,129,.16);color:#34d399;'>Active</span></div><div class='ag-sub'>138/138 元件對齊 · 3 位協作 Agent · 更新於 5m 前</div></div>",
          when: ["在工作區首頁網格中總覽多個專案的名稱、運行狀態、成員與進度指標。", "作為點擊進入專案儀表板的入口卡片。"],
          notWhen: ["純顯示單一統計數字：請改用 <code>Stat Card</code>。"]
        },
        "ag:stat-card": {
          title: "Stat Card Pro 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>活躍 Agent 總數</div><div class='ag-sub'>較上週同期 +18%</div></div><div style='font-size:24px;font-weight:800;color:#7dd3fc;'>138</div></div>",
          when: ["突出顯示單一關鍵指標數字與簡短同期比較，提供最乾淨的數據掃視體驗。", "適合 3–4 張並排組成儀表板頂部摘要列。"],
          notWhen: ["需要同時呈現歷史走勢圖線：請改用 <code>KPI Chart</code>。"]
        },
        "ag:trend-chart": {
          title: "Trend Chart Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;'><span class='ag-label'>準確率與延遲趨勢對比</span><span style='font-size:11px;color:#34d399;'>過去 14 天</span></div><svg viewBox='0 0 220 44' style='width:100%;height:44px;background:#020617;border-radius:6px;border:1px solid #1e293b;'><polyline fill='none' stroke='#38bdf8' stroke-width='2' points='8,34 55,28 105,20 155,14 212,8'/><polyline fill='none' stroke='#a78bfa' stroke-width='1.5' stroke-dasharray='3,3' points='8,14 55,18 105,22 155,26 212,30'/></svg></div>",
          when: ["呈現指標隨時間推進的連續變化與多條序列（如準確率 vs 延遲）對比。", "觀察長期改善趨勢或異常拐點。"],
          notWhen: ["單純呈現離散分類的佔比拆解：請改用 <code>Breakdown Chart</code>。"]
        },
        "ag:usage-meter": {
          title: "Usage Meter Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;font-size:12px;'><span class='ag-label'>本月配額用量</span><span style='color:#fbbf24;font-weight:700;'>82% (820k / 1M)</span></div><div style='height:8px;background:#020617;border-radius:999px;overflow:hidden;border:1px solid #1e293b;'><div style='width:82%;height:100%;background:linear-gradient(90deg,#38bdf8,#f59e0b);'></div></div><div class='ag-sub'>接近 85% 警戒閾值時將自動發送通知</div></div>",
          when: ["顯示固定月配額、儲存空間或 API 額度的目前消耗比例與警戒變色提示。", "提醒使用者適時升級方案或控管用量。"],
          notWhen: ["單一對話當下的 Context Window 視窗佔比：請改用 <code>Context Window</code>。"]
        }
});
