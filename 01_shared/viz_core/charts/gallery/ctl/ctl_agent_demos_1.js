// ctl_agent_demos_1.js — Agent Components 舞台展示資料（分片 1/3）
window.A23_AG_CAT1_DEMOS = Object.assign(window.A23_AG_CAT1_DEMOS || {}, {
        "ag:button": {
          title: "Button 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>語意層級 (Variants)</div><div class='ag-sub'>Primary / Secondary / Ghost / Destructive</div></div>" +
            "<div class='ag-row'><button style='background:#2563eb;color:#fff;border:none;padding:5px 11px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;'>Deploy</button>" +
            "<button style='background:#1e293b;color:#e2e8f0;border:1px solid #334155;padding:5px 11px;border-radius:6px;font-size:11px;cursor:pointer;'>Cancel</button>" +
            "<button style='background:transparent;color:#94a3b8;border:none;padding:5px 9px;border-radius:6px;font-size:11px;cursor:pointer;'>Skip</button>" +
            "<button style='background:rgba(239,68,68,.15);color:#f87171;border:1px solid rgba(239,68,68,.35);padding:5px 11px;border-radius:6px;font-size:11px;cursor:pointer;'>Delete</button></div></div>" +
            "<div class='ag-card'><div><div class='ag-label'>非同步狀態 (Loading & Disabled)</div><div class='ag-sub'>防止重複提交，保留寬度避免版面跳動</div></div>" +
            "<div class='ag-row'><button style='background:#1d4ed8;color:#bfdbfe;border:none;padding:5px 11px;border-radius:6px;font-size:11px;display:inline-flex;align-items:center;gap:6px;'>⏳ Running...</button>" +
            "<button disabled style='background:#0f172a;color:#475569;border:1px solid #1e293b;padding:5px 11px;border-radius:6px;font-size:11px;cursor:not-allowed;'>Disabled</button></div></div>",
          when: [
            "觸發明確動作：提交表單、執行 Agent、確認刪除或開啟對話框。",
            "需要區分主次操作：單一畫面僅保留一個 <code>Primary</code> 按鈕，其餘降階為 <code>Secondary</code> 或 <code>Ghost</code>。"
          ],
          notWhen: [
            "純粹頁面跳轉或外部連結：請改用 <code>&lt;a&gt;</code> 連結。",
            "僅含圖示且空間受限的工具列：請改用 <code>Icon Button</code>。",
            "多選一的狀態切換：請改用 <code>Toggle Group</code> 或 <code>Segmented Control</code>。"
          ]
        },
        "ag:card": {
          title: "Card 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:8px;'>" +
              "<div style='display:flex;justify-content:space-between;align-items:center;'><span class='ag-label'>Agent Run #108</span><span style='font-size:10px;padding:2px 7px;border-radius:999px;background:rgba(34,197,94,.15);color:#4ade80;border:1px solid rgba(34,197,94,.3);'>Completed</span></div>" +
              "<div class='ag-sub'>Header + Body + Footer 結構化容器，承載單一實體摘要。</div>" +
              "<div style='display:flex;justify-content:space-between;align-items:center;border-top:1px solid #1e293b;padding-top:7px;font-size:11px;color:#94a3b8;'><span>⏱ 1.4s · 312 tokens</span><span style='color:#38bdf8;cursor:pointer;'>View Trace →</span></div>" +
            "</div>" +
            "<div class='ag-card'><div><div class='ag-label'>可互動卡片 (Interactive Card)</div><div class='ag-sub'>整張卡片可點擊選取，搭配焦點外框</div></div><span style='font-size:11px;color:#38bdf8;'>Selected ✓</span></div>",
          when: [
            "將相關資訊（標題、摘要、操作按鈕）群組為獨立視覺單元。",
            "儀表板 KPI、Agent 任務卡片或網格清單項目。"
          ],
          notWhen: [
            "需要大量欄位比對與排序的結構化資料：請改用 <code>Data Table</code>。",
            "僅需一條細線分隔上下區塊：請改用 <code>Separator</code>。"
          ]
        },
        "ag:command-menu": {
          title: "Command Menu Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div style='display:flex;align-items:center;gap:8px;background:#020617;border:1px solid #334155;border-radius:6px;padding:6px 9px;font-size:11px;color:#94a3b8;'><span>⌘</span><span style='color:#e2e8f0;'>run agent</span><span style='margin-left:auto;font-size:10px;background:#1e293b;padding:1px 5px;border-radius:4px;'>ESC</span></div>" +
              "<div style='font-size:11px;color:#cbd5e1;display:flex;flex-direction:column;gap:3px;'>" +
                "<div style='display:flex;justify-content:space-between;padding:4px 7px;background:rgba(56,189,248,.14);border-radius:5px;'><span>▶ Run Agent Pipeline</span><span style='color:#64748b;'>⌘R</span></div>" +
                "<div style='display:flex;justify-content:space-between;padding:4px 7px;'><span>🔍 Search Vault Notes</span><span style='color:#64748b;'>⌘P</span></div>" +
              "</div>" +
            "</div>",
          when: [
            "鍵盤優先的全局快速啟動器（<code>⌘K</code>），支援模糊搜尋與多層子命令。",
            "高階用戶快速切換工作區、執行指令或跳轉頁面。"
          ],
          notWhen: [
            "單純針對某個按鈕展開 3-5 個選項：請改用 <code>Dropdown Menu</code>。",
            "表單內的單選/多選欄位：請改用 <code>Combobox</code>。"
          ]
        },
        "ag:context-menu": {
          title: "Context Menu 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div class='ag-sub'>右鍵點擊畫布節點或檔案列時於游標處展開</div>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:7px;padding:5px;width:185px;font-size:11px;color:#cbd5e1;box-shadow:0 8px 20px rgba(0,0,0,.45);'>" +
                "<div style='padding:4px 8px;border-radius:4px;background:rgba(56,189,248,.14);color:#f8fafc;display:flex;justify-content:space-between;'><span>Copy Node ID</span><span style='color:#64748b;'>⌘C</span></div>" +
                "<div style='padding:4px 8px;'>Duplicate Branch</div>" +
                "<div style='height:1px;background:#1e293b;margin:3px 0;'></div>" +
                "<div style='padding:4px 8px;color:#f87171;'>Delete Node</div>" +
              "</div>" +
            "</div>",
          when: [
            "畫布節點、檔案樹或表格列上的右鍵快捷操作。",
            "減少常駐工具列按鈕數量，把次要動作收進右鍵選單。"
          ],
          notWhen: [
            "行動裝置或觸控優先介面（右鍵難以發現）。",
            "核心主要操作：必須保留在明顯按鈕或 <code>Dropdown Menu</code> 中。"
          ]
        },
        "ag:dialog": {
          title: "Dialog 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:8px;padding:10px 12px;'>" +
                "<div class='ag-label'>確認刪除 Agent 工作區？</div>" +
                "<div class='ag-sub' style='margin:4px 0 8px 0;'>此操作無法復原，將永久移除所有執行紀錄。</div>" +
                "<div style='display:flex;justify-content:flex-end;gap:6px;'>" +
                  "<span style='padding:4px 9px;border-radius:5px;background:#1e293b;color:#cbd5e1;font-size:11px;'>取消</span>" +
                  "<span style='padding:4px 9px;border-radius:5px;background:#dc2626;color:#fff;font-size:11px;font-weight:600;'>確認刪除</span>" +
                "</div>" +
              "</div>" +
            "</div>",
          when: [
            "高風險不可逆操作（刪除、重置、發布）的強制二次確認。",
            "需要阻斷背景操作並聚焦完成的短表單或設定彈窗。"
          ],
          notWhen: [
            "非阻斷式的簡短提示或補充說明：請改用 <code>Popover</code> 或 <code>Toast</code>。",
            "需要與背景內容同時對照編輯的長表單：請改用側邊 <code>Drawer</code> 或獨立頁面。"
          ]
        },
        "ag:dropdown-menu": {
          title: "Dropdown Menu 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div class='ag-row' style='justify-content:space-between;'><span class='ag-label'>操作選單 (Action Menu)</span><span style='padding:3px 9px;background:#1e293b;border:1px solid #334155;border-radius:6px;font-size:11px;color:#e2e8f0;'>Actions ▾</span></div>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:7px;padding:4px;font-size:11px;color:#cbd5e1;'>" +
                "<div style='padding:4px 8px;border-radius:4px;background:rgba(56,189,248,.14);'>✏️ Edit Prompt</div>" +
                "<div style='padding:4px 8px;'>📋 Export JSON</div>" +
                "<div style='padding:4px 8px;color:#f87171;'>🗑 Archive</div>" +
              "</div>" +
            "</div>",
          when: [
            "點擊按鈕後展開一組動作清單（編輯、匯出、封存）或嵌套子選單。",
            "工具列空間有限，需收納多個次要動作。"
          ],
          notWhen: [
            "表單欄位中挑選一個值：請改用 <code>Select</code> 或 <code>Combobox</code>。",
            "僅有 2-3 個高頻切換選項：請改用 <code>Toggle Group</code>。"
          ]
        },
        "ag:filter-menu": {
          title: "Filter Menu 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div class='ag-row'><span style='padding:3px 8px;border-radius:999px;background:rgba(56,189,248,.15);color:#7dd3fc;border:1px solid rgba(56,189,248,.35);font-size:11px;'>Status: Running ×</span><span style='padding:3px 8px;border-radius:999px;background:#1e293b;color:#cbd5e1;font-size:11px;'>+ Filter</span></div>" +
              "<div class='ag-sub'>支援多條件組合（Status / Model / Date）與即時清除</div>" +
            "</div>",
          when: [
            "列表、日誌或儀表板需要多維度條件篩選與已選標籤顯示。",
            "讓用戶快速疊加與移除篩選條件而不佔用過多版面。"
          ],
          notWhen: [
            "只有單一關鍵字搜尋：直接使用搜尋輸入框即可。",
            "固定 2-4 個互斥視圖切換：請改用 <code>Tabs</code> 或 <code>Segmented Control</code>。"
          ]
        },
        "ag:hover-card": {
          title: "Hover Card 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div class='ag-sub'>滑鼠懸停於 <span style='color:#38bdf8;text-decoration:underline;cursor:pointer;'>@ResearchAgent</span> 時預覽摘要</div>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:8px;padding:8px 10px;font-size:11px;'>" +
                "<div style='font-weight:700;color:#f8fafc;'>ResearchAgent · v2.4</div>" +
                "<div style='color:#94a3b8;margin-top:2px;'>專責 arXiv 雙角檢索與因果摘要，平均延遲 1.2s。</div>" +
              "</div>" +
            "</div>",
          when: [
            "滑鼠懸停在連結、@提及或節點名稱時，預覽豐富卡片資訊。",
            "讓用戶不必跳轉頁面即可確認對象背景。"
          ],
          notWhen: [
            "僅需顯示一行簡短文字或快捷鍵提示：請改用 <code>Tooltip</code>。",
            "內含表單輸入或必須點擊才能操作的內容：請改用 <code>Popover</code>。"
          ]
        },
        "ag:icon-button": {
          title: "Icon Button 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>工具列圖示按鈕</div><div class='ag-sub'>強制搭配 <code>aria-label</code> 與 Tooltip</div></div>" +
            "<div class='ag-row'>" +
              "<button title='Copy' style='width:30px;height:30px;border-radius:7px;background:#1e293b;border:1px solid #334155;color:#e2e8f0;cursor:pointer;'>📋</button>" +
              "<button title='Refresh' style='width:30px;height:30px;border-radius:7px;background:#1e293b;border:1px solid #334155;color:#e2e8f0;cursor:pointer;'>↻</button>" +
              "<button title='Settings' style='width:30px;height:30px;border-radius:7px;background:transparent;border:1px solid transparent;color:#94a3b8;cursor:pointer;'>⚙️</button>" +
            "</div></div>",
          when: [
            "空間緊湊的工具列、卡片角落或輸入框內的輔助動作（複製、重整、關閉）。",
            "圖示語意為業界通用標準，且懸停有 <code>Tooltip</code> 輔助說明。"
          ],
          notWhen: [
            "高風險或語意模糊的動作：請改用含文字標籤的 <code>Button</code>。",
            "主要 CTA（Call to Action）按鈕：文字標籤能顯著提升點擊率與可讀性。"
          ]
        },
        "ag:kbd": {
          title: "Kbd 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>鍵盤快捷鍵標記</div><div class='ag-sub'>組合鍵與單鍵視覺區隔</div></div>" +
            "<div class='ag-row' style='font-size:11px;color:#cbd5e1;'>" +
              "<kbd style='background:#1e293b;border:1px solid #475569;border-bottom-width:2px;border-radius:5px;padding:2px 6px;font-family:monospace;'>⌘</kbd><span>+</span>" +
              "<kbd style='background:#1e293b;border:1px solid #475569;border-bottom-width:2px;border-radius:5px;padding:2px 6px;font-family:monospace;'>K</kbd>" +
              "<span style='margin-left:8px;color:#64748b;'>或</span>" +
              "<kbd style='background:#1e293b;border:1px solid #475569;border-bottom-width:2px;border-radius:5px;padding:2px 6px;font-family:monospace;'>Esc</kbd>" +
            "</div></div>",
          when: [
            "在選單項目、Tooltip 或說明文件中標示鍵盤快捷鍵。",
            "引導進階用戶使用鍵盤導覽或觸發命令面板。"
          ],
          notWhen: [
            "表示一般系統標籤或狀態：請改用 <code>Badge</code>。",
            "可點擊觸發動作的按鈕：請改用 <code>Button</code>。"
          ]
        },
        "ag:pagination": {
          title: "Pagination 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>分頁導覽列</div><div class='ag-sub'>顯示總頁數、省略號與當前頁碼</div></div>" +
            "<div class='ag-row' style='font-size:11px;'>" +
              "<span style='padding:4px 8px;border-radius:5px;background:#1e293b;color:#94a3b8;'>‹</span>" +
              "<span style='padding:4px 8px;border-radius:5px;background:#2563eb;color:#fff;font-weight:700;'>1</span>" +
              "<span style='padding:4px 8px;border-radius:5px;background:#0f172a;color:#cbd5e1;'>2</span>" +
              "<span style='padding:4px 8px;color:#64748b;'>…</span>" +
              "<span style='padding:4px 8px;border-radius:5px;background:#0f172a;color:#cbd5e1;'>12</span>" +
              "<span style='padding:4px 8px;border-radius:5px;background:#1e293b;color:#94a3b8;'>›</span>" +
            "</div></div>",
          when: [
            "大型資料表、搜尋結果或日誌清單需要精確跳轉特定頁碼。",
            "需要讓用戶掌握總資料量與目前所在位置。"
          ],
          notWhen: [
            "串流對話或動態訊息流：請改用無限捲動或「載入更多」。",
            "層級式路徑導覽：請改用 <code>Breadcrumb</code>。"
          ]
        },
        "ag:popover": {
          title: "Popover 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div class='ag-row' style='justify-content:space-between;'><span class='ag-label'>參數微調浮層</span><span style='padding:3px 8px;background:#1e293b;border:1px solid #334155;border-radius:6px;font-size:11px;color:#7dd3fc;'>⚙ Temp: 0.7</span></div>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:7px;padding:8px 10px;font-size:11px;color:#cbd5e1;'>" +
                "<div style='display:flex;justify-content:space-between;margin-bottom:4px;'><span>Temperature</span><span style='color:#38bdf8;'>0.70</span></div>" +
                "<div style='height:4px;background:#1e293b;border-radius:999px;overflow:hidden;'><div style='width:70%;height:100%;background:#38bdf8;'></div></div>" +
              "</div>" +
            "</div>",
          when: [
            "點擊觸發元素後，於鄰近位置展開輕量表單、參數滑桿或說明面板。",
            "不需阻斷整個畫面的局部設定或快速編輯。"
          ],
          notWhen: [
            "僅顯示純文字提示：請改用 <code>Tooltip</code>。",
            "需要強制用戶回應的關鍵決策：請改用 <code>Dialog</code>。"
          ]
        },
        "ag:profile-menu": {
          title: "Profile Menu 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div style='display:flex;align-items:center;gap:8px;'>" +
                "<span style='width:28px;height:28px;border-radius:999px;background:#2563eb;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;'>KL</span>" +
                "<div><div class='ag-label'>Ken Lin · Pro Plan</div><div class='ag-sub'>切換工作區 / 主題 / 登出</div></div>" +
              "</div>" +
            "</div>",
          when: [
            "頂部導覽列右上角，集中收納帳號資訊、工作區切換、偏好設定與登出。",
            "減少導覽列常駐項目，維持介面簡潔。"
          ],
          notWhen: [
            "一般頁面內的物件操作選單：請改用 <code>Dropdown Menu</code>。"
          ]
        },
        "ag:resizable": {
          title: "Resizable 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div class='ag-sub'>拖曳中間分隔把手調整左右面板比例</div>" +
              "<div style='display:flex;height:48px;border:1px solid #334155;border-radius:6px;overflow:hidden;font-size:11px;'>" +
                "<div style='width:38%;background:#0f172a;display:flex;align-items:center;justify-content:center;color:#94a3b8;'>Sidebar (38%)</div>" +
                "<div style='width:4px;background:#334155;cursor:col-resize;'></div>" +
                "<div style='flex:1;background:#020617;display:flex;align-items:center;justify-content:center;color:#cbd5e1;'>Main Canvas (62%)</div>" +
              "</div>" +
            "</div>",
          when: [
            "IDE、雙欄對話與程式碼預覽、或需要用戶自訂面板寬高比的複合工作區。"
          ],
          notWhen: [
            "固定比例即可滿足的簡單卡片或行動裝置窄螢幕。"
          ]
        },
        "ag:scroll-area": {
          title: "Scroll Area 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div class='ag-label'>自訂捲軸容器 (Custom Scrollbar)</div>" +
              "<div style='height:54px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:6px;padding:6px 8px;font-size:11px;color:#94a3b8;line-height:1.5;'>" +
                "Line 01: [INFO] Agent initialized<br>Line 02: [TOOL] read_file(AGENTS.md)<br>Line 03: [PASS] Gate check ok<br>Line 04: [DONE] Output sintered" +
              "</div>" +
            "</div>",
          when: [
            "長清單、日誌視窗或側邊欄需要跨瀏覽器一致的細緻捲軸樣式。",
            "固定高度區塊內捲動，避免撐破外層版面。"
          ],
          notWhen: [
            "整頁主體捲動：應保留瀏覽器原生捲軸以維持最佳效能與無障礙體驗。"
          ]
        },
        "ag:separator": {
          title: "Separator 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div style='display:flex;align-items:center;gap:8px;font-size:11px;color:#cbd5e1;'><span>Run</span><span style='width:1px;height:14px;background:#334155;'></span><span>Inspect</span><span style='width:1px;height:14px;background:#334155;'></span><span>Export</span></div>" +
              "<div style='height:1px;background:#1e293b;margin:2px 0;'></div>" +
              "<div class='ag-sub'>水平與垂直語意分隔線（<code>role=\"separator\"</code>）</div>" +
            "</div>",
          when: [
            "在選單、工具列或表單區塊之間建立清晰的視覺與語意分界。"
          ],
          notWhen: [
            "單純靠留白（Whitespace）即可區分群組時，避免過度使用線條造成視覺雜訊。"
          ]
        },
        "ag:toggle-group": {
          title: "Toggle Group 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>互斥視圖切換</div><div class='ag-sub'>Code / Preview / Split</div></div>" +
            "<div style='display:inline-flex;background:#020617;border:1px solid #334155;border-radius:7px;padding:2px;font-size:11px;'>" +
              "<span style='padding:3px 9px;border-radius:5px;background:#2563eb;color:#fff;font-weight:600;'>Preview</span>" +
              "<span style='padding:3px 9px;color:#94a3b8;'>Code</span>" +
              "<span style='padding:3px 9px;color:#94a3b8;'>Split</span>" +
            "</div></div>",
          when: [
            "2-5 個同層級選項的即時切換（如檢視模式、對齊方式、時間粒度）。"
          ],
          notWhen: [
            "選項超過 5 個或名稱過長：請改用 <code>Select</code>。",
            "需要頁面級路由切換與獨立內容區：請改用 <code>Tabs</code>。"
          ]
        },
        "ag:tooltip": {
          title: "Tooltip 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>懸停簡短提示</div><div class='ag-sub'>延遲顯示純文字與快捷鍵，不含互動元素</div></div>" +
            "<div style='position:relative;display:inline-flex;flex-direction:column;align-items:center;'>" +
              "<span style='background:#020617;border:1px solid #475569;color:#f8fafc;font-size:10px;padding:3px 7px;border-radius:5px;margin-bottom:4px;'>Copy ID (⌘C)</span>" +
              "<span style='padding:3px 8px;background:#1e293b;border-radius:5px;font-size:11px;color:#cbd5e1;'>📋</span>" +
            "</div></div>",
          when: [
            "為純圖示按鈕或截斷文字補充簡短說明與快捷鍵。"
          ],
          notWhen: [
            "包含連結、按鈕或大段說明：請改用 <code>Popover</code> 或 <code>Hover Card</code>。",
            "關鍵錯誤訊息或必填提示：應直接顯示於欄位旁，勿藏在 Tooltip。"
          ]
        },
        "ag:tree-view": {
          title: "Tree View 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:4px;font-size:11px;color:#cbd5e1;'>" +
              "<div>▾ 📁 00-System</div>" +
              "<div style='padding-left:14px;'>▾ 📁 060-Scripts</div>" +
              "<div style='padding-left:28px;color:#7dd3fc;'>📄 html_gate_scan.py</div>" +
              "<div style='padding-left:14px;color:#94a3b8;'>▸ 📁 100-Constitution</div>" +
            "</div>",
          when: [
            "檔案總管、知識庫目錄、或具父子巢狀結構的 Agent 任務樹。"
          ],
          notWhen: [
            "扁平無層級的清單：請改用一般列表或 <code>Data Table</code>。",
            "僅需顯示當前路徑：請改用 <code>Breadcrumb</code>。"
          ]
        },
        "ag:checkbox": {
          title: "Checkbox 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:8px;'>" +
              "<div><div class='ag-label'>核取狀態 (Checked / Unchecked / Indeterminate)</div><div class='ag-sub'>支援全選父節點之部分選取（−）三態</div></div>" +
              "<div class='ag-row' style='gap:14px;font-size:13px;color:#e2e8f0;'>" +
                "<span style='display:inline-flex;align-items:center;gap:6px;'><span style='width:16px;height:16px;border-radius:4px;background:#2563eb;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;'>✓</span>已勾選</span>" +
                "<span style='display:inline-flex;align-items:center;gap:6px;'><span style='width:16px;height:16px;border-radius:4px;background:#0f172a;border:1.5px solid #475569;display:inline-block;'></span>未勾選</span>" +
                "<span style='display:inline-flex;align-items:center;gap:6px;'><span style='width:16px;height:16px;border-radius:4px;background:#2563eb;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;'>−</span>部分選取</span>" +
              "</div>" +
            "</div>" +
            "<div class='ag-card'><div><div class='ag-label'>群組與禁用態 (Group & Disabled)</div><div class='ag-sub'>搭配標籤說明與唯讀鎖定</div></div><span style='display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#64748b;'><span style='width:16px;height:16px;border-radius:4px;background:#1e293b;border:1px solid #334155;display:inline-flex;align-items:center;justify-content:center;font-size:11px;'>✓</span>已鎖定</span></div>",
          when: [
            "從清單中同時複選多個獨立選項（如權限勾選、批次選取列）。",
            "需要單一同意條款確認，或樹狀結構的 <code>Indeterminate</code> 部分選取。"
          ],
          notWhen: [
            "即時生效的雙態系統設定：請改用 <code>Switch</code>。",
            "多選一的互斥選項：請改用 <code>Radio</code> 或 <code>Segmented Control</code>。"
          ]
        },
        "ag:color-picker": {
          title: "Color Picker 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:8px;'>" +
              "<div><div class='ag-label'>色票與 Hex 輸入 (Swatches & Hex)</div><div class='ag-sub'>支援預設色票點選與精確 Hex 色碼輸入</div></div>" +
              "<div class='ag-row'>" +
                "<span style='width:20px;height:20px;border-radius:5px;background:#38bdf8;border:2px solid #fff;'></span>" +
                "<span style='width:20px;height:20px;border-radius:5px;background:#818cf8;'></span>" +
                "<span style='width:20px;height:20px;border-radius:5px;background:#34d399;'></span>" +
                "<span style='width:20px;height:20px;border-radius:5px;background:#f59e0b;'></span>" +
                "<span style='width:20px;height:20px;border-radius:5px;background:#f43f5e;'></span>" +
                "<span style='margin-left:auto;background:#020617;border:1px solid #334155;border-radius:5px;padding:3px 8px;font-size:12px;font-family:monospace;color:#e2e8f0;'>#38BDF8</span>" +
              "</div>" +
            "</div>" +
            "<div class='ag-card'><div><div class='ag-label'>色盤與透明度 (Spectrum + Alpha)</div><div class='ag-sub'>HSV 漸層選色搭配 Alpha 滑桿</div></div><div style='width:96px;height:14px;border-radius:999px;background:linear-gradient(90deg,#ef4444,#eab308,#22c55e,#3b82f6,#a855f7);border:1px solid #334155;'></div></div>",
          when: [
            "需要自訂主題色、標籤色彩、圖表序列顏色或畫布筆刷。",
            "需同時提供預設安全色票與進階 Hex/RGB 數值微調。"
          ],
          notWhen: [
            "僅在有限 3–5 個固定語意色中挑選：請改用 <code>Select</code> 或色票 <code>Toggle Group</code>。",
            "挑選文字或數值設定：請改用對應表單控制項。"
          ]
        },
        "ag:combobox": {
          title: "Combobox Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>可搜尋下拉選單 (Searchable Select)</div><div class='ag-sub'>輸入即時過濾大量選項，支援鍵盤上下選取</div></div>" +
              "<div style='background:#020617;border:1px solid #38bdf8;border-radius:6px;padding:6px 10px;font-size:13px;color:#e2e8f0;display:flex;justify-content:space-between;'><span>🔍 claude-3.7-sonnet</span><span style='color:#64748b;'>▾</span></div>" +
              "<div style='background:#020617;border:1px solid #1e293b;border-radius:6px;padding:4px;font-size:12px;color:#cbd5e1;'>" +
                "<div style='padding:4px 8px;background:rgba(56,189,248,.16);border-radius:4px;color:#7dd3fc;'>✓ claude-3.7-sonnet · Anthropic</div>" +
                "<div style='padding:4px 8px;color:#94a3b8;'>gpt-4o · OpenAI</div>" +
              "</div>" +
            "</div>",
          when: [
            "選項超過 10 筆（如模型清單、國家、成員指派），需要打字即時搜尋。",
            "支援非同步遠端搜尋或自訂選項內嵌圖示／Avatar。"
          ],
          notWhen: [
            "僅有 2–5 個固定選項：請改用 <code>Segmented Control</code> 或 <code>Select</code>。",
            "需要同時選取並以膠囊呈現多個項目：請改用 <code>Tag Input</code>。"
          ]
        },
        "ag:date-picker": {
          title: "Date Picker 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>單日選取與月曆彈窗 (Calendar Popover)</div><div class='ag-sub'>支援快捷鍵輸入與不可選日期禁用</div></div>" +
              "<div class='ag-row' style='justify-content:space-between;background:#020617;border:1px solid #334155;border-radius:6px;padding:6px 10px;font-size:13px;color:#e2e8f0;'><span>📅 2026-11-23</span><span style='font-size:11px;color:#38bdf8;'>今天</span></div>" +
              "<div style='display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center;font-size:11px;color:#94a3b8;'>" +
                "<span>21</span><span>22</span><span style='background:#2563eb;color:#fff;border-radius:4px;font-weight:700;'>23</span><span>24</span><span>25</span><span>26</span><span>27</span>" +
              "</div>" +
            "</div>",
          when: [
            "選擇單一特定日期（如排程執行日、截止日期、生日）。",
            "需要對照星期幾與月份結構時。"
          ],
          notWhen: [
            "選取起訖時間區間：請改用 <code>Date Range Picker Pro</code>。",
            "僅需輸入小時與分鐘：請改用 <code>Time Picker</code>。"
          ]
        },
        "ag:date-range-picker": {
          title: "Date Range Picker Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>雙月曆區間與快捷預設 (Range & Presets)</div><div class='ag-sub'>常用於儀表板與帳務報表篩選</div></div>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:6px;padding:6px 10px;font-size:13px;color:#e2e8f0;display:flex;justify-content:space-between;'><span>📅 2026-11-01 → 2026-11-23</span><span style='color:#94a3b8;'>23 天</span></div>" +
              "<div class='ag-row'><span style='font-size:11px;padding:2px 8px;border-radius:5px;background:rgba(56,189,248,.16);color:#7dd3fc;border:1px solid rgba(56,189,248,.35);'>近 7 天</span><span style='font-size:11px;padding:2px 8px;border-radius:5px;background:#1e293b;color:#cbd5e1;'>近 30 天</span><span style='font-size:11px;padding:2px 8px;border-radius:5px;background:#1e293b;color:#cbd5e1;'>本月</span></div>" +
            "</div>",
          when: [
            "查詢跨日統計指標、日誌區間或帳單週期（Start → End）。",
            "提供「近 7 天 / 近 30 天 / 本季」快捷區間切換。"
          ],
          notWhen: [
            "只需單一截止日或出發日：請改用 <code>Date Picker</code>。",
            "僅有固定 3 個時間粒度切換：請改用 <code>Segmented Control</code>。"
          ]
        },
        "ag:dropzone": {
          title: "Dropzone Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:8px;'>" +
              "<div><div class='ag-label'>拖放上傳與進度條 (Drag & Drop)</div><div class='ag-sub'>支援多檔拖入、MIME 格式驗證與即時進度</div></div>" +
              "<div style='border:1.5px dashed #38bdf8;background:rgba(56,189,248,.06);border-radius:8px;padding:12px;text-align:center;font-size:12px;color:#cbd5e1;'>⬆ 拖放 PDF / JSON / PNG 至此，或 <span style='color:#38bdf8;text-decoration:underline;'>瀏覽檔案</span></div>" +
              "<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#94a3b8;background:#020617;padding:5px 9px;border-radius:6px;'><span>📄 dataset_v2.jsonl (2.4 MB)</span><span style='color:#34d399;'>100% ✓</span></div>" +
            "</div>",
          when: [
            "上傳知識庫文件、批次資料集、圖片或設定檔至 Agent。",
            "需要顯示多檔案上傳佇列、格式限制與失敗重試。"
          ],
          notWhen: [
            "僅為對話框附帶單張截圖：可使用精簡的 <code>Chat Composer</code> 附件鈕。",
            "貼上純文字程式碼片段：請改用 <code>Text Area</code>。"
          ]
        },
        "ag:form-field": {
          title: "Form Field 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'>" +
              "<div><div class='ag-label'>標籤 + 控制項 + 驗證訊息 (Wrapper)</div><div class='ag-sub'>統一管理必填標記、輔助提示與錯誤回饋</div></div>" +
              "<div style='font-size:12px;font-weight:600;color:#e2e8f0;'>API Endpoint <span style='color:#f87171;'>*</span></div>" +
              "<div style='background:#020617;border:1px solid #ef4444;border-radius:6px;padding:5px 9px;font-size:12px;color:#fca5a5;'>http://invalid-url</div>" +
              "<div style='font-size:11px;color:#f87171;'>⚠ 必須以 https:// 開頭且不可包含空白</div>" +
            "</div>",
          when: [
            "建構任何正式表單欄位，確保 <code>label</code>、<code>aria-describedby</code> 與錯誤訊息結構一致。",
            "需要顯示字數統計、必填星號或欄位底部說明文字。"
          ],
          notWhen: [
            "工具列內的緊湊搜尋框或行內篩選器：無須額外包裝標籤與說明區。",
            "純展示用唯讀標籤：請直接呈現鍵值對文字。"
          ]
        },
        "ag:integration-picker": {
          title: "Integration Picker Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:8px;'>" +
              "<div><div class='ag-label'>第三方服務串接挑選 (Tool Connectors)</div><div class='ag-sub'>整合圖示、授權狀態與一鍵連結</div></div>" +
              "<div class='ag-row' style='justify-content:space-between;background:#020617;border:1px solid #1e293b;border-radius:6px;padding:7px 10px;font-size:12px;'><span>🐙 GitHub · Repo & PRs</span><span style='color:#34d399;font-size:11px;'>● 已連線</span></div>" +
              "<div class='ag-row' style='justify-content:space-between;background:#020617;border:1px solid #1e293b;border-radius:6px;padding:7px 10px;font-size:12px;'><span>💬 Slack · Channels</span><span style='color:#38bdf8;font-size:11px;'>+ 串接</span></div>" +
            "</div>",
          when: [
            "讓使用者為 Agent 啟用外部工具（GitHub、Slack、Notion、Linear）。",
            "需要同時呈現服務商圖示、連線狀態與授權範圍。"
          ],
          notWhen: [
            "設定單一服務的 API Key 與 Webhook 細節：請改用 <code>Integration Settings Pro</code>。",
            "純粹挑選一般純文字分類：請改用 <code>Select</code> 或 <code>Combobox</code>。"
          ]
        },
        "ag:number-input": {
          title: "Number Input 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>步進微調控制 (Stepper ±)</div><div class='ag-sub'>支援 min / max 邊界鎖定與單位後綴</div></div>" +
            "<div style='display:inline-flex;align-items:center;border:1px solid #334155;border-radius:6px;overflow:hidden;background:#020617;font-size:13px;'>" +
              "<span style='padding:4px 10px;background:#1e293b;color:#cbd5e1;cursor:pointer;'>−</span>" +
              "<span style='padding:4px 12px;color:#f8fafc;font-weight:600;'>4096 <span style='color:#64748b;font-size:11px;'>tok</span></span>" +
              "<span style='padding:4px 10px;background:#1e293b;color:#cbd5e1;cursor:pointer;'>+</span>" +
            "</div></div>" +
            "<div class='ag-card'><div><div class='ag-label'>小數步進 (Temperature)</div><div class='ag-sub'>step=\"0.1\" · 範圍 0.0–2.0</div></div><span style='background:#020617;border:1px solid #334155;border-radius:6px;padding:4px 12px;font-size:13px;font-family:monospace;color:#7dd3fc;'>0.7</span></div>",
          when: [
            "輸入具上下限與固定步進值的數值（如 Max Tokens、Retries、Top-K）。",
            "使用者常透過鍵盤上下鍵或點擊 <code>+</code>/<code>−</code> 快速微調。"
          ],
          notWhen: [
            "輸入電話號碼、郵遞區號或信用卡號（非計量數值）：請改用 <code>Text Field</code>。",
            "只需粗略拉動比例區間：請改用 <code>Slider</code>。"
          ]
        },
        "ag:otp-input": {
          title: "OTP Input 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:8px;'>" +
              "<div><div class='ag-label'>分段一次性驗證碼 (6-Digit OTP)</div><div class='ag-sub'>支援自動跳格、退格回跳與整段貼上填充</div></div>" +
              "<div class='ag-row' style='justify-content:center;gap:6px;'>" +
                "<span style='width:30px;height:36px;display:inline-flex;align-items:center;justify-content:center;background:#020617;border:1px solid #334155;border-radius:6px;font-size:15px;font-weight:700;color:#f8fafc;'>4</span>" +
                "<span style='width:30px;height:36px;display:inline-flex;align-items:center;justify-content:center;background:#020617;border:1px solid #334155;border-radius:6px;font-size:15px;font-weight:700;color:#f8fafc;'>8</span>" +
                "<span style='width:30px;height:36px;display:inline-flex;align-items:center;justify-content:center;background:#020617;border:1.5px solid #38bdf8;border-radius:6px;font-size:15px;font-weight:700;color:#38bdf8;'>2</span>" +
                "<span style='color:#475569;'>—</span>" +
                "<span style='width:30px;height:36px;display:inline-flex;align-items:center;justify-content:center;background:#020617;border:1px solid #1e293b;border-radius:6px;font-size:15px;color:#475569;'>•</span>" +
                "<span style='width:30px;height:36px;display:inline-flex;align-items:center;justify-content:center;background:#020617;border:1px solid #1e293b;border-radius:6px;font-size:15px;color:#475569;'>•</span>" +
                "<span style='width:30px;height:36px;display:inline-flex;align-items:center;justify-content:center;background:#020617;border:1px solid #1e293b;border-radius:6px;font-size:15px;color:#475569;'>•</span>" +
              "</div>" +
            "</div>",
          when: [
            "雙因素驗證（2FA）、簡訊／Email 驗證碼或一次性授權 PIN 碼。",
            "固定長度（4–8 碼）且需逐格清楚核對每位數字。"
          ],
          notWhen: [
            "一般密碼或不定長度 API Token：請改用 <code>Text Field</code>（password 遮罩）。",
            "一般數值計量輸入：請改用 <code>Number Input</code>。"
          ]
        },
        "ag:rating": {
          title: "Rating 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>互動星級評分 (Interactive Stars)</div><div class='ag-sub'>支援懸停預覽、半星與清除重設</div></div><div style='font-size:18px;letter-spacing:2px;color:#fbbf24;'>★★★★<span style='color:#334155;'>★</span></div></div>" +
            "<div class='ag-card'><div><div class='ag-label'>唯讀評價摘要 (Read-only)</div><div class='ag-sub'>顯示平均分數與總評價筆數</div></div><div style='font-size:13px;color:#e2e8f0;'><span style='color:#fbbf24;'>★</span> <b>4.8</b> <span style='color:#94a3b8;'>(124)</span></div></div>",
          when: [
            "收集使用者對 Agent 回覆品質、技能模組或服務滿意度之 1–5 級評價。",
            "在卡片或清單中展示唯讀平均評分。"
          ],
          notWhen: [
            "僅需「讚 / 倒讚」二元快速回饋：請改用 <code>Reaction Bar</code>。",
            "輸入精確百分比或分數：請改用 <code>Number Input</code>。"
          ]
        },
        "ag:segmented-control": {
          title: "Segmented Control 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:8px;'>" +
              "<div><div class='ag-label'>視圖模式切換 (2–5 互斥選項)</div><div class='ag-sub'>單一軌道滑動高亮，即時切換檢視</div></div>" +
              "<div style='display:inline-flex;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:3px;gap:2px;align-self:flex-start;'>" +
                "<span style='padding:4px 12px;border-radius:6px;background:#1e293b;color:#f8fafc;font-size:12px;font-weight:600;'>Preview</span>" +
                "<span style='padding:4px 12px;border-radius:6px;color:#94a3b8;font-size:12px;'>Diff</span>" +
                "<span style='padding:4px 12px;border-radius:6px;color:#94a3b8;font-size:12px;'>Raw JSON</span>" +
              "</div>" +
            "</div>",
          when: [
            "在 2 至 5 個互斥的視圖模式、時間粒度或排序方式間快速切換。",
            "所有選項簡短且希望一次全部攤開讓使用者看見。"
          ],
          notWhen: [
            "選項超過 5 個或文字過長：請改用 <code>Select</code> 或 <code>Combobox</code>。",
            "允許同時複選多個狀態：請改用 <code>Toggle Group</code>。"
          ]
        },
        "ag:select": {
          title: "Select 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>標準單選下拉選單 (Single Select)</div><div class='ag-sub'>支援群組標題、鍵盤導航與自訂項目樣式</div></div>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:6px;padding:6px 10px;font-size:13px;color:#f1f5f9;display:flex;justify-content:space-between;'><span>環境：Production (ap-northeast-1)</span><span style='color:#94a3b8;'>▾</span></div>" +
              "<div style='background:#020617;border:1px solid #1e293b;border-radius:6px;padding:4px;font-size:12px;color:#cbd5e1;'>" +
                "<div style='padding:3px 8px;color:#64748b;font-size:10px;text-transform:uppercase;'>部署環境</div>" +
                "<div style='padding:4px 8px;background:rgba(56,189,248,.14);border-radius:4px;color:#7dd3fc;'>✓ Production</div>" +
                "<div style='padding:4px 8px;'>Staging</div>" +
              "</div>" +
            "</div>",
          when: [
            "表單中從 5–15 個固定選項中單選一項（如時區、語言、部署環境）。",
            "需要節省版面空間，不適合直接全部攤平顯示。"
          ],
          notWhen: [
            "選項超過 15 筆需要打字搜尋：請改用 <code>Combobox Pro</code>。",
            "只有 2 個「開/關」狀態：請改用 <code>Switch</code>。"
          ]
        },
        "ag:switch": {
          title: "Switch 變體",
          cards:
            "<div class='ag-card'><div><div class='ag-label'>即時開關 (Instant Toggle)</div><div class='ag-sub'>切換後立即生效，無須額外點擊儲存</div></div>" +
            "<div class='ag-row' style='gap:12px;'>" +
              "<span style='display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#e2e8f0;'><span style='width:34px;height:18px;border-radius:999px;background:#2563eb;position:relative;display:inline-block;'><span style='width:14px;height:14px;border-radius:999px;background:#fff;position:absolute;right:2px;top:2px;'></span></span>自動執行</span>" +
              "<span style='display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#94a3b8;'><span style='width:34px;height:18px;border-radius:999px;background:#334155;position:relative;display:inline-block;'><span style='width:14px;height:14px;border-radius:999px;background:#cbd5e1;position:absolute;left:2px;top:2px;'></span></span>靜音</span>" +
            "</div></div>",
          when: [
            "單一功能的「啟用 / 停用」即時切換（如暗黑模式、自動儲存、Sandbox 模式）。",
            "開關動作本身即完成設定提交，無須搭配 Save 按鈕。"
          ],
          notWhen: [
            "需要跟著整張表單一起送出才生效的勾選項：請改用 <code>Checkbox</code>。",
            "三個以上的狀態切換：請改用 <code>Segmented Control</code>。"
          ]
        },
        "ag:tag-input": {
          title: "Tag Input 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>標籤輸入與膠囊管理 (Multi-Tag Chips)</div><div class='ag-sub'>支援 Enter 新增、× 移除與建議標籤自動補全</div></div>" +
              "<div style='display:flex;flex-wrap:wrap;gap:5px;align-items:center;background:#020617;border:1px solid #334155;border-radius:6px;padding:6px 8px;'>" +
                "<span style='font-size:12px;padding:2px 8px;border-radius:999px;background:rgba(56,189,248,.16);color:#7dd3fc;border:1px solid rgba(56,189,248,.35);'>domain/sys ×</span>" +
                "<span style='font-size:12px;padding:2px 8px;border-radius:999px;background:rgba(167,139,250,.16);color:#c4b5fd;border:1px solid rgba(167,139,250,.35);'>agent/qa ×</span>" +
                "<span style='font-size:12px;color:#64748b;'>新增標籤...</span>" +
              "</div>" +
            "</div>",
          when: [
            "輸入或挑選多個關鍵字、收件人 Email、技能標籤或過濾條件。",
            "需要讓使用者自由建立新標籤或快速移除已選項目。"
          ],
          notWhen: [
            "僅允許單選一項：請改用 <code>Combobox</code> 或 <code>Select</code>。",
            "純唯讀顯示狀態分類：請改用 <code>Badge</code>。"
          ]
        },
        "ag:text-area": {
          title: "Text Area 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>多行自動延展輸入 (Auto-resize & Counter)</div><div class='ag-sub'>適合長篇 System Prompt、備註與多行指令</div></div>" +
              "<div style='background:#020617;border:1px solid #334155;border-radius:6px;padding:8px 10px;font-size:12px;color:#cbd5e1;line-height:1.5;'>你是一位專精因果推理的架構審計員，請依序檢查三個邊界條件並輸出 JSON...</div>" +
              "<div style='display:flex;justify-content:space-between;font-size:11px;color:#64748b;'><span>自動延展高度</span><span>48 / 2,000 字元</span></div>" +
            "</div>",
          when: [
            "輸入多行長文字（如 System Prompt、錯誤回報描述、PR 審查意見）。",
            "需要即時字數上限提示與隨內容自動長高的編輯區。"
          ],
          notWhen: [
            "單行短字串（如標題、Email、API Key）：請改用 <code>Text Field</code>。",
            "需要語法高亮或行號編輯程式碼：請改用 Code Editor。"
          ]
        },
        "ag:text-field": {
          title: "Text Field 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>單行輸入與前後綴 (Prefix / Clear / Error)</div><div class='ag-sub'>支援圖示前綴、一鍵清除與即時驗證框線</div></div>" +
              "<div style='display:flex;align-items:center;gap:8px;background:#020617;border:1px solid #38bdf8;border-radius:6px;padding:6px 10px;font-size:13px;color:#f1f5f9;'><span>🔗</span><span>https://api.affectui.com/v1</span><span style='margin-left:auto;color:#64748b;cursor:pointer;'>✕</span></div>" +
              "<div style='display:flex;align-items:center;gap:8px;background:#020617;border:1px solid #1e293b;border-radius:6px;padding:6px 10px;font-size:13px;color:#64748b;'><span>🔑</span><span>sk-••••••••••••4f9a</span><span style='margin-left:auto;font-size:11px;color:#94a3b8;'>顯示</span></div>" +
            "</div>",
          when: [
            "收集單行文字資料（名稱、搜尋字串、URL、密碼或金鑰）。",
            "需要前綴單位／圖示、後綴清除鈕或顯示密碼切換。"
          ],
          notWhen: [
            "預期輸入超過一行的段落文字：請改用 <code>Text Area</code>。",
            "純數值加減微調：請改用 <code>Number Input</code>。"
          ]
        },
        "ag:time-picker": {
          title: "Time Picker 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:7px;'>" +
              "<div><div class='ag-label'>時間選取與 12/24 小時制 (HH:MM:SS)</div><div class='ag-sub'>支援滾輪選擇、鍵盤輸入與時區標示</div></div>" +
              "<div style='display:flex;align-items:center;justify-content:space-between;background:#020617;border:1px solid #334155;border-radius:6px;padding:6px 10px;font-size:13px;color:#f8fafc;'>" +
                "<span>🕒 09 : 30 : 00</span><span style='font-size:11px;background:#1e293b;color:#7dd3fc;padding:1px 6px;border-radius:4px;'>UTC+8</span>" +
              "</div>" +
            "</div>",
          when: [
            "設定排程觸發時間（如每日 Cron 執行時刻）、預約時段或精確時分秒。",
            "需要限制可選時間段或切換 12/24 小時制。"
          ],
          notWhen: [
            "選擇年月日日期：請改用 <code>Date Picker</code>。",
            "輸入經過的持續秒數／分鐘數（Duration）：請改用 <code>Number Input</code>。"
          ]
        },
        "ag:change-summary": {
          title: "Change Summary 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>變更摘要卡片 (+14 / ~6 / -2)</div><div class='ag-sub'>任務完成後濃縮呈現檔案與資料異動</div></div><div style='display:flex;gap:8px;font-size:12px;'><span style='padding:2px 8px;border-radius:5px;background:rgba(16,185,129,.15);color:#34d399;'>+14 新增</span><span style='padding:2px 8px;border-radius:5px;background:rgba(56,189,248,.15);color:#7dd3fc;'>~6 修改</span><span style='padding:2px 8px;border-radius:5px;background:rgba(248,113,113,.15);color:#f87171;'>-2 刪除</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>• <code>auth.ts</code> 新增 JWT 刷新閘門<br>• <code>schema.sql</code> 移除廢棄索引</div></div>",
          when: ["Agent 批次修改多個檔案或資料庫紀錄後，需要一份人類 5 秒可掃視的總結。", "發布前或 PR 合併前列出本次變更影響範圍。"],
          notWhen: ["需要逐行檢視程式碼增刪細節：請改用 <code>Inline Diff</code>。", "記錄不可竄改的長期稽核軌跡：請改用 <code>Agent Ledger</code>。"]
        },
        "ag:decision-inbox": {
          title: "Decision Inbox 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>待決策收件匣 (2 筆待拍板)</div><div class='ag-sub'>集中呈現需人類選擇方向的分支事項</div></div><div style='display:flex;justify-content:space-between;align-items:center;background:#020617;padding:7px 10px;border-radius:6px;border:1px solid #334155;font-size:12px;'><span style='color:#f1f5f9;'><b>架構選型</b>：Redis vs SQLite 快取</span><span style='padding:2px 8px;border-radius:4px;background:#2563eb;color:#fff;'>去決定</span></div></div>",
          when: ["非同步任務執行到需要人類拍板選邊站的關鍵決策點。", "有多個 Agent 同時提出不同建議等待統一裁決。"],
          notWhen: ["純單純的危險指令同意/拒絕授權：請改用 <code>Approval Card</code> 或 <code>Permission Request</code>。", "純通知無須操作：請改用 <code>Notification Stack</code>。"]
        },
        "ag:email-draft": {
          title: "Email Draft 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>AI 郵件草稿與語氣調整</div><div class='ag-sub'>支援收件人編輯、語氣切換與一鍵寄出</div></div><div style='background:#020617;border:1px solid #1e293b;border-radius:6px;padding:8px 10px;font-size:12px;color:#cbd5e1;'><div style='color:#94a3b8;margin-bottom:4px;'>To: product@acme.io · 語氣：<span style='color:#7dd3fc;'>專業簡潔</span></div><div>您好，附上本週 Agent 自動化巡檢報告，共修正 3 項潛在風險...</div></div></div>",
          when: ["Agent 代擬外部溝通郵件，寄出前必須由人類審閱與微調。", "需要提供正式／親切／精簡等語氣一鍵改寫功能。"],
          notWhen: ["系統內部純文字長篇寫作與文章潤飾：請改用 <code>Writing Assistant</code>。", "即時聊天訊息輸入：請改用 <code>Chat Composer</code>。"]
        },
        "ag:empty-state": {
          title: "Empty State 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:center;text-align:center;gap:6px;'><div style='font-size:22px;'>📭</div><div class='ag-label'>尚無符合條件的執行紀錄</div><div class='ag-sub'>請嘗試放寬篩選條件，或立即啟動第一個 Agent 任務</div><span style='padding:4px 12px;border-radius:6px;background:#2563eb;color:#fff;font-size:12px;font-weight:600;'>+ 建立任務</span></div>",
          when: ["列表、儀表板或搜尋結果為零筆時，避免留下空白畫面造成困惑。", "引導初次使用的用戶完成第一個建立動作（CTA）。"],
          notWhen: ["資料仍在載入中尚未回傳：請改用 <code>Skeleton</code> 或 <code>Spinner</code>。", "發生系統錯誤或權限失敗：應顯示錯誤狀態與重試按鈕。"]
        },
        "ag:experiment-card": {
          title: "Experiment Card Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;align-items:center;'><span class='ag-label'>Prompt v2 vs v1 A/B 實驗</span><span style='font-size:11px;padding:2px 7px;border-radius:999px;background:rgba(16,185,129,.16);color:#34d399;'>v2 勝出 +12.4%</span></div><div style='display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;'><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #1e293b;color:#94a3b8;'>對照組 v1：準確率 78.2%</div><div style='background:#020617;padding:6px 8px;border-radius:6px;border:1px solid #34d399;color:#e2e8f0;'>實驗組 v2：準確率 90.6%</div></div></div>",
          when: ["比較不同 Prompt 版本、模型參數或檢索策略的評估指標與勝出結論。", "需要在單張卡片內並排對照實驗組與對照組。"],
          notWhen: ["多模型對戰淘汰賽排名：請改用 <code>Judge Bracket</code>。", "純時間序列趨勢對比：請改用 <code>Trend Chart</code>。"]
        },
        "ag:integration-settings": {
          title: "Integration Settings Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;align-items:center;'><span class='ag-label'>GitHub 串接設定</span><span style='font-size:11px;color:#34d399;'>● 已連線</span></div><div style='font-size:12px;color:#cbd5e1;background:#020617;padding:6px 10px;border-radius:6px;border:1px solid #1e293b;'>Webhook: <code>https://api.app/hooks/gh</code> · 權限：<code>repo:read</code></div></div>",
          when: ["設定單一第三方服務的 API Key、Webhook URL 與存取權限範圍。", "提供連線測試與撤銷授權入口。"],
          notWhen: ["從清單中挑選要串接哪一個服務：請改用 <code>Integration Picker</code>。", "管理各 Agent 可呼叫的內部工具矩陣：請改用 <code>Tool Access Map</code>。"]
        },
        "ag:notification-stack": {
          title: "Notification Stack 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>通知訊息堆疊 (3 則未讀)</div><div class='ag-sub'>可展開堆疊或單筆滑動清除</div></div><div style='background:#020617;border:1px solid #334155;border-radius:6px;padding:6px 10px;font-size:12px;color:#e2e8f0;display:flex;justify-content:space-between;'><span>✅ 索引建置完成 (138 筆)</span><span style='color:#64748b;'>2m</span></div><div style='background:#020617;border:1px solid #1e293b;border-radius:6px;padding:5px 10px;font-size:11px;color:#94a3b8;margin-top:-2px;'>⚠ 偵測到 1 個過期 Token</div></div>",
          when: ["需要將多則歷史系統通知整齊堆疊收納，讓使用者依序檢視與清除。", "背景同時產生多筆狀態事件時避免洗版。"],
          notWhen: ["短暫出現數秒即自動消失的輕量提示：請改用 <code>Toaster</code>。", "必須立即阻塞操作才能繼續的警告：請改用 <code>Dialog</code>。"]
        },
        "ag:progress-tracker": {
          title: "Progress Tracker 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div style='display:flex;justify-content:space-between;font-size:13px;'><span class='ag-label'>知識庫向量化進度</span><span style='color:#38bdf8;font-weight:700;'>68% · 剩餘 12s</span></div><div style='height:7px;background:#020617;border-radius:999px;overflow:hidden;border:1px solid #1e293b;'><div style='width:68%;height:100%;background:linear-gradient(90deg,#2563eb,#38bdf8);'></div></div><div class='ag-sub'>階段 3 / 4：寫入 SQLite 索引</div></div>",
          when: ["執行時間超過 3 秒且可明確計算完成百分比或步驟階段的長任務。", "讓使用者掌握目前卡在哪一步與預估剩餘時間。"],
          notWhen: ["無法預估進度且僅需數百毫秒：請改用 <code>Spinner</code>。", "呈現多 Agent 並行的時序跨度：請改用 <code>Trace Waterfall</code>。"]
        },
        "ag:prompt-library": {
          title: "Prompt Library Pro 變體",
          cards:
            "<div class='ag-card' style='flex-direction:column;align-items:stretch;gap:6px;'><div><div class='ag-label'>Prompt 範本庫與一鍵套用</div><div class='ag-sub'>依角色分類搜尋、預覽變數插槽</div></div><div style='display:flex;gap:6px;flex-wrap:wrap;'><span style='font-size:12px;padding:4px 9px;border-radius:6px;background:#020617;border:1px solid #38bdf8;color:#7dd3fc;'>🔍 根因分析師 (RCA)</span><span style='font-size:12px;padding:4px 9px;border-radius:6px;background:#020617;border:1px solid #1e293b;color:#cbd5e1;'>🛡 安全審計員</span></div></div>",
          when: ["團隊需要重複使用經過驗證的 System Prompt 或指令範本。", "支援標籤篩選與變數填寫後一鍵送入對話框。"],
          notWhen: ["只需要執行單純的系統捷徑指令：請改用 <code>Command Menu</code>。", "僅供新手閱讀的靜態操作訣竅：請改用 <code>Tips Panel</code>。"]
        }
});
