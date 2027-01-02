/* A23 Charts Part 3: ycAiMemory, ycVoiceNote, ycNightlyPass, ycCdeMklink */
(function (g) {
  'use strict';
  var A = g.A23Charts, H = A._h;
  var PAL = H.PAL, BG = H.BG, FG = H.FG, DIM = H.DIM, RAMP = H.RAMP;
  var col = H.col, lerp = H.lerp, ease = H.ease, fit = H.fit, hex2rgb = H.hex2rgb, mix = H.mix, ramp = H.ramp, driver = H.driver, text = H.text, fmtv = H.fmtv, fr = H.fr, resolveD = H.resolveD;

  var YC_ACC = "#f97316", SEM_RED = "#f43f5e", SEM_AMB = "#f59e0b";
  function ycAiMemory(cv, d, opt) {
    var TX = g.A23Tex;
    if (!TX) return ycAiMemoryLegacy(cv, d, opt);
    var K = TX.kit(TX.theme(YC_ACC)), V = K.V, tx = K.tx;
    var defVaults = ["decisions.md", "progress.md", "open-questions.md", "context-rules.md"];
    function splitLn(s) { s = String(s); var i = s.indexOf(" "); return i > 0 ? [s.slice(0, i), s.slice(i + 1)] : [s, ""]; }
    /* 記憶片段縮圖：標題條＋條列（槽別記號：勾選框／實點／空心點／短劃），長度由 hh 決定（決定性） */
    function memDoc(c, b, vi, col) {
      var lh = Math.max(4, Math.round(b.h / 6.5)), y = b.y + 3, kind = vi % 4;
      c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 1;
      c.fillRect(b.x + 3, y, Math.round((b.w - 6) * (0.38 + 0.3 * K.hh(vi, 1))), Math.max(2, Math.round(lh * 0.5)));
      y += lh * 1.35;
      for (var r = 0; y + 2 < b.y + b.h - 1; r++, y += lh) {
        var ind = (r % 3 === 2) ? 5 : 0, mx = b.x + 4 + ind, my = Math.round(y) + 0.5;
        if (kind === 0) { c.strokeRect(mx - 0.5, my - 1.5, 3, 3); if (K.hh(r, 7) > 0.4) c.fillRect(mx, my - 1, 2, 2); }
        else if (kind === 1) { c.beginPath(); c.arc(mx + 1, my, 1.1, 0, 6.2832); c.fill(); }
        else if (kind === 2) { c.beginPath(); c.arc(mx + 1, my, 1.3, 0, 6.2832); c.stroke(); }
        else c.fillRect(mx - 0.5, my - 0.5, 3, 1);
        c.fillRect(mx + 5, my - 0.5, Math.max(4, (b.x + b.w - mx - 9) * (0.35 + 0.6 * K.hh(vi * 13 + r, 2))), 1.5);
      }
    }
    function agentPane(c, b, ag, f, side, t, compact) {
      var num = typeof ag.ctxPct === "number", over = num && ag.ctxPct >= 75;
      var ib = K.pane(c, b, "AGENT · " + side, compact ? "" : "context");
      K.specEdge(c, b.x + 3, b.y + 1, b.w - 6);
      if (over) { c.strokeStyle = SEM_RED; c.lineWidth = 1; K.roundRect(c, b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1, 3); c.stroke(); }
      var y = ib.y + f * 0.8;
      c.fillStyle = ag.col || V.acc; c.beginPath(); c.arc(ib.x + 5, y, compact ? 1.8 : 2.4, 0, 6.2832); c.fill();
      c.font = "600 " + (f - 1) + "px " + K.MONO; var sw = c.measureText(String(ag.status || "")).width;
      tx(c, String(ag.status || ""), ib.x + ib.w - 4, y, f - 1, over ? SEM_RED : V.acc2, "right", "600");
      tx(c, K.fitM(c, ag.name, ib.w - 18 - sw, f + 1, "700"), ib.x + 11, y, f + 1, V.ink, "left", "700");
      y += f * 1.55;
      tx(c, K.fitM(c, ag.task || "", ib.w - 8, f, "600"), ib.x + 4, y, f, V.txt, "left", "600");
      var pct = num ? K.clamp(ag.ctxPct / 100, 0.04, 1) : (ag.strictNull ? 0 : (0.65 + 0.18 * (side === "R" ? Math.cos(t / 120 * 6.2832) : Math.sin(t / 120 * 6.2832))));
      var hot = Math.floor(t / 15) % 2, vMax = ib.w * 0.6;
      var rows = (ag.lines || []).slice(0, 2).map(function (s, i) { var p = splitLn(s); return [p[0], K.fitM(c, p[1], vMax, f, "600"), i === hot]; });
      rows.push(["ctx", (ag.strictNull && !num) ? "無資料" : (Math.round(pct * 100) + "%"), over]);
      var barY = ib.y + ib.h - 4, kTop = y + f * 0.75;
      K.kvBlock(c, { x: ib.x, y: kTop, w: ib.w, h: barY - 3 - kTop }, rows, f, side === "L" ? b.x + b.w : b.x);
      var bw = ib.w - 8, bc = num ? (ag.ctxPct >= 75 ? SEM_RED : (ag.ctxPct >= 55 ? SEM_AMB : V.acc)) : V.acc;
      c.fillStyle = V.track; c.fillRect(ib.x + 4, barY, bw, 2);
      if (pct > 0) { c.fillStyle = bc; c.fillRect(ib.x + 4, barY, bw * pct, 2); }
      c.fillStyle = V.line2; c.fillRect(Math.round(ib.x + 4 + bw * 0.55), barY - 1, 1, 4); c.fillRect(Math.round(ib.x + 4 + bw * 0.75), barY - 1, 1, 4);
      return { y: Math.round(kTop + (f + Math.max(5, Math.round(f * 0.8))) * (hot + 0.6)) };
    }
    return driver(120, function (t) {
      var dd = resolveD(d);
      var vaults = dd.vaults || defVaults;
      var L = dd.leftAgent || { name: "Claude Code", status: "writing", task: "> refactor billing", lines: ["read decisions.md", "write progress.md"], col: "#f97316" };
      var R = dd.rightAgent || { name: "Codex", status: "sync", task: "> verify billing.ts", lines: ["load context-rules.md", "zero cold-start"], col: "#38bdf8" };
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420, f = K.infoFont(w);
      var activeSlot = (typeof dd.activeSlot === "number") ? (dd.activeSlot % 4) : (Math.floor(t / 30) % 4);
      var prog = (typeof dd.activeSlot === "number") ? 1 : (t % 30) / 30;
      c.fillStyle = V.bg; c.fillRect(0, 0, w, h);
      K.dotGrid(c, 0, 0, w, h, compact ? 10 : 14, V.dot);
      tx(c, K.fitM(c, dd.title || "03 AI-MEMORY · Claude Code + Codex", w * (compact ? 0.95 : 0.66), f + 1, "700"), 10, 11, f + 1, V.ink, "left", "700");
      if (!compact) tx(c, dd.rightTag || "shared memory", w - 10, 11, f - 1, dd.lockConflict ? SEM_RED : V.dim, "right", "600");

      var topY = 22, topH = Math.round((h - 34) * (compact ? 0.44 : 0.36)), gap = compact ? 16 : 30;
      var boxW = (w - 20 - gap) / 2, x1 = 10, x2 = 10 + boxW + gap;
      var la = agentPane(c, { x: x1, y: topY, w: boxW, h: topH }, L, f, "L", t, compact);
      agentPane(c, { x: x2, y: topY, w: boxW, h: topH }, R, f, "R", t, compact);

      /* 同步匯流排：左右埠點之間的雙線＋熱封包（方向隨相位交替）；衝突時紅色 LOCK 徽章 */
      var mx = w * 0.5, by = la.y, gx0 = x1 + boxW + 3, gx1 = x2 - 3;
      c.strokeStyle = V.line2; c.lineWidth = 1; K.ln(c, gx0, by - 1.5, gx1, by - 1.5); K.ln(c, gx0, by + 1.5, gx1, by + 1.5);
      var dir = Math.floor(t / 60) % 2, fr = (t % 60) / 60;
      if (!dd.lockConflict) K.hotPacket(c, dir ? [[gx1, by], [gx0, by]] : [[gx0, by], [gx1, by]], fr, V.acc2, compact ? 1.8 : 2.4);
      else {
        var on = Math.floor(t / 10) % 2 === 0, lw = compact ? 14 : 24;
        c.fillStyle = on ? SEM_RED : V.pane; c.strokeStyle = SEM_RED; K.roundRect(c, mx - lw / 2, by - 6, lw, 12, 2); c.fill(); c.stroke();
        tx(c, "LOCK", mx, by + 0.5, compact ? 5 : 6.5, on ? "#ffffff" : SEM_RED, "center", "700");
      }

      /* 寫入走線：匯流排中點 → 作用槽頂端 */
      var botY = topY + topH + (compact ? 14 : 22), botH = h - botY - 8;
      var cw = (w - 20 - 18) / 4, sx = 10 + activeSlot * (cw + 6) + cw / 2;
      var wp = [[mx, by + 6], [mx, botY - (compact ? 7 : 11)], [sx, botY - (compact ? 7 : 11)], [sx, botY - 1]];
      c.strokeStyle = V.lead; c.lineWidth = 1; c.setLineDash([2, 2]); K.orthPath(c, wp, 4); c.setLineDash([]);
      K.hotPacket(c, wp, Math.min(1, prog * 1.6), V.acc, compact ? 1.6 : 2.2);

      vaults.forEach(function (vf, vi) {
        var obj = (typeof vf === "string") ? { name: vf, alert: false, detail: null } : vf;
        var b = { x: 10 + vi * (cw + 6), y: botY, w: cw, h: botH }, isAct = vi === activeSlot;
        if (isAct && !obj.alert) K.activeHalo(c, b.x, b.y, b.w, b.h, compact ? 6 : 12);
        var ib = K.pane(c, b, "SLOT " + (vi + 1), obj.alert ? "!" : (isAct ? "W" : ""));
        K.specEdge(c, b.x + 3, b.y + 1, b.w - 6);
        if (obj.alert) { c.strokeStyle = SEM_RED; c.lineWidth = 1; K.roundRect(c, b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1, 3); c.stroke(); }
        var nm = compact ? String(obj.name).replace(".md", "") : obj.name, ny = ib.y + f * 0.7;
        tx(c, K.fitM(c, nm, ib.w - 6, f, "700"), ib.x + 3, ny, f, obj.alert ? SEM_RED : (isAct ? V.acc2 : V.txt), "left", "700");
        var rowH = f + Math.max(5, Math.round(f * 0.8)), kvH = rowH * 2 + 2;
        var pb = { x: ib.x + 2, y: Math.round(ny + f * 0.9), w: ib.w - 4, h: 0 };
        pb.h = Math.max(10, Math.round(ib.y + ib.h - kvH - 3 - pb.y));
        c.fillStyle = V.bg; c.fillRect(pb.x, pb.y, pb.w, pb.h);
        c.strokeStyle = isAct ? V.line2 : V.line; c.lineWidth = 1; c.strokeRect(pb.x + 0.5, pb.y + 0.5, pb.w - 1, pb.h - 1);
        K.dotGrid(c, pb.x, pb.y, pb.w, pb.h, compact ? 5 : 7, V.dot2);
        var inner = { x: pb.x + 2, y: pb.y + 2, w: pb.w - 4, h: pb.h - 4 };
        if (obj.alert) memDoc(c, inner, vi, SEM_RED);
        else if (isAct) K.develop(c, inner, prog, function (cc, col) { memDoc(cc, inner, vi, col); });
        else memDoc(c, inner, vi, V.mute);
        var rows = obj.detail
          ? [["state", K.fitM(c, obj.detail, ib.w * 0.62, f, "600"), !!obj.alert], ["note", K.fitM(c, obj.sub || "-", ib.w * 0.62, f, "600"), false]]
          : [["lines", String(12 + Math.floor(K.hh(vi, 3) * 40)), false], ["upd", isAct ? "now" : ((vi + 1) * 3 + "m"), isAct]];
        if (obj.ctxPct !== undefined || obj.strictNull) {
          var vNum = typeof obj.ctxPct === "number";
          var vPct = vNum ? K.clamp(obj.ctxPct / 100, 0.03, 1) : 0;
          var vCol = vNum ? (obj.ctxPct >= 75 ? SEM_RED : (obj.ctxPct >= 55 ? SEM_AMB : V.acc)) : V.dim;
          var vBarY = ib.y + ib.h - kvH - 4, vBw = ib.w - 8;
          c.fillStyle = V.track; c.fillRect(ib.x + 4, vBarY, vBw, 3);
          if (vPct > 0) { c.fillStyle = vCol; c.fillRect(ib.x + 4, vBarY, vBw * vPct, 3); }
          c.fillStyle = V.line2;
          c.fillRect(Math.round(ib.x + 4 + vBw * 0.55), vBarY - 2, 1, 7);
          c.fillRect(Math.round(ib.x + 4 + vBw * 0.75), vBarY - 2, 1, 7);
        }
        K.kvBlock(c, { x: ib.x, y: ib.y + ib.h - kvH, w: ib.w, h: kvH }, rows, f, b.x);
      });
    }, { fps: 24 });
  }

  /* #33 legacy（A23Tex 缺席時用） YC AI-MEMORY (03 AI-MEMORY) — Claude Code + Codex 雙 Agent Context 同步與 4 槽記憶庫 */
  function ycAiMemoryLegacy(cv, d, opt) {
    var defVaults = ["decisions.md", "progress.md", "open-questions.md", "context-rules.md"];
    function drawAgentCard(c, x, y, bw, bh, ag, compact, ph, phaseShift) {
      var col = ag.col || "#f97316";
      var over = ag.ctxPct != null && ag.ctxPct >= 75;
      c.fillStyle = over ? "rgba(244,63,94,0.08)" : "rgba(7,13,26,0.92)";
      c.strokeStyle = over ? "#f43f5e" : col; c.lineWidth = over ? 1.6 : 1.2;
      c.fillRect(x, y, bw, bh); c.strokeRect(x, y, bw, bh);
      text(c, ag.name, x + 8, y + 12, compact ? 8.5 : 10, over ? "#fecdd3" : col, "left");
      text(c, ag.status, x + bw - 8, y + 12, compact ? 7.5 : 8.5, over ? "#f43f5e" : col, "right");
      text(c, ag.task, x + 8, y + (compact ? 25 : 30), compact ? 7.5 : 9, "#e2e8f0", "left");
      if (!compact && ag.lines) {
        ag.lines.slice(0, 2).forEach(function (ln, li) {
          text(c, ln, x + 8, y + 44 + li * 13, 8.5, "#94a3b8", "left");
        });
      }
      var barY = y + bh - (compact ? 14 : 18), barW = bw - 16;
      c.fillStyle = "#1e293b"; c.fillRect(x + 8, barY, barW, compact ? 5 : 7);
      var pct = (typeof ag.ctxPct === "number")
        ? Math.max(0.04, Math.min(1, ag.ctxPct / 100))
        : (0.65 + 0.18 * (phaseShift ? Math.cos(ph * 6.2832) : Math.sin(ph * 6.2832)));
      var barCol = (typeof ag.ctxPct === "number")
        ? (ag.ctxPct >= 75 ? "#f43f5e" : (ag.ctxPct >= 55 ? "#f59e0b" : "#10b981"))
        : col;
      c.fillStyle = barCol; c.fillRect(x + 8, barY, barW * pct, compact ? 5 : 7);
      if (typeof ag.ctxPct === "number") {
        text(c, "CTX " + Math.round(ag.ctxPct) + "%", x + bw - 8, barY - 7, 7.5, barCol, "right");
      }
    }
    return driver(120, function (t) {
      var dd = resolveD(d);
      var vaults = dd.vaults || defVaults;
      var L = dd.leftAgent || { name: "Claude Code", status: "writing", task: "> refactor billing", lines: ["read decisions.md", "write progress.md"], col: "#f97316" };
      var R = dd.rightAgent || { name: "Codex", status: "sync", task: "> verify billing.ts", lines: ["load context-rules.md", "zero cold-start"], col: "#38bdf8" };
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ph = t / 120;
      var activeSlot = (typeof dd.activeSlot === "number") ? (dd.activeSlot % 4) : (Math.floor(t / 30) % 4);
      text(c, dd.title || "03 AI-MEMORY · Claude Code + Codex", 10, 12, compact ? 9 : 11, dd.titleCol || "#38bdf8", "left");
      if (!compact) text(c, dd.rightTag || "shared memory", w - 10, 12, 9.5, dd.lockConflict ? "#f43f5e" : "#38bdf8", "right");

      var topY = 24, topH = (h - 36) * 0.56;
      var boxW = (w - 32) * 0.5;
      var x1 = 10, x2 = 22 + boxW;

      drawAgentCard(c, x1, topY, boxW, topH, L, compact, ph, false);
      drawAgentCard(c, x2, topY, boxW, topH, R, compact, ph, true);

      var mx = w * 0.5, my = topY + topH * 0.5;
      var flash = dd.lockConflict && (Math.floor(t / 10) % 2 === 0);
      c.fillStyle = dd.lockConflict ? (flash ? "#f43f5e" : "#4c0519") : "#0b1220";
      c.strokeStyle = dd.lockConflict ? "#f43f5e" : "#94a3b8";
      var bw = dd.lockConflict ? 34 : 14;
      c.fillRect(mx - bw / 2, my - 8, bw, 16); c.strokeRect(mx - bw / 2, my - 8, bw, 16);
      text(c, dd.lockConflict ? "LOCK!" : "⇄", mx, my, dd.lockConflict ? 7.5 : 9, "#f8fafc", "center");

      var botY = topY + topH + 10, botH = h - botY - 8;
      var cw = (w - 20 - 18) / 4;
      vaults.forEach(function (vf, vi) {
        var obj = (typeof vf === "string") ? { name: vf, alert: false, detail: null } : vf;
        var cx = 10 + vi * (cw + 6);
        var isAct = obj.alert || vi === activeSlot;
        var stroke = obj.alert ? "#f43f5e" : (isAct ? "#f97316" : "#334155");
        c.fillStyle = obj.alert ? "rgba(244,63,94,0.16)" : (isAct ? "rgba(249,115,22,0.14)" : "rgba(7,13,26,0.9)");
        c.strokeStyle = stroke;
        c.lineWidth = isAct ? 1.4 : 1;
        c.fillRect(cx, botY, cw, botH); c.strokeRect(cx, botY, cw, botH);
        var label = compact ? obj.name.replace(".md", "") : obj.name;
        text(c, label, cx + 5, botY + 10, compact ? 7 : 8.5, obj.alert ? "#fecdd3" : (isAct ? "#f97316" : "#e2e8f0"), "left");
        if (obj.detail && !compact) {
          text(c, obj.detail, cx + 5, botY + 25, 8, obj.alert ? "#f43f5e" : "#94a3b8", "left");
          if (obj.sub) text(c, obj.sub, cx + 5, botY + 38, 7.5, "#64748b", "left");
        } else {
          for (var l = 0; l < 3; l++) {
            var ly = botY + 20 + l * (compact ? 6 : 8);
            if (ly < botY + botH - 4) {
              c.fillStyle = obj.alert ? "#f43f5e" : (isAct ? "#f97316" : "#475569");
              c.fillRect(cx + 5, ly, (cw - 12) * (0.85 - l * 0.18), 2.5);
            }
          }
        }
      });
    }, { fps: 24 });
  }

  /* #34 §6.7 版（YC 橘單色）：VOICE 子窗（錄製聲波＋發光播放頭＋dur 鍵值列）→虛點引導→NOTE PREVIEW（結構化筆記插畫顯影＋dur/chars/items/sync）＋TRANSCRIPT（逐行顯影＋時間戳虛點引導列＋埠點）；A23Tex 缺席退回 legacy */
  function ycVoiceNote(cv, d, opt) {
    var TX = g.A23Tex;
    if (!TX) return ycVoiceNoteLegacy(cv, d, opt);
    var K = TX.kit(TX.theme(YC_ACC)), V = K.V, tx = K.tx, SEM_GRN = "#10b981";
    var defLines = [
      { txt: "decisions 11/14", col: "#a78bfa" },
      { txt: "• call with YC founder", col: "#e2e8f0" },
      { txt: "• ask about pricing tier", col: "#e2e8f0" },
      { txt: "• sync to vault/notes.md", col: "#10b981" }
    ];
    function mmss(v) { v = Math.max(0, Math.round(v)); return Math.floor(v / 60) + ":" + ("0" + v % 60).slice(-2); }
    /* 結構化筆記插畫：標題條＋日期 chip＋勾選列＋標籤 chip（決定性） */
    function noteArt(c, b, col, lit) {
      c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 1;
      var u = Math.max(3, Math.round(b.h / 11));
      c.fillRect(b.x + 2, b.y + 2, b.w * 0.5, Math.max(2, u * 0.7));
      c.strokeRect(b.x + b.w - u * 4 - 2.5, b.y + 1.5, u * 4, u);
      var n = 4, top = b.y + u * 2.4, lh = (b.h - u * 2.4 - u * 2.2) / n;
      for (var i = 0; i < n; i++) {
        var y = Math.round(top + lh * (i + 0.5)), bx = b.x + 3, sq = Math.max(3, Math.min(u, lh * 0.6));
        c.strokeRect(bx + 0.5, Math.round(y - sq / 2) + 0.5, sq, sq);
        if (lit && i < 2) c.fillRect(bx + 1.5, Math.round(y - sq / 2) + 1.5, sq - 2, sq - 2);
        c.fillRect(bx + sq + 5, y - 0.75, (b.w - sq - 12) * (0.4 + 0.55 * K.hh(i, 21)), 1.5);
      }
      var cx = b.x + 2, cy = b.y + b.h - u * 1.4;
      for (var j = 0; j < 3; j++) { var cw = b.w * (0.16 + 0.1 * K.hh(j, 33)); K.roundRect(c, cx + 0.5, cy + 0.5, cw, u, u / 2); c.stroke(); cx += cw + 4; }
    }
    return driver(120, function (t) {
      var dd = resolveD(d), live = !dd.lines, lines = (dd.lines || defLines).slice(0, 6), nL = Math.max(1, lines.length);
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420, f = K.infoFont(w), ph = t / 120, gp = compact ? 6 : 8, alert = !!dd.alert;
      var rowH = f + Math.max(5, Math.round(f * 0.8)), hot = alert ? SEM_RED : V.acc;
      c.fillStyle = V.bg; c.fillRect(0, 0, w, h);
      K.dotGrid(c, 0, 0, w, h, compact ? 10 : 14, V.dot);
      tx(c, K.fitM(c, dd.title || "04 AGENT-SECOND-BRAIN · voice -> note", w * (compact ? 0.95 : 0.66), f + 1, "700"), 10, 11, f + 1, V.ink, "left", "700");
      if (!compact) tx(c, K.fitM(c, dd.channel || "Telegram", w * 0.28, f - 1, "600"), w - 10, 11, f - 1, dd.channelCol || V.dim, "right", "600");
      var durS = String(dd.duration || "0:38"), dp = durS.split(":"), secs = (dp.length > 1 ? (+dp[0]) * 60 + (+dp[1]) : +dp[0]) || 0;
      var prog = Math.min(1, ph * 1.1), pS = mmss(prog * secs), done = ph >= 0.92;

      /* VOICE 子窗：錄製聲波（靜態包絡）＋發光播放頭 */
      var topY = 20, topH = Math.round((h - 28) * (compact ? 0.48 : 0.44)), lw = Math.round((w - 20 - gp) * 0.38);
      var vb = { x: 10, y: topY, w: lw, h: topH }, vi = K.pane(c, vb, "VOICE", compact ? K.fitM(c, dd.channel || "Telegram", lw * 0.5, 5.4, "400") : (done ? "saved" : "rec"));
      K.specEdge(c, vb.x + 3, vb.y + 1, vb.w - 6);
      if (alert) { c.strokeStyle = K.rgba(SEM_RED, 0.85); c.lineWidth = 1; K.roundRect(c, vb.x + 0.5, vb.y + 0.5, vb.w - 1, vb.h - 1, 3); c.stroke(); }
      var vy = vi.y + f * 0.8;
      c.fillStyle = hot; c.globalAlpha = Math.floor(t / 10) % 2 === 0 || done ? 1 : 0.35;
      c.beginPath(); c.arc(vi.x + 7, vy, compact ? 2 : 3, 0, 6.2832); c.fill(); c.globalAlpha = 1;
      tx(c, K.fitM(c, String(dd.voiceTag || "● voice note").replace(/^●\s*/, ""), vi.w - 20, f, "700"), vi.x + 14, vy, f, alert ? SEM_RED : V.ink, "left", "700");
      var cy0 = vy + f * 0.9;
      if (dd.sourceLines && !compact) {
        var srcN = Math.min(3, dd.sourceLines.length), sH = Math.min(rowH, (vi.h - f * 2 - rowH * 2 - 30) / Math.max(1, srcN));
        dd.sourceLines.slice(0, srcN).forEach(function (sl, si) {
          var yy = Math.round(cy0 + sH * (si + 0.5));
          c.fillStyle = V.line2; c.fillRect(vi.x + 5, yy - sH * 0.4, 1, sH * 0.8);
          tx(c, K.fitM(c, sl, vi.w - 16, f - 0.5, "400"), vi.x + 10, yy, f - 0.5, V.txt, "left");
        });
        cy0 += sH * srcN + 2;
      }
      var kvHV = rowH + 2, wb = { x: vi.x + 3, y: Math.round(cy0 + 2), w: vi.w - 6, h: Math.round(vi.y + vi.h - kvHV - 3 - (cy0 + 2)) };
      if (wb.h >= 10) {
        c.fillStyle = V.bg; c.fillRect(wb.x, wb.y, wb.w, wb.h);
        c.strokeStyle = V.line2; c.lineWidth = 1; c.strokeRect(wb.x + 0.5, wb.y + 0.5, wb.w - 1, wb.h - 1);
        K.dotGrid(c, wb.x, wb.y, wb.w, wb.h, 7, V.dot2);
        var mid = Math.round(wb.y + wb.h / 2) + 0.5, step = compact ? 3 : 4, nb = Math.floor((wb.w - 6) / step), headX = wb.x + 3 + (wb.w - 6) * prog;
        c.strokeStyle = V.line; K.ln(c, wb.x + 2, mid, wb.x + wb.w - 2, mid);
        for (var bi = 0; bi < nb; bi++) {
          var bx = wb.x + 3 + bi * step, env = (0.2 + 0.8 * Math.abs(Math.sin(bi * 0.21 + 0.6))) * (0.45 + 0.55 * K.hh(bi, 4));
          var amp = Math.max(1, env * wb.h * 0.42), past = bx <= headX, near = Math.abs(bx - headX) < step * 2.5;
          if (near && !done) amp = Math.min(wb.h * 0.46, amp * (1.1 + 0.25 * Math.sin(t * 0.9 + bi)));
          c.fillStyle = past ? (near ? V.acc3 : hot) : V.line2;
          c.fillRect(bx, mid - amp, Math.max(1, step - 1.5), amp * 2);
        }
        c.save(); c.shadowColor = K.rgba(hot, 0.75); c.shadowBlur = compact ? 3 : 6; c.fillStyle = "#ffffff"; c.fillRect(Math.round(headX), wb.y + 2, 1, wb.h - 4); c.restore();
      }
      K.kvBlock(c, { x: vi.x, y: vi.y + vi.h - kvHV, w: vi.w, h: kvHV }, [["dur", pS + " / " + durS, !done]], f, vb.x);

      /* NOTE PREVIEW 子窗：插畫顯影＋鍵值列 */
      var visCount = live ? Math.min(nL, Math.floor(ph * (nL + 1)) + 1) : nL, nChars = 0, nItems = 0;
      for (var q = 0; q < visCount; q++) { var ts = String(lines[q].txt); nChars += ts.replace(/\s/g, "").length; if (/^[•\-*]/.test(ts)) nItems++; }
      var syncOk = ph > 0.6;
      var nb2 = { x: vb.x + lw + gp, y: topY, w: w - 20 - lw - gp, h: topH };
      var ni = K.pane(c, nb2, "NOTE PREVIEW", K.fitM(c, dd.cardTitle || "/transcription", nb2.w * 0.5, 5.4, "400"));
      K.specEdge(c, nb2.x + 3, nb2.y + 1, nb2.w - 6);
      var pb = { x: ni.x + 2, y: ni.y + 1, w: Math.round(ni.w * (compact ? 0.52 : 0.5)), h: ni.h - 3 };
      c.fillStyle = V.bg; c.fillRect(pb.x, pb.y, pb.w, pb.h);
      c.strokeStyle = V.line2; c.lineWidth = 1; c.strokeRect(pb.x + 0.5, pb.y + 0.5, pb.w - 1, pb.h - 1);
      K.dotGrid(c, pb.x, pb.y, pb.w, pb.h, 7, V.dot2);
      var ib = { x: pb.x + 4, y: pb.y + 4, w: pb.w - 8, h: pb.h - 8 };
      K.develop(c, ib, Math.min(1, ph * 1.25), function (cc, col, lit) { noteArt(cc, ib, col, lit); });
      var kvR = compact ? [["chars", nChars, false], ["items", nItems, false], ["sync", syncOk ? "ok" : "…", syncOk]]
        : [["dur", durS, false], ["chars", nChars, false], ["items", nItems, false], ["sync", syncOk ? "vault ok" : "pending", syncOk]];
      var kvH = rowH * kvR.length + 2, kx = pb.x + pb.w + 4;
      K.kvBlock(c, { x: kx, y: Math.round(ni.y + (ni.h - kvH) / 2), w: ni.x + ni.w - kx, h: kvH }, kvR, f, nb2.x + nb2.w);
      /* 虛點引導：聲波 → 筆記預覽，轉寫中跑熱封包 */
      var gyA = wb.h >= 10 ? Math.round(wb.y + wb.h / 2) + 0.5 : Math.round(vb.y + vb.h / 2) + 0.5, gyB = Math.round(pb.y + pb.h / 2) + 0.5, gmx = vb.x + vb.w + gp / 2;
      var gpts = [[vb.x + vb.w, gyA], [gmx, gyA], [gmx, gyB], [nb2.x, gyB]];
      c.setLineDash([1, 2]); c.strokeStyle = V.acc2; c.lineWidth = 1; K.orthPath(c, gpts, 2); c.setLineDash([]);
      K.kvPort(c, vb.x + vb.w, gyA, !done); K.kvPort(c, nb2.x, gyB, !done);
      if (!done) K.hotPacket(c, gpts, (t % 24) / 24, V.acc2, compact ? 1.8 : 2.4);

      /* TRANSCRIPT 子窗：逐行顯影＋時間戳虛點引導列 */
      var by = topY + topH + gp, tb = { x: 10, y: by, w: w - 20, h: h - by - 8 };
      var ti = K.pane(c, tb, "TRANSCRIPT", visCount + "/" + nL + " lines");
      K.specEdge(c, tb.x + 3, tb.y + 1, tb.w - 6);
      var bdgH = rowH + 2, avail = ti.h - bdgH - 2, rh = Math.min(rowH * 1.9, avail / Math.max(4, nL));
      var typing = live && !done, actL = typing ? visCount - 1 : Math.floor(t / 30) % nL, lp = (ph * (nL + 1)) % 1;
      lines.forEach(function (ln0, li) {
        var ry = Math.round(ti.y + 1 + rh * (li + 0.5)), x0 = ti.x + 12;
        if (li >= visCount) { c.fillStyle = V.track; c.fillRect(x0, ry - 1, (ti.w - 30) * (0.3 + 0.35 * K.hh(li, 17)), 2); K.kvPort(c, tb.x, ry, false); return; }
        var isA = li === actL, str = K.fitM(c, String(ln0.txt).replace(/^•\s*/, ""), ti.w * 0.78, f, li === 0 ? "700" : "600"), stamp = mmss(secs * (li + 1) / (nL + 1));
        if (isA) { c.fillStyle = V.track; c.fillRect(ti.x + 2, ry - rh * 0.42, ti.w - 4, rh * 0.84); c.fillStyle = hot; c.fillRect(ti.x + 2, ry - rh * 0.42, 2, rh * 0.84); }
        c.fillStyle = ln0.col || V.acc; c.beginPath(); c.arc(ti.x + 7.5, ry, compact ? 1.5 : 2, 0, 6.2832); c.fill();
        if (isA && typing) {
          var nc = Math.max(1, Math.ceil(str.length * Math.min(1, lp * 1.6))), sub = str.slice(0, nc);
          tx(c, sub, x0, ry, f, V.ink, "left", li === 0 ? "700" : "600");
          c.font = (li === 0 ? "700 " : "600 ") + f + "px " + K.MONO;
          if (nc < str.length && Math.floor(t / 4) % 2 === 0) { c.fillStyle = V.acc2; c.fillRect(x0 + 1 + c.measureText(sub).width, ry - f * 0.45, Math.max(1, f * 0.5), f * 0.9); }
          tx(c, stamp, ti.x + ti.w - 5, ry, f, V.ink, "right", "600");
        } else if (li === 0) {
          tx(c, str, x0, ry, f, V.ink, "left", "700");
          c.font = "700 " + f + "px " + K.MONO; var hw = c.measureText(str).width; c.font = "600 " + f + "px " + K.MONO;
          var sw = c.measureText(stamp).width; tx(c, stamp, ti.x + ti.w - 5, ry, f, isA ? V.ink : V.txt, "right", "600");
          c.setLineDash([1, 2]); c.strokeStyle = V.lead; c.lineWidth = 1; K.ln(c, x0 + hw + 3, ry + 0.5, ti.x + ti.w - 8 - sw, ry + 0.5); c.setLineDash([]);
        } else K.leader(c, str, stamp, x0, ti.x + ti.w - 5, ry, f, isA);
        K.kvPort(c, tb.x, ry, isA);
      });
      var btns = dd.badges || ["[Done]", "[Sync]"], bx2 = ti.x + 4, byy = ti.y + ti.h - bdgH / 2 - 1;
      btns.slice(0, 4).forEach(function (b, i) {
        var bt = typeof b === "string" ? b : b.txt, bc = typeof b === "string" ? (i === 1 && syncOk ? SEM_GRN : (i === 0 && done ? V.acc2 : V.dim)) : (b.col || V.dim);
        c.font = "600 " + f + "px " + K.MONO; var bw = c.measureText(bt).width + 10;
        if (bx2 + bw > ti.x + ti.w) return;
        c.fillStyle = K.rgba(bc, 0.1); K.roundRect(c, bx2, byy - bdgH * 0.4, bw, bdgH * 0.8, 3); c.fill();
        c.strokeStyle = K.rgba(bc, 0.55); c.lineWidth = 1; K.roundRect(c, bx2 + 0.5, byy - bdgH * 0.4 + 0.5, bw - 1, bdgH * 0.8 - 1, 3); c.stroke();
        tx(c, bt, bx2 + 5, byy, f, bc, "left", "600"); bx2 += bw + 6;
      });
    }, { fps: 24 });
  }

  /* #34 legacy（A23Tex 缺席時用） YC AGENT-SECOND-BRAIN — 手機語音聲波 (0:38) 轉結構化筆記 */
  function ycVoiceNoteLegacy(cv, d, opt) {
    var defLines = [
      { txt: "decisions 11/14", col: "#a78bfa" },
      { txt: "• call with YC founder", col: "#e2e8f0" },
      { txt: "• ask about pricing tier", col: "#e2e8f0" },
      { txt: "• sync to vault/notes.md", col: "#10b981" }
    ];
    return driver(120, function (t) {
      var dd = resolveD(d);
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ph = t / 120;
      text(c, dd.title || "04 AGENT-SECOND-BRAIN · voice -> note", 10, 12, compact ? 9 : 11, dd.titleCol || "#38bdf8", "left");
      if (!compact) text(c, dd.channel || "Telegram", w - 10, 12, 9.5, dd.channelCol || "#38bdf8", "right");

      var topY = 24, boxH = h - 32;
      var pw = Math.min(w * 0.42, 175);
      var px = 10;

      // Phone / Ticket Inbox frame
      c.fillStyle = "rgba(7,13,26,0.95)";
      c.strokeStyle = dd.alert ? "#f43f5e" : "#334155"; c.lineWidth = dd.alert ? 1.6 : 1.4;
      c.beginPath();
      if (c.roundRect) c.roundRect(px, topY, pw, boxH, 12);
      else c.rect(px, topY, pw, boxH);
      c.fill(); c.stroke();
      c.fillStyle = "#334155";
      c.fillRect(px + pw * 0.35, topY + 4, pw * 0.3, 3);
      text(c, dd.voiceTag || "● voice note", px + 10, topY + 18, compact ? 7.5 : 9, dd.alert ? "#f43f5e" : "#38bdf8", "left");

      if (!compact && dd.sourceLines) {
        dd.sourceLines.slice(0, 3).forEach(function (sl, si) {
          text(c, sl, px + 10, topY + 34 + si * 14, 8.2, "#cbd5e1", "left");
        });
      }

      // Waveform pill inside phone
      var wy = topY + boxH - (compact ? 32 : 42), wh = compact ? 22 : 28;
      c.fillStyle = dd.alert ? "rgba(244,63,94,0.14)" : "rgba(14,165,233,0.16)";
      c.strokeStyle = dd.alert ? "#f43f5e" : "#38bdf8"; c.lineWidth = 1;
      c.fillRect(px + 8, wy, pw - 16, wh); c.strokeRect(px + 8, wy, pw - 16, wh);
      var bars = compact ? 14 : 20;
      for (var bi = 0; bi < bars; bi++) {
        var bx = px + 16 + bi * ((pw - 32) / bars);
        var amp = (0.25 + 0.75 * Math.abs(Math.sin(ph * 12 + bi * 0.65))) * (wh - 8);
        c.fillStyle = (bi / bars <= ph) ? (dd.alert ? "#f43f5e" : "#38bdf8") : "#475569";
        c.fillRect(bx, wy + (wh - amp) * 0.5, 2, amp);
      }
      text(c, dd.duration || "0:38", px + pw - 10, wy - 6, 7.5, "#94a3b8", "right");

      // Right transcription / ticket extraction card
      var rx = px + pw + 12, rw = w - rx - 10;
      text(c, dd.cardTitle || "/transcription", rx, topY + 10, compact ? 8 : 9.5, "#94a3b8", "left");
      c.fillStyle = "rgba(7,13,26,0.92)";
      c.strokeStyle = dd.alert ? "#f43f5e" : "#a78bfa"; c.lineWidth = 1.2;
      c.fillRect(rx, topY + 18, rw, boxH - 18); c.strokeRect(rx, topY + 18, rw, boxH - 18);

      var lines = dd.lines || defLines;
      var visCount = dd.lines ? lines.length : Math.min(lines.length, Math.floor(ph * (lines.length + 1)) + 1);
      for (var li = 0; li < visCount; li++) {
        text(c, lines[li].txt, rx + 8, topY + 34 + li * (compact ? 14 : 18), compact ? 7.5 : 9, lines[li].col || "#e2e8f0", "left");
      }

      var btns = dd.badges || ["[Done]", "[Sync]"];
      btns.forEach(function (b, i) {
        var by = topY + boxH - (compact ? 14 : 18);
        var txt = (typeof b === "string") ? b : b.txt;
        var bCol = (typeof b === "string") ? (i === 1 && ph > 0.6 ? "#10b981" : "#64748b") : b.col;
        text(c, txt, rx + 8 + i * 62, by, compact ? 7.5 : 8.5, bCol, "left");
      });
    }, { fps: 24 });
  }

  /* #35 §6.7 版（YC 橘單色）：排程圓盤子窗＋「本夜任務」子窗（修正→規則 插畫顯影＋虛點鍵值列）＋計數器作用光暈＋rules.md 虛點引導列；A23Tex 缺席退回 legacy */
  function ycNightlyPass(cv, d, opt) {
    var TX = g.A23Tex;
    if (!TX) return ycNightlyPassLegacy(cv, d, opt);
    var K = TX.kit(TX.theme(YC_ACC)), V = K.V, tx = K.tx;
    var defMetrics = [{ k: "corrections today", n: 4 }, { k: "new rules", n: 3 }, { k: "vaults synced", n: 5 }, { k: "stale pruned", n: 2 }];
    var defRules = ["+ always use metric units", "+ never run dropped queries", "+ cite the exact source", "+ short direct replies"];
    /* 插畫：左＝修正紀錄（刪除線），右＝收斂後規則（「+」前綴實線）；col 由 develop 傳入 */
    function sinterArt(c, b, col, lit) {
      /* 筆畫隨窗寬加粗（640 寬約 2px），修正 640 寬筆畫偏細淡（稽核 v3 #35 瑕疵①） */
      var n = 4, lh = b.h / (n + 0.6), half = b.w * 0.44, sw = Math.max(1, Math.min(2.2, b.w / 80));
      c.fillStyle = col; c.strokeStyle = col; c.lineWidth = sw; c.lineCap = "round";
      for (var i = 0; i < n; i++) {
        var y = Math.round(b.y + lh * (i + 0.8)) + 0.5, lw = half * (0.5 + 0.45 * K.hh(i, 5));
        c.fillRect(b.x + 3, y - sw * 0.6, lw - 3, sw * 1.3);
        c.beginPath(); c.moveTo(b.x + 2, y + 1.8 * sw); c.lineTo(b.x + lw + 1, y - 1.8 * sw); c.stroke();
      }
      var ax = b.x + half + 3, ay = b.y + b.h / 2, al = b.w * 0.08, ah = 2.5 * sw;
      c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + al, ay); c.stroke();
      c.beginPath(); c.moveTo(ax + al - ah, ay - ah); c.lineTo(ax + al, ay); c.lineTo(ax + al - ah, ay + ah); c.stroke();
      var rx = b.x + b.w * 0.58, pk = 2 * sw;
      for (var j = 0; j < 3; j++) {
        var ry = Math.round(b.y + (b.h / 3.4) * (j + 0.9)) + 0.5;
        c.fillRect(rx - sw / 2, ry - pk, sw, pk * 2); c.fillRect(rx - pk, ry - sw / 2, pk * 2, sw);
        c.fillRect(rx + pk + 4, ry - sw * 0.6, (b.x + b.w - rx - pk - 7) * (0.6 + 0.4 * K.hh(j, 9)), sw * 1.3);
      }
      c.lineCap = "butt";
    }
    return driver(120, function (t) {
      var dd = resolveD(d), live = !dd.metrics;
      var metrics = dd.metrics || defMetrics, rules = dd.rules || defRules;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420, f = K.infoFont(w), ph = t / 120;
      c.fillStyle = V.bg; c.fillRect(0, 0, w, h);
      K.dotGrid(c, 0, 0, w, h, compact ? 10 : 14, V.dot);
      tx(c, K.fitM(c, dd.title || "05 OMNI-SECOND-BRAIN · nightly pass", w * (compact ? 0.95 : 0.62), f + 1, "700"), 10, 11, f + 1, V.ink, "left", "700");
      if (!compact) tx(c, dd.rightTag || "corrections -> rules", w - 10, 11, f - 1, V.dim, "right", "600");
      var state = ph < 0.92 ? "running" : "done";

      var topY = 22, midY = Math.round(h * 0.56), th = midY - topY;
      var dW = Math.round(w * (compact ? 0.34 : 0.25)), tW = compact ? 0 : Math.round(w * 0.32), gp = compact ? 6 : 8;
      /* 圓盤子窗 */
      var db = { x: 10, y: topY, w: dW, h: th }, di = K.pane(c, db, "SCHEDULER", compact ? state : "cron");
      K.specEdge(c, db.x + 3, db.y + 1, db.w - 6);
      var cx = di.x + di.w / 2, cy = di.y + di.h / 2 + 1, R = Math.max(8, Math.min(di.w, di.h) * 0.4);
      c.strokeStyle = V.track; c.lineWidth = compact ? 3 : 5; c.beginPath(); c.arc(cx, cy, R, 0, 6.2832); c.stroke();
      for (var ti = 0; ti < 24; ti++) {
        var ang = (ti / 24) * 6.2832 - 1.5708, maj = ti % 6 === 0;
        c.strokeStyle = maj ? V.dim : V.line2; c.lineWidth = 1;
        K.ln(c, cx + Math.cos(ang) * (R - (maj ? 9 : 6)), cy + Math.sin(ang) * (R - (maj ? 9 : 6)), cx + Math.cos(ang) * (R - 4), cy + Math.sin(ang) * (R - 4));
      }
      var a0 = -1.5708 + (2 / 24) * 6.2832, a1 = a0 + (0.04 + ph * 0.1) * 6.2832;
      c.save(); c.shadowColor = K.rgba(V.acc, 0.6); c.shadowBlur = compact ? 4 : 8;
      c.strokeStyle = V.acc; c.lineWidth = compact ? 3 : 5; c.lineCap = "round"; c.beginPath(); c.arc(cx, cy, R, a0, a1); c.stroke(); c.restore(); c.lineCap = "butt";
      var sweep = -1.5708 + ph * 6.2832;
      c.strokeStyle = V.ink; c.lineWidth = 1; K.ln(c, cx, cy, cx + Math.cos(sweep) * (R - 8), cy + Math.sin(sweep) * (R - 8));
      c.fillStyle = V.acc2; c.beginPath(); c.arc(cx, cy, 2, 0, 6.2832); c.fill();
      tx(c, dd.clockLabel || "02:00", cx, cy + R * 0.42, f, V.ink, "center", "700");

      /* 本夜任務子窗（桌面） */
      var tb = { x: db.x + dW + gp, y: topY, w: tW, h: th };
      if (!compact) {
        var tbi = K.pane(c, tb, "TONIGHT", state);
        K.specEdge(c, tb.x + 3, tb.y + 1, tb.w - 6);
        var rowH = f + Math.max(5, Math.round(f * 0.8)), kvH = rowH * 4 + 2;
        var pb = { x: tbi.x + 2, y: tbi.y + 1, w: tbi.w - 4, h: Math.max(14, tbi.h - kvH - 4) };
        c.fillStyle = V.bg; c.fillRect(pb.x, pb.y, pb.w, pb.h);
        c.strokeStyle = V.line2; c.lineWidth = 1; c.strokeRect(pb.x + 0.5, pb.y + 0.5, pb.w - 1, pb.h - 1);
        K.dotGrid(c, pb.x, pb.y, pb.w, pb.h, 7, V.dot2);
        var ib = { x: pb.x + 3, y: pb.y + 3, w: pb.w - 6, h: pb.h - 6 };
        K.develop(c, ib, Math.min(1, ph * 1.15), function (cc, col) { sinterArt(cc, ib, col); });
        var secs = Math.round(ph * 14 * 60), dur = ("0" + Math.floor(secs / 60)).slice(-2) + ":" + ("0" + (secs % 60)).slice(-2);
        K.kvBlock(c, { x: tbi.x, y: tbi.y + tbi.h - kvH, w: tbi.w, h: kvH },
          [["job", "nightly-pass", false], ["next", dd.clockLabel || "02:00", false], ["dur", dur, state === "running"], ["state", state, state === "done"]], f, tb.x);
      }
      /* 計數器子窗：作用列光暈＋點陣逐步點亮 */
      var mbx = compact ? db.x + dW + gp : tb.x + tW + gp, mb = { x: mbx, y: topY, w: w - 10 - mbx, h: th };
      var mi0 = K.pane(c, mb, "COUNTERS", dd.showNums ? "live" : "tonight");
      K.specEdge(c, mb.x + 3, mb.y + 1, mb.w - 6);
      var actM = Math.floor(t / 30) % Math.max(1, metrics.length), mh = mi0.h / Math.max(1, metrics.length);
      var dotR = compact ? 1.9 : 2.6, dotS = compact ? 5.5 : 8, numW = (dd.showNums || metrics.some(function (m) { return m.n > 8; })) ? (compact ? 14 : 24) : 0;
      c.font = "600 " + f + "px " + K.MONO;
      var labW = Math.min(mi0.w * 0.5, metrics.reduce(function (mx, m) { return Math.max(mx, c.measureText(K.fitM(c, m.k, mi0.w * 0.5, f, "600")).width); }, 0));
      var dotR2 = Math.min(compact ? 2.4 : 3.4, Math.max(dotR, (mi0.w - 20 - labW - numW) / 8 * 0.3));
      metrics.forEach(function (m, mi) {
        var my = Math.round(mi0.y + mh * (mi + 0.5)), isA = mi === actM;
        if (isA) K.activeHalo(c, mi0.x + 3, my - mh * 0.32, mi0.w - 6, mh * 0.64, compact ? 5 : 9);
        K.kvPort(c, mb.x, my, isA);
        tx(c, K.fitM(c, m.k, mi0.w * 0.5, f, "600"), mi0.x + 6, my, f, isA ? V.ink : V.dim, "left", "600");
        var show = Math.min(8, m.n), lit = live ? Math.min(show, Math.floor(Math.min(1, ph * 1.25) * (show + 0.999))) : show;
        /* 點陣撐滿標籤右側到數字欄（修正點陣靠右、左側留白；稽核 v3 #35 瑕疵②） */
        var dx0 = mi0.x + 6 + labW + 8 + dotR2, dS = Math.max(dotS, (mi0.x + mi0.w - 6 - numW - (numW ? 4 : 0) - dotR2 - dx0) / 7);
        for (var k = 0; k < 8; k++) {
          var px = dx0 + k * dS, dotR = dotR2;
          if (k < show && k < lit) { c.fillStyle = isA ? V.acc2 : V.acc; c.beginPath(); c.arc(px, my, dotR, 0, 6.2832); c.fill(); }
          else if (k < show) { c.strokeStyle = V.line2; c.lineWidth = 1; c.beginPath(); c.arc(px, my, dotR - 0.5, 0, 6.2832); c.stroke(); }
          else { c.strokeStyle = V.lead; c.lineWidth = 1; c.beginPath(); c.arc(px, my, Math.max(1, dotR - 1.2), 0, 6.2832); c.stroke(); }
        }
        if (numW) tx(c, String(m.n), mi0.x + mi0.w - 5, my, f, isA ? V.ink : V.txt, "right", "700");
      });

      /* rules.md 子窗：虛點引導列＋作用列逐字顯影 */
      var by = midY + (compact ? 6 : 8), rb = { x: 10, y: by, w: w - 20, h: h - by - 8 };
      var ri0 = K.pane(c, rb, "RULES.MD", rules.length + " rules");
      K.specEdge(c, rb.x + 3, rb.y + 1, rb.w - 6);
      var hy = ri0.y + f * 0.7;
      tx(c, K.fitM(c, dd.rulesHeader || "rules.md · agent follows these", ri0.w - 10, f, "700"), ri0.x + 5, hy, f, V.txt, "left", "700");
      var showRules = rules.slice(-4), actR = Math.floor(t / 30) % Math.max(1, showRules.length), rp = (t % 30) / 30;
      var rTop = hy + f * 0.9, rh = (ri0.y + ri0.h - rTop) / Math.max(1, showRules.length);
      showRules.forEach(function (rl, ri) {
        var ry = Math.round(rTop + rh * (ri + 0.5)), isA = ri === actR, id = "r" + ("0" + (rules.length - showRules.length + ri + 1)).slice(-2);
        var str = K.fitM(c, rl, ri0.w * 0.78, f, "600");
        if (isA) {
          c.fillStyle = V.track; c.fillRect(ri0.x + 2, ry - rh * 0.42, ri0.w - 4, rh * 0.84);
          c.fillStyle = V.acc; c.fillRect(ri0.x + 2, ry - rh * 0.42, 2, rh * 0.84);
          var nc = Math.max(1, Math.ceil(str.length * Math.min(1, rp * 1.8))), sub = str.slice(0, nc);
          tx(c, sub, ri0.x + 9, ry, f, V.ink, "left", "600");
          c.font = "600 " + f + "px " + K.MONO; var cw2 = c.measureText(sub).width;
          if (nc < str.length && Math.floor(t / 4) % 2 === 0) { c.fillStyle = V.acc2; c.fillRect(ri0.x + 10 + cw2, ry - f * 0.45, Math.max(1, f * 0.5), f * 0.9); }
          tx(c, id, ri0.x + ri0.w - 5, ry, f, V.ink, "right", "600");
        } else K.leader(c, str, id, ri0.x + 9, ri0.x + ri0.w - 5, ry, f, false);
        K.kvPort(c, rb.x, ry, isA);
      });
    }, { fps: 24 });
  }

  /* #35 legacy（A23Tex 缺席時用） YC OMNI-SECOND-BRAIN (05 OMNI-SECOND-BRAIN) — 02:00 夜間排程圓盤＋圓點計數器＋規則收斂 */
  function ycNightlyPassLegacy(cv, d, opt) {
    var defMetrics = [
      { k: "corrections today", n: 4, col: "#f43f5e" },
      { k: "new rules", n: 3, col: "#f97316" },
      { k: "vaults synced", n: 5, col: "#a78bfa" },
      { k: "stale pruned", n: 2, col: "#10b981" }
    ];
    var defRules = [
      "+ always use metric units",
      "+ never run dropped queries",
      "+ cite the exact source",
      "+ short direct replies"
    ];
    return driver(120, function (t) {
      var dd = resolveD(d);
      var metrics = dd.metrics || defMetrics;
      var rules = dd.rules || defRules;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ph = t / 120;
      text(c, dd.title || "05 OMNI-SECOND-BRAIN · nightly pass", 10, 12, compact ? 9 : 11, dd.titleCol || "#f43f5e", "left");
      if (!compact) text(c, dd.rightTag || "corrections -> rules", w - 10, 12, 9.5, dd.titleCol || "#f43f5e", "right");

      var topY = 24, midY = h * 0.56;
      var cx = compact ? w * 0.24 : w * 0.22, cy = (topY + midY) * 0.5;
      var R = Math.min(w * 0.18, (midY - topY) * 0.44);

      c.strokeStyle = "#334155"; c.lineWidth = 1.2;
      c.beginPath(); c.arc(cx, cy, R, 0, 6.2832); c.stroke();
      for (var ti = 0; ti < 24; ti++) {
        var ang = (ti / 24) * 6.2832 - 1.5708;
        c.strokeStyle = "#475569"; c.lineWidth = 1;
        c.beginPath();
        c.moveTo(cx + Math.cos(ang) * (R - 3), cy + Math.sin(ang) * (R - 3));
        c.lineTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R);
        c.stroke();
      }
      var sweep = -1.5708 + ph * 6.2832;
      c.strokeStyle = dd.clockCol || "#f43f5e"; c.lineWidth = 3;
      c.beginPath(); c.arc(cx, cy, R, -1.2, -1.2 + (0.4 + ph * 1.4)); c.stroke();
      c.strokeStyle = "#f8fafc"; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(sweep) * (R - 5), cy + Math.sin(sweep) * (R - 5)); c.stroke();
      text(c, dd.clockLabel || "02:00", cx, cy + R * 0.45, compact ? 7.5 : 9, "#f8fafc", "center");

      var mx = cx + R + (compact ? 14 : 24);
      metrics.forEach(function (m, mi) {
        var my = topY + 10 + mi * ((midY - topY - 12) / Math.max(1, metrics.length));
        text(c, m.k, mx, my, compact ? 7.5 : 9, "#94a3b8", "left");
        var dx = w - (compact ? 42 : 76);
        var showDots = Math.min(8, m.n);
        for (var dIdx = 0; dIdx < showDots; dIdx++) {
          c.fillStyle = m.col;
          c.beginPath(); c.arc(dx + dIdx * (compact ? 6 : 8), my, compact ? 2.2 : 2.8, 0, 6.2832); c.fill();
        }
        if (m.n > 8 || dd.showNums) {
          text(c, String(m.n), w - 10, my, compact ? 7.5 : 9, m.col, "right");
        }
      });

      var by = midY + 4, bh = h - by - 8;
      c.fillStyle = "rgba(7,13,26,0.92)";
      c.strokeStyle = "#334155"; c.lineWidth = 1;
      c.fillRect(10, by, w - 20, bh); c.strokeRect(10, by, w - 20, bh);
      text(c, dd.rulesHeader || "rules.md · agent follows these", 18, by + 11, compact ? 7.5 : 9, "#94a3b8", "left");
      var showRules = rules.slice(-4);
      var actR = Math.floor(t / 30) % Math.max(1, showRules.length);
      showRules.forEach(function (rl, ri) {
        var ry = by + 24 + ri * ((bh - 28) / Math.max(1, showRules.length));
        text(c, rl, 18, ry, compact ? 7.5 : 9, ri === actR ? "#10b981" : "#cbd5e1", "left");
      });
    }, { fps: 24 });
  }

  /* #36 YC CLAUDE-SECOND-BRAIN (06 CDE - CLAUDE-SECOND-BRAIN · MKLINK) — CLI + 20格 Waffle 矩陣 + 12 Agent 燈號 + PR 樹 */
  /* #36 §6.7 版 YC CDE · MKLINK — TERMINAL 子窗＋SKILLS 矩陣＋AGENTS 燈號（leader 摘要）＋VAULTS 樹（kvPort＋虛點引導）＋DIFF 插畫預覽 */
  function ycCdeMklink(cv, d, opt) {
    var TX = g.A23Tex;
    if (!TX) return ycCdeMklinkLegacy(cv, d, opt);
    var K = TX.kit(TX.theme(YC_ACC)), V = K.V, tx = K.tx, SEM_GRN = "#10b981";
    var defPrs = [
      { txt: "├─ CEO-second-brain", tag: "agent", col: "#38bdf8" },
      { txt: "├─ claude-code-vault", tag: "sync", col: "#10b981" },
      { txt: "└─ nightly-rules", tag: "rule", col: "#f43f5e" }
    ];
    function dKind(i, seed) { var r = K.hh(i, seed); return r < 0.3 ? -1 : (r < 0.62 ? 1 : 0); }
    /* diff 插畫：gutter（+／−）＋行條；顯影後增刪列才上語意紅綠底（決定性） */
    function diffArt(c, b, seed, col, lit) {
      var n = Math.max(3, Math.min(9, Math.floor(b.h / 7))), lh = b.h / n;
      for (var i = 0; i < n; i++) {
        var kind = dKind(i, seed), y = Math.round(b.y + lh * (i + 0.5)) + 0.5, gx = b.x + 4;
        var sc = kind > 0 ? SEM_GRN : SEM_RED, gc = lit && kind !== 0 ? sc : col;
        if (lit && kind !== 0) { c.fillStyle = K.rgba(sc, 0.12); c.fillRect(b.x, y - lh * 0.42, b.w, lh * 0.84); }
        c.fillStyle = gc;
        if (kind !== 0) c.fillRect(gx - 2, y - 0.5, 5, 1);
        if (kind > 0) c.fillRect(gx, y - 2.5, 1, 5);
        var ind = K.hh(i, seed + 7) < 0.4 ? 8 : 0, lw = Math.max(4, (b.w - 18 - ind) * (0.35 + 0.6 * K.hh(i, seed + 3)));
        c.fillStyle = kind === 0 ? col : gc;
        c.fillRect(b.x + 12 + ind, y - (kind === 0 ? 0.5 : 1), lw, kind === 0 ? 1.5 : 2);
      }
      return n;
    }
    return driver(120, function (t) {
      var dd = resolveD(d), live = !dd.agents;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420, f = K.infoFont(w), ph = t / 120, gp = compact ? 6 : 8;
      var rowH = f + Math.max(5, Math.round(f * 0.8));
      c.fillStyle = V.bg; c.fillRect(0, 0, w, h);
      K.dotGrid(c, 0, 0, w, h, compact ? 10 : 14, V.dot);
      tx(c, K.fitM(c, dd.title || "06 CDE · CLAUDE-SECOND-BRAIN · MKLINK", w * (compact ? 0.95 : 0.66), f + 1, "700"), 10, 11, f + 1, V.ink, "left", "700");
      if (!compact) tx(c, dd.rightTag || "vault symlinks", w - 10, 11, f - 1, V.dim, "right", "600");

      /* TERMINAL 子窗 */
      var cliY = 20, cliH = compact ? 30 : 46, cb = { x: 10, y: cliY, w: w - 20, h: cliH }, ci = K.pane(c, cb, "TERMINAL", "zsh");
      K.specEdge(c, cb.x + 3, cb.y + 1, cb.w - 6);
      var l1 = ci.y + ci.h * 0.3, l2 = ci.y + ci.h * 0.74, f2 = f - 0.5;
      tx(c, K.fitM(c, dd.cliCmd || "$ npx claude-second-brain", ci.w - 16, f, "600"), ci.x + 5, l1, f, V.ink, "left", "600");
      var stStr = dd.cliStatus || "✓ decision vault   ✓ claude code   ✓ tool vault";
      if (live) { var parts = stStr.split(/\s{2,}/), nShow = Math.min(parts.length, Math.floor(Math.min(1, ph * 1.6) * (parts.length + 0.999))); stStr = parts.slice(0, nShow).join("   "); }
      stStr = K.fitM(c, stStr, ci.w - 20, f2, "600");
      tx(c, stStr, ci.x + 5, l2, f2, dd.cliStatusCol || SEM_GRN, "left", "600");
      c.font = "600 " + f2 + "px " + K.MONO;
      if (Math.floor(t / 6) % 2 === 0) { c.fillStyle = V.acc2; c.fillRect(ci.x + 6 + c.measureText(stStr).width + (stStr ? 2 : 0), l2 - f2 * 0.45, Math.max(1, f2 * 0.5), f2 * 0.9); }

      /* SKILLS 矩陣子窗 */
      var midY = cliY + cliH + gp, midH = Math.round(h * (compact ? 0.3 : 0.29));
      var sW = Math.round((w - 20 - gp) * 0.58), sb = { x: 10, y: midY, w: sW, h: midH };
      var si = K.pane(c, sb, "SKILLS", K.fitM(c, dd.leftHeader || "CDE · 14 skills", sW * 0.62, 5.4, "400"));
      K.specEdge(c, sb.x + 3, sb.y + 1, sb.w - 6);
      var cols = 10, sg = compact ? 2 : 3, legH = compact ? 0 : rowH;
      var cell = Math.max(4, Math.floor(Math.min((si.w - 8 - (cols - 1) * sg) / cols, (si.h - legH - 4 - sg) / 2, compact ? 12 : 28)));
      var gw = cols * cell + (cols - 1) * sg, gx0 = si.x + Math.round((si.w - gw) / 2), gy0 = si.y + 2 + Math.round((si.h - legH - 4 - (2 * cell + sg)) / 2);
      var skillPal = [V.track, V.acc, SEM_RED, SEM_GRN], nOn = 0, nGate = 0, hl = (Math.floor(t / 12) * 7) % 20;
      for (var r = 0; r < 2; r++) for (var cl = 0; cl < cols; cl++) {
        var idx = r * cols + cl, st = (dd.skills && idx < dd.skills.length) ? (dd.skills[idx] | 0) : ((((idx * 7 + Math.floor(t / 6)) % 11) < 5) ? 1 : 0);
        var x = gx0 + cl * (cell + sg), y = gy0 + r * (cell + sg);
        if (st) nOn++; if (st === 2) nGate++;
        if (!st) { c.fillStyle = V.track; c.fillRect(x, y, cell, cell); c.strokeStyle = V.line; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, cell - 1, cell - 1); }
        else { c.fillStyle = skillPal[st] || V.acc; c.fillRect(x, y, cell, cell); K.specEdge(c, x, y, cell, 0.22); }
        if (idx === hl && st) K.activeHalo(c, x, y, cell, cell, compact ? 4 : 7);
      }
      if (!compact) K.leader(c, "active / gate", nOn + " / " + nGate, si.x + 4, si.x + si.w - 4, Math.round(si.y + si.h - rowH * 0.5), f, nGate > 0);

      /* AGENTS 燈號子窗＋leader 摘要 */
      var ab = { x: 10 + sW + gp, y: midY, w: w - 20 - sW - gp, h: midH };
      var ai = K.pane(c, ab, "AGENTS", K.fitM(c, dd.rightHeader || "12 agents", ab.w * 0.6, 5.4, "400"));
      K.specEdge(c, ab.x + 3, ab.y + 1, ab.w - 6);
      var aCol = { ok: SEM_GRN, work: V.acc, warn: SEM_AMB, gate: SEM_RED, idle: V.track }, cnt = { ok: 0, work: 0, warn: 0, gate: 0, idle: 0 }, states = [];
      for (var ai2 = 0; ai2 < 12; ai2++) {
        var st2 = (dd.agents && ai2 < dd.agents.length) ? dd.agents[ai2] : (((ai2 + Math.floor(t / 8)) % 4) !== 0 ? (ai2 % 3 === 0 ? "ok" : "work") : "idle");
        if (!aCol[st2]) st2 = "idle"; states.push(st2); cnt[st2]++;
      }
      var kvRows = compact ? [["ok·work·gate", cnt.ok + "·" + cnt.work + "·" + (cnt.gate + cnt.warn), cnt.gate > 0]]
        : [["ok", cnt.ok, false], ["work", cnt.work, cnt.work > 0], ["gate / warn", cnt.gate + " / " + cnt.warn, cnt.gate > 0]];
      var kvH = rowH * kvRows.length + 2, dH = ai.h - kvH;
      var ar = Math.max(2, Math.min((ai.w - 8) / 12 - 1.5, dH / 4 - 1.5, compact ? 4 : 6.5)), sx = (ai.w - 8) / 6;
      states.forEach(function (st3, i) {
        var px = ai.x + 4 + sx * (i % 6 + 0.5), py = ai.y + dH * (Math.floor(i / 6) === 0 ? 0.3 : 0.72);
        if (st3 === "idle") { c.strokeStyle = V.line2; c.lineWidth = 1; c.beginPath(); c.arc(px, py, ar - 0.5, 0, 6.2832); c.stroke(); return; }
        if (st3 === "work") { c.strokeStyle = K.rgba(V.acc, 0.25 + 0.25 * Math.sin(t * 0.35 + i)); c.lineWidth = 1; c.beginPath(); c.arc(px, py, ar + 2.5, 0, 6.2832); c.stroke(); }
        c.fillStyle = aCol[st3]; c.beginPath(); c.arc(px, py, ar, 0, 6.2832); c.fill();
        c.fillStyle = "rgba(255,255,255,0.25)"; c.beginPath(); c.arc(px - ar * 0.3, py - ar * 0.3, ar * 0.35, 0, 6.2832); c.fill();
      });
      K.kvBlock(c, { x: ai.x, y: ai.y + ai.h - kvH, w: ai.w, h: kvH }, kvRows, f, ab.x);

      /* VAULTS 樹子窗：埠點＋虛點引導列，作用列光條 */
      var botY = midY + midH + gp, botH = h - botY - 8, dfW = Math.round((w - 20 - gp) * (compact ? 0.38 : 0.36));
      var tb = { x: 10, y: botY, w: w - 20 - gp - dfW, h: botH }, ti = K.pane(c, tb, "VAULTS", "mklink");
      K.specEdge(c, tb.x + 3, tb.y + 1, tb.w - 6);
      var hy = ti.y + f * 0.7;
      tx(c, K.fitM(c, dd.treeHeader || "vaults -> ~/.config/second-brain", ti.w - 10, f, "700"), ti.x + 5, hy, f, V.txt, "left", "700");
      var prs = (dd.prs || defPrs).slice(0, 3), seg = (ph * 6) % 1, actP = Math.floor(ph * 6) % Math.max(1, prs.length);
      var rTop = hy + f * 0.9, rh = (ti.y + ti.h - rTop) / Math.max(1, prs.length), aY = ti.y + ti.h / 2;
      prs.forEach(function (pr, pi) {
        var ry = Math.round(rTop + rh * (pi + 0.5)), isA = pi === actP;
        if (isA) { aY = ry; c.fillStyle = V.track; c.fillRect(ti.x + 2, ry - rh * 0.4, ti.w - 4, rh * 0.8); c.fillStyle = V.acc; c.fillRect(ti.x + 2, ry - rh * 0.4, 2, rh * 0.8); }
        K.leader(c, K.fitM(c, pr.txt, ti.w * 0.62, f, "600"), String(pr.tag), ti.x + 9, ti.x + ti.w - 13, ry, f, isA);
        c.fillStyle = pr.col || V.acc; c.beginPath(); c.arc(ti.x + ti.w - 6, ry, compact ? 1.8 : 2.4, 0, 6.2832); c.fill();
        K.kvPort(c, tb.x, ry, isA);
      });

      /* DIFF 插畫預覽子窗：作用 PR 的增刪行逐段顯影 */
      var fb = { x: tb.x + tb.w + gp, y: botY, w: dfW, h: botH }, pA = prs[actP] || {};
      var fi = K.pane(c, fb, "DIFF", K.fitM(c, String(pA.tag || ""), dfW * 0.5, 5.4, "400"));
      K.specEdge(c, fb.x + 3, fb.y + 1, fb.w - 6);
      var kv2 = compact ? 0 : rowH * 2 + 2, pb = { x: fi.x + 2, y: fi.y + 1, w: fi.w - 4, h: Math.max(14, fi.h - kv2 - 3) };
      c.fillStyle = V.bg; c.fillRect(pb.x, pb.y, pb.w, pb.h);
      c.strokeStyle = V.line2; c.lineWidth = 1; c.strokeRect(pb.x + 0.5, pb.y + 0.5, pb.w - 1, pb.h - 1);
      K.dotGrid(c, pb.x, pb.y, pb.w, pb.h, 7, V.dot2);
      var ib = { x: pb.x + 3, y: pb.y + 3, w: pb.w - 6, h: pb.h - 6 }, seed = actP * 13 + 5, prog = Math.min(1, seg * 1.4);
      K.develop(c, ib, prog, function (cc, col, lit) { diffArt(cc, ib, seed, col, lit); });
      if (!compact) {
        var nL = Math.max(3, Math.min(9, Math.floor(ib.h / 7))), nAdd = 0, nDel = 0;
        for (var q = 0; q < nL; q++) { var kd = dKind(q, seed); if (kd > 0) nAdd++; else if (kd < 0) nDel++; }
        K.kvBlock(c, { x: fi.x, y: fi.y + fi.h - kv2, w: fi.w, h: kv2 }, [["+ / −", "+" + nAdd * 3 + " / −" + nDel * 2, prog >= 1], ["link", prog >= 1 ? "ok" : "…", false]], f, fb.x + fb.w);
      }
      /* 虛點引導線：作用列 → DIFF 預覽，熱封包沿走線 */
      var mx = tb.x + tb.w + gp / 2, py2 = Math.round(pb.y + pb.h / 2) + 0.5, pts = [[tb.x + tb.w, aY + 0.5], [mx, aY + 0.5], [mx, py2], [fb.x, py2]];
      c.setLineDash([1, 2]); c.strokeStyle = V.acc2; c.lineWidth = 1; K.orthPath(c, pts, 2); c.setLineDash([]);
      K.kvPort(c, fb.x, py2, true);
      if (seg < 0.5) K.hotPacket(c, pts, seg / 0.5, V.acc2, compact ? 1.8 : 2.4);
    }, { fps: 24 });
  }

  /* #36 legacy（A23Tex 缺席時用） YC CDE · MKLINK */
  function ycCdeMklinkLegacy(cv, d, opt) {
    var defPrs = [
      { txt: "├─ CEO-second-brain", tag: "agent", col: "#38bdf8" },
      { txt: "├─ claude-code-vault", tag: "sync", col: "#10b981" },
      { txt: "└─ nightly-rules", tag: "rule", col: "#f43f5e" }
    ];
    return driver(120, function (t) {
      var dd = resolveD(d);
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ph = t / 120;
      text(c, dd.title || "06 CDE · CLAUDE-SECOND-BRAIN · MKLINK", 10, 12, compact ? 8.5 : 10.5, dd.titleCol || "#a78bfa", "left");

      var cliY = 22, cliH = compact ? 24 : 32;
      c.fillStyle = "rgba(7,13,26,0.92)";
      c.strokeStyle = "#334155"; c.lineWidth = 1;
      c.fillRect(10, cliY, w - 20, cliH); c.strokeRect(10, cliY, w - 20, cliH);
      text(c, dd.cliCmd || "$ npx claude-second-brain", 16, cliY + (compact ? 8 : 11), compact ? 7.5 : 9.5, "#e2e8f0", "left");
      text(c, dd.cliStatus || "✓ decision vault   ✓ claude code   ✓ tool vault", 16, cliY + (compact ? 18 : 23), compact ? 6.8 : 8.5, dd.cliStatusCol || "#10b981", "left");

      var midY = cliY + cliH + 8;
      text(c, dd.leftHeader || "CDE · 14 skills", 10, midY + 4, compact ? 7.5 : 8.5, "#94a3b8", "left");
      text(c, dd.rightHeader || "12 agents", w - 10, midY + 4, compact ? 7.5 : 8.5, "#38bdf8", "right");

      var gridY = midY + 12, cellS = compact ? 9 : 13, gap = compact ? 2 : 3;
      var cols = 10;
      var skillPalette = ["#1e293b", "#a78bfa", "#f43f5e", "#10b981"];
      for (var r = 0; r < 2; r++) {
        for (var cl = 0; cl < cols; cl++) {
          var idx = r * cols + cl;
          if (dd.skills && idx < dd.skills.length) {
            c.fillStyle = skillPalette[dd.skills[idx]] || "#1e293b";
          } else {
            var hot = ((idx * 7 + Math.floor(t / 6)) % 11) < 5;
            c.fillStyle = hot ? "#a78bfa" : "#1e293b";
          }
          c.fillRect(10 + cl * (cellS + gap), gridY + r * (cellS + gap), cellS, cellS);
        }
      }

      var agStartX = w - (compact ? 72 : 104);
      var agentColors = { ok: "#10b981", work: "#38bdf8", warn: "#f59e0b", gate: "#f43f5e", idle: "#1e293b" };
      for (var ar = 0; ar < 2; ar++) {
        for (var ac = 0; ac < 6; ac++) {
          var aIdx = ar * 6 + ac;
          var ax = agStartX + ac * (compact ? 11 : 16), ay = gridY + 5 + ar * (compact ? 11 : 15);
          if (dd.agents && aIdx < dd.agents.length) {
            var st = dd.agents[aIdx];
            c.fillStyle = agentColors[st] || "#1e293b";
          } else {
            var on = ((aIdx + Math.floor(t / 8)) % 4) !== 0;
            c.fillStyle = on ? "#38bdf8" : "#1e293b";
          }
          c.beginPath(); c.arc(ax, ay, compact ? 3.5 : 5, 0, 6.2832); c.fill();
        }
      }

      var botY = gridY + 2 * (cellS + gap) + 8, botH = h - botY - 8;
      c.fillStyle = "rgba(7,13,26,0.92)";
      c.strokeStyle = "#334155"; c.lineWidth = 1;
      c.fillRect(10, botY, w - 20, botH); c.strokeRect(10, botY, w - 20, botH);
      text(c, dd.treeHeader || "vaults -> ~/.config/second-brain", 16, botY + 11, compact ? 7.5 : 8.5, "#eab308", "left");

      var prs = dd.prs || defPrs;
      var actP = Math.floor(ph * 6) % Math.max(1, prs.length);
      prs.slice(0, 3).forEach(function (pr, pi) {
        var py = botY + 24 + pi * ((botH - 28) / Math.max(1, Math.min(3, prs.length)));
        text(c, pr.txt, 18, py, compact ? 7.5 : 8.5, pi === actP ? "#f8fafc" : "#94a3b8", "left");
        var tx = w - (compact ? 48 : 58);
        c.fillStyle = pr.col;
        c.fillRect(tx, py - 5, compact ? 32 : 42, 10);
        text(c, pr.tag, tx + (compact ? 16 : 21), py, compact ? 6.5 : 7.5, "#050912", "center");
      });
    }, { fps: 24 });
  }

  Object.assign(A, {
    ycAiMemory: ycAiMemory, ycVoiceNote: ycVoiceNote, ycNightlyPass: ycNightlyPass, ycCdeMklink: ycCdeMklink
  });
})(window);
