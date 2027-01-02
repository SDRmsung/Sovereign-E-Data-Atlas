// ctl_agent.js — Agent Components 專屬舞台與 UpSet 交叉篩選（首次切到 Agent 分頁載入）
AG_DATA = window.A23_AGENT_DATA || { CATS: [], ITEMS: [], BY_ID: {} };
if(AG_DATA.ITEMS.length && $('agentCount')) $('agentCount').textContent = '(' + AG_DATA.ITEMS.length + ')';

  var AG_CAT1_IDS = [
    "ag:avatar", "ag:badge", "ag:breadcrumb", "ag:button", "ag:card",
    "ag:command-menu", "ag:context-menu", "ag:dialog", "ag:dropdown-menu",
    "ag:filter-menu", "ag:hover-card", "ag:icon-button", "ag:kbd",
    "ag:pagination", "ag:popover", "ag:profile-menu", "ag:resizable",
    "ag:scroll-area", "ag:separator", "ag:toggle-group", "ag:tooltip", "ag:tree-view",
    "ag:checkbox", "ag:color-picker", "ag:combobox", "ag:date-picker",
    "ag:date-range-picker", "ag:dropzone", "ag:form-field", "ag:integration-picker",
    "ag:number-input", "ag:otp-input", "ag:rating", "ag:segmented-control",
    "ag:select", "ag:switch", "ag:tag-input", "ag:text-area", "ag:text-field", "ag:time-picker",
    "ag:change-summary", "ag:decision-inbox", "ag:email-draft", "ag:empty-state", "ag:experiment-card",
    "ag:integration-settings", "ag:notification-stack", "ag:progress-tracker", "ag:prompt-library", "ag:reaction-bar",
    "ag:setup-guide", "ag:skeleton", "ag:smart-recommendation", "ag:spinner", "ag:stepper-form",
    "ag:tips-panel", "ag:toaster", "ag:ai-answer", "ag:chat-composer", "ag:cited-answer",
    "ag:collaboration-stream", "ag:comment-thread", "ag:comments-panel", "ag:context-map", "ag:context-window",
    "ag:memory-graph", "ag:memory-panel", "ag:message-actions", "ag:reasoning-summary", "ag:response-stream",
    "ag:thinking-loader", "ag:thinking-state", "ag:cost-waterfall", "ag:decision-card", "ag:decision-tree",
    "ag:model-picker", "ag:model-router", "ag:plan-vs-actual", "ag:rate-limit-planner", "ag:repo-map",
    "ag:tool-access-map", "ag:tool-call-card", "ag:writing-assistant",
    "ag:agent-crew", "ag:agent-fleet", "ag:agent-graph", "ag:agent-handoff", "ag:agent-lanes",
    "ag:agent-overlap-map", "ag:agent-plan", "ag:agent-queue", "ag:agent-router", "ag:agent-sequence",
    "ag:agent-tree", "ag:agent-workbench", "ag:delegate-board", "ag:fallback-chain", "ag:fan-out-grid",
    "ag:flow-builder", "ag:handoff-swimlanes", "ag:parallel-attempts", "ag:agent-checkpoints", "ag:agent-cursors",
    "ag:agent-findings", "ag:agent-inbox", "ag:agent-ledger", "ag:agent-monitor", "ag:agent-recap",
    "ag:agent-steering", "ag:agent-timing", "ag:agent-trail", "ag:approval-card", "ag:approval-gates",
    "ag:autonomy-dial", "ag:away-summary", "ag:commit-trail", "ag:conflict-radar", "ag:diff-timeline",
    "ag:inline-diff", "ag:judge-bracket", "ag:permission-request", "ag:review-center", "ag:root-cause-tree",
    "ag:run-controls", "ag:running-now", "ag:scheduled-runs", "ag:trace-waterfall", "ag:billing-schedule",
    "ag:breakdown-chart", "ag:compact-breakdown", "ag:data-table", "ag:kpi-chart", "ag:metering-chart",
    "ag:model-usage", "ag:project-card", "ag:stat-card", "ag:trend-chart", "ag:usage-meter"
  ];

window.A23_AGENT_STAGE_IDS = AG_CAT1_IDS;

window.A23_RENDER_AGENT_STAGE = function(n, customEl){
  if(n === "ag:avatar"){

      customEl.style.display = "block";

      customEl.innerHTML =
        "<style>" +
        "@keyframes agyTwinkle{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.75)}}" +
        ".av-wrap{display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:12px 14px;background:rgba(15,23,42,.72);border:1px solid #1e293b;border-radius:10px;margin-bottom:8px;}" +
        "@media(max-width:760px){.av-wrap{grid-template-columns:1fr;}}" +
        ".av-sec-title{font-size:13px;font-weight:700;letter-spacing:.05em;color:#cbd5e1;text-transform:uppercase;margin-bottom:10px;}" +
        ".av-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}" +
        ".av-card{background:#0b1220;border:1px solid #1e293b;border-radius:8px;padding:12px 14px;display:flex;align-items:center;gap:10px;}" +
        ".av-label{font-size:14px;font-weight:600;color:#f1f5f9;line-height:1.35;}" +
        ".av-sub{font-size:13px;color:#94a3b8;margin-top:3px;}" +
        ".av{position:relative;display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:9999px;font-size:14px;font-weight:700;color:#f8fafc;flex-shrink:0;border:1.5px solid rgba(148,163,184,.3);}" +
        ".av-sq{border-radius:9px;}" +
        ".av-dot{position:absolute;right:-1px;bottom:-1px;width:9px;height:9px;border-radius:9999px;background:#22c55e;border:2px solid #0b1220;}" +
        ".av-twinkle{position:absolute;right:-2px;top:-2px;width:10px;height:10px;border-radius:2px;background:#38bdf8;box-shadow:0 0 8px #38bdf8;animation:agyTwinkle 1.4s ease-in-out infinite;border:1.5px solid #0b1220;}" +
        ".av-grp{display:flex;align-items:center;}" +
        ".av-grp .av{width:32px;height:32px;font-size:12px;margin-left:-8px;border:2px solid #0b1220;}" +
        ".av-grp .av:first-child{margin-left:0;}" +
        ".av-guide{display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.6;color:#e2e8f0;}" +
        ".av-guide-box{background:#0b1220;border:1px solid #1e293b;border-radius:8px;padding:11px 14px;}" +
        ".av-guide-box h4{margin:0 0 6px 0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;}" +
        ".av-guide-box ul{margin:0;padding-left:18px;}" +
        ".av-guide-box li{margin:3px 0;}" +
        ".av-guide-box code{background:rgba(56,189,248,.14);color:#7dd3fc;padding:1px 6px;border-radius:4px;font-size:13px;}" +
        "</style>" +
        "<div class='av-wrap'>" +
          "<div>" +
            "<div class='av-sec-title'>成品展示 · Avatar 變體</div>" +
            "<div class='av-grid'>" +
              "<div class='av-card'>" +
                "<span class='av' style='background:linear-gradient(135deg,#2563eb,#1d4ed8);'>KL<span class='av-dot'></span></span>" +
                "<div><div class='av-label'>人物頭像 (Person)</div><div class='av-sub'>圓形 · 縮寫 + 在線狀態</div></div>" +
              "</div>" +
              "<div class='av-card'>" +
                "<span class='av av-sq' style='background:linear-gradient(135deg,#7c3aed,#4f46e5);'>AI</span>" +
                "<div><div class='av-label'>工作區 (Workspace)</div><div class='av-sub'><code>shape=\"square\"</code></div></div>" +
              "</div>" +
              "<div class='av-card'>" +
                "<span class='av av-sq' style='background:#fff;border-color:rgba(56,189,248,.6);overflow:visible;'>🤖<span class='av-twinkle' title='Working...'></span></span>" +
                "<div><div class='av-label'>AI Agent</div><div class='av-sub'><code>kind=\"agent\"</code> · 運作閃爍</div></div>" +
              "</div>" +
              "<div class='av-card'>" +
                "<div class='av-grp'>" +
                  "<span class='av' style='background:#0284c7;'>A</span>" +
                  "<span class='av' style='background:#059669;'>B</span>" +
                  "<span class='av' style='background:#d97706;'>C</span>" +
                  "<span class='av' style='background:#334155;color:#e2e8f0;'>+4</span>" +
                "</div>" +
                "<div><div class='av-label'>AvatarGroup</div><div class='av-sub'>重疊收斂 <code>+N</code></div></div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          "<div class='av-guide'>" +
            "<div class='av-guide-box'>" +
              "<h4 style='color:#34d399;'>✅ 適用時機（When to use）</h4>" +
              "<ul>" +
                "<li><b>人物與姓名並列</b>：留言區、成員列表、指派對象（Assignees）或帳號選單。</li>" +
                "<li><b>工作區、團隊或組織</b>：使用 <code>shape=\"square\"</code> 搭配首字母或 Logo，與個人頭像區隔。</li>" +
                "<li><b>AI Agent 代理</b>：使用 <code>kind=\"agent\"</code> 繪製專屬色彩像素標記，運作時呈現閃爍動態。</li>" +
                "<li><b>有限空間顯示多人</b>：使用 <code>AvatarGroup</code> 重疊排列，尾端以 <code>+N</code> 收斂。</li>" +
              "</ul>" +
            "</div>" +
            "<div class='av-guide-box'>" +
              "<h4 style='color:#f87171;'>🚫 不適用時機（When not to use）</h4>" +
              "<ul>" +
                "<li><b>純粹顯示狀態（無關人物）</b>：請改用 <code>Badge</code>（徽章）。</li>" +
                "<li><b>行內文字中的工具或應用圖示</b>：請改用行內圖示，如 <code>Tool Call Card</code>。</li>" +
                "<li><b>從清單中挑選人員</b>：請改用 <code>Tag Input</code> 或 <code>Combobox</code>（選項內嵌 Avatar）。</li>" +
              "</ul>" +
            "</div>" +
          "</div>" +
        "</div>";

    } else if(n === "ag:badge"){

      customEl.style.display = "block";

      customEl.innerHTML =
        "<style>" +
        "@keyframes agyPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.35)}}" +
        ".bd-wrap{display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:12px 14px;background:rgba(15,23,42,.72);border:1px solid #1e293b;border-radius:10px;margin-bottom:8px;}" +
        "@media(max-width:760px){.bd-wrap{grid-template-columns:1fr;}}" +
        ".bd-sec-title{font-size:13px;font-weight:700;letter-spacing:.05em;color:#cbd5e1;text-transform:uppercase;margin-bottom:10px;}" +
        ".bd-grid{display:grid;grid-template-columns:1fr;gap:8px;}" +
        ".bd-card{background:#0b1220;border:1px solid #1e293b;border-radius:8px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}" +
        ".bd-label{font-size:14px;font-weight:600;color:#f1f5f9;}" +
        ".bd-sub{font-size:13px;color:#94a3b8;margin-top:2px;}" +
        ".bd-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}" +
        ".bd{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:600;line-height:1.4;border:1px solid transparent;}" +
        ".bd-dot{width:6px;height:6px;border-radius:9999px;background:currentColor;}" +
        ".bd-live .bd-dot{animation:agyPulse 1.5s ease-in-out infinite;}" +
        ".bd-run{background:rgba(56,189,248,.12);color:#38bdf8;border-color:rgba(56,189,248,.35);}" +
        ".bd-warn{background:rgba(245,158,11,.12);color:#fbbf24;border-color:rgba(245,158,11,.35);}" +
        ".bd-ok{background:rgba(16,185,129,.12);color:#34d399;border-color:rgba(16,185,129,.35);}" +
        ".bd-err{background:rgba(239,68,68,.12);color:#f87171;border-color:rgba(239,68,68,.35);}" +
        ".bd-cnt{background:#1e293b;color:#cbd5e1;border-color:#334155;font-variant-numeric:tabular-nums;}" +
        ".bd-pro{background:rgba(168,85,247,.14);color:#c084fc;border-color:rgba(168,85,247,.35);}" +
        ".bd-neu{background:rgba(148,163,184,.12);color:#94a3b8;border-color:rgba(148,163,184,.28);}" +
        ".bd-guide{display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.6;color:#e2e8f0;}" +
        ".bd-guide-box{background:#0b1220;border:1px solid #1e293b;border-radius:8px;padding:11px 14px;}" +
        ".bd-guide-box h4{margin:0 0 6px 0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;}" +
        ".bd-guide-box ul{margin:0;padding-left:18px;}" +
        ".bd-guide-box li{margin:3px 0;}" +
        ".bd-guide-box code{background:rgba(56,189,248,.14);color:#7dd3fc;padding:1px 6px;border-radius:4px;font-size:13px;}" +
        "</style>" +
        "<div class='bd-wrap'>" +
          "<div>" +
            "<div class='bd-sec-title'>成品展示 · Badge 變體</div>" +
            "<div class='bd-grid'>" +
              "<div class='bd-card'>" +
                "<div><div class='bd-label'>執行狀態 (Runtime State)</div><div class='bd-sub'>含 <code>live</code> 即時脈衝圓點</div></div>" +
                "<div class='bd-row'>" +
                  "<span class='bd bd-run bd-live'><span class='bd-dot'></span>Running</span>" +
                  "<span class='bd bd-warn'><span class='bd-dot'></span>Needs you</span>" +
                  "<span class='bd bd-ok'><span class='bd-dot'></span>Done</span>" +
                  "<span class='bd bd-err'><span class='bd-dot'></span>Failed</span>" +
                "</div>" +
              "</div>" +
              "<div class='bd-card'>" +
                "<div><div class='bd-label'>計數徽章 (Count)</div><div class='bd-sub'>超過上限顯示 <code>99+</code></div></div>" +
                "<div class='bd-row'>" +
                  "<span class='bd bd-cnt'>3</span>" +
                  "<span class='bd bd-cnt'>12</span>" +
                  "<span class='bd bd-cnt'>99+</span>" +
                "</div>" +
              "</div>" +
              "<div class='bd-card'>" +
                "<div><div class='bd-label'>類型 / 階段 (Kind / Stage)</div><div class='bd-sub'>中性或紫色系非執行期標籤</div></div>" +
                "<div class='bd-row'>" +
                  "<span class='bd bd-pro'>Pro</span>" +
                  "<span class='bd bd-pro'>Beta</span>" +
                  "<span class='bd bd-neu'>Draft</span>" +
                "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          "<div class='bd-guide'>" +
            "<div class='bd-guide-box'>" +
              "<h4 style='color:#34d399;'>✅ 適用時機（When to use）</h4>" +
              "<ul>" +
                "<li><b>標示執行、任務或 Agent 狀態</b>：於列表或卡片上顯示 <code>Running</code>、<code>Needs you</code>、<code>Done</code>、<code>Failed</code>。</li>" +
                "<li><b>顯示計數</b>：於標題旁或側邊欄標示未讀、待處理或錯誤數（超過上限顯示 <code>99+</code>）。</li>" +
                "<li><b>簡短類型或階段標籤</b>：非執行期狀態（如 <code>Beta</code>、<code>Pro</code>、<code>Draft</code>），採中性或紫色系。</li>" +
                "<li><b>即時進行中狀態</b>：加上 <code>live</code> 屬性，讓狀態圓點呈現柔和脈衝動態。</li>" +
              "</ul>" +
            "</div>" +
            "<div class='bd-guide-box'>" +
              "<h4 style='color:#f87171;'>🚫 不適用時機（When not to use）</h4>" +
              "<ul>" +
                "<li><b>可點擊或可移除的項目</b>：請改用 <code>Button</code>，或帶 <code>×</code> 的 <code>Tag Input</code>。</li>" +
                "<li><b>標頭的摘要文字與總數</b>：維持灰色純文字即可，色彩應保留給列表列上的 Badge。</li>" +
                "<li><b>較長的狀態說明訊息</b>：請改用 <code>Toaster</code> 或行內提示訊息。</li>" +
                "<li><b>代表人物或 AI Agent</b>：請改用 <code>Avatar</code> 元件。</li>" +
              "</ul>" +
            "</div>" +
          "</div>" +
        "</div>";

    } else if(n === "ag:agent-crew"){

      customEl.style.display = "block";

      customEl.innerHTML = "<div class='tech-ctrl-row' style='gap:6px;flex-wrap:wrap;'>" +
        "<span style='color:var(--acc);font-weight:700;'>API: root: CrewAgent</span>" +
        "<span class='ctag' style='color:#10b981;border-color:rgba(16,185,129,.4)'>● active</span>" +
        "<span class='ctag'>idle</span>" +
        "<span class='ctag'>paused</span>" +
        "<span class='ctag' style='color:#eab308;border-color:rgba(234,179,8,.4)'>waiting</span>" +
        "<span class='ctag' style='color:#38bdf8;border-color:rgba(56,189,248,.4)'>done</span>" +
        "<span class='ctag' style='color:#ef4444;border-color:rgba(239,68,68,.4)'>failed</span>" +
        "<span style='color:var(--dim);font-size:11px;margin-left:auto;'>Live Tree · Telemetry · Handoff Beam · Steering Drawer · Project Switcher</span>" +
        "</div>";

    } else if(n === "ag:breadcrumb"){

      customEl.style.display = "block";

      customEl.innerHTML =
        "<style>" +
        ".bc-wrap{display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:12px 14px;background:rgba(15,23,42,.72);border:1px solid #1e293b;border-radius:10px;margin-bottom:8px;}" +
        "@media(max-width:760px){.bc-wrap{grid-template-columns:1fr;}}" +
        ".bc-sec-title{font-size:13px;font-weight:700;letter-spacing:.05em;color:#cbd5e1;text-transform:uppercase;margin-bottom:10px;}" +
        ".bc-grid{display:grid;grid-template-columns:1fr;gap:8px;}" +
        ".bc-card{background:#0b1220;border:1px solid #1e293b;border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;}" +
        ".bc-label{font-size:14px;font-weight:600;color:#f1f5f9;}" +
        ".bc-sub{font-size:13px;color:#94a3b8;}" +
        ".bc-nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:14px;color:#94a3b8;}" +
        ".bc-item{color:#94a3b8;text-decoration:none;padding:2px 6px;border-radius:5px;transition:background .15s,color .15s;cursor:pointer;}" +
        ".bc-item:hover{background:rgba(56,189,248,.12);color:#e2e8f0;}" +
        ".bc-sep{color:#475569;font-size:12px;user-select:none;}" +
        ".bc-cur{color:#f8fafc;font-weight:600;padding:2px 6px;}" +
        ".bc-ellip{background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:5px;padding:1px 7px;font-size:11px;cursor:pointer;}" +
        ".bc-trunc{max-width:160px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-block;vertical-align:bottom;}" +
        ".bc-guide{display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.6;color:#e2e8f0;}" +
        ".bc-guide-box{background:#0b1220;border:1px solid #1e293b;border-radius:8px;padding:11px 14px;}" +
        ".bc-guide-box h4{margin:0 0 6px 0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;}" +
        ".bc-guide-box ul{margin:0;padding-left:18px;}" +
        ".bc-guide-box li{margin:3px 0;}" +
        ".bc-guide-box code{background:rgba(56,189,248,.14);color:#7dd3fc;padding:1px 6px;border-radius:4px;font-size:13px;}" +
        "</style>" +
        "<div class='bc-wrap'>" +
          "<div>" +
            "<div class='bc-sec-title'>成品展示 · Breadcrumb 變體</div>" +
            "<div class='bc-grid'>" +
              "<div class='bc-card'>" +
                "<div><div class='bc-label'>基本層級路徑 (Hierarchy)</div><div class='bc-sub'>靜音分隔符，末項為當前頁面</div></div>" +
                "<div class='bc-nav'>" +
                  "<span class='bc-item'>Agents</span><span class='bc-sep'>›</span>" +
                  "<span class='bc-item'>CrewAgent</span><span class='bc-sep'>›</span>" +
                  "<span class='bc-item'>Runs</span><span class='bc-sep'>›</span>" +
                  "<span class='bc-cur'>Run #42</span>" +
                "</div>" +
              "</div>" +
              "<div class='bc-card'>" +
                "<div><div class='bc-label'>長路徑折疊 (Overflow)</div><div class='bc-sub'>中間層級自動收合為 <code>…</code> 選單</div></div>" +
                "<div class='bc-nav'>" +
                  "<span class='bc-item'>Workspace</span><span class='bc-sep'>›</span>" +
                  "<span class='bc-ellip' title='展開中間層級：Agents / Production'>…</span><span class='bc-sep'>›</span>" +
                  "<span class='bc-item'>Settings</span><span class='bc-sep'>›</span>" +
                  "<span class='bc-cur'>API Keys</span>" +
                "</div>" +
              "</div>" +
              "<div class='bc-card'>" +
                "<div><div class='bc-label'>圖示與截斷 (Icons & Truncation)</div><div class='bc-sub'>過長名稱自動省略，懸停顯示完整標題</div></div>" +
                "<div class='bc-nav'>" +
                  "<span class='bc-item'>📁 00-System</span><span class='bc-sep'>›</span>" +
                  "<span class='bc-cur bc-trunc' title='very_long_workflow_pipeline_config.json'>📄 very_long_workflow_pipeline_config.json</span>" +
                "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          "<div class='bc-guide'>" +
              "<div class='bc-guide-box'>" +
                "<h4 style='color:#34d399;'>✅ 適用時機（When to use）</h4>" +
                "<ul>" +
                  "<li>在多層級架構中標示當前頁面位置（如 <code>Workspace → Agent → Runs</code>）。</li>" +
                  "<li>需要快速跳回上層節點（如檔案目錄、設定層級、專案議題）。</li>" +
                "</ul>" +
              "</div>" +
              "<div class='bc-guide-box'>" +
                "<h4 style='color:#f87171;'>🚫 不適用時機（When not to use）</h4>" +
                "<ul>" +
                  "<li>循序翻閱列表頁面：請改用 <code>Pagination</code>。</li>" +
                  "<li>同層級視圖切換：請改用 <code>Segmented Control</code> 或 <code>Tabs</code>。</li>" +
                  "<li>步驟式表單精靈：請改用 <code>Stepper Form</code>。</li>" +
                "</ul>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>";

  } else if(typeof n === 'string' && n.indexOf('ag:') === 0 && (function(){
    var AG_CAT1_DEMOS = window.A23_AG_CAT1_DEMOS || {};
      var d = AG_CAT1_DEMOS[n];
      if(!d) return false;
      customEl.style.display = "block";
      customEl.innerHTML =
        "<div class='ag-wrap'>" +
          "<div><div class='ag-sec-title'>成品展示 · " + d.title + "</div><div class='ag-grid'>" + d.cards + "</div></div>" +
          "<div class='ag-guide'>" +
            "<div class='ag-guide-box'><h4 style='color:#34d399;'>✅ 適用時機（When to use）</h4><ul><li>" + d.when.join("</li><li>") + "</li></ul></div>" +
            "<div class='ag-guide-box'><h4 style='color:#f87171;'>🚫 不適用時機（When not to use）</h4><ul><li>" + d.notWhen.join("</li><li>") + "</li></ul></div>" +
          "</div>" +
        "</div>";
      return true;
  })()){
  } else {
    return false;
  }
  return true;
};

var AG_UPSET = { collapsed: false, sortBy: "size", domainFilter: null, selectedKey: null, cache: null };

function getAgentUpSetData(){
  if(AG_UPSET.cache) return AG_UPSET.cache;
  var doms = AG_DATA.DOMAINS || [], dmap = AG_DATA.DOMAIN_MAP || {};
  if(!doms.length) return null;
  var orderIdx = {}; doms.forEach(function(d, i){ orderIdx[d.id] = i; });
  var totals = {}; doms.forEach(function(d){ totals[d.id] = 0; });
  var buckets = {};
  AG_DATA.ITEMS.forEach(function(it){
    var arr = (dmap[it.id] || []).slice().sort(function(a, b){ return orderIdx[a] - orderIdx[b]; });
    arr.forEach(function(d){ totals[d] = (totals[d] || 0) + 1; });
    var key = arr.join("+");
    if(!buckets[key]) buckets[key] = { key: key, domains: arr, degree: arr.length, items: [] };
    buckets[key].items.push(it);
  });
  var list = Object.keys(buckets).map(function(k){ return buckets[k]; });
  AG_UPSET.cache = { doms: doms, totals: totals, list: list };
  return AG_UPSET.cache;
}

function renderAgentUpSet(){
  var panel = $("agUpsetPanel");
  if(!panel) return;
  if(CUR_TAB !== "agent"){ panel.style.display = "none"; return; }
  var data = getAgentUpSetData();
  if(!data){ panel.style.display = "none"; return; }
  panel.style.display = "";

  var doms = data.doms, totals = data.totals;
  var cols = data.list.filter(function(c){
    if(AG_UPSET.sortBy === "exclusive" && c.degree !== 1) return false;
    if(AG_UPSET.domainFilter && c.domains.indexOf(AG_UPSET.domainFilter) === -1) return false;
    return true;
  });
  cols.sort(function(a, b){
    if(AG_UPSET.sortBy === "degree"){
      if(a.degree !== b.degree) return a.degree - b.degree;
      return b.items.length - a.items.length;
    }
    if(b.items.length !== a.items.length) return b.items.length - a.items.length;
    return a.degree - b.degree;
  });

  if(!cols.length){ AG_UPSET.selectedKey = null; }
  else if(!cols.some(function(c){ return c.key === AG_UPSET.selectedKey; })){
    AG_UPSET.selectedKey = cols[0].key;
  }

  var hdHtml =
    "<div class='ag-upset-hd'>" +
      "<div class='ag-upset-title'>🔀 138 元件 × 5 大領域 · 互動式 UpSet Plot <span class='ag-upset-sub'>（共 " + data.list.length + " 組交集 · 點擊直條或矩陣欄篩選元件，點擊左欄過濾領域）</span></div>" +
      "<div class='ag-upset-ctrls'>" +
        "<button class='ag-upset-btn" + (AG_UPSET.sortBy==="size" ? " on" : "") + "' data-us-sort='size'>依元件數</button>" +
        "<button class='ag-upset-btn" + (AG_UPSET.sortBy==="degree" ? " on" : "") + "' data-us-sort='degree'>依交集維度</button>" +
        "<button class='ag-upset-btn" + (AG_UPSET.sortBy==="exclusive" ? " on" : "") + "' data-us-sort='exclusive'>僅看專屬 (1 領域)</button>" +
        (AG_UPSET.domainFilter ? "<button class='ag-upset-btn on' data-us-clear='1'>清除領域過濾: " + AG_UPSET.domainFilter + " ×</button>" : "") +
        "<button class='ag-upset-btn' data-us-toggle='1'>" + (AG_UPSET.collapsed ? "展開矩陣 ▾" : "收合矩陣 ▴") + "</button>" +
      "</div>" +
    "</div>";

  if(AG_UPSET.collapsed){
    panel.innerHTML = hdHtml;
    bindUpSetEvents(panel);
    return;
  }

  var W = 880, H = 258, leftX = 256, plotX = 272, plotW = 594, barTop = 22, barH = 104, matTop = 144, rowH = 21;
  var maxDom = Math.max.apply(null, doms.map(function(d){ return totals[d.id] || 1; }));
  var maxCol = cols.length ? Math.max.apply(null, cols.map(function(c){ return c.items.length; })) : 1;
  var colW = cols.length ? Math.min(34, plotW / cols.length) : 24;
  var startX = plotX + Math.max(0, (plotW - colW * cols.length) / 2);

  var svg = "<svg viewBox='0 0 " + W + " " + H + "' xmlns='http://www.w3.org/2000/svg'>";
  // Row backgrounds & Left domain bars
  doms.forEach(function(d, r){
    var ry = matTop + r * rowH;
    var isDomSel = AG_UPSET.domainFilter === d.id;
    svg += "<rect x='0' y='" + (ry - 9) + "' width='" + W + "' height='" + rowH + "' rx='4' fill='" + (isDomSel ? "rgba(56,189,248,0.12)" : (r % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent")) + "'/>";
    var bw = Math.round(((totals[d.id] || 0) / maxDom) * 92);
    svg += "<g class='us-dom' data-dom='" + d.id + "' style='cursor:pointer'>";
    svg += "<rect x='0' y='" + (ry - 9) + "' width='" + leftX + "' height='" + rowH + "' fill='transparent'/>";
    svg += "<rect x='" + (leftX - 30 - bw) + "' y='" + (ry - 5) + "' width='" + bw + "' height='11' rx='3' fill='" + d.color + "' opacity='" + (AG_UPSET.domainFilter && !isDomSel ? "0.35" : "0.9") + "'/>";
    svg += "<text x='" + (leftX - 24) + "' y='" + (ry + 4) + "' fill='#cbd5e1' font-size='11' font-weight='700' text-anchor='start'>" + (totals[d.id] || 0) + "</text>";
    svg += "<text x='6' y='" + (ry + 4) + "' fill='" + (isDomSel ? "#7dd3fc" : "#e2e8f0") + "' font-size='11.5' font-weight='" + (isDomSel ? "700" : "500") + "'>" + d.name + "</text>";
    svg += "</g>";
  });

  // Axis baseline
  svg += "<line x1='" + plotX + "' y1='" + (barTop + barH) + "' x2='" + (W - 8) + "' y2='" + (barTop + barH) + "' stroke='#334155' stroke-width='1'/>";

  // Columns: top bars + dot matrix
  cols.forEach(function(c, ci){
    var cx = startX + ci * colW + colW / 2;
    var isSel = c.key === AG_UPSET.selectedKey;
    var bh = Math.max(4, Math.round((c.items.length / maxCol) * (barH - 8)));
    var by = barTop + barH - bh;
    var barFill = isSel ? "#38bdf8" : (c.degree === 1 ? "#34d399" : "#64748b");
    var colBw = Math.min(18, Math.max(8, colW - 6));

    svg += "<g class='us-col' data-key='" + c.key + "' style='cursor:pointer'>";
    svg += "<rect x='" + (cx - colW / 2) + "' y='4' width='" + colW + "' height='" + (H - 8) + "' rx='4' fill='" + (isSel ? "rgba(56,189,248,0.10)" : "transparent") + "'/>";
    svg += "<rect x='" + (cx - colBw / 2) + "' y='" + by + "' width='" + colBw + "' height='" + bh + "' rx='3' fill='" + barFill + "'/>";
    svg += "<text x='" + cx + "' y='" + (by - 4) + "' fill='" + (isSel ? "#7dd3fc" : "#cbd5e1") + "' font-size='10.5' font-weight='700' text-anchor='middle'>" + c.items.length + "</text>";

    var activeRows = [];
    doms.forEach(function(d, r){
      var ry = matTop + r * rowH;
      var active = c.domains.indexOf(d.id) !== -1;
      if(active) activeRows.push(ry);
      svg += "<circle cx='" + cx + "' cy='" + ry + "' r='" + (active ? 5.2 : 3.6) + "' fill='" + (active ? (isSel ? "#38bdf8" : (c.degree === 1 ? d.color : "#e2e8f0")) : "#1e293b") + "'/>";
    });
    if(activeRows.length > 1){
      svg += "<line x1='" + cx + "' y1='" + activeRows[0] + "' x2='" + cx + "' y2='" + activeRows[activeRows.length - 1] + "' stroke='" + (isSel ? "#38bdf8" : "#cbd5e1") + "' stroke-width='2.2'/>";
      activeRows.forEach(function(ry){
        svg += "<circle cx='" + cx + "' cy='" + ry + "' r='5.2' fill='" + (isSel ? "#38bdf8" : "#e2e8f0") + "'/>";
      });
    }
    svg += "</g>";
  });
  svg += "</svg>";

  var selCol = cols.filter(function(c){ return c.key === AG_UPSET.selectedKey; })[0];
  var drawerHtml = "";
  if(selCol){
    var domMap = {}; doms.forEach(function(d){ domMap[d.id] = d; });
    var badges = selCol.domains.map(function(did){
      var dm = domMap[did] || { name: did, color: "#94a3b8" };
      return "<span style='padding:1px 7px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(15,23,42,.9);border:1px solid " + dm.color + ";color:" + dm.color + ";'>" + dm.name + "</span>";
    }).join(" <span style='color:#64748b;'>∩</span> ");
    var tagType = selCol.degree === 1
      ? "<span style='padding:1px 7px;border-radius:5px;background:rgba(16,185,129,.16);color:#34d399;font-size:11px;font-weight:700;'>單一領域專屬</span>"
      : "<span style='padding:1px 7px;border-radius:5px;background:rgba(56,189,248,.14);color:#7dd3fc;font-size:11px;font-weight:700;'>跨 " + selCol.degree + " 領域交集</span>";
    var chips = selCol.items.map(function(it){
      var isCur = CUR === ("ag:" + it.id);
      return "<button class='ag-upset-chip" + (isCur ? " cur" : "") + "' data-id='" + it.id + "' title='" + (it.desc || it.name) + "'><span class='idx'>#" + String(it.idx).padStart(3, "0") + "</span><span>" + it.name + "</span></button>";
    }).join("");
    drawerHtml =
      "<div class='ag-upset-drawer'>" +
        "<div class='ag-upset-dhd'>" +
          "<div>已選集合：" + badges + " " + tagType + " · 共 <b>" + selCol.items.length + "</b> 個元件</div>" +
          "<div style='font-size:12px;color:#94a3b8;'>點擊下方元件立即於主舞台檢視成品與指引</div>" +
        "</div>" +
        "<div class='ag-upset-chips'>" + chips + "</div>" +
      "</div>";
  }

  panel.innerHTML = hdHtml + "<div class='ag-upset-viz'>" + svg + "</div>" + drawerHtml;
  bindUpSetEvents(panel);
}

function bindUpSetEvents(panel){
  panel.onclick = function(e){
    var sortBtn = e.target.closest("[data-us-sort]");
    if(sortBtn){ AG_UPSET.sortBy = sortBtn.dataset.usSort; renderAgentUpSet(); return; }
    if(e.target.closest("[data-us-clear]")){ AG_UPSET.domainFilter = null; renderAgentUpSet(); return; }
    if(e.target.closest("[data-us-toggle]")){ AG_UPSET.collapsed = !AG_UPSET.collapsed; renderAgentUpSet(); return; }
    var domG = e.target.closest(".us-dom");
    if(domG){
      var dId = domG.dataset.dom;
      AG_UPSET.domainFilter = (AG_UPSET.domainFilter === dId) ? null : dId;
      renderAgentUpSet(); return;
    }
    var colG = e.target.closest(".us-col");
    if(colG){ AG_UPSET.selectedKey = colG.dataset.key; renderAgentUpSet(); return; }
    var chip = e.target.closest(".ag-upset-chip");
    if(chip && chip.dataset.id){
      load("ag:" + chip.dataset.id);
      scrollStageIfNeeded();
      return;
    }
  };
}

