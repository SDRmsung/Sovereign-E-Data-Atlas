/* A23 Charts — QNT 雙腦交叉質詢擴充 (#83 twoBrainGate / #84 guardrailEquity / #85 debateVerdict)
 * 載入順序：在 a23_charts_hud.js 之後，掛載新函式至 window.A23Charts。
 * §6.7 質感對齊：A23Tex.kit(A23Tex.theme("#f97316"))；零 Math.random、零 Date.now、100% seek(t) 決定性重繪。
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || {};
  var RED = "#ef4444", GREEN = "#22c55e", AMBER = "#f59e0b", WHITE = "#ffffff";

  function hashLcg(idx, salt) {
    var s = (20261129 ^ ((idx + 1) * 2654435761) ^ (salt || 0)) >>> 0;
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  }

  function fit(cv, bg) {
    var d = g.devicePixelRatio || 1, r = cv.getBoundingClientRect();
    var w = +cv.dataset.w || Math.max(1, Math.round(r.width));
    var h = +cv.dataset.h || Math.max(1, Math.round(r.height));
    if (cv.__w !== w || cv.__h !== h || cv.__d !== d) {
      cv.width = w * d; cv.height = h * d; cv.__w = w; cv.__h = h; cv.__d = d;
    }
    var c = cv.getContext("2d");
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, w, h);
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    return { c: c, w: w, h: h };
  }

  function driver(n, draw, o) {
    o = o || {};
    var fps = o.fps || 1.5, t = 0, playing = false, last = 0, raf = 0;
    function tick(ts) {
      if (!playing) return;
      if (last) t += (ts - last) / 1000 * fps;
      last = ts;
      if (t > n - 1) {
        if (o.loop === false) { t = n - 1; playing = false; }
        else t = 0;
      }
      var lbl = draw(t);
      if (o.onTick) o.onTick(t, n, lbl);
      raf = requestAnimationFrame(tick);
    }
    function pause() { playing = false; cancelAnimationFrame(raf); }
    var ctl = {
      n: n,
      play: function () { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); },
      pause: pause,
      stop: pause,
      seek: function (x) {
        t = Math.max(0, Math.min(n - 1, x));
        var lbl = draw(t);
        if (o.onTick) o.onTick(t, n, lbl);
      },
      redraw: function () {
        var lbl = draw(t);
        if (o.onTick) o.onTick(t, n, lbl);
      }
    };
    Object.defineProperty(ctl, "t", { get: function () { return t; } });
    Object.defineProperty(ctl, "playing", { get: function () { return playing; } });
    ctl.seek(0);
    return ctl;
  }

  function hdrBar(T, V, c, w, pad, leftTxt, rightTxt, f) {
    T.tx(c, T.fitM(c, leftTxt, w * 0.62, f, "700"), pad, pad + f * 0.6, f, V.ink, "left", "700");
    if (rightTxt) T.tx(c, rightTxt, w - pad, pad + f * 0.6, Math.max(6, f * 0.85), V.acc2, "right", "600");
    c.strokeStyle = V.line; c.lineWidth = 1;
    T.ln(c, pad, pad + f * 1.45, w - pad, pad + f * 1.45);
    return pad + f * 1.9;
  }

  /* 共用決定性 56 筆提案序列（與戰情室對齊：~64% kill rate，81% win rate） */
  var TOKENS = ["BIG", "ape hao", "HOLD", "CHILL", "pants", "KIRA", "NOVA", "SOLX"];
  var FEEDS = ["LAUNCH", "TERMINAL", "WALLETS", "SCREENER"];
  var EXECS = ["SNIPER", "SIZER", "GUARD", "LOGGER"];

  function buildCases(count) {
    var arr = [], eqJudge = 96.2, eqSolo = 96.2, saved = 0, killed = 0, exec = 0, wins = 0;
    for (var i = 0; i < count; i++) {
      var r0 = hashLcg(i, 11), r1 = hashLcg(i, 23), r2 = hashLcg(i, 37), r3 = hashLcg(i, 53);
      var f0 = r0 > 0.28 ? 1 : (r0 > 0.12 ? 0 : -1);
      var f1 = r1 > 0.34 ? 1 : (r1 > 0.15 ? 0 : -1);
      var f2 = r2 > 0.38 ? 1 : (r2 > 0.18 ? 0 : -1);
      var f3 = r3 > 0.32 ? 1 : (r3 > 0.14 ? 0 : -1);
      var pos = (f0 > 0 ? 1 : 0) + (f1 > 0 ? 1 : 0) + (f2 > 0 ? 1 : 0) + (f3 > 0 ? 1 : 0);
      var conv = 0.24 + pos * 0.17 + (hashLcg(i, 71) - 0.5) * 0.12;
      conv = Math.max(0.18, Math.min(0.94, conv));
      var pass = pos >= 3 && conv >= 0.58 && (i % 5 !== 1);
      var tok = TOKENS[i % TOKENS.length];
      var pnl = 0, soloDelta = 0, sv = 0, verdict = "KILLED", note = "";
      if (pass) {
        exec++;
        var win = hashLcg(i, 89) > 0.19;
        if (win) {
          wins++;
          pnl = Math.round(95 + hashLcg(i, 97) * 310);
          soloDelta = Math.round(pnl * 0.42);
          verdict = "WIN";
          note = "passed all 5 rules";
        } else {
          pnl = -Math.round(18 + hashLcg(i, 101) * 32);
          soloDelta = pnl * 2;
          verdict = "STOP";
          note = "-2% guard stop hit";
        }
        eqJudge += pnl;
        eqSolo += soloDelta;
      } else {
        killed++;
        sv = Math.round(38 + hashLcg(i, 113) * 145);
        saved += sv;
        eqSolo = Math.max(48, eqSolo - Math.round(sv * 0.36));
        verdict = "KILLED";
        note = pos <= 1 ? "only 1/4 feeds confirm" : "slippage > 3.2% cap";
      }
      arr.push({
        id: 33 + i, tok: tok, feeds: [f0, f1, f2, f3], pos: pos, conv: conv,
        pass: pass, verdict: verdict, pnl: pnl, saved: sv, note: note,
        eqJudge: eqJudge, eqSolo: eqSolo, cumSaved: saved, cumKilled: killed,
        cumExec: exec, winRate: exec > 0 ? Math.round((wins / exec) * 100) : 81
      });
    }
    return arr;
  }

  var CASES = buildCases(52);

  /* #83 QNT 09 · Two-Brain Gate & Signal Matrix（雙腦質詢與訊號帶）
   * data 可注入 { cases, feeds, execs, title } 或直接傳 cases 陣列；缺省回退 CASES。 */
  function twoBrainGate(cv, data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#f97316")), V = T.V;
    var o = opt || {}, nFrames = 48;
    var customThreshold = typeof o.threshold === "number" ? o.threshold : null;
    var cases = (Array.isArray(data) && data.length) ? data : (data && Array.isArray(data.cases) && data.cases.length ? data.cases : CASES);
    var feeds = (data && Array.isArray(data.feeds) && data.feeds.length === 4) ? data.feeds : FEEDS;
    var execs = (data && Array.isArray(data.execs) && data.execs.length === 4) ? data.execs : EXECS;
    var hdrTitle = (data && data.title) ? data.title : "QNT 09 // TWO-BRAIN CROSS-EXAMINATION";

    return driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h;
      T.dotGrid(c, 0, 0, w, h, w >= 540 ? 16 : 12, V.dot);
      var f = T.infoFont(w), pad = Math.max(8, Math.round(w * 0.022));
      var idx = Math.min(cases.length - 1, Math.floor(t) + Math.min(4, cases.length - 1));
      var frac = t - Math.floor(t);
      var cur = cases[idx];
      var thr = customThreshold != null ? customThreshold : 0.58;
      var isPass = customThreshold != null ? (cur.pos >= 3 && cur.conv >= thr) : cur.pass;
      var killPct = Math.round((cur.cumKilled / Math.max(1, cur.cumKilled + cur.cumExec)) * 100);

      var topY = hdrBar(T, V, c, w, pad,
        hdrTitle,
        "#" + cur.id + " " + cur.tok + " · KILL " + killPct + "%", f);

      var bodyH = h - topY - pad;
      var graphH = Math.round(bodyH * 0.58);
      var stripY = topY + graphH + 6;
      var stripH = Math.max(44, h - stripY - pad);

      var gp = T.pane(c, { x: pad, y: topY, w: w - pad * 2, h: graphH },
        "FEEDS -> JUDGE (FABLE 5.2) -> EXECUTOR (GROK) -> TOOLS",
        isPass ? "VERDICT: EXECUTE" : "VERDICT: OBJECT");
      T.specEdge(c, pad + 3, topY + 1, w - pad * 2 - 6, 0.12);

      var compact = w < 420;
      var feedX = gp.x + (compact ? 6 : 10);
      var feedW = compact ? Math.round(gp.w * 0.23) : Math.round(gp.w * 0.22);
      var execW = feedW;
      var execX = gp.x + gp.w - execW - (compact ? 6 : 10);

      var midX0 = feedX + feedW, midX1 = execX, midSpan = midX1 - midX0;
      var jx = Math.round(midX0 + midSpan * 0.28);
      var gx = Math.round(midX0 + midSpan * 0.72);
      var cy = Math.round(gp.y + gp.h * 0.44);
      var br = Math.max(13, Math.min(26, Math.round(Math.min(midSpan * 0.15, gp.h * 0.22))));

      /* 4 Left Feeds */
      var rowStep = (gp.h - 22) / 4;
      for (var fi = 0; fi < 4; fi++) {
        var fy = Math.round(gp.y + 10 + rowStep * (fi + 0.5));
        var st = cur.feeds[fi];
        var fCol = st > 0 ? GREEN : (st < 0 ? RED : V.mute);
        var pathPts = [[feedX + feedW, fy], [Math.round((feedX + feedW + jx - br) * 0.5), fy], [Math.round((feedX + feedW + jx - br) * 0.5), cy], [jx - br, cy]];
        c.strokeStyle = st > 0 ? T.rgba(GREEN, 0.55) : V.line2;
        c.lineWidth = st > 0 ? 1.3 : 1;
        T.orthPath(c, pathPts, 5);
        if (st > 0) T.hotPacket(c, pathPts, (frac + fi * 0.21) % 1, GREEN, compact ? 1.8 : 2.3);

        c.fillStyle = V.card;
        T.roundRect(c, feedX, fy - rowStep * 0.36, feedW - 4, rowStep * 0.72, 4);
        c.fill();
        c.strokeStyle = st > 0 ? T.rgba(GREEN, 0.5) : V.line;
        c.stroke();
        T.kvPort(c, feedX + feedW - 4, fy, st > 0);
        T.tx(c, T.fitM(c, feeds[fi], feedW - 14, Math.max(6, f - 1), "700"), feedX + 6, fy, Math.max(6, f - 1), st > 0 ? V.ink : V.dim, "left", "700");
      }

      /* Bridge Judge <-> Core */
      var bridgePts = [[jx + br, cy], [gx - br, cy]];
      c.strokeStyle = isPass ? T.rgba(GREEN, 0.75) : T.rgba(AMBER, 0.75);
      c.lineWidth = 1.6;
      T.orthPath(c, bridgePts, 2);
      T.hotPacket(c, bridgePts, frac, isPass ? GREEN : AMBER, compact ? 2.0 : 2.6);

      var pillW = compact ? 42 : 56, pillH = Math.max(13, f + 4);
      var pillX = Math.round((jx + gx - pillW) * 0.5), pillY = Math.round(cy - pillH * 0.5);
      c.fillStyle = isPass ? T.rgba(GREEN, 0.2) : T.rgba(AMBER, 0.22);
      T.roundRect(c, pillX, pillY, pillW, pillH, 4);
      c.fill();
      c.strokeStyle = isPass ? GREEN : AMBER;
      c.lineWidth = 1;
      c.stroke();
      T.tx(c, isPass ? "PASS" : "OBJECT", pillX + pillW * 0.5, pillY + pillH * 0.5, Math.max(6, f - 1.5), isPass ? GREEN : AMBER, "center", "700");

      /* Judge Node (FABLE) */
      T.activeHalo(c, jx - br, cy - br, br * 2, br * 2, 10);
      var jg = c.createRadialGradient(jx, cy - br * 0.45, 1, jx, cy, br * 1.1);
      jg.addColorStop(0, V.acc3); jg.addColorStop(0.55, V.acc); jg.addColorStop(1, V.deep);
      c.fillStyle = jg;
      T.roundRect(c, jx - br + 2, cy - br + 2, br * 2 - 4, br * 2 - 4, 7);
      c.fill();
      T.specEdge(c, jx - br + 6, cy - br + 3, br * 2 - 12, 0.35);
      T.tx(c, "F", jx, cy, Math.max(10, br * 0.85), WHITE, "center", "700");
      T.tx(c, "JUDGE", jx, cy + br + f * 0.9, Math.max(6, f - 1), V.acc2, "center", "700");

      /* Executor Core Node (GROK) */
      c.fillStyle = V.card;
      c.beginPath(); c.arc(gx, cy, br, 0, Math.PI * 2); c.fill();
      c.strokeStyle = isPass ? GREEN : V.line2; c.lineWidth = 1.5; c.stroke();
      var cg = c.createRadialGradient(gx - br * 0.15, cy - br * 0.2, 1, gx, cy, br * 0.6);
      cg.addColorStop(0, isPass ? WHITE : V.txt); cg.addColorStop(1, isPass ? T.rgba(GREEN, 0.35) : T.rgba(V.dim, 0.25));
      c.fillStyle = cg;
      c.beginPath(); c.arc(gx, cy, br * 0.56, 0, Math.PI * 2); c.fill();
      T.tx(c, "CORE", gx, cy + br + f * 0.9, Math.max(6, f - 1), isPass ? GREEN : V.dim, "center", "700");

      /* 4 Right Executors */
      for (var ei = 0; ei < 4; ei++) {
        var ey = Math.round(gp.y + 10 + rowStep * (ei + 0.5));
        var eLit = isPass && (ei === 0 || ei === 1 || ei === 3 || frac > 0.4);
        var ePts = [[gx + br, cy], [Math.round((gx + br + execX) * 0.5), cy], [Math.round((gx + br + execX) * 0.5), ey], [execX, ey]];
        c.strokeStyle = eLit ? T.rgba(GREEN, 0.55) : V.line;
        c.lineWidth = eLit ? 1.2 : 1;
        T.orthPath(c, ePts, 5);
        if (eLit) T.hotPacket(c, ePts, (frac + ei * 0.18) % 1, GREEN, compact ? 1.7 : 2.2);

        c.fillStyle = V.card;
        T.roundRect(c, execX + 4, ey - rowStep * 0.36, execW - 4, rowStep * 0.72, 4);
        c.fill();
        c.strokeStyle = eLit ? T.rgba(GREEN, 0.5) : V.line;
        c.stroke();
        T.kvPort(c, execX + 4, ey, eLit);
        var stTxt = eLit ? "run" : "idle";
        T.tx(c, execs[ei], execX + 10, ey, Math.max(6, f - 1), eLit ? V.ink : V.dim, "left", "700");
        if (!compact) T.tx(c, stTxt, execX + execW - 5, ey, Math.max(6, f - 1.5), eLit ? GREEN : V.mute, "right");
      }

      /* Conviction Bar at bottom of Graph Pane */
      var barW = Math.min(gp.w * 0.48, midSpan + 30);
      var barX = Math.round(gp.x + (gp.w - barW) * 0.5);
      var barY = gp.y + gp.h - Math.max(12, f + 4);
      c.fillStyle = V.track;
      T.roundRect(c, barX, barY, barW, 5, 2.5); c.fill();
      c.fillStyle = isPass ? GREEN : AMBER;
      T.roundRect(c, barX, barY, barW * cur.conv, 5, 2.5); c.fill();
      var thrX = Math.round(barX + barW * thr) + 0.5;
      c.strokeStyle = WHITE; c.lineWidth = 1;
      T.ln(c, thrX, barY - 3, thrX, barY + 8);
      T.tx(c, "CONVICTION " + cur.conv.toFixed(2), barX - 6, barY + 2.5, Math.max(6, f - 1.5), V.dim, "right", "600");
      T.tx(c, "THR " + thr.toFixed(2), barX + barW + 6, barY + 2.5, Math.max(6, f - 1.5), isPass ? GREEN : AMBER, "left", "700");

      /* Bottom 5-Row Signal Alignment Matrix */
      var sp = T.pane(c, { x: pad, y: stripY, w: w - pad * 2, h: stripH },
        "5-ROW CROSS-FEED ALIGNMENT MATRIX", "48 THESES");
      var lblW = compact ? 44 : 64;
      var cols = compact ? 28 : 44;
      var gridX = sp.x + lblW + 4, gridW = sp.w - lblW - 8;
      var cellW = gridW / cols, cellH = (sp.h - 6) / 5;
      var rLabels = [feeds[0], feeds[1], feeds[2], feeds[3], "RESULT"];
      var startIdx = Math.max(0, idx - cols + 1);

      for (var r = 0; r < 5; r++) {
        var ry = sp.y + 3 + r * cellH;
        T.tx(c, compact ? rLabels[r].slice(0, 5) : rLabels[r], sp.x + 4, ry + cellH * 0.5, Math.max(6, f - 2), r === 4 ? V.ink : V.dim, "left", r === 4 ? "700" : "400");
        for (var col = 0; col < cols; col++) {
          var ci = (startIdx + col) % cases.length;
          var cs = cases[ci];
          var val = r < 4 ? cs.feeds[r] : (cs.pass ? 1 : -1);
          /* canon 2/3/7：訊號列低飽和＋形狀區分，只有 RESULT 列實色；越舊越淡（時間縱深） */
          var age = 0.35 + 0.65 * (col / (cols - 1));
          var cx0 = gridX + col * cellW + 0.8, cw0 = Math.max(1.5, cellW - 1.8), ch0 = Math.max(2, cellH - 2.2);
          if (r === 4) {
            c.fillStyle = val > 0 ? T.rgba(GREEN, 0.8 * age) : T.rgba(RED, 0.62 * age);
            c.fillRect(cx0, ry + 1, cw0, ch0);
          } else if (val > 0) {
            c.fillStyle = T.rgba(GREEN, 0.34 * age);
            T.roundRect(c, cx0 + cw0 * 0.15, ry + 1 + ch0 * 0.2, cw0 * 0.7, ch0 * 0.6, 1.5); c.fill();
          } else if (val < 0) {
            c.strokeStyle = T.rgba(RED, 0.6 * age); c.lineWidth = 1;
            T.ln(c, cx0 + cw0 * 0.25, ry + 1 + ch0 * 0.3, cx0 + cw0 * 0.75, ry + 1 + ch0 * 0.7);
            T.ln(c, cx0 + cw0 * 0.75, ry + 1 + ch0 * 0.3, cx0 + cw0 * 0.25, ry + 1 + ch0 * 0.7);
          } else {
            c.fillStyle = V.line; c.fillRect(cx0 + cw0 * 0.3, ry + 1 + ch0 * 0.45, cw0 * 0.4, 1);
          }
        }
      }
      /* Highlight active rightmost column */
      var hx = gridX + (cols - 1) * cellW;
      var hg = c.createLinearGradient(hx - cellW * 3, 0, hx + cellW, 0);
      hg.addColorStop(0, T.rgba(V.acc, 0)); hg.addColorStop(1, T.rgba(V.acc, 0.22));
      c.fillStyle = hg; c.fillRect(hx - cellW * 3, sp.y + 2, cellW * 4, sp.h - 4);
      c.strokeStyle = V.acc2; c.lineWidth = 1;
      c.strokeRect(hx, sp.y + 2, Math.max(2, cellW - 0.5), sp.h - 4);

      return "#" + cur.id + " " + cur.tok + " · " + (isPass ? "PASS" : "KILLED");
    }, o);
  }

  /* #84 QNT 10 · Guardrail vs Solo Equity（護欄對照損益曲線）
   * data 可注入 { cases, title } 或直接傳 cases 陣列；缺省回退 CASES。 */
  function guardrailEquity(cv, data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#10b981")), V = T.V;
    var o = opt || {}, nFrames = 48;
    var cases = (Array.isArray(data) && data.length) ? data : (data && Array.isArray(data.cases) && data.cases.length ? data.cases : CASES);
    var hdrTitle = (data && data.title) ? data.title : "QNT 10 // EQUITY · WITH JUDGE VS SOLO";
    var minVis = Math.min(6, cases.length);

    return driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h;
      T.dotGrid(c, 0, 0, w, h, w >= 540 ? 16 : 12, V.dot);
      var f = T.infoFont(w), pad = Math.max(8, Math.round(w * 0.024));
      var visCount = Math.max(minVis, Math.min(cases.length, minVis + Math.floor((t / (nFrames - 1)) * (cases.length - minVis))));
      var last = cases[visCount - 1];
      var gap = Math.round(last.eqJudge - last.eqSolo);

      var topY = hdrBar(T, V, c, w, pad,
        hdrTitle,
        "GAP +$" + gap.toLocaleString(), f);

      var bodyH = h - topY - pad;
      var wide = w >= 430;
      var chartW = wide ? Math.round((w - pad * 3) * 0.68) : (w - pad * 2);
      var sideW = wide ? (w - pad * 3 - chartW) : 0;

      var cp = T.pane(c, { x: pad, y: topY, w: chartW, h: bodyH },
        "COUNTERFACTUAL EQUITY CURVE", "× = KILLED BY JUDGE");
      T.specEdge(c, pad + 3, topY + 1, chartW - 6, 0.12);

      var px0 = cp.x + 10, py0 = cp.y + 14, pw = cp.w - 52, ph = cp.h - 28;
      var maxEq = 200;
      for (var i = 0; i < visCount; i++) {
        if (cases[i].eqJudge > maxEq) maxEq = cases[i].eqJudge;
      }
      maxEq *= 1.12;

      function xAt(k) { return px0 + (k / Math.max(1, visCount - 1)) * pw; }
      function yAt(val) { return py0 + ph - T.clamp(val / maxEq, 0, 1) * ph; }

      /* Grid horizontals */
      c.strokeStyle = V.line; c.lineWidth = 1;
      for (var gLine = 0; gLine <= 3; gLine++) {
        var gy = Math.round(py0 + (ph * gLine) / 3) + 0.5;
        T.ln(c, px0, gy, px0 + pw, gy);
      }

      /* Area fill between Judge & Solo */
      c.save();
      c.beginPath();
      for (var j = 0; j < visCount; j++) {
        var xj = xAt(j), yj = yAt(cases[j].eqJudge);
        if (j === 0) c.moveTo(xj, yj); else c.lineTo(xj, yj);
      }
      for (var j2 = visCount - 1; j2 >= 0; j2--) {
        c.lineTo(xAt(j2), yAt(cases[j2].eqSolo));
      }
      c.closePath();
      var eg = c.createLinearGradient(0, py0, 0, py0 + ph); /* polish S4: gap fill gradient */
      eg.addColorStop(0, T.rgba(GREEN, 0.24)); eg.addColorStop(1, T.rgba(GREEN, 0.02));
      c.fillStyle = eg;
      c.fill();
      c.restore();

      /* polish S4: solo max-drawdown shadow band */
      var pk = 0, ddBest = 0, ddA = 0, ddB = 0;
      for (var dq = 0; dq < visCount; dq++) {
        if (cases[dq].eqSolo > cases[pk].eqSolo) pk = dq;
        var dd = cases[pk].eqSolo - cases[dq].eqSolo;
        if (dd > ddBest) { ddBest = dd; ddA = pk; ddB = dq; }
      }
      if (ddB > ddA) {
        var dxa = xAt(ddA), dxb = xAt(ddB);
        var dg = c.createLinearGradient(0, py0, 0, py0 + ph);
        dg.addColorStop(0, T.rgba(RED, 0)); dg.addColorStop(1, T.rgba(RED, 0.08));
        c.fillStyle = dg; c.fillRect(dxa, py0, dxb - dxa, ph);
        T.tx(c, "SOLO MAX DD -" + Math.round(ddBest), (dxa + dxb) / 2, py0 + ph - 6, Math.max(5.4, f * 0.72), T.rgba(RED, 0.85), "center", "700");
      }

      /* Solo Baseline Dashed Line */
      c.save();
      c.setLineDash([4, 4]);
      c.strokeStyle = V.dim;
      c.lineWidth = 1.3;
      c.beginPath();
      for (var sIdx = 0; sIdx < visCount; sIdx++) {
        var xs = xAt(sIdx), ys = yAt(cases[sIdx].eqSolo);
        if (sIdx === 0) c.moveTo(xs, ys); else c.lineTo(xs, ys);
      }
      c.stroke();
      c.restore();

      /* Judge Guarded Solid Line */
      var jPts = [];
      c.strokeStyle = GREEN;
      c.lineWidth = 2.2;
      c.beginPath();
      for (var m = 0; m < visCount; m++) {
        var xm = xAt(m), ym = yAt(cases[m].eqJudge);
        jPts.push([xm, ym]);
        if (m === 0) c.moveTo(xm, ym); else c.lineTo(xm, ym);
      }
      c.stroke();

      /* Killed x markers along Judge curve */
      for (var km = 2; km < visCount; km += 3) {
        if (!cases[km].pass) {
          var kx = xAt(km), ky = yAt(cases[km].eqJudge), sz = wide ? 3.2 : 2.4;
          c.strokeStyle = AMBER;
          c.lineWidth = 1.4;
          T.ln(c, kx - sz, ky - sz, kx + sz, ky + sz);
          T.ln(c, kx - sz, ky + sz, kx + sz, ky - sz);
        }
      }

      /* Live head halo + labels */
      var head = jPts[jPts.length - 1];
      T.hotPacket(c, jPts, 1, GREEN, wide ? 3.4 : 2.6);
      T.tx(c, "$" + Math.round(last.eqJudge).toLocaleString(), head[0] + 6, head[1] - 4, Math.max(7, f), GREEN, "left", "700");
      var soloEndY = yAt(last.eqSolo);
      T.tx(c, "solo $" + Math.round(last.eqSolo), px0 + pw + 4, soloEndY, Math.max(6, f - 1.5), V.dim, "left");

      if (wide) {
        var rx = pad * 2 + chartW;
        var topH = Math.round(bodyH * 0.56);
        var rp = T.pane(c, { x: rx, y: topY, w: sideW, h: topH }, "ATTRIBUTION LEDGER", "LIVE");
        var mult = (last.eqJudge / 96.2).toFixed(1) + "x";
        T.kvBlock(c, rp, [
          ["GUARDED", "$" + Math.round(last.eqJudge), true],
          ["SOLO RAW", "$" + Math.round(last.eqSolo), false],
          ["SAVED", "$" + last.cumSaved, true],
          ["KILLED", String(last.cumKilled), false],
          ["WIN RATE", last.winRate + "%", true],
          ["RETURN", mult, true]
        ], Math.max(7, f - 0.5), rx);

        var devY = topY + topH + 6, devH = bodyH - topH - 6;
        var dp = T.pane(c, { x: rx, y: devY, w: sideW, h: devH }, "SAVED LOSS BARS", "USD");
        T.develop(c, dp, T.clamp((t % 16) / 12, 0.25, 1), function (dc, col) {
          var bars = 10, bw = (dp.w - 8) / bars;
          for (var bi = 0; bi < bars; bi++) {
            var cItem = cases[(visCount - 1 - bi + cases.length) % cases.length];
            var bh = Math.max(3, ((cItem.saved || 30) / 190) * (dp.h - 10));
            dc.fillStyle = cItem.pass ? col : AMBER;
            dc.fillRect(dp.x + 4 + bi * bw, dp.y + dp.h - 4 - bh, Math.max(2, bw - 2), bh);
          }
        });
      }

      return "Guarded $" + Math.round(last.eqJudge) + " vs Solo $" + Math.round(last.eqSolo);
    }, o);
  }

  /* #85 QNT 11 · Adversarial Debate & Verdict（雙腦辯證與裁決流） */
  var DEBATES = [
    { tok: "BIG", id: 88, grok: "fresh breakout. 4/4 feeds green, sniper ready.", fable: "liquidity locked, mcap $895K in window. pass.", v: "WIN", tag: "+$1,267" },
    { tok: "ape hao", id: 87, grok: "volume spike 6x on launch feed, enter 30%?", fable: "slippage quote 3.4% > 3.2% cap. no edge, kill.", v: "KILLED", tag: "saved $158" },
    { tok: "CHILL", id: 86, grok: "social momentum rising, early wallet entry.", fable: "only 1 of 4 feeds confirm. object & block.", v: "KILLED", tag: "saved $153" },
    { tok: "HOLD", id: 85, grok: "consolidation retest, wallet tracker confirms.", fable: "passed all 5 rules. conviction 0.78 -> size 32%.", v: "WIN", tag: "+$367" },
    { tok: "pants", id: 84, grok: "fast pump on screener, requesting snipe.", fable: "pair age 2h + top holder concentration. killed.", v: "KILLED", tag: "saved $161" },
    { tok: "KIRA", id: 83, grok: "breakout confirmed, entering guarded position.", fable: "approved, -2% hard stop armed on GUARD.", v: "STOP", tag: "-$23" }
  ];

  /* data 可注入 { debates, title } 或直接傳 debates 陣列；缺省回退 DEBATES。 */
  function debateVerdict(cv, data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#f59e0b")), V = T.V;
    var o = opt || {}, nFrames = 48;
    var debates = (Array.isArray(data) && data.length) ? data : (data && Array.isArray(data.debates) && data.debates.length ? data.debates : DEBATES);
    var hdrTitle = (data && data.title) ? data.title : "QNT 11 // DEBATE TRANSCRIPT & VERDICT LEDGER";

    return driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h;
      T.dotGrid(c, 0, 0, w, h, w >= 540 ? 16 : 12, V.dot);
      var f = T.infoFont(w), pad = Math.max(8, Math.round(w * 0.024));
      var tt = t + 3.2; /* 首幀＝裁決已出（canon 5） */
      var dIdx = Math.floor(tt / 8) % debates.length;
      var sub = (tt % 8) / 8;
      var cur = debates[dIdx];

      var topY = hdrBar(T, V, c, w, pad,
        hdrTitle,
        "THESIS #" + cur.id + " · " + cur.tok, f);

      var bodyH = h - topY - pad;
      var wide = w >= 440;
      var leftW = wide ? Math.round((w - pad * 3) * 0.50) : (w - pad * 2);
      var rightW = wide ? (w - pad * 3 - leftW) : 0;

      var lp = T.pane(c, { x: pad, y: topY, w: leftW, h: bodyH },
        "DEBATE · LIVE TRANSCRIPT", "#" + cur.id);
      T.specEdge(c, pad + 3, topY + 1, leftW - 6, 0.12);

      /* canon 1/5：左側對話為 hero；首幀 GROK 已完整、FABLE 已打出一半 */
      var MONO = T.MONO || "ui-monospace, Menlo, monospace";
      function wrap(str, maxW, fs, maxLines) {
        c.font = "400 " + fs + "px " + MONO;
        var words = str.split(" "), lines = [], line = "";
        for (var i = 0; i < words.length; i++) {
          var tryL = line ? line + " " + words[i] : words[i];
          if (c.measureText(tryL).width > maxW && line) { lines.push(line); line = words[i]; } else line = tryL;
        }
        if (line) lines.push(line);
        return lines.slice(0, maxLines);
      }
      function avatar(cx, cy, r, letter, col, lit) {
        var rg = c.createRadialGradient(cx, cy - r * 0.3, 1, cx, cy, r);
        rg.addColorStop(0, T.rgba(col, lit ? 0.55 : 0.3)); rg.addColorStop(1, T.rgba(col, 0.08));
        c.fillStyle = rg; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
        c.strokeStyle = T.rgba(col, lit ? 0.9 : 0.45); c.lineWidth = 1; c.stroke();
        T.tx(c, letter, cx, cy + 0.5, Math.max(7, r * 1.05), lit ? V.ink : V.txt, "center", "700");
      }
      function bubble(x, y, bw, bh, col, lit) {
        var gr = c.createLinearGradient(x, y, x, y + bh);
        gr.addColorStop(0, T.rgba(col, lit ? 0.16 : 0.08)); gr.addColorStop(1, T.rgba(col, 0.02));
        c.fillStyle = V.card; T.roundRect(c, x, y, bw, bh, 7); c.fill();
        c.fillStyle = gr; T.roundRect(c, x, y, bw, bh, 7); c.fill();
        c.strokeStyle = T.rgba(col, lit ? 0.75 : 0.3); c.lineWidth = 1; c.stroke();
        T.specEdge(c, x + 6, y + 1, bw - 12, lit ? 0.16 : 0.07);
      }
      var isWin = cur.v === "WIN", isKill = cur.v === "KILLED";
      var vCol = isWin ? GREEN : (isKill ? AMBER : RED);
      var fs = Math.max(7, f * 1.12), lh = fs * 1.45, ar = Math.max(7, f * 0.95);
      var innerX = lp.x + 8, innerW = lp.w - 16;

      /* GROK（提案方，靠左） */
      var g1X = innerX + ar * 2 + 6, g1W = innerW * 0.86 - ar * 2 - 6;
      var gl = wrap(cur.grok, g1W - 16, fs, 3);
      var g1Y = lp.y + 10, g1H = Math.round(f * 1.6 + gl.length * lh + 8);
      avatar(innerX + ar, g1Y + ar, ar, "G", V.acc3, sub < 0.3);
      bubble(g1X, g1Y, g1W, g1H, V.acc3, sub < 0.3);
      T.tx(c, "GROK · PROPOSAL", g1X + 8, g1Y + f * 0.95, Math.max(6, f - 1.6), V.dim, "left", "700");
      for (var li = 0; li < gl.length; li++) T.tx(c, gl[li], g1X + 8, g1Y + f * 1.6 + 4 + lh * (li + 0.5), fs, V.ink, "left", "400");

      /* FABLE（裁判方，靠右，打字機） */
      var fProg = T.clamp(0.5 + sub * 1.4, 0, 1);
      var fTxt = cur.fable.slice(0, Math.max(6, Math.floor(cur.fable.length * fProg)));
      var f2W = innerW * 0.86 - ar * 2 - 6, f2X = lp.x + lp.w - 8 - ar * 2 - 6 - f2W;
      var fl = wrap(cur.fable, f2W - 16, fs, 3), flShow = wrap(fTxt, f2W - 16, fs, 3);
      var f2Y = g1Y + g1H + Math.max(8, f), f2H = Math.round(f * 1.6 + fl.length * lh + 8);
      var judged = sub > 0.3;
      if (judged) T.activeHalo(c, f2X, f2Y, f2W, f2H, 8);
      avatar(lp.x + lp.w - 8 - ar, f2Y + ar, ar, "F", AMBER, true);
      bubble(f2X, f2Y, f2W, f2H, AMBER, true);
      T.tx(c, "FABLE 5.2 · JUDGE", f2X + 8, f2Y + f * 0.95, Math.max(6, f - 1.6), AMBER, "left", "700");
      for (var lj = 0; lj < flShow.length; lj++) T.tx(c, flShow[lj], f2X + 8, f2Y + f * 1.6 + 4 + lh * (lj + 0.5), fs, V.ink, "left", "400");
      if (fProg < 1 && (Math.floor(t * 2) % 2 === 0) && flShow.length) {
        c.font = "400 " + fs + "px " + MONO;
        var cw = c.measureText(flShow[flShow.length - 1]).width;
        c.fillStyle = AMBER; c.fillRect(f2X + 9 + cw, f2Y + f * 1.6 + 4 + lh * (flShow.length - 1) + 2, Math.max(2, fs * 0.5), fs);
      }

      /* 裁決章：大字主數值（canon 4 三階字級） */
      var sMin = f2Y + f2H + Math.max(10, f * 1.2), sH = Math.min(lp.y + lp.h - sMin - 8, Math.round(f * 4.6));
      var sY = lp.y + lp.h - 8 - sH;
      /* 中段：5 條規則檢核晶片（填補留白、說明裁決依據） */
      var RULES = ["LIQ", "SLIP", "FEEDS", "AGE", "CONC"], gapTop = sMin - Math.max(10, f * 1.2) + 4, gapBot = sY - 4;
      if (gapBot - gapTop > f * 2.6) {
        var cy0 = (gapTop + gapBot) * 0.5, chW = (innerW - 4 * 5) / 5, chH = Math.max(f * 1.9, 12);
        T.tx(c, "RULE CHECK · 5", innerX, cy0 - chH * 0.5 - f * 0.7, Math.max(6, f - 1.6), V.dim, "left", "700");
        for (var ri = 0; ri < 5; ri++) {
          var fail = cur.v !== "WIN" && [/liquid/, /slippage/, /feeds/, /age/, /holder|stop/][ri].test(cur.fable);
          var cx0 = innerX + ri * (chW + 5), on = judged || ri < Math.floor(sub * 15);
          var cc = fail ? vCol : V.acc2;
          c.fillStyle = T.rgba(cc, on ? (fail ? 0.2 : 0.1) : 0.04); T.roundRect(c, cx0, cy0 - chH * 0.5, chW, chH, 4); c.fill();
          c.strokeStyle = T.rgba(cc, on ? (fail ? 0.85 : 0.35) : 0.15); c.lineWidth = 1; c.stroke();
          T.tx(c, (fail ? "✕ " : "✓ ") + RULES[ri], cx0 + chW * 0.5, cy0, Math.max(6, f - 1.4), on ? (fail ? vCol : V.txt) : V.mute, "center", "700");
        }
      }
      if (sH > f * 2.4) {
        var sa = judged ? 1 : 0.35;
        c.save(); c.globalAlpha = sa;
        var sg = c.createLinearGradient(innerX, sY, innerX + innerW, sY);
        sg.addColorStop(0, T.rgba(vCol, 0.16)); sg.addColorStop(1, T.rgba(vCol, 0));
        c.fillStyle = sg; T.roundRect(c, innerX, sY, innerW, sH, 6); c.fill();
        c.fillStyle = vCol; c.fillRect(innerX, sY + 4, 2.5, sH - 8);
        T.tx(c, "VERDICT #" + cur.id, innerX + 10, sY + sH * 0.3, Math.max(6, f - 1.5), V.dim, "left", "700");
        T.tx(c, cur.v, innerX + 10, sY + sH * 0.68, Math.max(9, f * 1.55), vCol, "left", "700");
        T.tx(c, cur.tag, innerX + innerW - 10, sY + sH * 0.6, Math.max(10, f * 1.8), vCol, "right", "700");
        c.restore();
      }

      /* Right Pane: Token Verdict Ledger（只有作用列上色；其餘中性＋色點） */
      if (wide) {
        var rx = pad * 2 + leftW;
        var savedSum = 0, netSum = 0;
        debates.forEach(function (d) { var n = +d.tag.replace(/[^0-9]/g, ""); if (d.v === "KILLED") savedSum += n; else netSum += (d.tag.charAt(0) === "-" ? -n : n); });
        var rp = T.pane(c, { x: rx, y: topY, w: rightW, h: bodyH },
          "TOKEN VERDICT LEDGER", "SAVED $" + savedSum + " · NET +$" + netSum);
        var rowH = (rp.h - 6) / debates.length, maxAmt = 1267;
        for (var r = 0; r < debates.length; r++) {
          var item = debates[(dIdx + r) % debates.length];
          var ry = rp.y + 3 + r * rowH, act = r === 0;
          var rc = item.v === "WIN" ? GREEN : (item.v === "KILLED" ? AMBER : RED);
          if (act) {
            var ag = c.createLinearGradient(rp.x, ry, rp.x + rp.w, ry);
            ag.addColorStop(0, T.rgba(rc, 0.18)); ag.addColorStop(1, T.rgba(rc, 0.02));
            c.fillStyle = ag; T.roundRect(c, rp.x + 2, ry + 1, rp.w - 4, rowH - 2, 4); c.fill();
            c.fillStyle = rc; c.fillRect(rp.x + 2, ry + 4, 2, rowH - 8);
          } else if (r > 0) {
            c.fillStyle = V.line; c.fillRect(rp.x + 8, Math.round(ry) + 0.5, rp.w - 16, 1);
          }
          T.kvPort(c, rx, ry + rowH * 0.5, act);
          T.tx(c, item.tok, rp.x + 10, ry + rowH * 0.44, Math.max(7, f - (act ? -0.5 : 0.5)), act ? V.ink : V.txt, "left", "700");
          var bx = rp.x + Math.round(rp.w * 0.42), by = ry + rowH * 0.44;
          c.fillStyle = act ? rc : T.rgba(rc, 0.55);
          if (item.v === "WIN") { c.beginPath(); c.arc(bx, by, 2.6, 0, Math.PI * 2); c.fill(); }
          else if (item.v === "KILLED") { c.fillRect(bx - 2.4, by - 2.4, 4.8, 4.8); }
          else { c.beginPath(); c.moveTo(bx, by - 3); c.lineTo(bx + 3, by + 2.4); c.lineTo(bx - 3, by + 2.4); c.closePath(); c.fill(); }
          T.tx(c, item.v, bx + 7, by, Math.max(6, f - 2), act ? rc : V.dim, "left", "700");
          T.tx(c, item.tag, rp.x + rp.w - 8, ry + rowH * 0.44, Math.max(6.5, f - 1), act ? rc : T.rgba(rc, 0.7), "right", "700");
          var amt = +item.tag.replace(/[^0-9]/g, ""), bw0 = (rp.w - 18) * T.clamp(amt / maxAmt, 0.04, 1);
          c.fillStyle = T.rgba(rc, act ? 0.55 : 0.22);
          c.fillRect(rp.x + rp.w - 8 - bw0, ry + rowH * 0.74, bw0, 1.5);
        }
      }

      return "#" + cur.id + " " + cur.tok + " -> " + cur.v + " " + cur.tag;
    }, o);
  }

  A23.twoBrainGate = twoBrainGate;
  A23.guardrailEquity = guardrailEquity;
  A23.debateVerdict = debateVerdict;
  A23.DESK_CASES = CASES;
  g.A23Charts = A23;
})(typeof window !== "undefined" ? window : globalThis);
