/* A23 Charts — QNT OmniQuant & Attention Triage 擴充 (#86 alphaHalfLife / #87 monteCarloFan / #88 attentionTriage)
 * 載入順序：在 a23_charts_desk.js 之後，掛載新函式至 window.A23Charts。
 * §6.7 質感對齊：A23Tex.kit(A23Tex.theme(...))；零 Math.random、零 Date.now、100% seek(t) 決定性重繪。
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

  function gaussDet(idx, salt) {
    var u = Math.max(1e-6, hashLcg(idx, salt));
    var v = hashLcg(idx, salt + 97);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v);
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
    T.tx(c, T.fitM(c, leftTxt, w * 0.64, f, "700"), pad, pad + f * 0.6, f, V.ink, "left", "700");
    if (rightTxt) T.tx(c, rightTxt, w - pad, pad + f * 0.6, Math.max(6, f * 0.85), V.acc2, "right", "600");
    c.strokeStyle = V.line; c.lineWidth = 1;
    T.ln(c, pad, pad + f * 1.45, w - pad, pad + f * 1.45);
    return pad + f * 1.9;
  }

  /* =======================================================================
   * #86 QNT 12 · Alpha Half-Life Decay（訊號半衰期衰減曲線）
   * 借鏡 OMNIQUANT AI 右上 EDGE HALF-LIFE · TAKER VS PASSIVE：
   * Taker 指數衰減 e^(-ln2 * t / hl) vs Passive 逆選擇損失曲線 + 64 筆散點成交殘差 + t½=4.45s 錨點
   * ======================================================================= */
  var HL_FILLS = (function () {
    var pts = [];
    for (var i = 0; i < 64; i++) {
      var sec = 0.25 + (i / 63) * 14.5;
      var isTaker = i % 3 !== 2;
      var base = isTaker ? (100 * Math.pow(0.5, sec / 4.45)) : (48 * Math.pow(0.5, sec / 2.6) - 18);
      var jit = gaussDet(i + 1, 31) * (isTaker ? 9.5 : 11.0);
      pts.push({ sec: sec, val: Math.max(-35, Math.min(112, base + jit)), taker: isTaker });
    }
    return pts;
  })();

  function alphaHalfLife(cv, _data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#06b6d4")), V = T.V;
    var o = opt || {}, nFrames = 48;
    var baseHl = typeof o.halfLife === "number" ? o.halfLife : 4.45;

    return driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h;
      T.dotGrid(c, 0, 0, w, h, w >= 540 ? 16 : 12, V.dot);
      var f = T.infoFont(w), pad = Math.max(8, Math.round(w * 0.024));
      var wave = Math.sin((t / nFrames) * 6.2831853) * 0.32;
      var hl = Math.max(1.4, baseHl + wave);
      var probeSec = 0.6 + ((t / (nFrames - 1)) * 13.4);
      var left1s = 100 * Math.pow(0.5, 1.0 / hl);
      var left3s = 100 * Math.pow(0.5, 3.0 / hl);
      var probeEdge = 100 * Math.pow(0.5, probeSec / hl);
      var passiveLoss = -(12.8 + (4.8 / hl) * 9.2);

      var topY = hdrBar(T, V, c, w, pad,
        "QNT 12 // EDGE HALF-LIFE · TAKER VS PASSIVE",
        "t1/2 = " + hl.toFixed(2) + "s · @1s " + left1s.toFixed(1) + "%", f);

      var bodyH = h - topY - pad;
      var wide = w >= 430;
      var leftW = wide ? Math.round((w - pad * 3) * 0.68) : (w - pad * 2);
      var sideW = wide ? (w - pad * 3 - leftW) : 0;

      var cp = T.pane(c, { x: pad, y: topY, w: leftW, h: bodyH },
        "ALPHA DECAY HORIZON (0s -> 15s)", "TAKER EDGE %");
      T.specEdge(c, pad + 3, topY + 1, leftW - 6, 0.12);

      var ax0 = cp.x + (wide ? 28 : 18), ax1 = cp.x + cp.w - 10;
      var ay0 = cp.y + 10, ay1 = cp.y + cp.h - (wide ? 22 : 14);
      var aw = ax1 - ax0, ah = ay1 - ay0;
      var zeroY = ay0 + ah * 0.76;

      function xOf(sec) { return ax0 + (sec / 15.0) * aw; }
      function yOf(pct) { return zeroY - (pct / 105.0) * (zeroY - ay0); }

      /* Grid & Zero Line */
      c.strokeStyle = V.line; c.lineWidth = 1;
      T.ln(c, ax0, ay0, ax1, ay0);
      T.ln(c, ax0, Math.round((ay0 + zeroY) * 0.5) + 0.5, ax1, Math.round((ay0 + zeroY) * 0.5) + 0.5);
      c.strokeStyle = V.line2;
      T.ln(c, ax0, Math.round(zeroY) + 0.5, ax1, Math.round(zeroY) + 0.5);
      if (wide) {
        T.tx(c, "100%", ax0 - 4, yOf(100), Math.max(6, f - 2), V.mute, "right");
        T.tx(c, "50%", ax0 - 4, yOf(50), Math.max(6, f - 2), V.dim, "right");
        T.tx(c, "0%", ax0 - 4, zeroY, Math.max(6, f - 2), V.mute, "right");
        [0, 3, 6, 9, 12, 15].forEach(function (sc) {
          T.tx(c, sc + "s", xOf(sc), ay1 + 8, Math.max(6, f - 2), V.mute, "center");
        });
      }

      /* Scatter Fill Residuals */
      for (var i = 0; i < HL_FILLS.length; i++) {
        var pt = HL_FILLS[i];
        var sx = xOf(pt.sec);
        var adjVal = pt.taker ? (pt.val * (hl / 4.45) * 0.92) : pt.val;
        var sy = T.clamp(yOf(adjVal), ay0 + 2, ay1 - 2);
        c.fillStyle = pt.taker ? T.rgba(V.acc2, pt.sec <= probeSec ? 0.33 : 0.11) : T.rgba(RED, pt.sec <= probeSec ? 0.3 : 0.1); /* polish S4: scatter -50% */
        c.beginPath(); c.arc(sx, sy, wide ? 2.1 : 1.5, 0, 6.2832); c.fill();
      }

      /* Passive Adverse Selection Curve (Dashed Red) */
      c.save();
      c.setLineDash([4, 3]);
      c.strokeStyle = T.rgba(RED, 0.5);
      c.lineWidth = 1.2;
      c.beginPath();
      for (var ps = 0; ps <= 45; ps++) {
        var sSec = (ps / 45) * 15.0;
        var pVal = 46 * Math.pow(0.5, sSec / (hl * 0.58)) - 20;
        var px = xOf(sSec), py = T.clamp(yOf(pVal), ay0 + 2, ay1 - 2);
        if (ps === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
      c.restore();

      /* Taker Decay Area & Solid Curve */
      var takerPts = [];
      c.save();
      c.beginPath();
      c.moveTo(ax0, zeroY);
      for (var ts = 0; ts <= 50; ts++) {
        var tSec = (ts / 50) * 15.0;
        var tVal = 100 * Math.pow(0.5, tSec / hl);
        var tx0 = xOf(tSec), ty0 = yOf(tVal);
        takerPts.push([tx0, ty0]);
        c.lineTo(tx0, ty0);
      }
      c.lineTo(ax1, zeroY);
      c.closePath();
      var hg = c.createLinearGradient(0, ay0, 0, zeroY); /* polish S4: under-curve gradient */
      hg.addColorStop(0, T.rgba(V.acc, 0.34)); hg.addColorStop(1, T.rgba(V.acc, 0.02));
      c.fillStyle = hg;
      c.fill();
      c.restore();

      c.strokeStyle = V.acc3;
      c.lineWidth = 2.1;
      c.beginPath();
      for (var k = 0; k < takerPts.length; k++) {
        if (k === 0) c.moveTo(takerPts[k][0], takerPts[k][1]);
        else c.lineTo(takerPts[k][0], takerPts[k][1]);
      }
      c.stroke();

      /* Half-Life Anchor Marker (50% crossing) */
      var hlX = xOf(hl), hlY = yOf(50);
      c.save();
      c.setLineDash([2, 3]);
      c.strokeStyle = T.rgba(AMBER, 0.55);
      T.ln(c, hlX, hlY, hlX, zeroY);
      T.ln(c, ax0, hlY, hlX, hlY);
      c.restore();
      T.activeHalo(c, hlX - 5, hlY - 5, 10, 10, 9);
      c.fillStyle = AMBER;
      c.beginPath(); c.arc(hlX, hlY, 3.2, 0, 6.2832); c.fill();
      if (wide) {
        T.tx(c, "t1/2 " + hl.toFixed(2) + "s", hlX + 6, hlY - 6, Math.max(6.5, f - 1), AMBER, "left", "700");
      }

      /* Live Probe Packet along Taker curve */
      var frac = T.clamp(probeSec / 15.0, 0, 1);
      var pkt = T.hotPacket(c, takerPts, frac, GREEN, wide ? 3.0 : 2.2);

      if (wide) {
        var rx = pad * 2 + leftW;
        var topH = Math.round(bodyH * 0.60);
        var rp = T.pane(c, { x: rx, y: topY, w: sideW, h: topH }, "DECAY TELEMETRY", "TAKER");
        var midX = Math.round(pad + leftW + pad * 0.5) + 0.5;
        var portY = Math.round(rp.y + 18) + 0.5;
        var route = [[pad + leftW, Math.round(pkt[1]) + 0.5], [midX, Math.round(pkt[1]) + 0.5], [midX, portY], [rx, portY]];
        c.strokeStyle = V.line2; c.lineWidth = 1;
        T.orthPath(c, route, 4);
        T.kvPort(c, pad + leftW, Math.round(pkt[1]) + 0.5, true);

        T.kvBlock(c, rp, [
          ["HALF-LIFE", hl.toFixed(2) + "s", true],
          ["LEFT @ 1s", left1s.toFixed(1) + "%", true],
          ["LEFT @ 3s", left3s.toFixed(1) + "%", false],
          ["PROBE @" + probeSec.toFixed(1) + "s", probeEdge.toFixed(1) + "%", probeEdge >= 35],
          ["PASSIVE LOSS", passiveLoss.toFixed(1) + "bp", false]
        ], Math.max(6.5, f - 1), rx);

        /* Bottom latency bucket bars */
        var devY = topY + topH + 6, devH = bodyH - topH - 6;
        var dp = T.pane(c, { x: rx, y: devY, w: sideW, h: devH }, "BUCKET CAPTURE", "1s..8s");
        T.develop(c, dp, T.clamp(0.35 + (t % 16) / 16, 0, 1), function (dc, col, lit) {
          var nb = 8, bw = (dp.w - 8) / nb;
          for (var b = 0; b < nb; b++) {
            var bSec = 0.6 + b * 1.1;
            var ratio = Math.pow(0.5, bSec / hl);
            var bh = Math.max(2, ratio * (dp.h - 10));
            dc.fillStyle = (lit && ratio >= 0.5) ? GREEN : col;
            dc.fillRect(dp.x + 4 + b * bw, dp.y + dp.h - 4 - bh, Math.max(2, bw - 2), bh);
          }
        });
      }

      return "t1/2=" + hl.toFixed(2) + "s · @" + probeSec.toFixed(1) + "s=" + probeEdge.toFixed(0) + "%";
    }, o);
  }

  /* =======================================================================
   * #87 QNT 13 · Monte Carlo Expectancy Fan（蒙地卡羅期望值扇形＋邊際直方圖）
   * 借鏡 OMNIQUANT AI 左下 EXPECTANCY FAN · MONTE CARLO：
   * 56 條決定性模擬路徑扇形雲 + P10/P50/P90 分位帶 + LIVE PATH 高亮 + 右緣綠盈紅虧邊際直方圖
   * ======================================================================= */
  var MC_SIM = (function () {
    var NPATHS = 56, STEPS = 60, paths = [];
    for (var p = 0; p < NPATHS; p++) {
      var arr = [0], cur = 0;
      for (var k = 1; k <= STEPS; k++) {
        var drift = 0.82 + (p === 0 ? 0.22 : 0);
        var shock = gaussDet(p * 131 + k, 19) * 5.6;
        cur += drift + shock;
        arr.push(cur);
      }
      paths.push(arr);
    }
    var p10 = [], p50 = [], p90 = [], p5 = [], p25 = [], p75 = [], p95 = [];
    for (var s = 0; s <= STEPS; s++) {
      var col = [];
      for (var q = 0; q < NPATHS; q++) col.push(paths[q][s]);
      col.sort(function (a, b) { return a - b; });
      p10.push(col[Math.floor(NPATHS * 0.10)]);
      p50.push(col[Math.floor(NPATHS * 0.50)]);
      p90.push(col[Math.floor(NPATHS * 0.90)]);
      p5.push(col[Math.floor(NPATHS * 0.05)]); p95.push(col[Math.min(NPATHS - 1, Math.floor(NPATHS * 0.95))]);
      p25.push(col[Math.floor(NPATHS * 0.25)]); p75.push(col[Math.floor(NPATHS * 0.75)]);
    }
    return { paths: paths, p10: p10, p50: p50, p90: p90, p5: p5, p25: p25, p75: p75, p95: p95, steps: STEPS, nPaths: NPATHS };
  })();

  function buildMcSim(paths) {
    var nPaths = paths.length, steps = paths[0].length - 1;
    var p5 = [], p10 = [], p25 = [], p50 = [], p75 = [], p90 = [], p95 = [];
    for (var st = 0; st <= steps; st++) {
      var col = [];
      for (var q = 0; q < nPaths; q++) col.push(paths[q][st]);
      col.sort(function (a, b) { return a - b; });
      p5.push(col[Math.floor(nPaths * 0.05)]); p10.push(col[Math.floor(nPaths * 0.10)]);
      p25.push(col[Math.floor(nPaths * 0.25)]); p50.push(col[Math.floor(nPaths * 0.50)]);
      p75.push(col[Math.floor(nPaths * 0.75)]); p90.push(col[Math.floor(nPaths * 0.90)]);
      p95.push(col[Math.floor(nPaths * 0.95)]);
    }
    return { paths: paths, p5: p5, p10: p10, p25: p25, p50: p50, p75: p75, p90: p90, p95: p95, steps: steps, nPaths: nPaths };
  }

  /* data 可注入 { paths, title, ymin, ymax }（自動算 P5..P95）或完整 sim 物件；缺省回退 MC_SIM。
   * Tier-3 Fix (2026-12-22): Y 軸依資料自動縮放讓扇形填滿圖區；明確繪製 P10/P50/P90 分位帶與填色。 */
  function monteCarloFan(cv, data, opt) {
    function cssVar(name, fb) {
      try {
        if (typeof g.getComputedStyle === "function" && g.document && g.document.documentElement) {
          var v = g.getComputedStyle(g.document.documentElement).getPropertyValue(name);
          if (v && v.trim()) return v.trim();
        }
      } catch (e) {}
      return fb;
    }
    function fmtUsd(cents) {
      var n = Math.round(cents);
      return (n < 0 ? "-$" : "+$") + Math.abs(n);
    }

    var cssBg = cssVar("--bg", "#050912"), cssInk = cssVar("--ink", WHITE), cssDim = cssVar("--dim", "#64748b");
    var cssAcc = cssVar("--acc", "#38bdf8"), cssOk = cssVar("--ok", GREEN), cssWarn = cssVar("--warn", AMBER);
    var T = g.A23Tex.kit(g.A23Tex.theme(cssAcc)), V = T.V;
    var neutralSub = T.mix(cssDim, cssInk, 0.48);
    var o = opt || {}, nFrames = 52;
    var sim = (data && Array.isArray(data.paths) && data.paths.length && Array.isArray(data.paths[0]) && data.paths[0].length > 1)
      ? (data.p50 ? data : buildMcSim(data.paths)) : MC_SIM;
    var hdrTitle = (data && data.title) ? data.title : "QNT 13 // 蒙地卡羅扇形雲 (P10/P50/P90)";
    var minStep = Math.min(8, sim.steps);

    /* 自動計算資料 Y 軸邊界（涵蓋 P10/P90 與全部路徑，上下留 8% 讓扇形填滿圖區） */
    var autoMin = Infinity, autoMax = -Infinity;
    for (var pi = 0; pi < sim.nPaths; pi++) {
      var arr = sim.paths[pi];
      for (var si = 0; si <= sim.steps; si++) {
        if (arr[si] < autoMin) autoMin = arr[si];
        if (arr[si] > autoMax) autoMax = arr[si];
      }
    }
    if (!isFinite(autoMin) || !isFinite(autoMax) || autoMax <= autoMin) { autoMin = -20; autoMax = 80; }
    var span = autoMax - autoMin;
    var padY = span * 0.08;
    var autoYmin = autoMin - padY, autoYmax = autoMax + padY;

    return driver(nFrames, function (t) {
      var s = fit(cv, cssBg), c = s.c, w = s.w, h = s.h;
      T.dotGrid(c, 0, 0, w, h, w >= 540 ? 16 : 12, V.dot);
      var dispW = (cv.clientWidth && cv.clientWidth > 0) ? cv.clientWidth : (cv.getBoundingClientRect ? cv.getBoundingClientRect().width : w);
      var dispScale = (dispW > 0 && w > 0) ? Math.min(1, dispW / w) : 1;
      var effScale = Math.max(0.45, dispScale);
      var cardMode = dispScale < 0.85 || w < 480;
      var wide = !cardMode && w >= 480;
      var bodyF = Math.max(11, Math.ceil(11 / effScale), T.infoFont(w));
      var kpiF = Math.max(14, Math.ceil(14 / effScale), bodyF + 2);
      var _audItems = [], _audHdr = [];
      function meas(str, sz, wt) {
        c.font = (wt ? wt + " " : "") + sz + "px " + T.MONO;
        return c.measureText(String(str)).width;
      }
      function drawT(str, x, y, sz, col, align, wt, isHdr, isKpi) {
        T.tx(c, str, x, y, sz, col, align, wt);
        var mw = meas(str, sz, wt);
        var bx = align === "right" ? x - mw : (align === "center" ? x - mw / 2 : x);
        var rec = { text: String(str), x: +bx.toFixed(1), y: +y.toFixed(1), w: +mw.toFixed(1), px: sz, effPx: +(sz * dispScale).toFixed(2), isKpi: !!isKpi, isHeader: !!isHdr };
        _audItems.push(rec);
        if (isHdr) _audHdr.push(rec);
      }

      var pad = wide ? 16 : 8;
      var availW = w - pad * 2;
      var step = Math.max(minStep, Math.min(sim.steps, Math.round(minStep + (((t + nFrames - 1) % nFrames) / (nFrames - 1)) * (sim.steps - minStep))));
      var liveVal = sim.paths[0][step];

      var winCnt = 0;
      for (var wp = 0; wp < sim.nPaths; wp++) {
        if (sim.paths[wp][step] >= 0) winCnt++;
      }
      var winPct = Math.round((winCnt / sim.nPaths) * 100);

      /* 標題列：用 ctx.measureText 實測寬度，放不下就改短版或移到第二行，保證零重疊 */
      var fullTitle = hdrTitle;
      var shortTitle = "蒙地卡羅扇形雲";
      var fullRight = "WIN " + winPct + "% · STEP " + step + "/" + sim.steps;
      var shortRight = "W" + winPct + "% · " + step + "/" + sim.steps;
      var hdrY1 = pad + Math.round(kpiF * 0.5);
      var sepY = hdrY1 + Math.round(kpiF * 0.5) + 6;
      if (meas(fullTitle, kpiF, "700") + 8 + meas(fullRight, kpiF, "700") <= availW) {
        drawT(fullTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawT(fullRight, w - pad, hdrY1, kpiF, V.acc3, "right", "700", true, true);
      } else if (meas(fullTitle, kpiF, "700") + 8 + meas(shortRight, kpiF, "700") <= availW) {
        drawT(fullTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawT(shortRight, w - pad, hdrY1, kpiF, V.acc3, "right", "700", true, true);
      } else if (meas(shortTitle, kpiF, "700") + 8 + meas(shortRight, kpiF, "700") <= availW) {
        drawT(shortTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawT(shortRight, w - pad, hdrY1, kpiF, V.acc3, "right", "700", true, true);
      } else {
        drawT(T.fitM(c, fullTitle, availW, kpiF, "700"), pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        var hdrY2 = hdrY1 + kpiF + 4;
        var r2Txt = meas(fullRight, kpiF, "700") <= availW ? fullRight : shortRight;
        drawT(r2Txt, w - pad, hdrY2, kpiF, V.acc3, "right", "700", true, true);
        sepY = hdrY2 + Math.round(kpiF * 0.5) + 6;
      }
      c.strokeStyle = V.line; c.lineWidth = 1;
      T.ln(c, pad, sepY, w - pad, sepY);
      var topY = Math.ceil((sepY + 6) / 8) * 8;

      var bodyH = h - topY - pad;
      var fanW = wide ? Math.round((w - pad * 2 - 8) * 0.72) : Math.round((w - pad * 2 - 8) * 0.74);
      var histW = w - pad * 2 - 8 - fanW;

      var fp = T.pane(c, { x: pad, y: topY, w: fanW, h: bodyH });
      T.specEdge(c, pad + 4, topY + 1, fanW - 8, 0.14);
      var fanHdrY = topY + Math.round(kpiF * 0.5) + 4;
      var fanL = cardMode ? "P10/P50/P90" : (sim.nPaths + " PATHS · P10 / P50 / P90");
      var fanR = "LIVE " + fmtUsd(liveVal * 100);
      if (meas(fanL, bodyF, "700") + 8 + meas(fanR, kpiF, "700") <= fanW - 16) {
        drawT(fanL, pad + 8, fanHdrY, bodyF, neutralSub, "left", "700", true, false);
      }
      drawT(fanR, pad + fanW - 8, fanHdrY, kpiF, cssWarn, "right", "700", true, true);

      var ymin = (data && typeof data.ymin === "number") ? data.ymin : autoYmin;
      var ymax = (data && typeof data.ymax === "number") ? data.ymax : autoYmax;
      var nTicks = cardMode ? 2 : 4;
      var maxTickW = 0;
      for (var tk0 = 0; tk0 <= nTicks; tk0++) {
        var tv0 = ymin + (tk0 / nTicks) * (ymax - ymin);
        maxTickW = Math.max(maxTickW, meas(fmtUsd(tv0 * 100), bodyF, "500"));
      }
      var yAxisW = Math.max(wide ? 52 : 44, Math.ceil(maxTickW) + 10);
      var sampleQLbl = wide ? ("P90 " + fmtUsd(sim.p90[step] * 100)) : "P90";
      var rightLblW = Math.max(wide ? 86 : 40, Math.ceil(meas(sampleQLbl, bodyF, "700")) + 10);
      var fx0 = fp.x + yAxisW, fx1 = fp.x + fp.w - rightLblW;
      var fy0 = fanHdrY + Math.round(kpiF * 0.5) + 10, fy1 = fp.y + fp.h - Math.max(12, Math.round(bodyF * 0.6));
      function px(st) { return fx0 + (st / sim.steps) * (fx1 - fx0); }
      function py(v) { return fy1 - T.clamp((v - ymin) / (ymax - ymin), 0, 1) * (fy1 - fy0); }

      /* Y 軸自動刻度與水平參考線 */
      for (var tk = 0; tk <= nTicks; tk++) {
        var tv = ymin + (tk / nTicks) * (ymax - ymin);
        var ty = Math.round(py(tv)) + 0.5;
        c.strokeStyle = V.line; c.lineWidth = 1;
        T.ln(c, fx0, ty, fx1, ty);
        var tkTxt = fmtUsd(tv * 100);
        drawT(tkTxt, fx0 - 6, ty, bodyF, neutralSub, "right", "500", false, false);
      }

      if (ymin <= 0 && ymax >= 0) {
        var yZero = Math.round(py(0)) + 0.5;
        c.strokeStyle = neutralSub; c.lineWidth = 1.2;
        c.setLineDash([4, 3]);
        T.ln(c, fx0, yZero, fx1, yZero);
        c.setLineDash([]);
      }

      /* P10-P90 外分位帶 + P25-P75 核心帶填色 */
      var BANDS = [["p90", "p10", 0.16], ["p75", "p25", 0.24]];
      for (var bd = 0; bd < BANDS.length; bd++) {
        var hiA = sim[BANDS[bd][0]], loA = sim[BANDS[bd][1]];
        c.save();
        c.beginPath();
        for (var s1 = 0; s1 <= step; s1++) {
          if (s1 === 0) c.moveTo(px(s1), py(hiA[s1]));
          else c.lineTo(px(s1), py(hiA[s1]));
        }
        for (var s2 = step; s2 >= 0; s2--) {
          c.lineTo(px(s2), py(loA[s2]));
        }
        c.closePath();
        var bgd = c.createLinearGradient(fx0, 0, fx1, 0);
        bgd.addColorStop(0, T.rgba(cssAcc, BANDS[bd][2] * 0.45));
        bgd.addColorStop(1, T.rgba(cssAcc, BANDS[bd][2]));
        c.fillStyle = bgd;
        c.fill();
        c.restore();
      }

      /* 背景路徑雲 */
      c.lineWidth = 0.85;
      for (var p = 1; p < sim.nPaths; p += (wide ? 1 : 2)) {
        c.strokeStyle = T.rgba(cssInk, 0.08);
        c.beginPath();
        for (var k = 0; k <= step; k++) {
          var xk = px(k), yk = py(sim.paths[p][k]);
          if (k === 0) c.moveTo(xk, yk); else c.lineTo(xk, yk);
        }
        c.stroke();
      }

      /* 明確繪製 P90 / P50 / P10 三條分位線與標籤（含垂直防撞） */
      var qLines = [
        { key: "p90", tag: "P90", col: cssOk, dash: [], lw: 1.8 },
        { key: "p50", tag: "P50", col: V.acc3, dash: [5, 3], lw: 2.0 },
        { key: "p10", tag: "P10", col: cssWarn, dash: [], lw: 1.8 }
      ];
      var lastQLblY = -Infinity;
      qLines.forEach(function (ql) {
        var arrQ = sim[ql.key];
        c.save();
        c.setLineDash(ql.dash);
        c.strokeStyle = ql.col;
        c.lineWidth = ql.lw;
        c.beginPath();
        for (var m = 0; m <= step; m++) {
          if (m === 0) c.moveTo(px(m), py(arrQ[m]));
          else c.lineTo(px(m), py(arrQ[m]));
        }
        c.stroke();
        c.restore();
        var endV = arrQ[step];
        var lblStr = wide ? (ql.tag + " " + fmtUsd(endV * 100)) : ql.tag;
        var lyQ = Math.max(fy0, Math.min(fy1, py(endV)));
        if (lyQ < lastQLblY + bodyF) lyQ = Math.min(fy1, lastQLblY + bodyF);
        lastQLblY = lyQ;
        var lxQ = Math.min(fp.x + fp.w - meas(lblStr, bodyF, "700") - 4, px(step) + 6);
        drawT(lblStr, lxQ, lyQ, bodyF, ql.col, "left", "700", false, false);
      });

      /* Highlighted LIVE PATH (#0) */
      var livePts = [];
      c.strokeStyle = cssInk;
      c.lineWidth = 2.2;
      c.beginPath();
      for (var lv = 0; lv <= step; lv++) {
        var lx = px(lv), ly = py(sim.paths[0][lv]);
        livePts.push([lx, ly]);
        if (lv === 0) c.moveTo(lx, ly); else c.lineTo(lx, ly);
      }
      c.stroke();

      var head = livePts[livePts.length - 1];
      T.activeHalo(c, head[0] - 5, head[1] - 5, 10, 10, 8);
      T.hotPacket(c, livePts, 1, cssWarn, wide ? 3.0 : 2.2);

      /* Right Pane: Marginal Terminal Distribution Histogram（measureText 防重疊） */
      var hx = pad + fanW + 8;
      var hp = T.pane(c, { x: hx, y: topY, w: histW, h: bodyH });
      T.specEdge(c, hx + 4, topY + 1, histW - 8, 0.14);
      var distLbl = wide ? "TERMINAL DIST" : "DIST";
      var pctTxt = winPct + "%+";
      var distY1 = topY + Math.round(bodyF * 0.55) + 4;
      var histTopBound = distY1 + Math.round(bodyF * 0.5) + 6;
      if (meas(distLbl, bodyF, "700") + 8 + meas(pctTxt, kpiF, "700") <= histW - 16) {
        drawT(distLbl, hx + 8, distY1, bodyF, neutralSub, "left", "700", true, false);
        drawT(pctTxt, hx + histW - 8, distY1, kpiF, cssOk, "right", "700", true, true);
      } else {
        drawT(distLbl, hx + 8, distY1, bodyF, neutralSub, "left", "700", true, false);
        var distY2 = distY1 + Math.round((bodyF + kpiF) * 0.5) + 4;
        drawT(pctTxt, hx + histW - 8, distY2, kpiF, cssOk, "right", "700", true, true);
        histTopBound = distY2 + Math.round(kpiF * 0.5) + 6;
      }

      var NBINS = 12, binDefs = [], bins = [], maxB = 1;
      if (ymin < 0 && ymax > 0) {
        var negBins = Math.max(1, Math.min(NBINS - 1, Math.round((-ymin / (ymax - ymin)) * NBINS)));
        var posBins = NBINS - negBins;
        for (var bn = 0; bn < negBins; bn++) {
          binDefs.push({ lo: ymin + (bn / negBins) * (0 - ymin), hi: ymin + ((bn + 1) / negBins) * (0 - ymin), isPos: false });
          bins.push(0);
        }
        for (var bp = 0; bp < posBins; bp++) {
          binDefs.push({ lo: (bp / posBins) * ymax, hi: ((bp + 1) / posBins) * ymax, isPos: true });
          bins.push(0);
        }
        for (var q = 0; q < sim.nPaths; q++) {
          var tv2 = sim.paths[q][step];
          var bi = tv2 >= 0
            ? (negBins + Math.max(0, Math.min(posBins - 1, Math.floor((tv2 / ymax) * posBins))))
            : Math.max(0, Math.min(negBins - 1, Math.floor(((tv2 - ymin) / (0 - ymin)) * negBins)));
          bins[bi]++;
          if (bins[bi] > maxB) maxB = bins[bi];
        }
      } else {
        var allPos = ymin >= 0;
        for (var b0 = 0; b0 < NBINS; b0++) {
          binDefs.push({ lo: ymin + (b0 / NBINS) * (ymax - ymin), hi: ymin + ((b0 + 1) / NBINS) * (ymax - ymin), isPos: allPos });
          bins.push(0);
        }
        for (var q2 = 0; q2 < sim.nPaths; q2++) {
          var tv3 = sim.paths[q2][step];
          var bi2 = Math.max(0, Math.min(NBINS - 1, Math.floor(((tv3 - ymin) / (ymax - ymin)) * NBINS)));
          bins[bi2]++;
          if (bins[bi2] > maxB) maxB = bins[bi2];
        }
      }

      for (var b = 0; b < NBINS; b++) {
        if (bins[b] <= 0) continue;
        var bd0 = binDefs[b];
        var byTop = Math.max(histTopBound, py(bd0.hi) + 1);
        var byBot = py(bd0.lo) - 1;
        if (byBot <= byTop + 1) continue;
        var barH = Math.max(3, byBot - byTop);
        var barLen = (bins[b] / maxB) * (hp.w - (wide ? 38 : 12));
        c.fillStyle = T.rgba(bd0.isPos ? cssOk : RED, bd0.isPos ? 0.78 : 0.72);
        c.fillRect(hp.x + 6, byTop, Math.max(2, barLen), barH);
        if (wide) {
          drawT(String(bins[b]), hp.x + 10 + barLen, byTop + barH * 0.5, bodyF, neutralSub, "left", "600", false, false);
        }
      }

      var route = [[pad + fanW, Math.round(head[1]) + 0.5], [hx, Math.round(head[1]) + 0.5]];
      c.strokeStyle = cssWarn; c.lineWidth = 1.4;
      T.orthPath(c, route, 2);
      T.kvPort(c, pad + fanW, Math.round(head[1]) + 0.5, true);
      T.kvPort(c, hx, Math.round(head[1]) + 0.5, true);

      if (wide && bodyH > 150) {
        var evTxt = fmtUsd(sim.p50[step] * 100);
        T.leader(c, "EV P50", evTxt, hp.x + 8, hp.x + hp.w - 8, hp.y + hp.h - 12, bodyF, true);
        _audItems.push({ text: "EV P50", x: hp.x + 8, y: hp.y + hp.h - 12, w: +meas("EV P50", bodyF, "").toFixed(1), px: bodyF, effPx: +(bodyF * dispScale).toFixed(2), isKpi: false, isHeader: false });
        _audItems.push({ text: evTxt, x: hp.x + hp.w - 8, y: hp.y + hp.h - 12, w: +meas(evTxt, bodyF, "600").toFixed(1), px: bodyF, effPx: +(bodyF * dispScale).toFixed(2), isKpi: false, isHeader: false });
      }

      var hdrOverlaps = [];
      for (var hi = 0; hi < _audHdr.length; hi++) {
        for (var hj = hi + 1; hj < _audHdr.length; hj++) {
          var ha = _audHdr[hi], hb = _audHdr[hj];
          if (Math.abs(ha.y - hb.y) < Math.max(ha.px, hb.px) * 0.85 && ha.x < hb.x + hb.w && hb.x < ha.x + ha.w) {
            hdrOverlaps.push([ha.text, hb.text]);
          }
        }
      }
      var minEff = _audItems.reduce(function (m, it) { return Math.min(m, it.effPx); }, Infinity);
      var kpiList = _audItems.filter(function (it) { return it.isKpi; });
      var minKpiEff = kpiList.reduce(function (m, it) { return Math.min(m, it.effPx); }, Infinity);
      cv.__a23TextAudit = { id: 87, scale: +dispScale.toFixed(4), clientW: +dispW.toFixed(1), logicW: w, minEffPx: isFinite(minEff) ? minEff : 0, minKpiEffPx: isFinite(minKpiEff) ? minKpiEff : 0, headerOverlaps: hdrOverlaps, headerItems: _audHdr, itemCount: _audItems.length };
      if (cv.dataset) cv.dataset.a23Audit = JSON.stringify(cv.__a23TextAudit);

      return "Step " + step + " · EV " + fmtUsd(sim.p50[step] * 100) + " (" + winPct + "% win)";
    }, o);
  }

  /* =======================================================================
   * #88 QNT 14 · Cockpit Attention Triage（戰情注意力聚光燈／降噪閘）
   * 正面回應 Threads 痛點：「Having more information doesn't automatically mean making better decisions.
   * The hard part is knowing what deserves your attention.」
   * 6 格太空艙迷你面板：對照 Raw Cockpit Overload（全亮雜訊） -> Attention Gate（壓暗 5 格正常雜訊至 18%，僅聚光鎖定唯一破防焦點並拉出行動處方）
   * ======================================================================= */
  var COCKPIT_MODULES = [
    { code: "PNL // EQUITY", sub: "+$206,308", kind: "spark", anomalyAt: -1, action: "Nominal drift" },
    { code: "SPOT // DEPTH", sub: "IMB B 78%", kind: "book", anomalyAt: 1, action: "ASK WALL THINNING -> SNIPE" },
    { code: "EDGE // DECAY", sub: "t1/2 1.8s!", kind: "decay", anomalyAt: 0, action: "ALPHA DECAY BREACH -> TAKER ONLY" },
    { code: "NEURAL // SHELL", sub: "24/7 SYNC", kind: "torus", anomalyAt: -1, action: "Manifold nominal" },
    { code: "MC // FAN", sub: "TAIL -2.4s", kind: "fan", anomalyAt: 2, action: "LEFT-TAIL BREACH -> CUT SIZE 50%" },
    { code: "SET // TIMELINE", sub: "8 ACTIVE", kind: "gantt", anomalyAt: -1, action: "Schedule nominal" }
  ];

  function vGrad(c, x0, y0, y1, col, a0, a1, T) {
    var gr = c.createLinearGradient(x0, y0, x0, y1);
    gr.addColorStop(0, T.rgba(col, a0)); gr.addColorStop(1, T.rgba(col, a1));
    return gr;
  }
  function hGrad(c, x0, x1, y, col, a0, a1, T) {
    var gr = c.createLinearGradient(x0, y, x1, y);
    gr.addColorStop(0, T.rgba(col, a0)); gr.addColorStop(1, T.rgba(col, a1));
    return gr;
  }

  function drawMiniModule(T, V, c, box, kind, t, lit, isAlert) {
    var x = box.x + 5, y = box.y + 13, w = box.w - 10, h = box.h - 17;
    var lineCol = isAlert ? AMBER : V.acc2;
    if (w < 12 || h < 8) return;
    var strokeCol = isAlert ? AMBER : (lit ? V.acc2 : V.line2);
    c.strokeStyle = strokeCol;
    c.lineWidth = isAlert ? 1.6 : 1.1;

    if (kind === "spark") {
      c.beginPath();
      for (var i = 0; i <= 14; i++) {
        var px = x + (i / 14) * w;
        var py = y + h * (0.78 - (i / 14) * 0.52 + Math.sin(i * 0.9 + t * 0.3) * 0.08);
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
      if (lit) { c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fillStyle = vGrad(c, x, y, y + h, lineCol, 0.28, 0, T); c.fill(); }
    } else if (kind === "book") {
      var rows = 4, rh = h / rows;
      for (var r = 0; r < rows; r++) {
        var len = (0.35 + hashLcg(r + Math.floor(t), 7) * 0.6) * (w * 0.46);
        var bh = Math.max(1.5, rh - 3), by0 = y + r * rh + 1.5, mid = x + w * 0.5;
        c.fillStyle = hGrad(c, mid - len, mid, 0, RED, lit ? 0.08 : 0.03, lit ? 0.5 : 0.16, T);
        c.fillRect(mid - len, by0, len, bh);
        c.fillStyle = T.rgba(RED, lit ? 0.9 : 0.3); c.fillRect(mid - len, by0, 1, bh);
        var lenB = (0.45 + hashLcg(r + Math.floor(t), 19) * 0.52) * (w * 0.46);
        c.fillStyle = hGrad(c, mid + 2, mid + 2 + lenB, 0, GREEN, lit ? 0.5 : 0.16, lit ? 0.08 : 0.03, T);
        c.fillRect(mid + 2, by0, lenB, bh);
        c.fillStyle = T.rgba(GREEN, lit ? 0.9 : 0.3); c.fillRect(mid + 1 + lenB, by0, 1, bh);
      }
    } else if (kind === "decay") {
      c.beginPath();
      for (var d = 0; d <= 14; d++) {
        var dx = x + (d / 14) * w;
        var dy = y + h - Math.pow(0.5, d / (isAlert ? 3.2 : 6.0)) * (h - 2);
        if (d === 0) c.moveTo(dx, dy); else c.lineTo(dx, dy);
      }
      c.stroke();
      if (lit) { c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fillStyle = vGrad(c, x, y, y + h, lineCol, 0.3, 0, T); c.fill(); }
    } else if (kind === "torus") {
      var cx = x + w * 0.5, cy = y + h * 0.5, rx = Math.min(w * 0.36, h * 0.46), ry = rx * 0.58;
      for (var k = 0; k < 18; k++) {
        var ang = (k / 18) * 6.2832 + t * 0.12;
        c.fillStyle = lit ? V.acc3 : V.dim;
        c.fillRect(Math.round(cx + Math.cos(ang) * rx), Math.round(cy + Math.sin(ang) * ry), 1.6, 1.6);
      }
    } else if (kind === "fan") {
      for (var p = -2; p <= 2; p++) {
        c.strokeStyle = p === 0 ? (isAlert ? AMBER : WHITE) : T.rgba(V.txt, lit ? 0.28 : 0.12);
        c.beginPath();
        c.moveTo(x, y + h * 0.6);
        c.lineTo(x + w * 0.5, y + h * (0.55 - p * 0.1));
        c.lineTo(x + w, y + h * (0.45 - p * 0.17));
        c.stroke();
      }
    } else {
      for (var gRow = 0; gRow < 3; gRow++) {
        var gx0 = x + ((gRow * 0.18) * w);
        var gw0 = w * (0.48 + (gRow % 2) * 0.22);
        var gy0 = y + 2 + gRow * (h / 3), gh0 = Math.max(2, h / 3 - 4);
        c.fillStyle = hGrad(c, gx0, gx0 + gw0, gy0, lit ? V.acc : V.line2, lit ? 0.42 : 0.2, lit ? 0.1 : 0.05, T);
        c.fillRect(gx0, gy0, gw0, gh0);
        c.fillStyle = lit ? V.acc2 : V.line2; c.fillRect(gx0, gy0, 1.5, gh0);
      }
    }
  }

  function attentionTriage(cv, _data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#a855f7")), V = T.V;
    var o = opt || {}, nFrames = 48;
    var forcedMode = o.mode || null; // "raw" | "focus" | null (auto-cycle)

    return driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h;
      T.dotGrid(c, 0, 0, w, h, w >= 540 ? 16 : 12, V.dot);
      var f = T.infoFont(w), pad = Math.max(8, Math.round(w * 0.024));

      var cycle = Math.floor(t / 16) % 3; // 3 anomaly scenarios
      var phase = (t % 16) / 16;
      /* 首幀＝聚焦（canon 5）：0–.6 聚焦、.6–.72 散開、.72–.88 RAW、.88–1 收束 */
      var u = phase < 0.6 ? 1 : (phase < 0.72 ? 1 - (phase - 0.6) / 0.12 : (phase < 0.88 ? 0 : (phase - 0.88) / 0.12));
      u = u * u * (3 - 2 * u);
      if (forcedMode === "focus") u = 1; else if (forcedMode === "raw") u = 0;
      var isFocus = u > 0.5;
      var focusIdx = cycle === 0 ? 2 : (cycle === 1 ? 1 : 4);
      var focusMod = COCKPIT_MODULES[focusIdx];

      var topY = hdrBar(T, V, c, w, pad,
        "QNT 14 // COCKPIT ATTENTION TRIAGE",
        isFocus ? "FOCUS GATE: 5 MUTED / 1 ACTION" : "RAW COCKPIT: 6/6 NOISE OVERLOAD", f);

      var bodyH = h - topY - pad;
      var wide = w >= 440;
      var gridW = wide ? Math.round((w - pad * 3) * 0.64) : (w - pad * 2);
      var sideW = wide ? (w - pad * 3 - gridW) : 0;

      var gp = T.pane(c, { x: pad, y: topY, w: gridW, h: bodyH },
        isFocus ? "ATTENTION FILTER ON (SIGNAL-TO-NOISE 5.4x)" : "UNFILTERED 6-PANEL SPACESHIP COCKPIT",
        isFocus ? "MUTED 83%" : "ALL LOUD");
      T.specEdge(c, pad + 3, topY + 1, gridW - 6, 0.12);

      var cols = 3, rows = 2, gap = 6;
      var cellW = (gp.w - gap * (cols + 1)) / cols;
      var cellH = (gp.h - gap * (rows + 1)) / rows;
      var focusCenter = [gp.x + gp.w, gp.y + gp.h * 0.5];
      var heroW = Math.round(gp.w * 0.7 - gap * 1.5), stripX = gp.x + gap * 2 + heroW;
      var stripW = gp.w - heroW - gap * 3, stripH = (gp.h - gap * 6) / 5, si = 0;
      var order = [];
      for (var q = 0; q < 6; q++) if (q !== focusIdx) order.push(q);
      order.push(focusIdx); // hero 最後畫，疊在上層

      for (var oi = 0; oi < 6; oi++) {
        var m = order[oi];
        var r = Math.floor(m / cols), col = m % cols;
        var isTarget = m === focusIdx;
        var rx0 = gp.x + gap + col * (cellW + gap), ry0 = gp.y + gap + r * (cellH + gap);
        var fx0, fy0, fw0, fh0;
        if (isTarget) { fx0 = gp.x + gap; fy0 = gp.y + gap; fw0 = heroW; fh0 = gp.h - gap * 2; }
        else { fx0 = stripX; fy0 = gp.y + gap + si * (stripH + gap); fw0 = stripW; fh0 = stripH; si++; }
        var bx = T.lerp ? T.lerp(rx0, fx0, u) : rx0 + (fx0 - rx0) * u;
        var by = ry0 + (fy0 - ry0) * u;
        var cellW_ = cellW + (fw0 - cellW) * u, cellH_ = cellH + (fh0 - cellH) * u;
        var alpha = isTarget ? 1.0 : (0.78 - 0.4 * u);
        if (isTarget && u > 0.05) {
          var rg = c.createRadialGradient(bx + cellW_ * 0.5, by + cellH_ * 0.55, 4, bx + cellW_ * 0.5, by + cellH_ * 0.55, Math.max(cellW_, cellH_) * 0.7);
          rg.addColorStop(0, T.rgba(AMBER, 0.10 * u)); rg.addColorStop(1, T.rgba(AMBER, 0));
          c.fillStyle = rg; c.fillRect(bx - 12, by - 12, cellW_ + 24, cellH_ + 24);
        }
        (function (cellW, cellH) {

        c.save();
        c.globalAlpha = alpha;
        c.fillStyle = V.card;
        T.roundRect(c, bx, by, cellW, cellH, 4);
        c.fill();
        c.strokeStyle = (isFocus && isTarget) ? AMBER : (isFocus ? V.line : V.acc2);
        c.lineWidth = (isFocus && isTarget) ? 1.6 : 1;
        c.stroke();

        T.tx(c, T.fitM(c, COCKPIT_MODULES[m].code, cellW - 8, Math.max(5.8, f - 2.2), "700"),
          bx + 4, by + 6.5, Math.max(5.8, f - 2.2), (isFocus && isTarget) ? AMBER : V.ink, "left", "700");

        drawMiniModule(T, V, c, { x: bx, y: by + (isTarget ? f * u : 0), w: cellW, h: cellH - (isTarget ? f * 2.2 * u : 0) }, COCKPIT_MODULES[m].kind, t, !isFocus || isTarget, isFocus && isTarget);
        if (isTarget && u > 0.5) {
          var big = Math.max(9, f * 1.7);
          c.globalAlpha = (u - 0.5) * 2;
          T.tx(c, COCKPIT_MODULES[m].sub, bx + cellW - 8, by + cellH - big * 0.75, big, AMBER, "right", "700");
          T.specEdge(c, bx + 3, by + 1, cellW - 6, 0.18);
        }
        c.restore();

        if (isFocus && isTarget) {
          T.activeHalo(c, bx, by, cellW, cellH, 10);
          focusCenter = [gp.x + gp.w, by + cellH * 0.5];
        }
        })(cellW_, cellH_);
      }

      if (wide) {
        var rx = pad * 2 + gridW;
        var topH = Math.round(bodyH * 0.58);
        var rp = T.pane(c, { x: rx, y: topY, w: sideW, h: topH },
          "DECISION QUEUE", isFocus ? "1 URGENT" : "OVERLOAD");

        if (isFocus) {
          var midX = Math.round(pad + gridW + pad * 0.5) + 0.5;
          var dstY = Math.round(rp.y + 18) + 0.5;
          var route = [[Math.round(focusCenter[0]), Math.round(focusCenter[1]) + 0.5], [midX, Math.round(focusCenter[1]) + 0.5], [midX, dstY], [rx, dstY]];
          c.strokeStyle = AMBER; c.lineWidth = 1.3;
          T.orthPath(c, route, 4);
          T.hotPacket(c, route, (t % 8) / 8, AMBER, 2.5);
          T.kvPort(c, rx, dstY, true);
        }

        T.kvBlock(c, rp, [
          ["MODE", isFocus ? "TRIAGE ON" : "RAW COCKPIT", isFocus],
          ["FOCUS", isFocus ? focusMod.code.split(" ")[0] : "NONE (6/6)", isFocus],
          ["NOISE SUPP", isFocus ? "-83% DIM" : "0% (RAW)", isFocus],
          ["DECISION LAT", isFocus ? "1.1s" : "8.4s", isFocus]
        ], Math.max(6.5, f - 1), rx);

        var actY = topY + topH + 6, actH = bodyH - topH - 6;
        var ap = T.pane(c, { x: rx, y: actY, w: sideW, h: actH }, "NEXT ACTION", isFocus ? "LOCKED" : "BLURRED");
        if (isFocus) {
          c.fillStyle = AMBER;
          c.fillRect(rx + 1, actY + 3, 2.5, actH - 6);
          T.tx(c, T.fitM(c, focusMod.sub, ap.w - 8, Math.max(7, f), "700"), ap.x + 5, ap.y + ap.h * 0.34, Math.max(7, f), AMBER, "left", "700");
          T.tx(c, T.fitM(c, focusMod.action, ap.w - 8, Math.max(6, f - 1.5), "600"), ap.x + 5, ap.y + ap.h * 0.72, Math.max(6, f - 1.5), V.ink, "left", "600");
        } else {
          T.tx(c, T.fitM(c, "6 competing streams...", ap.w - 8, Math.max(6.5, f - 1), "400"), ap.x + 5, ap.y + ap.h * 0.5, Math.max(6.5, f - 1), RED, "left");
        }
      }

      return isFocus ? ("FOCUS -> " + focusMod.code + " (" + focusMod.sub + ")") : "RAW COCKPIT (6/6 competing)";
    }, o);
  }

  /* =======================================================================
   * #89 QNT 15 · Time-Window Gate Heatmap（時段閘門熱度格）
   * 借鏡 OmniQuant AI Threads（HjP0dMop3）「The best trading hour is often the one you skip」：
   * 6 市場 × 24 小時 淨邊際熱度格（價差捕獲 − 手續費/滑價）＋流動性閘（低於門檻＝SKIP 壓暗斜紋）
   * ＋best window 說明框（UP/DOWN/Σ/COST/NET）＋排名 Top5＋Always-on vs Gated 成交量條
   * 3 種流動性情境輪播，最佳時段依數值自動輪換（rotate attention only when liquidity supports）
   * ======================================================================= */
  var TW_MKTS = ["BTC 5M", "BTC 15M", "BTC 1H", "BTC 4H", "ETH", "ALTS"];
  var TW_MW = [1.0, 0.9, 0.76, 0.6, 0.82, 0.5];
  var TW_SCN = [
    { tag: "NY SESSION", peaks: [[9.6, 2.0, 1.05], [18.2, 1.3, 0.85]] },
    { tag: "ASIA OPEN", peaks: [[20.6, 1.7, 1.0], [3.2, 2.0, 0.62]] },
    { tag: "THIN WEEKEND", peaks: [[14.1, 2.4, 0.62], [18.2, 1.1, 0.48]] }
  ];
  var TW_LMIN = 0.42;
  function twGrid(si) {
    var S = TW_SCN[si], out = [];
    for (var m = 0; m < 6; m++) {
      var row = [];
      for (var hr = 0; hr < 24; hr++) {
        var liq = 0.12, k = si * 200 + m * 24 + hr;
        for (var p = 0; p < S.peaks.length; p++) {
          var d = Math.abs(hr + 0.5 - S.peaks[p][0]); d = Math.min(d, 24 - d);
          liq += S.peaks[p][2] * Math.exp(-(d * d) / (2 * S.peaks[p][1] * S.peaks[p][1]));
        }
        liq = liq * TW_MW[m] * (0.88 + 0.24 * hashLcg(k, 89));
        var spread = 0.6 + 2.3 * liq + gaussDet(k, 891) * 0.3;
        var cost = 1.15 + 0.9 * (1 - Math.min(1, liq));
        row.push({ liq: liq, spread: spread, cost: cost, edge: spread - cost });
      }
      out.push(row);
    }
    return out;
  }
  var TW_GRIDS = [twGrid(0), twGrid(1), twGrid(2)];
  function twHH(hr) { return (hr < 10 ? "0" : "") + hr + ":00"; }

  function timeWindowGate(cv, _data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#22d3ee")), V = T.V;
    var o = opt || {}, nFrames = 48;

    return driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h;
      T.dotGrid(c, 0, 0, w, h, w >= 540 ? 16 : 12, V.dot);
      var f = T.infoFont(w), pad = Math.max(8, Math.round(w * 0.024));
      var f2 = Math.max(5.6, f - 1.5);

      /* 情境：每 16 幀一種；末 20% 線性過渡到下一情境（首幀＝完整穩態） */
      var si = Math.floor(t / 16) % 3, ph = (t % 16) / 16;
      var bu = ph < 0.8 ? 0 : (ph - 0.8) / 0.2; bu = bu * bu * (3 - 2 * bu);
      var A = TW_GRIDS[si], B = TW_GRIDS[(si + 1) % 3];
      var G = [], open = 0, hrsOpen = 0, avoided = 0, best = null, list = [];
      for (var m = 0; m < 6; m++) {
        G.push([]);
        for (var hr = 0; hr < 24; hr++) {
          var a = A[m][hr], b = B[m][hr];
          var cell = { m: m, hr: hr, liq: a.liq + (b.liq - a.liq) * bu, spread: a.spread + (b.spread - a.spread) * bu, cost: a.cost + (b.cost - a.cost) * bu };
          cell.edge = cell.spread - cell.cost;
          cell.open = cell.liq >= TW_LMIN && cell.edge > 0;
          if (cell.open) { open++; list.push(cell); if (!best || cell.edge > best.edge) best = cell; }
          else if (cell.edge < 0) avoided += -cell.edge * cell.liq * 2700 / 100;
          G[m].push(cell);
        }
      }
      for (hr = 0; hr < 24; hr++) { for (m = 0; m < 6; m++) if (G[m][hr].open) { hrsOpen++; break; } }
      list.sort(function (p, q) { return q.edge - p.edge; });
      var regime = TW_SCN[bu < 0.5 ? si : (si + 1) % 3].tag;

      var topY = hdrBar(T, V, c, w, pad, "QNT 15 // TIME AS POSITION · WINDOW GATE",
        best ? ("BEST " + twHH(best.hr) + " ET · " + hrsOpen + "/24 HRS OPEN") : "ALL WINDOWS GATED", f);

      var bodyH = h - topY - pad, wide = w >= 440;
      var mainW = wide ? Math.round((w - pad * 3) * 0.66) : (w - pad * 2);
      var sideW = wide ? (w - pad * 3 - mainW) : 0;
      var stripH = Math.round(bodyH * 0.24), heatH = bodyH - stripH - 6;

      /* ---------- 熱度格 ---------- */
      var hp = T.pane(c, { x: pad, y: topY, w: mainW, h: heatH }, "NET EDGE ¢/PAIR · 6 MKT × 24H ET", regime);
      T.specEdge(c, pad + 3, topY + 1, mainW - 6, 0.12);
      var lblW = Math.round(f2 * 4.6), axH = Math.round(f2 * 1.6);
      var gx = hp.x + lblW, gy = hp.y + 2, gw = hp.w - lblW - 3, gh = hp.h - axH - 3;
      var cw = gw / 24, ch = gh / 6;
      var cur = (t * 1.5) % 24, curHr = Math.floor(cur);

      for (m = 0; m < 6; m++) {
        T.tx(c, T.fitM(c, TW_MKTS[m], lblW - 4, f2, "600"), hp.x + 2, gy + ch * (m + 0.5), f2,
          best && best.m === m ? AMBER : V.dim, "left", "600");
        for (hr = 0; hr < 24; hr++) {
          var ce = G[m][hr], x0 = gx + hr * cw, y0 = gy + m * ch;
          if (ce.open) {
            var k = T.clamp(ce.edge / 2.0, 0, 1);
            c.fillStyle = T.mix(V.deep, V.acc2, 0.25 + 0.75 * k);
            c.globalAlpha = hr === curHr ? 1 : 0.86;
            c.fillRect(x0 + 0.5, y0 + 0.5, cw - 1, ch - 1);
            c.globalAlpha = 1;
          } else {
            c.fillStyle = V.track; c.fillRect(x0 + 0.5, y0 + 0.5, cw - 1, ch - 1);
            c.save(); c.beginPath(); c.rect(x0 + 0.5, y0 + 0.5, cw - 1, ch - 1); c.clip();
            c.strokeStyle = ce.edge < 0 ? T.rgba(RED, 0.22) : V.line; c.lineWidth = 1;
            for (var hx = -ch; hx < cw; hx += 4) T.ln(c, x0 + hx, y0 + ch, x0 + hx + ch, y0);
            c.restore();
          }
        }
      }
      /* 時軸 */
      for (hr = 0; hr < 24; hr += (wide ? 3 : 6)) T.tx(c, twHH(hr), gx + hr * cw + 1, gy + gh + axH * 0.55, f2 - 0.4, V.mute, "left");
      /* 掃描游標（回放） */
      var cx = Math.round(gx + cur * cw) + 0.5;
      c.strokeStyle = T.rgba(WHITE, 0.55); c.lineWidth = 1; c.setLineDash([2, 2]);
      T.ln(c, cx, gy - 1, cx, gy + gh + 1); c.setLineDash([]);

      /* best window：琥珀框＋光暈＋說明框 */
      var bx = 0, by = 0;
      if (best) {
        bx = gx + best.hr * cw; by = gy + best.m * ch;
        c.strokeStyle = AMBER; c.lineWidth = 1.6; c.strokeRect(bx + 0.5, by + 0.5, cw - 1, ch - 1);
        T.activeHalo(c, bx + 0.5, by + 0.5, cw - 1, ch - 1, 8);

        var sum = 100 - best.spread, up = Math.round(sum * (0.12 + 0.2 * hashLcg(best.m * 24 + best.hr, 7)) * 10) / 10;
        var down = Math.round((sum - up) * 10) / 10, pairs = Math.round(best.liq * 2700);
        var rows = wide
          ? [["UP / DOWN", up.toFixed(1) + "¢ / " + down.toFixed(1) + "¢", false], ["Σ PAIR", (up + down).toFixed(1) + "¢", false],
             ["COST", "-" + best.cost.toFixed(2) + "¢", false], ["NET EDGE", "+" + best.edge.toFixed(2) + "¢", true], ["PAIRS/HR", String(pairs), false]]
          : [["Σ PAIR", (up + down).toFixed(1) + "¢", false], ["NET", "+" + best.edge.toFixed(2) + "¢", true]];
        var rowH = f2 + Math.max(5, Math.round(f2 * 0.8));
        var tw = Math.min(gw * (wide ? 0.46 : 0.6), wide ? 200 : 124), th = rowH * rows.length + f2 * 2.2 + 4;
        var tx0 = bx + cw + 10, ty0 = by - th * 0.35;
        if (tx0 + tw > gx + gw) tx0 = bx - 10 - tw;
        ty0 = T.clamp(ty0, hp.y + 1, gy + gh - th);
        c.save(); c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 10;
        c.fillStyle = T.rgba(V.bg, 0.94); T.roundRect(c, tx0, ty0, tw, th, 3); c.fill(); c.restore();
        c.strokeStyle = T.rgba(AMBER, 0.8); c.lineWidth = 1; T.roundRect(c, tx0 + 0.5, ty0 + 0.5, tw - 1, th - 1, 3); c.stroke();
        T.specEdge(c, tx0 + 3, ty0 + 1, tw - 6, 0.16);
        T.tx(c, T.fitM(c, "BEST · " + twHH(best.hr) + " ET · " + TW_MKTS[best.m], tw - 10, f2, "700"), tx0 + 5, ty0 + f2 * 0.95, f2, AMBER, "left", "700");
        var connY = Math.round(by + ch * 0.5) + 0.5, connX = tx0 > bx ? tx0 : tx0 + tw;
        c.strokeStyle = T.rgba(AMBER, 0.7); T.ln(c, tx0 > bx ? bx + cw : bx, connY, connX, connY);
        T.kvBlock(c, { x: tx0 + 1, y: ty0 + f2 * 1.9, w: tw - 2, h: th - f2 * 1.9 }, rows, f2, null);
        var gr = rows.length > 2 ? 3 : 1;
        c.fillStyle = GREEN; c.fillRect(tx0 + 1.5, ty0 + f2 * 1.9 + rowH * (gr + 0.6) - f2 * 0.5, 2, f2);
      }

      /* ---------- 成交量條：Always-on vs Gated ---------- */
      var sy = topY + heatH + 6;
      var sp = T.pane(c, { x: pad, y: sy, w: mainW, h: stripH }, "FILLS/HR · ALWAYS-ON (ghost) vs GATED", "SKIP = 0");
      var bh = sp.h - 3, base = sp.y + sp.h - 1, mx = 0, tot = [], act = [];
      for (hr = 0; hr < 24; hr++) {
        var aT = 0, aA = 0;
        for (m = 0; m < 6; m++) { var cc = G[m][hr], fl = cc.liq * 60; aT += fl; if (cc.open) aA += fl; }
        tot.push(aT); act.push(aA); if (aT > mx) mx = aT;
      }
      for (hr = 0; hr < 24; hr++) {
        var bx0 = gx + hr * cw + 1.5, bw = cw - 3, hT = bh * tot[hr] / mx, hA = bh * act[hr] / mx;
        c.strokeStyle = V.line2; c.lineWidth = 1; c.strokeRect(Math.round(bx0) + 0.5, Math.round(base - hT) + 0.5, Math.max(1, Math.round(bw) - 1), Math.round(hT));
        if (hA > 0) {
          var lg = c.createLinearGradient(0, base - hA, 0, base);
          lg.addColorStop(0, best && hr === best.hr ? AMBER : V.acc2); lg.addColorStop(1, T.rgba(V.acc, 0.25));
          c.fillStyle = lg; c.fillRect(bx0, base - hA, bw, hA);
        }
      }
      c.strokeStyle = T.rgba(WHITE, 0.55); c.setLineDash([2, 2]); T.ln(c, cx, sp.y, cx, base); c.setLineDash([]);

      /* ---------- 右側：排名＋閘門帳 ---------- */
      if (wide) {
        var rx = pad * 2 + mainW, topH = Math.round(bodyH * 0.56);
        var rp = T.pane(c, { x: rx, y: topY, w: sideW, h: topH }, "WINDOW RANK · TOP 8", open + "/144 OPEN");
        var rk = [];
        for (var i = 0; i < Math.min(8, list.length); i++) {
          var L = list[i];
          rk.push([(i + 1) + " " + TW_MKTS[L.m] + " " + twHH(L.hr), "+" + L.edge.toFixed(2) + "¢", i === 0]);
        }
        if (!rk.length) rk.push(["NO OPEN WINDOW", "FLAT", false]);
        T.kvBlock(c, rp, rk, Math.max(6.5, f - 1), rx);
        if (best) {
          var rowH2 = Math.max(6.5, f - 1) + Math.max(5, Math.round(Math.max(6.5, f - 1) * 0.8));
          var dstY = Math.round(rp.y + rowH2 * 0.6) + 0.5, midX = Math.round(pad + mainW + pad * 0.5) + 0.5;
          var sx = Math.round(bx + cw * 0.5) + 0.5, syy = Math.round(by) + 0.5;
          var route = [[sx, syy], [sx, Math.round(hp.y - 4) + 0.5], [midX, Math.round(hp.y - 4) + 0.5], [midX, dstY], [rx, dstY]];
          c.strokeStyle = T.rgba(AMBER, 0.75); c.lineWidth = 1.2;
          T.orthPath(c, route, 4);
          T.hotPacket(c, route, (t % 8) / 8, AMBER, 2.4);
        }

        var gY = topY + topH + 6, gH = bodyH - topH - 6;
        var gp2 = T.pane(c, { x: rx, y: gY, w: sideW, h: gH }, "ACTIVITY GATE", "LIQ ≥ " + TW_LMIN.toFixed(2));
        T.kvBlock(c, gp2, [
          ["HRS ACTIVE", hrsOpen + " / 24", hrsOpen > 0],
          ["CELLS SKIPPED", String(144 - open), false],
          ["FEE AVOIDED", "$" + Math.round(avoided).toLocaleString("en-US"), true],
          ["REGIME", regime, false]
        ], Math.max(6.5, f - 1), rx);
        c.fillStyle = GREEN; c.fillRect(rx + 1, gY + 3, 2, gH - 6);
      }

      return (best ? ("BEST " + TW_MKTS[best.m] + " " + twHH(best.hr) + " +" + best.edge.toFixed(2) + "¢") : "ALL GATED") + " · " + regime;
    }, o);
  }

  A23.alphaHalfLife = alphaHalfLife;
  A23.monteCarloFan = monteCarloFan;
  A23.attentionTriage = attentionTriage;
  A23.timeWindowGate = timeWindowGate;
  A23.OMNI_MODULES = COCKPIT_MODULES;
  g.A23Charts = A23;
})(typeof window !== "undefined" ? window : globalThis);
