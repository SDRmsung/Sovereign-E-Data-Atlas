/* A23 Charts — 庫存戰情組件 S2 (#37 invCccBar / #40 invBulletWall / #41 invWarehouseHeat)
 * 載入順序：在 a23_charts.js 之後，掛載新函式至 window.A23Charts。
 * 保證 seek(t) 100% 決定性重繪（零閉包累加狀態、零 Math.random、零 Date.now）。
 * note: "模擬資料"
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || {};
  var PAL = ["#10b981", "#38bdf8", "#f59e0b", "#f43f5e", "#a78bfa", "#14b8a6", "#eab308", "#fb7185", "#60a5fa", "#34d399", "#f97316", "#c084fc"];
  var BG = "#0b1220", FG = "#e2e8f0", DIM = "#94a3b8";
  var RAMP = ["#0b1220", "#1e3a8a", "#0ea5e9", "#10b981", "#facc15", "#f43f5e"];

  function col(i) { return PAL[i % PAL.length]; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function ease(u) { return u * u * (3 - 2 * u); }
  function hex2rgb(h) { return [1, 3, 5].map(function (k) { return parseInt(h.substr(k, 2), 16); }); }
  function mix(a, b, f) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return "rgb(" + A.map(function (x, i) { return Math.round(lerp(x, B[i], f)); }).join(",") + ")";
  }
  var ramp = A23.ramp || function (u) {
    u = Math.max(0, Math.min(1, u));
    var n = RAMP.length - 1, p = u * n, i = Math.min(n - 1, Math.floor(p));
    return mix(RAMP[i], RAMP[i + 1], p - i);
  };

  function fit(cv) {
    var d = g.devicePixelRatio || 1, r = cv.getBoundingClientRect();
    var w = +cv.dataset.w || Math.max(1, Math.round(r.width));
    var h = +cv.dataset.h || Math.max(1, Math.round(r.height));
    if (cv.__w !== w || cv.__h !== h || cv.__d !== d) {
      cv.width = w * d; cv.height = h * d; cv.__w = w; cv.__h = h; cv.__d = d;
    }
    var c = cv.getContext("2d");
    c.setTransform(d, 0, 0, d, 0, 0);
    c.shadowBlur = 0;
    c.shadowColor = "transparent";
    c.globalAlpha = 1;
    c.setLineDash([]);
    c.lineDashOffset = 0;
    c.lineWidth = 1;
    c.fillStyle = BG;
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
    var ctl = {
      n: n,
      play: function () { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); },
      pause: function () { playing = false; cancelAnimationFrame(raf); },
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

  function fsz(w, compact, sz) {
    return (w >= 560 || !compact) ? Math.max(11, sz) : sz;
  }

  function text(c, s, x, y, size, color, align, weight) {
    c.font = (weight ? weight + " " : "") + size + "px 'Microsoft JhengHei',system-ui,sans-serif";
    c.fillStyle = color || FG;
    c.textAlign = align || "left";
    c.textBaseline = "middle";
    c.fillText(s, x, y);
  }

  function fitText(c, str, maxW) {
    if (!str) return "";
    if (c.measureText(str).width <= maxW) return str;
    var ell = "…";
    if (c.measureText(ell).width > maxW) return "";
    var lo = 0, hi = str.length;
    while (lo < hi) {
      var mid = (lo + hi + 1) >> 1;
      if (c.measureText(str.slice(0, mid) + ell).width <= maxW) lo = mid;
      else hi = mid - 1;
    }
    return lo > 0 ? (str.slice(0, lo) + ell) : ell;
  }

  function fr(frames, t) {
    var n = frames.length;
    var k = Math.max(0, Math.min(n - 1, Math.floor(t)));
    var u = ease(Math.max(0, Math.min(1, t - k)));
    return { k: k, k2: Math.min(n - 1, k + 1), u: k < n - 1 ? u : 0 };
  }

  function resolveInvData(d) {
    var raw = typeof d === "function" ? d() : d;
    if (raw && (raw.ccc_series || raw.skus)) return raw;
    if (g.A23_DEMO_INV) return g.A23_DEMO_INV;
    return { note: "模擬資料", ccc_series: [], skus: [] };
  }

  function drawSimBadge(c, w, y, compact) {
    var txt = "模擬資料";
    var wide = w >= 560 || !compact;
    var fontSize = wide ? 11 : 9;
    var bw = wide ? 64 : 48, bh = wide ? 20 : 15;
    var bx = w - bw - 8, by = Math.max(3, (y || 14) - bh / 2);
    c.fillStyle = "rgba(245,158,11,0.2)";
    c.strokeStyle = "#f59e0b";
    c.lineWidth = 1;
    c.fillRect(bx, by, bw, bh);
    c.strokeRect(bx, by, bw, bh);
    text(c, txt, bx + bw / 2, by + bh / 2 + 0.5, fontSize, "#facc15", "center", "700");
  }

  function bindHover(cv, getTip) {
    if (!cv || !cv.addEventListener) return;
    if (cv.__invMove) cv.removeEventListener("mousemove", cv.__invMove);
    if (cv.__invLeave) cv.removeEventListener("mouseleave", cv.__invLeave);
    cv.__invMove = function (ev) {
      var r = cv.getBoundingClientRect();
      var scaleX = (cv.__w || r.width || 1) / (r.width || 1);
      var scaleY = (cv.__h || r.height || 1) / (r.height || 1);
      var x = (ev.clientX - r.left) * scaleX;
      var y = (ev.clientY - r.top) * scaleY;
      var tip = getTip(x, y);
      cv.title = tip || "";
    };
    cv.__invLeave = function () { cv.title = ""; };
    cv.addEventListener("mousemove", cv.__invMove);
    cv.addEventListener("mouseleave", cv.__invLeave);
  }

  /* =========================================================================
   * #37 invCccBar（§6.7 A23Tex 新式，2026-11-17 S15）
   * 01 EQUATION 公式列｜02 CYCLE 雙條（列標置條上方不裁、DPO 標置於 DPO 段上方、引導走線只走條間空隙）
   * 03 LEDGER kvBlock｜04 TREND 顯影預覽（當月唯一作用欄；數值帶底框，不被目標虛線穿）
   * ========================================================================= */
  function invCccBar(cv, d, opt) {
    var TX = g.A23Tex;
    if (!TX) return invCccBarLegacy(cv, d, opt);
    var K = TX.kit(TX.theme("#38bdf8")), V = K.V, tx = K.tx;
    var RED = "#f43f5e", GRN = "#10b981", AMB = "#f59e0b", AMB2 = "#fbbf24";
    var o = opt || {};
    var inv = resolveInvData(d);
    var series = (inv.ccc_series && inv.ccc_series.length) ? inv.ccc_series : [
      { month: "2026-01", DIO: 54, DSO: 42, DPO: 34, CCC: 62 },
      { month: "2026-02", DIO: 56, DSO: 43, DPO: 33, CCC: 66 },
      { month: "2026-03", DIO: 53, DSO: 41, DPO: 35, CCC: 59 },
      { month: "2026-04", DIO: 51, DSO: 40, DPO: 36, CCC: 55 }
    ];
    var n = series.length, i, maxOp = 0, cMin = 1e9, cMax = -1e9;
    for (i = 0; i < n; i++) {
      maxOp = Math.max(maxOp, (series[i].DIO || 0) + (series[i].DSO || 0));
      cMin = Math.min(cMin, series[i].CCC); cMax = Math.max(cMax, series[i].CCC);
    }
    var maxSpan = Math.ceil((maxOp + 4) / 20) * 20;
    function tgtOf(m) { return m.target_ccc != null ? m.target_ccc : 55; }
    function semCol(v, tg) { return v > tg + 5 ? RED : (v > tg ? AMB : GRN); }
    function okLbl(s) { return s && !(s.length <= 3 && s.charAt(s.length - 1) === "…"); }

    var hitRects = [];
    bindHover(cv, function (x, y) {
      for (var j = 0; j < hitRects.length; j++) {
        var r = hitRects[j];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.tip;
      }
      return "INV 01 · 現金循環方程式 CCC = DIO + DSO − DPO（模擬資料）";
    });

    return driver(n, function (t) {
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420 || h < 240;
      var f = K.infoFont(w), pad = compact ? 6 : 10, gap = compact ? 5 : 8, inner = w - pad * 2;
      var p = fr(series, t), A = series[p.k], B = series[p.k2];
      var dio = Math.round(lerp(A.DIO, B.DIO, p.u) * 10) / 10;
      var dso = Math.round(lerp(A.DSO, B.DSO, p.u) * 10) / 10;
      var dpo = Math.round(lerp(A.DPO, B.DPO, p.u) * 10) / 10;
      var ccc = Math.round((dio + dso - dpo) * 10) / 10, op = Math.round((dio + dso) * 10) / 10;
      var curK = p.u < 0.5 ? p.k : p.k2, cur = series[curK], tgt = tgtOf(cur), cc = semCol(ccc, tgt);
      var dm = curK > 0 ? cur.CCC - series[curK - 1].CCC : 0;
      var ph = t - Math.floor(t);
      hitRects = [];

      if (o.strip === true) {
        c.fillStyle = V.bg; c.fillRect(0, 0, w, h);
        K.dotGrid(c, 0, 0, w, h, 14, V.dot);
        var fs = K.clamp(Math.round(h * 0.12), 11, 16);
        var fTtl = K.clamp(fs + 1, 12, 16);
        var fSub = K.clamp(fs - 2, 11, 14);
        var fMon = K.clamp(fSub - 1, 11, 13);
        var sp = 10, sg = 10, py = 8, ph2 = Math.max(24, h - py * 2), cy = h / 2;

        /* 4. 右側模擬資料徽章 */
        c.font = "700 " + fSub + "px " + K.MONO;
        var sbW = Math.ceil(c.measureText("模擬資料").width) + 16;
        var sbH = Math.min(ph2, fSub + 12);
        var sbX = w - sp - sbW, sbY = Math.round(cy - sbH / 2);
        c.fillStyle = K.rgba(AMB, 0.16); K.roundRect(c, sbX, sbY, sbW, sbH, 3); c.fill();
        c.strokeStyle = AMB; c.lineWidth = 1; K.roundRect(c, sbX + 0.5, sbY + 0.5, sbW - 1, sbH - 1, 3); c.stroke();
        tx(c, "模擬資料", sbX + sbW / 2, cy, fSub, AMB2, "center", "700");
        var availR = sbX - sg;

        /* 1. 左側標題與月份 */
        var ttlW = Math.min(270, Math.max(190, Math.round((availR - sp) * 0.18)));
        var ttlBox = { x: sp, y: py, w: ttlW, h: ph2 };
        K.pane(c, ttlBox); K.specEdge(c, ttlBox.x + 3, ttlBox.y + 1, ttlBox.w - 6);
        var rowOff = Math.min(Math.round(ph2 * 0.22), Math.max(12, Math.round(fTtl * 0.85)));
        var sTtl = K.fitM(c, o.title || "INV 01 · CASH CONVERSION", ttlBox.w - 16, fTtl, "700");
        var dmStr = (dm > 0 ? "+" : "") + dm + "d";
        var sSub = K.fitM(c, cur.month + " · TGT " + tgt + "d · Δ" + dmStr, ttlBox.w - 16, fSub, "600");
        tx(c, sTtl, ttlBox.x + 10, Math.round(cy - rowOff), fTtl, V.ink, "left", "700");
        tx(c, sSub, ttlBox.x + 10, Math.round(cy + rowOff), fSub, V.dim, "left", "600");
        hitRects.push({ x: ttlBox.x, y: ttlBox.y, w: ttlBox.w, h: ttlBox.h, tip: cur.month + "｜CCC " + ccc.toFixed(1) + "d（目標 " + tgt + "d，ΔMoM " + dmStr + "）" });

        /* 2. 中左 DIO + DSO − DPO = CCC 等式 */
        var eqParts = [
          ["DIO", V.dim, "600"], [dio.toFixed(1) + "d", V.acc, "700"], ["+", V.mute, "600"],
          ["DSO", V.dim, "600"], [dso.toFixed(1) + "d", V.acc2, "700"], ["−", V.mute, "600"],
          ["DPO", V.dim, "600"], [dpo.toFixed(1) + "d", V.txt, "700"], ["=", V.mute, "600"],
          ["CCC", V.dim, "600"], [ccc.toFixed(1) + "d", cc, "700"]
        ];
        var eqX = ttlBox.x + ttlBox.w + sg;
        var remW = availR - eqX - sg;
        var eqMaxW = Math.max(320, Math.round(remW * 0.42));
        var fsEq = fs, tokGap = 6, eqTot = 0, ei;
        for (var tr = 0; tr < 6; tr++) {
          eqTot = 0;
          for (ei = 0; ei < eqParts.length; ei++) {
            c.font = eqParts[ei][2] + " " + fsEq + "px " + K.MONO;
            eqTot += Math.ceil(c.measureText(eqParts[ei][0]).width);
          }
          eqTot += tokGap * (eqParts.length - 1);
          if (eqTot <= eqMaxW - 20 || fsEq <= 11) break;
          fsEq--;
        }
        if (eqTot > eqMaxW - 20) {
          tokGap = 4;
          eqTot = 0;
          for (ei = 0; ei < eqParts.length; ei++) {
            c.font = eqParts[ei][2] + " " + fsEq + "px " + K.MONO;
            eqTot += Math.ceil(c.measureText(eqParts[ei][0]).width);
          }
          eqTot += tokGap * (eqParts.length - 1);
        }
        var eqW = Math.min(eqMaxW, Math.max(eqTot + 24, 340));
        var eqBox = { x: eqX, y: py, w: eqW, h: ph2 };
        K.pane(c, eqBox); K.specEdge(c, eqBox.x + 3, eqBox.y + 1, eqBox.w - 6);
        var curEx = Math.max(eqBox.x + 10, Math.round(eqBox.x + (eqBox.w - eqTot) / 2));
        var eqY = Math.round(cy - 6);
        for (ei = 0; ei < eqParts.length; ei++) {
          tx(c, eqParts[ei][0], curEx, eqY, fsEq, eqParts[ei][1], "left", eqParts[ei][2]);
          c.font = eqParts[ei][2] + " " + fsEq + "px " + K.MONO;
          curEx += Math.ceil(c.measureText(eqParts[ei][0]).width) + tokGap;
        }
        /* 等式下方比例細條（無文字，強化視覺比例） */
        var mbX = eqBox.x + 12, mbW = eqBox.w - 24, mbY = eqBox.y + eqBox.h - 14, mbH = 5;
        var mbDio = Math.max(2, (dio / maxSpan) * mbW);
        var mbDso = Math.max(2, (dso / maxSpan) * mbW);
        var mbCcc = Math.max(2, (ccc / maxSpan) * mbW);
        c.fillStyle = V.track; c.fillRect(mbX, mbY, mbW, mbH);
        c.fillStyle = V.acc; c.fillRect(mbX, mbY, mbDio, mbH);
        c.fillStyle = V.acc2; c.fillRect(mbX + mbDio, mbY, mbDso, mbH);
        c.fillStyle = cc; c.fillRect(mbX, mbY - 7, mbCcc, 3);
        hitRects.push({ x: eqBox.x, y: eqBox.y, w: eqBox.w, h: eqBox.h, tip: cur.month + "｜DIO " + dio.toFixed(1) + "d + DSO " + dso.toFixed(1) + "d − DPO " + dpo.toFixed(1) + "d = CCC " + ccc.toFixed(1) + "d" });

        /* 3. 中右各月 CCC 小數列（目前月加框） */
        var trX = eqBox.x + eqBox.w + sg;
        var trW = Math.max(120, availR - trX);
        var trBox = { x: trX, y: py, w: trW, h: ph2 };
        K.pane(c, trBox); K.specEdge(c, trBox.x + 3, trBox.y + 1, trBox.w - 6);
        var inTX = trBox.x + 6, inTW = trBox.w - 12, cellW = inTW / n;
        var yVal = Math.round(cy - Math.min(Math.round(ph2 * 0.22), Math.max(11, Math.round(fSub * 0.95))));
        var yMon = Math.round(cy + Math.min(Math.round(ph2 * 0.22), Math.max(11, Math.round(fSub * 0.95))));
        for (var smi = 0; smi < n; smi++) {
          var sm = series[smi], isAct = smi === curK;
          var cx0 = inTX + smi * cellW + 2, cw = Math.max(4, cellW - 4), cxm = inTX + (smi + 0.5) * cellW;
          if (isAct) {
            c.fillStyle = K.rgba(V.acc, 0.14); K.roundRect(c, cx0, trBox.y + 4, cw, trBox.h - 8, 4); c.fill();
            c.strokeStyle = V.acc2; c.lineWidth = 1.5; K.roundRect(c, cx0 + 0.5, trBox.y + 4.5, cw - 1, trBox.h - 9, 4); c.stroke();
          }
          var sVal = K.fitM(c, String(sm.CCC), Math.max(10, cw - 4), fSub, isAct ? "700" : "600");
          var sMo = K.fitM(c, sm.month.slice(5), Math.max(10, cw - 4), fMon, isAct ? "700" : "400");
          tx(c, sVal, cxm, yVal, fSub, isAct ? V.ink : semCol(sm.CCC, tgtOf(sm)), "center", isAct ? "700" : "600");
          tx(c, sMo, cxm, yMon, fMon, isAct ? V.acc3 : V.mute, "center", isAct ? "700" : "400");
          hitRects.push({ x: cx0, y: trBox.y, w: cw, h: trBox.h, tip: sm.month + "｜DIO " + sm.DIO + "d + DSO " + sm.DSO + "d − DPO " + sm.DPO + "d = CCC " + sm.CCC + "d" });
        }
        return cur.month;
      }

      c.fillStyle = V.bg; c.fillRect(0, 0, w, h);
      K.dotGrid(c, 0, 0, w, h, compact ? 10 : 14, V.dot);

      /* 標題列＋模擬資料徽章（MONO、語意琥珀） */
      c.font = "700 " + f + "px " + K.MONO;
      var bw = Math.round(c.measureText("模擬資料").width + 10), bh = f + 6, bx = w - pad - bw, by = 11 - bh / 2;
      c.fillStyle = K.rgba(AMB, 0.16); K.roundRect(c, bx, by, bw, bh, 3); c.fill();
      c.strokeStyle = AMB; c.lineWidth = 1; K.roundRect(c, bx + 0.5, by + 0.5, bw - 1, bh - 1, 3); c.stroke();
      tx(c, "模擬資料", bx + bw / 2, 11, f, AMB2, "center", "700");
      var ttl = (compact ? "INV 01 · CCC" : (o.title || "INV 01 · CASH CONVERSION CYCLE")) + " · " + cur.month;
      tx(c, K.fitM(c, ttl, bx - pad - 8, f + 1, "700"), pad, 11, f + 1, V.ink, "left", "700");

      /* 01 EQUATION（桌面） */
      var y0 = 21;
      if (!compact) {
        var eqH = f + 12, E = { x: pad, y: y0, w: inner, h: eqH };
        K.pane(c, E); K.specEdge(c, E.x + 3, E.y + 1, E.w - 6);
        var P = [["01 EQ  ", V.mute, "600"], ["DIO ", V.dim, "600"], [dio.toFixed(1) + "d", V.acc, "700"], ["  +  ", V.mute, "600"],
          ["DSO ", V.dim, "600"], [dso.toFixed(1) + "d", V.acc2, "700"], ["  −  ", V.mute, "600"],
          ["DPO ", V.dim, "600"], [dpo.toFixed(1) + "d", V.txt, "700"], ["  =  ", V.mute, "600"],
          ["CCC ", V.dim, "600"], [ccc.toFixed(1) + "d", cc, "700"]];
        var fs = f + 1, tot = 0;
        for (var tries = 0; tries < 3; tries++) {
          tot = 0;
          for (i = 0; i < P.length; i++) { c.font = P[i][2] + " " + fs + "px " + K.MONO; tot += c.measureText(P[i][0]).width; }
          if (tot <= inner - 16 || fs <= 7) break;
          fs--;
        }
        var ex = Math.max(E.x + 8, E.x + (E.w - tot) / 2), eyc = E.y + eqH / 2;
        for (i = 0; i < P.length; i++) {
          tx(c, P[i][0], ex, eyc, fs, P[i][1], "left", P[i][2]);
          c.font = P[i][2] + " " + fs + "px " + K.MONO; ex += c.measureText(P[i][0]).width;
        }
        y0 += eqH + gap;
      }

      /* 版面：桌面＝上列 02(64%)+03，下列 04；縮圖＝上列 02，下列 03(44%)+04 */
      var rest = h - y0 - pad - gap, H1 = Math.round(rest * (compact ? 0.5 : 0.54)), H2 = rest - H1, Bp, Lp, Tp;
      if (compact) {
        Bp = { x: pad, y: y0, w: inner, h: H1 };
        var lw = Math.round((inner - gap) * 0.44);
        Lp = { x: pad, y: y0 + H1 + gap, w: lw, h: H2 };
        Tp = { x: pad + lw + gap, y: y0 + H1 + gap, w: inner - lw - gap, h: H2 };
      } else {
        var bw2 = Math.round((inner - gap) * 0.64);
        Bp = { x: pad, y: y0, w: bw2, h: H1 };
        Lp = { x: pad + bw2 + gap, y: y0, w: inner - bw2 - gap, h: H1 };
        Tp = { x: pad, y: y0 + H1 + gap, w: inner, h: H2 };
      }

      /* 02 CYCLE：列標在條上方（不裁）；DPO 標在 DPO 段上方右齊；走線只在條間空隙 */
      var ib = K.pane(c, Bp, compact ? "02 CYCLE" : "02 CYCLE · DIO+DSO → −DPO", "0–" + maxSpan + "d");
      var x0 = ib.x + 6, barW = Math.max(40, ib.w - 6 - (compact ? 10 : 14));
      function sx(v) { return x0 + (v / maxSpan) * barW; }
      var lblH = f + 4, gapR = compact ? 6 : 10, axH = f + 6;
      var barH = Math.max(8, Math.min(compact ? 22 : 34, Math.floor((ib.h - lblH * 2 - gapR - axH - 4) / 2)));
      var blockH = lblH * 2 + gapR + barH * 2 + axH;
      var yb = ib.y + Math.max(0, Math.round((ib.h - blockH) / 2));
      var y1 = yb + lblH, y2 = y1 + barH + gapR + lblH, yAx = y2 + barH + axH * 0.62;
      var xDio = sx(dio), xOp = sx(op), xCcc = sx(ccc);
      /* 刻度（只在軸列，不穿文字） */
      c.font = "400 " + f + "px " + K.MONO;
      var tStep = 20; while ((sx(tStep) - x0) < c.measureText(String(maxSpan) + "d").width + 6) tStep += 20;
      c.strokeStyle = V.line; c.lineWidth = 1;
      for (var gv = 0; gv <= maxSpan; gv += tStep) {
        var gx = Math.round(sx(gv)) + 0.5;
        K.ln(c, gx, y2 + barH + 1, gx, y2 + barH + 3);
        tx(c, gv + (gv === maxSpan ? "d" : ""), gx, yAx, f, V.mute, "center");
      }
      /* 列 1：營業週期 */
      tx(c, K.fitM(c, compact ? "OP CYCLE" : "OPERATING CYCLE · 營業週期", Math.max(20, xOp - x0 - 4), f, "600"), x0, y1 - lblH / 2, f, V.dim, "left", "600");
      c.fillStyle = V.acc; c.fillRect(x0, y1, Math.max(2, xDio - x0), barH);
      c.fillStyle = V.acc2; c.fillRect(xDio, y1, Math.max(2, xOp - xDio), barH);
      K.specEdge(c, x0, y1, xOp - x0, 0.22);
      var sDio = K.fitM(c, "DIO " + dio.toFixed(1), xDio - x0 - 6, f, "700");
      if (okLbl(sDio)) tx(c, sDio, (x0 + xDio) / 2, y1 + barH / 2, f, V.bg, "center", "700");
      var sDso = K.fitM(c, "DSO " + dso.toFixed(1), xOp - xDio - 6, f, "700");
      if (okLbl(sDso)) tx(c, sDso, (xDio + xOp) / 2, y1 + barH / 2, f, V.bg, "center", "700");
      /* 列 2：淨現金循環＝CCC 段＋DPO 抵扣段（斜紋） */
      tx(c, K.fitM(c, compact ? "NET CCC" : "NET CCC · 抵扣餘段", Math.max(16, xCcc - x0 - 6), f, "600"), x0, y2 - lblH / 2, f, V.dim, "left", "600");
      var sDpo = K.fitM(c, "← DPO −" + dpo.toFixed(1) + "d", Math.max(16, xOp - xCcc - 8), f, "700");
      if (okLbl(sDpo)) tx(c, sDpo, xOp - 4, y2 - lblH / 2, f, V.txt, "right", "700");
      c.fillStyle = cc; c.globalAlpha = 0.9; c.fillRect(x0, y2, Math.max(2, xCcc - x0), barH); c.globalAlpha = 1;
      K.specEdge(c, x0, y2, xCcc - x0, 0.22);
      c.save(); c.beginPath(); c.rect(xCcc, y2, Math.max(1, xOp - xCcc), barH); c.clip();
      c.fillStyle = K.rgba(V.acc, 0.08); c.fillRect(xCcc, y2, xOp - xCcc, barH);
      c.strokeStyle = V.lead; c.lineWidth = 1;
      for (var hx = xCcc - barH; hx < xOp; hx += 5) K.ln(c, hx, y2 + barH, hx + barH, y2);
      c.restore();
      c.strokeStyle = V.line2; c.strokeRect(xCcc + 0.5, y2 + 0.5, Math.max(1, xOp - xCcc - 1), barH - 1);
      var sCcc = K.fitM(c, "CCC " + ccc.toFixed(1) + "d", xCcc - x0 - 6, f, "700");
      if (okLbl(sCcc)) tx(c, sCcc, (x0 + xCcc) / 2, y2 + barH / 2, f, V.bg, "center", "700");
      /* 目標刻記（條下小三角，不畫穿越線） */
      var xT = sx(tgt); c.fillStyle = V.acc3;
      c.beginPath(); c.moveTo(xT, y2 + barH + 1); c.lineTo(xT - 3, y2 + barH + 5); c.lineTo(xT + 3, y2 + barH + 5); c.closePath(); c.fill();
      /* 抵扣走線：營業週期終點 → 條間空隙 → CCC 終點（曼哈頓＋熱封包＋兩端埠點） */
      var yM = y1 + barH + Math.round(gapR / 2);
      var route = [[xOp, y1 + barH], [xOp, yM], [xCcc, yM], [xCcc, y2]];
      c.strokeStyle = V.line2; c.lineWidth = 1; K.orthPath(c, route, 3);
      K.hotPacket(c, route, K.clamp(ph, 0, 1), V.acc3, compact ? 2 : 2.6);
      K.kvPort(c, xOp, y1 + barH, true); K.kvPort(c, xCcc, y2, true);
      hitRects.push({ x: x0, y: y1, w: xOp - x0, h: barH, tip: cur.month + "｜營業週期 DIO " + dio.toFixed(1) + "d + DSO " + dso.toFixed(1) + "d = " + op.toFixed(1) + "d" });
      hitRects.push({ x: x0, y: y2, w: xOp - x0, h: barH, tip: cur.month + "｜CCC = " + op.toFixed(1) + " − DPO " + dpo.toFixed(1) + " = " + ccc.toFixed(1) + "d（目標 " + tgt + "d）" });

      /* 03 LEDGER：鍵值列（CCC 列唯一點亮） */
      var il = K.pane(c, Lp, "03 LEDGER", cur.month.slice(5) + "/" + n);
      var dmS = (dm > 0 ? "+" : "") + dm + "d";
      var rows = compact
        ? [["CCC", ccc.toFixed(1) + "d", true], ["DIO", dio.toFixed(1) + "d"], ["DSO", dso.toFixed(1) + "d"], ["DPO", "−" + dpo.toFixed(1) + "d"], ["TGT", tgt + "d"], ["ΔMoM", dmS]]
        : [["DIO 庫存天數", dio.toFixed(1) + "d"], ["DSO 收款天數", dso.toFixed(1) + "d"], ["OP 營業週期", op.toFixed(1) + "d"],
           ["DPO 付款天數", "−" + dpo.toFixed(1) + "d"], ["CCC 現金循環", ccc.toFixed(1) + "d", true], ["TARGET 目標", tgt + "d"], ["Δ MoM", dmS]];
      K.kvBlock(c, { x: il.x, y: il.y + 2, w: il.w, h: il.h - 2 }, rows, f, Lp.x);

      /* 04 TREND：顯影預覽；當月唯一作用欄；數值帶底框 */
      var it = K.pane(c, Tp, compact ? "04 TREND" : "04 CCC TREND · " + n + "M", "TGT " + tgt + "d");
      var valH = f + 4, monH = f + 4;
      var PL = { x: it.x + 2, y: it.y + valH, w: it.w - 4, h: Math.max(10, it.h - valH - monH) };
      var lo = Math.max(0, Math.floor((cMin - 12) / 10) * 10), hi = cMax + 2;
      function vy(v) { return PL.y + PL.h - ((v - lo) / Math.max(1, hi - lo)) * PL.h; }
      var colW = PL.w / n;
      K.develop(c, PL, K.clamp((t + 1) / n, 0, 1), function (cx, col, lit) {
        for (var mi = 0; mi < n; mi++) {
          var m = series[mi], bx2 = PL.x + mi * colW + colW * 0.2, yv = vy(m.CCC);
          cx.fillStyle = col; cx.globalAlpha = lit ? 0.55 : 1;
          cx.fillRect(bx2, yv, colW * 0.6, PL.y + PL.h - yv); cx.globalAlpha = 1;
          if (lit && m.CCC > tgtOf(m)) { cx.fillStyle = semCol(m.CCC, tgtOf(m)); cx.fillRect(bx2, yv, colW * 0.6, 2); }
        }
      });
      var yt = Math.round(vy(tgt)) + 0.5;
      c.setLineDash([3, 3]); c.strokeStyle = V.acc3; c.globalAlpha = 0.6; K.ln(c, PL.x, yt, PL.x + PL.w, yt); c.globalAlpha = 1; c.setLineDash([]);
      c.font = "700 " + f + "px " + K.MONO;
      var allVals = colW >= c.measureText(String(cMax)).width + 6;
      for (var mj = 0; mj < n; mj++) {
        var mm = series[mj], cxm = PL.x + (mj + 0.5) * colW, isCur = mj === curK, yv2 = vy(mm.CCC);
        if (isCur) {
          var hb = { x: PL.x + mj * colW + colW * 0.12, y: yv2 - valH, w: colW * 0.76, h: PL.y + PL.h - yv2 + valH };
          if (compact) { c.strokeStyle = V.acc2; c.lineWidth = 1; K.roundRect(c, hb.x, hb.y, hb.w, hb.h, 2); c.stroke(); }
          else K.activeHalo(c, hb.x, hb.y, hb.w, hb.h, 10);
          c.fillStyle = V.acc3; c.fillRect(PL.x + mj * colW + colW * 0.2, yv2, colW * 0.6, 2);
        }
        if (allVals || isCur) {
          var vs = String(mm.CCC), vw = c.measureText(vs).width, vyy = yv2 - valH / 2;
          c.fillStyle = V.pane; c.fillRect(cxm - vw / 2 - 2, vyy - f / 2 - 1, vw + 4, f + 2);
          tx(c, vs, cxm, vyy, f, isCur ? V.ink : (mm.CCC > tgtOf(mm) + 5 ? RED : V.dim), "center", isCur ? "700" : "600");
        }
        if (colW >= f * 1.4 || mj % 2 === 0 || isCur) tx(c, mm.month.slice(5), cxm, PL.y + PL.h + monH / 2 + 1, f, isCur ? V.ink : V.mute, "center", isCur ? "700" : "400");
        hitRects.push({ x: PL.x + mj * colW, y: Tp.y, w: colW, h: Tp.h, tip: mm.month + "｜DIO " + mm.DIO + "d + DSO " + mm.DSO + "d − DPO " + mm.DPO + "d = CCC " + mm.CCC + "d" });
      }
      return cur.month;
    }, o);
  }

  /* =========================================================================
   * #37 invCccBarLegacy（無 A23Tex 回退）— 現金循環方程式條 (DIO + DSO - DPO = CCC)
   * ========================================================================= */
  function invCccBarLegacy(cv, d, opt) {
    var o = opt || {};
    var inv = resolveInvData(d);
    var series = (inv.ccc_series && inv.ccc_series.length) ? inv.ccc_series : [
      { month: "2026-01", DIO: 54, DSO: 42, DPO: 34, CCC: 62 },
      { month: "2026-02", DIO: 56, DSO: 43, DPO: 33, CCC: 66 },
      { month: "2026-03", DIO: 53, DSO: 41, DPO: 35, CCC: 59 },
      { month: "2026-04", DIO: 51, DSO: 40, DPO: 36, CCC: 55 }
    ];

    var maxSpan = 110;
    series.forEach(function (m) {
      maxSpan = Math.max(maxSpan, (m.DIO || 0) + (m.DSO || 0) + 8);
    });

    var hitRects = [];
    bindHover(cv, function (x, y) {
      for (var i = 0; i < hitRects.length; i++) {
        var r = hitRects[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.tip;
      }
      return "INV 01 · 現金循環方程式 CCC = DIO + DSO − DPO（模擬資料）";
    });

    return driver(series.length, function (t) {
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420 || h < 240;
      var F = function (sz) { return fsz(w, compact, sz); };
      var p = fr(series, t), A = series[p.k], B = series[p.k2];

      var dioRaw = lerp(A.DIO, B.DIO, p.u);
      var dsoRaw = lerp(A.DSO, B.DSO, p.u);
      var dpoRaw = lerp(A.DPO, B.DPO, p.u);
      var dio = Math.round(dioRaw * 10) / 10;
      var dso = Math.round(dsoRaw * 10) / 10;
      var dpo = Math.round(dpoRaw * 10) / 10;
      var ccc = Math.round((dio + dso - dpo) * 10) / 10;
      var opCycle = Math.round((dio + dso) * 10) / 10;
      var curLabel = (p.u < 0.5 ? A : B).month;
      hitRects = [];

      // 頂部標題與模擬資料標籤
      var titleStr = (o.title || "INV 01 · 現金循環方程式") + " · " + curLabel;
      c.font = "700 " + F(13) + "px 'Microsoft JhengHei',system-ui,sans-serif";
      titleStr = fitText(c, titleStr, w - (w >= 560 || !compact ? 86 : 64));
      text(c, titleStr, 10, 14, F(13), FG, "left", "700");

      // 方程式公式橫幅：DIO + DSO − DPO = CCC
      var eqY = compact ? 33 : 40;
      var eqH = compact ? 22 : 26;
      c.fillStyle = "#111c30";
      c.strokeStyle = "#1e293b";
      c.lineWidth = 1;
      c.fillRect(10, eqY - eqH / 2, w - 20, eqH);
      c.strokeRect(10, eqY - eqH / 2, w - 20, eqH);

      var eqStr = "DIO " + dio.toFixed(1) + "d + DSO " + dso.toFixed(1) + "d − DPO " + dpo.toFixed(1) + "d = CCC " + ccc.toFixed(1) + "d";
      text(c, "DIO + DSO − DPO = CCC", 16, eqY, F(11), "#38bdf8", "left", "700");
      if (w >= 380) {
        text(c, eqStr, w - 16, eqY, F(11), "#facc15", "right", "700");
      }

      // 主橫條區
      var ML = compact ? 48 : 74, MR = compact ? 16 : 24;
      var barW = Math.max(60, w - ML - MR);
      function sx(val) { return ML + (val / maxSpan) * barW; }

      var topBarY = compact ? 54 : 70;
      var barH = compact ? 20 : Math.min(30, Math.max(20, Math.round(h * 0.095)));
      var gapY = compact ? 18 : 24;
      var botBarY = topBarY + barH + gapY;

      // 座標格線
      c.strokeStyle = "#1e293b";
      c.lineWidth = 1;
      for (var gv = 0; gv <= 100; gv += 20) {
        var gx = sx(gv);
        c.beginPath();
        c.moveTo(gx, topBarY - 6);
        c.lineTo(gx, botBarY + barH + 8);
        c.stroke();
        text(c, gv + "d", gx, botBarY + barH + (compact ? 16 : 19), F(11), DIM, "center");
      }

      // 第 1 條：DIO + DSO 向右接續
      var x0 = sx(0), xDio = sx(dio), xOp = sx(dio + dso);
      text(c, "正向週期", ML - 8, topBarY + barH / 2, F(11), DIM, "right");

      c.fillStyle = "#38bdf8";
      c.globalAlpha = 0.92;
      c.fillRect(x0, topBarY, Math.max(2, xDio - x0), barH);
      c.fillStyle = "#f59e0b";
      c.fillRect(xDio, topBarY, Math.max(2, xOp - xDio), barH);
      c.globalAlpha = 1;

      c.font = "700 " + F(11) + "px 'Microsoft JhengHei',system-ui,sans-serif";
      text(c, fitText(c, "DIO +" + dio.toFixed(1) + "d →", Math.max(20, xDio - x0 - 6)), (x0 + xDio) / 2, topBarY + barH / 2, F(11), "#0b1220", "center", "700");
      text(c, fitText(c, "DSO +" + dso.toFixed(1) + "d →", Math.max(20, xOp - xDio - 6)), (xDio + xOp) / 2, topBarY + barH / 2, F(11), "#0b1220", "center", "700");

      // 第 2 條：DPO 由 xOp 向左抵扣，餘段 = CCC
      var xCcc = sx(ccc);
      text(c, "抵扣餘段", ML - 8, botBarY + barH / 2, F(11), DIM, "right");

      var cccColor = ccc > 58 ? "#f43f5e" : (ccc > 52 ? "#10b981" : "#14b8a6");
      c.fillStyle = cccColor;
      c.globalAlpha = 0.92;
      c.fillRect(x0, botBarY, Math.max(2, xCcc - x0), barH);

      c.fillStyle = "rgba(167,139,250,0.32)";
      c.strokeStyle = "#a78bfa";
      c.lineWidth = 1.5;
      c.fillRect(xCcc, botBarY, Math.max(2, xOp - xCcc), barH);
      c.strokeRect(xCcc, botBarY, Math.max(2, xOp - xCcc), barH);
      c.globalAlpha = 1;

      c.font = "700 " + F(11) + "px 'Microsoft JhengHei',system-ui,sans-serif";
      text(c, fitText(c, "餘段 CCC = " + ccc.toFixed(1) + "d", Math.max(24, xCcc - x0 - 6)), (x0 + xCcc) / 2, botBarY + barH / 2, F(11), "#0b1220", "center", "700");
      text(c, fitText(c, "← DPO −" + dpo.toFixed(1) + "d", Math.max(24, xOp - xCcc - 6)), (xCcc + xOp) / 2, botBarY + barH / 2, F(11), "#e2e8f0", "center", "700");

      // 垂直對齊虛線
      c.strokeStyle = "#facc15";
      c.setLineDash([3, 3]);
      c.beginPath();
      c.moveTo(xOp, topBarY);
      c.lineTo(xOp, botBarY + barH);
      c.moveTo(xCcc, topBarY + barH);
      c.lineTo(xCcc, botBarY + barH);
      c.stroke();
      c.setLineDash([]);

      var midY = topBarY + barH + gapY / 2;
      text(c, "營業週期 (DIO+DSO) = " + opCycle.toFixed(1) + " 天", (x0 + xOp) / 2, midY, F(11), "#cbd5e1", "center");

      // 底部：12 個月 CCC 趨勢對照列
      var trendTop = botBarY + barH + (compact ? 28 : 36);
      var trendH = h - trendTop - (compact ? 20 : 26);
      if (trendH >= 36) {
        c.strokeStyle = "#1e293b";
        c.strokeRect(ML, trendTop, barW, trendH);
        var mCount = series.length;
        var colW = barW / mCount;
        for (var mi = 0; mi < mCount; mi++) {
          var mItem = series[mi];
          var mx = ML + mi * colW;
          var isCur = (mi === p.k);
          var ratio = Math.max(0.1, Math.min(1, (mItem.CCC - 30) / 50));
          var mh = ratio * (trendH - 18);
          c.fillStyle = isCur ? "#facc15" : (mItem.CCC > 58 ? "#f43f5e" : "#38bdf8");
          c.globalAlpha = isCur ? 0.95 : 0.52;
          c.fillRect(mx + colW * 0.18, trendTop + trendH - mh - 2, colW * 0.64, mh);
          c.globalAlpha = 1;
          text(c, mItem.CCC + "", mx + colW / 2, trendTop + trendH - mh - 9, F(11), isCur ? "#facc15" : DIM, "center", isCur ? "700" : "");
          text(c, mItem.month.slice(5), mx + colW / 2, trendTop + trendH + (compact ? 9 : 12), F(11), isCur ? FG : DIM, "center", isCur ? "700" : "");
          hitRects.push({
            x: mx, y: trendTop, w: colW, h: trendH + 20,
            tip: mItem.month + "｜DIO " + mItem.DIO + "d + DSO " + mItem.DSO + "d − DPO " + mItem.DPO + "d = CCC " + mItem.CCC + "d"
          });
        }
      }

      drawSimBadge(c, w, 14, compact);
      return curLabel;
    }, o);
  }

  /* =========================================================================
   * #40 invBulletWall — 子彈預警牆 (Tier-3 Fix 2026-12-22)
   * 文字一律中性色，僅右側狀態膠囊帶紅／黃；SKU 名欄加寬、完整名放 hover (title)；只列最急 8 筆。
   * ========================================================================= */
  function invBulletWall(cv, d, opt) {
    var o = opt || {};
    function cssVar(name, fb) {
      try {
        if (typeof g.getComputedStyle === "function" && g.document && g.document.documentElement) {
          var v = g.getComputedStyle(g.document.documentElement).getPropertyValue(name);
          if (v && v.trim()) return v.trim();
        }
      } catch (e) {}
      return fb;
    }
    var cssBg = cssVar("--bg", BG), cssCard = cssVar("--card", BG), cssLine = cssVar("--line", "#1e293b");
    var cssInk = cssVar("--ink", FG), cssDim = cssVar("--dim", DIM);
    var cssAcc = cssVar("--acc", PAL[1]), cssOk = cssVar("--ok", PAL[0]), cssWarn = cssVar("--warn", PAL[6]);
    var cssCrit = PAL[3];
    var TX = g.A23Tex, K = TX.kit(TX.theme(cssAcc)), V = K.V;
    var neutralSub = K.mix(cssDim, cssInk, 0.45);
    var inv = resolveInvData(d);
    var allSkus = (inv.skus && inv.skus.length) ? inv.skus : [];
    var pool = allSkus.slice(0, 20);
    var nFrames = 12;

    var hitRows = [];
    bindHover(cv, function (x, y) {
      for (var i = 0; i < hitRows.length; i++) {
        var r = hitRows[i];
        if (y >= r.y && y <= r.y + r.h) return r.tip;
      }
      return "INV 04 · 子彈補貨預警牆（可用量 = 現有 + 在途 − 已分配，最急 8 筆，模擬資料）｜條內實線 = 安全庫存 SS、虛線 = 再訂購點 ROP｜條尾虛線框 = 在途量｜只有右側膠囊用紅／黃標示狀態";
    });

    function stateAt(sku, idx, t) {
      var baseAvail = sku.available;
      var drain = sku.daily_usage * (t * 0.42) * (0.85 + ((idx * 7) % 5) * 0.08);
      var curAvail = Math.max(Math.round(sku.ss * 0.22), Math.round(baseAvail - drain));
      var daysLeft = curAvail / Math.max(0.5, sku.daily_usage);
      var status = curAvail < sku.ss ? 2 : (curAvail < sku.rop ? 1 : 0);
      var sortKey = (status === 2 ? -1000 : (status === 1 ? -200 : 0)) + daysLeft;
      return { sku: sku, avail: curAvail, daysLeft: daysLeft, status: status, sortKey: sortKey };
    }

    return driver(nFrames, function (t) {
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var dispW = (cv.clientWidth && cv.clientWidth > 0) ? cv.clientWidth : (cv.getBoundingClientRect ? cv.getBoundingClientRect().width : w);
      var dispScale = (dispW > 0 && w > 0) ? Math.min(1, dispW / w) : 1;
      var effScale = Math.max(0.45, dispScale);
      var cardMode = dispScale < 0.85 || w < 520;
      var compact = w < 420 || h < 260;
      var bodyF = Math.max(11, Math.ceil(11 / effScale), fsz(w, compact, 11));
      var kpiF = Math.max(14, Math.ceil(14 / effScale), bodyF + 2);
      var FONT_UI = "'Microsoft JhengHei',system-ui,sans-serif";
      var _audItems = [], _audHdr = [];
      function meas(str, sz, wt) {
        c.font = (wt ? wt + " " : "") + sz + "px " + FONT_UI;
        return c.measureText(String(str)).width;
      }
      function drawT(str, x, y, sz, col, align, wt, isHdr, isKpi) {
        text(c, str, x, y, sz, col, align, wt);
        var mw = meas(str, sz, wt);
        var bx = align === "right" ? x - mw : (align === "center" ? x - mw / 2 : x);
        var rec = { text: String(str), x: +bx.toFixed(1), y: +y.toFixed(1), w: +mw.toFixed(1), px: sz, effPx: +(sz * dispScale).toFixed(2), isKpi: !!isKpi, isHeader: !!isHdr };
        _audItems.push(rec);
        if (isHdr) _audHdr.push(rec);
      }
      function drawLocalSimBadge(rx, cy) {
        var bTxt = "模擬資料";
        var bw = Math.ceil(meas(bTxt, bodyF, "700")) + 12;
        var bh = bodyF + 6;
        var bx = rx - bw, by = Math.max(2, cy - bh / 2);
        c.fillStyle = K.rgba(cssWarn, 0.2);
        c.strokeStyle = cssWarn;
        c.lineWidth = 1;
        c.fillRect(bx, by, bw, bh);
        c.strokeRect(bx, by, bw, bh);
        drawT(bTxt, bx + bw / 2, by + bh / 2 + 0.5, bodyF, cssWarn, "center", "700", true, false);
        return bw;
      }

      var rowsToShow = Math.min(8, o.rows || 8);

      var k0 = Math.max(0, Math.min(nFrames - 1, Math.floor(t)));
      var k1 = Math.min(nFrames - 1, k0 + 1);
      var u = ease(Math.max(0, Math.min(1, t - k0)));

      var list0 = pool.map(function (sk, i) { return stateAt(sk, i, k0); }).sort(function (a, b) { return a.sortKey - b.sortKey; });
      var list1 = pool.map(function (sk, i) { return stateAt(sk, i, k1); }).sort(function (a, b) { return a.sortKey - b.sortKey; });
      var rank0 = {}, rank1 = {}, map0 = {}, map1 = {};
      list0.forEach(function (it, r) { rank0[it.sku.id] = r; map0[it.sku.id] = it; });
      list1.forEach(function (it, r) { rank1[it.sku.id] = r; map1[it.sku.id] = it; });

      var critN = list0.slice(0, rowsToShow).filter(function (it) { return it.status === 2; }).length;
      var warnN = list0.slice(0, rowsToShow).filter(function (it) { return it.status === 1; }).length;
      var dayLabel = "D+" + (t * 2.5).toFixed(1) + "d";

      var pad = cardMode ? 8 : 16;
      var availW = w - pad * 2;
      var simBW = Math.ceil(meas("模擬資料", bodyF, "700")) + 12;
      var statStr = "急缺 " + critN + " · 預警 " + warnN;
      var fullTitle = (o.title || "INV 04 · 補貨預警牆 TOP 8") + " (" + dayLabel + ")";
      var shortTitle = "補貨預警牆";
      var statW = meas(statStr, kpiF, "700");
      var fullTW = meas(fullTitle, kpiF, "700");
      var shortTW = meas(shortTitle, kpiF, "700");

      var hdrY1 = pad + Math.round(kpiF * 0.5);
      var simPlaced = false, dayInTitle = false;
      var subY = hdrY1 + Math.round((kpiF + bodyF) * 0.5) + 6;
      if (!cardMode && fullTW + 8 + statW + 8 + simBW <= availW) {
        dayInTitle = true;
        drawT(fullTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawLocalSimBadge(w - pad, hdrY1);
        drawT(statStr, w - pad - simBW - 8, hdrY1, kpiF, cssInk, "right", "700", true, true);
        simPlaced = true;
      } else if (shortTW + 8 + statW + 8 + simBW <= availW) {
        drawT(shortTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawLocalSimBadge(w - pad, hdrY1);
        drawT(statStr, w - pad - simBW - 8, hdrY1, kpiF, cssInk, "right", "700", true, true);
        simPlaced = true;
      } else if (shortTW + 8 + statW <= availW) {
        drawT(shortTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawT(statStr, w - pad, hdrY1, kpiF, cssInk, "right", "700", true, true);
      } else {
        drawT(shortTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        var hdrY2 = hdrY1 + kpiF + 4;
        drawT(statStr, w - pad, hdrY2, kpiF, cssInk, "right", "700", true, true);
        subY = hdrY2 + Math.round((kpiF + bodyF) * 0.5) + 6;
      }

      /* 副標題：不用省略號；放不下改短句，完整說明放 hover */
      var fullSub = "文字中性色 · 僅右側狀態膠囊標示紅/黃 · │ 門檻線=SS/ROP · ░ 尾端=在途量 · 游標懸停看完整品名";
      var shortSub = "只有右側膠囊帶紅黃";
      /* 標題放不下天數時，天數改放副標題開頭；再放不下就只留天數 */
      if (!dayInTitle) {
        fullSub = dayLabel + " · " + fullSub;
        var daySub = dayLabel + " · " + shortSub;
        var subRoom = availW - (simPlaced ? 0 : simBW + 8);
        shortSub = meas(daySub, bodyF, "") <= subRoom ? daySub : dayLabel;
      }
      var fullSubW = meas(fullSub, bodyF, "");
      var shortSubW = meas(shortSub, bodyF, "");
      if (simPlaced && fullSubW <= availW) {
        drawT(fullSub, pad, subY, bodyF, neutralSub, "left", "", true, false);
      } else if (!simPlaced && shortSubW + 8 + simBW <= availW) {
        drawT(shortSub, pad, subY, bodyF, neutralSub, "left", "", true, false);
        drawLocalSimBadge(w - pad, subY);
        simPlaced = true;
      } else if (shortSubW <= availW) {
        drawT(shortSub, pad, subY, bodyF, neutralSub, "left", "", true, false);
      }

      var MT = Math.ceil((subY + bodyF * 0.5 + 8) / 8) * 8;
      var MB = cardMode ? 8 : 16;
      var capLabels = cardMode ? ["● 急缺", "▲ 預警", "✓ 正常"] : ["● 緊急採購", "▲ 補貨預警", "✓ 庫存正常"];
      var maxCapW = 0;
      capLabels.forEach(function (lb) { maxCapW = Math.max(maxCapW, meas(lb, bodyF, "700")); });
      var MR = cardMode ? Math.max(88, Math.ceil((maxCapW + 20) / 8) * 8) : (w >= 560 ? 136 : 112);
      var maxSkuW = 0;
      pool.slice(0, rowsToShow).forEach(function (sk) { maxSkuW = Math.max(maxSkuW, meas(sk.id, bodyF, "600")); });
      var ML = cardMode ? Math.max(88, Math.ceil((maxSkuW + 16) / 8) * 8) : (w >= 560 ? 232 : 168);
      var barW = Math.max(56, w - ML - MR - pad);
      var rowH = (h - MT - MB) / rowsToShow;
      hitRows = [];

      var merged = pool.map(function (sk) {
        var a = map0[sk.id], b = map1[sk.id];
        var r0 = rank0[sk.id], r1 = rank1[sk.id];
        var pos = lerp(r0, r1, u);
        var av = lerp(a.avail, b.avail, u);
        var dl = lerp(a.daysLeft, b.daysLeft, u);
        return { sku: sk, pos: pos, avail: av, daysLeft: dl, delta: r1 - r0 };
      }).filter(function (it) { return it.pos < rowsToShow + 0.35; });

      merged.sort(function (a, b) {
        var pa = a.delta > 0 ? 0 : (a.delta === 0 ? 1 : 2);
        var pb = b.delta > 0 ? 0 : (b.delta === 0 ? 1 : 2);
        return pa - pb;
      });

      merged.forEach(function (it) {
        var sk = it.sku;
        var y = MT + it.pos * rowH;
        if (y + rowH > h - 2 || y < MT - rowH * 0.5) return;

        var xShift = it.delta < 0 ? Math.sin(Math.PI * u) * 8 : 0;
        c.save();
        c.translate(xShift, 0);
        if (it.delta > 0) c.globalAlpha = 1 - 0.38 * Math.sin(Math.PI * u);

        c.fillStyle = cssCard;
        c.fillRect(0, y, w, rowH);

        var bh = Math.max(18, rowH - (cardMode ? 6 : 8));
        var by = y + (rowH - bh) / 2;
        var maxV = sk.max;

        var isCrit = it.avail < sk.ss;
        var isWarn = !isCrit && (it.avail < sk.rop);
        var barCol = K.mix(V.deep, cssAcc, K.clamp(it.daysLeft / 36, 0.25, 0.92));

        // 1. 底槽（中性深底）
        c.fillStyle = V.track;
        c.strokeStyle = cssLine;
        c.lineWidth = 1;
        K.roundRect(c, ML, by, barW, bh, 4);
        c.fill();
        c.stroke();

        // 2. 可用量條（中性青階，不搶右側紅黃狀態膠囊）
        var onOrderQty = Math.max(0, sk.on_order || 0);
        var onOrderPart = Math.min(it.avail, onOrderQty);
        var solidPart = Math.max(0, it.avail - onOrderPart);
        var solidW = Math.max(0, Math.min(barW, (solidPart / maxV) * barW));
        var totalW = Math.max(2, Math.min(barW, (it.avail / maxV) * barW));
        var extW = Math.max(0, totalW - solidW);

        if (solidW > 0.5) {
          c.fillStyle = K.mix(V.pane, barCol, 0.62);
          K.roundRect(c, ML + 1, by + 1, Math.max(2, solidW - 1), Math.max(4, bh - 2), 3);
          c.fill();
          K.specEdge(c, ML + 2, by + 1, Math.max(0, solidW - 4), 0.14);
        }
        if (extW > 0.5) {
          var extX = ML + solidW;
          c.fillStyle = K.rgba(cssAcc, 0.22);
          c.fillRect(extX, by + 1, extW, Math.max(4, bh - 2));
          c.strokeStyle = neutralSub;
          c.lineWidth = 1;
          c.setLineDash([3, 2]);
          c.strokeRect(extX + 0.5, by + 1.5, Math.max(1, extW - 1), Math.max(2, bh - 3));
          c.setLineDash([]);
        }

        // 3. SS / ROP 中性門檻刻度線
        var xSS = ML + Math.min(barW, (sk.ss / maxV) * barW);
        c.strokeStyle = cssInk;
        c.lineWidth = 1.6;
        K.ln(c, xSS, by - 2, xSS, by + bh + 2);

        var xROP = ML + Math.min(barW, (sk.rop / maxV) * barW);
        c.strokeStyle = neutralSub;
        c.lineWidth = 1.4;
        c.setLineDash([3, 2]);
        K.ln(c, xROP, by - 2, xROP, by + bh + 2);
        c.setLineDash([]);

        // 4. 左欄：文字一律中性色，寬欄顯示料號＋短名（完整名放 hover title）
        var lblFont = bodyF;
        if (!cardMode && rowH >= 36) {
          var cyTop = by + bh * 0.30;
          var cyBot = by + bh * 0.74;
          drawT(sk.id, pad, cyTop, lblFont, cssInk, "left", "700", false, false);
          var badgeX = pad + Math.max(68, Math.ceil(meas(sk.id, lblFont, "700")) + 8);
          c.fillStyle = V.pane;
          c.strokeStyle = neutralSub;
          c.lineWidth = 1;
          K.roundRect(c, badgeX, cyTop - 7, 22, 14, 3);
          c.fill();
          c.stroke();
          drawT(sk.abc, badgeX + 11, cyTop + 0.5, lblFont, neutralSub, "center", "700", false, false);

          c.font = lblFont + "px " + FONT_UI;
          var partFitted = fitText(c, sk.short_name, ML - pad - 12);
          drawT(partFitted, pad, cyBot, lblFont, neutralSub, "left", "", false, false);
        } else {
          drawT(sk.id, ML - 8, by + bh / 2, lblFont, cssInk, "right", "600", false, false);
        }

        // 5. 條內數值（全中性色；關鍵斷料天數 >=14 CSS px；底襯遮蔽 SS/ROP 門檻線）
        var daysTxt = it.daysLeft.toFixed(1) + "d";
        var qtyTxt = Math.round(it.avail) + "/" + sk.rop + (onOrderQty > 0 && !cardMode && barW >= 240 ? (" · 途+" + onOrderQty) : "");
        var daysW = meas(daysTxt, kpiF, "700");
        var showQty = !cardMode && barW > daysW + 64;
        var fittedQty = "";
        var qtyW = 0;
        if (showQty) {
          c.font = lblFont + "px " + FONT_UI;
          fittedQty = fitText(c, qtyTxt, barW - daysW - 22);
          qtyW = c.measureText(fittedQty).width;
        }
        var txtEnd = showQty && fittedQty ? (ML + 16 + daysW + qtyW) : (ML + 8 + daysW);
        var bgX = ML + 5;
        var bgW = Math.max(0, Math.min(ML + barW - 1, txtEnd + 3) - bgX);
        var bgH = Math.min(bh - 2, kpiF + 4);
        if (bgW > 0 && bgH > 0) {
          c.save();
          c.globalAlpha *= 0.85;
          c.fillStyle = cssCard;
          K.roundRect(c, bgX, by + (bh - bgH) / 2, bgW, bgH, 3);
          c.fill();
          c.restore();
        }
        drawT(daysTxt, ML + 8, by + bh / 2, kpiF, cssInk, "left", "700", false, true);
        if (showQty && fittedQty) {
          drawT(fittedQty, ML + 16 + daysW, by + bh / 2, lblFont, neutralSub, "left", "", false, false);
        }

        // 6. 右側狀態膠囊（全卡唯一帶紅／黃之處）
        var hasTransfer = sk.other_wh_avail > 0;
        var capCol = isCrit ? cssCrit : (isWarn ? cssWarn : cssOk);
        var capGlyph = isCrit ? "● " : (isWarn ? "▲ " : "✓ ");
        var actText = isCrit
          ? (hasTransfer ? (capGlyph + "調撥+" + sk.other_wh_avail) : (capGlyph + "緊急採購"))
          : (isWarn ? (capGlyph + "補貨預警") : (capGlyph + "庫存正常"));
        if (cardMode) actText = isCrit ? "● 急缺" : (isWarn ? "▲ 預警" : "✓ 正常");

        var tagX = ML + barW + 8;
        var tagW = MR - 8;
        var capH = Math.min(bh, Math.max(24, bodyF + 6));
        var capY = by + (bh - capH) / 2;
        var capR = Math.round(capH / 2);
        c.fillStyle = K.rgba(capCol, isCrit ? 0.24 : (isWarn ? 0.22 : 0.14));
        c.strokeStyle = capCol;
        c.lineWidth = 1.4;
        K.roundRect(c, tagX, capY, tagW, capH, capR);
        c.fill();
        c.stroke();
        c.font = "700 " + bodyF + "px " + FONT_UI;
        var capDrawn = cardMode ? actText : fitText(c, actText, tagW - 12);
        drawT(capDrawn, tagX + tagW / 2, capY + capH / 2 + 0.5, bodyF, cssInk, "center", "700", false, false);

        K.kvPort(c, ML, by + bh / 2, isCrit);
        if (it.pos < 0.5 && it.delta === 0) K.activeHalo(c, ML, by, barW, bh, cardMode ? 5 : 8);
        hitRows.push({
          y: y, h: rowH,
          tip: sk.id + " · " + sk.name + " [" + sk.abc + "/" + sk.xyz + "/" + sk.fmr + "]｜現有:" + sk.on_hand + " + 在途:" + sk.on_order + " − 分配:" + sk.allocated + " = 可用:" + Math.round(it.avail) + " (ROP:" + sk.rop + ", SS:" + sk.ss + ")｜預計斷料:" + it.daysLeft.toFixed(1) + "天｜" + (hasTransfer ? ("他倉餘量+" + sk.other_wh_avail + " → 調撥優先") : "緊急採購") + "｜模擬資料"
        });
        c.restore();
      });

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
      cv.__a23TextAudit = { id: 40, scale: +dispScale.toFixed(4), clientW: +dispW.toFixed(1), logicW: w, minEffPx: isFinite(minEff) ? minEff : 0, minKpiEffPx: isFinite(minKpiEff) ? minKpiEff : 0, headerOverlaps: hdrOverlaps, headerItems: _audHdr, itemCount: _audItems.length };
      if (cv.dataset) cv.dataset.a23Audit = JSON.stringify(cv.__a23TextAudit);

      return dayLabel;
    }, o);
  }

  /* =========================================================================
   * #41 invWarehouseHeat — 儲位熱力＋揀貨動線 (Tier-3 Fix 2026-12-22)
   * 格子單一青色深淺；格內代碼移至 hover；動線改細線加箭頭取代點串；補圖例。
   * ========================================================================= */
  function invWarehouseHeat(cv, d, opt) {
    var o = opt || {};
    function cssVar(name, fb) {
      try {
        if (typeof g.getComputedStyle === "function" && g.document && g.document.documentElement) {
          var v = g.getComputedStyle(g.document.documentElement).getPropertyValue(name);
          if (v && v.trim()) return v.trim();
        }
      } catch (e) {}
      return fb;
    }
    var cssBg = cssVar("--bg", BG), cssCard = cssVar("--card", BG), cssLine = cssVar("--line", "#1e293b");
    var cssInk = cssVar("--ink", FG), cssDim = cssVar("--dim", DIM), cssAcc = cssVar("--acc", PAL[1]);
    var inv = resolveInvData(d);
    var skus = (inv.skus && inv.skus.length) ? inv.skus : [];
    var cells = [];
    for (var r = 1; r <= 6; r++) {
      for (var cl = 1; cl <= 8; cl++) {
        var whTarget = cl <= 4 ? "A" : "B";
        var subCol = cl <= 4 ? cl : (cl - 4);
        var match = null;
        for (var k = 0; k < skus.length; k++) {
          if (skus[k].warehouse === whTarget && skus[k].row === r && skus[k].col === subCol) {
            match = skus[k];
            break;
          }
        }
        var fmr = match ? match.fmr : "";
        var freq = match ? match.pick_freq : 0;
        var misplaced = match ? (fmr === "F" && r >= 5) : false;
        cells.push({
          row: r, col: cl, wh: whTarget, empty: !match,
          sku: match ? match.id : null,
          fullName: match ? match.name : "空儲位",
          fmr: fmr, freq: freq, misplaced: misplaced, golden: r <= 2
        });
      }
    }

    var hitCells = [];
    bindHover(cv, function (x, y) {
      for (var i = 0; i < hitCells.length; i++) {
        var r = hitCells[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.tip;
      }
      return "INV 05 · 儲位熱力＋揀貨動線（游標移至儲位格檢視料號與頻率，模擬資料）";
    });

    var TX = g.A23Tex, K = TX.kit(TX.theme(cssAcc)), V = K.V;
    var neutralSub = K.mix(cssDim, cssInk, 0.45);
    var fCount = cells.filter(function (x) { return x.fmr === "F"; }).length;

    function drawArrowHead(c, x, y, ang, size, col) {
      c.save();
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x - size * Math.cos(ang - 0.42), y - size * Math.sin(ang - 0.42));
      c.lineTo(x - size * Math.cos(ang + 0.42), y - size * Math.sin(ang + 0.42));
      c.closePath();
      c.strokeStyle = cssBg;
      c.lineWidth = 3;
      c.lineJoin = "round";
      c.stroke();
      c.fillStyle = col;
      c.fill();
      c.restore();
    }

    return driver(120, function (t) {
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var dispW = (cv.clientWidth && cv.clientWidth > 0) ? cv.clientWidth : (cv.getBoundingClientRect ? cv.getBoundingClientRect().width : w);
      var dispScale = (dispW > 0 && w > 0) ? Math.min(1, dispW / w) : 1;
      var effScale = Math.max(0.45, dispScale);
      var cardMode = dispScale < 0.85 || w < 520;
      var compact = w < 420 || h < 260;
      var bodyF = Math.max(11, Math.ceil(11 / effScale), K.infoFont(w), fsz(w, compact, 11));
      var kpiF = Math.max(14, Math.ceil(14 / effScale), bodyF + 2);
      var FONT_UI = "'Microsoft JhengHei',system-ui,sans-serif";
      var _audItems = [], _audHdr = [];
      function meas(str, sz, wt) {
        c.font = (wt ? wt + " " : "") + sz + "px " + FONT_UI;
        return c.measureText(String(str)).width;
      }
      function drawT(str, x, y, sz, col, align, wt, isHdr, isKpi) {
        text(c, str, x, y, sz, col, align, wt);
        var mw = meas(str, sz, wt);
        var bx = align === "right" ? x - mw : (align === "center" ? x - mw / 2 : x);
        var rec = { text: String(str), x: +bx.toFixed(1), y: +y.toFixed(1), w: +mw.toFixed(1), px: sz, effPx: +(sz * dispScale).toFixed(2), isKpi: !!isKpi, isHeader: !!isHdr };
        _audItems.push(rec);
        if (isHdr) _audHdr.push(rec);
      }
      function drawLocalSimBadge(rx, cy) {
        var bTxt = "模擬資料";
        var bw = Math.ceil(meas(bTxt, bodyF, "700")) + 12;
        var bh = bodyF + 6;
        var bx = rx - bw, by = Math.max(2, cy - bh / 2);
        var warnCol = cssVar("--warn", PAL[6]);
        c.fillStyle = K.rgba(warnCol, 0.2);
        c.strokeStyle = warnCol;
        c.lineWidth = 1;
        c.fillRect(bx, by, bw, bh);
        c.strokeRect(bx, by, bw, bh);
        drawT(bTxt, bx + bw / 2, by + bh / 2 + 0.5, bodyF, warnCol, "center", "700", true, false);
        return bw;
      }

      var pad = cardMode ? 8 : 16;
      var availW = w - pad * 2;
      var simBW = Math.ceil(meas("模擬資料", bodyF, "700")) + 12;
      var fullTitle = o.title || "INV 05 · 儲位 FMR 熱力＋揀貨動線";
      var shortTitle = "儲位熱力＋動線";
      var statStr = cardMode ? ("高頻F " + fCount + "格") : ("高頻 F " + fCount + " 格");
      var fullTW = meas(fullTitle, kpiF, "700");
      var shortTW = meas(shortTitle, kpiF, "700");
      var statW = meas(statStr, kpiF, "700");

      var hdrY1 = pad + Math.round(kpiF * 0.5);
      var legY = hdrY1 + Math.round((kpiF + bodyF) * 0.5) + 8;
      var simPlaced = false;
      if (!cardMode && fullTW + 8 + statW + 8 + simBW <= availW) {
        drawT(fullTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawLocalSimBadge(w - pad, hdrY1);
        drawT(statStr, w - pad - simBW - 8, hdrY1, kpiF, V.acc3, "right", "700", true, true);
        simPlaced = true;
      } else if (shortTW + 8 + statW + 8 + simBW <= availW) {
        drawT(shortTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawLocalSimBadge(w - pad, hdrY1);
        drawT(statStr, w - pad - simBW - 8, hdrY1, kpiF, V.acc3, "right", "700", true, true);
        simPlaced = true;
      } else if (shortTW + 8 + statW <= availW) {
        drawT(shortTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        drawT(statStr, w - pad, hdrY1, kpiF, V.acc3, "right", "700", true, true);
      } else {
        drawT(shortTitle, pad, hdrY1, kpiF, cssInk, "left", "700", true, false);
        var hdrY2 = hdrY1 + kpiF + 4;
        drawT(statStr, w - pad, hdrY2, kpiF, V.acc3, "right", "700", true, true);
        legY = hdrY2 + Math.round((kpiF + bodyF) * 0.5) + 8;
      }

      // 圖例列（8px 網格間距、單一青色色階＋動線箭頭圖示）
      var lx = pad;
      var legItems = cardMode
        ? [
            { label: "高頻F", col: V.acc2, border: V.acc3 },
            { label: "中頻M", col: K.mix(V.deep, cssAcc, 0.48), border: V.acc },
            { label: "低頻R", col: K.mix(cssCard, V.deep, 0.55), border: V.line2 },
            { label: "空", col: cssBg, border: cssLine }
          ]
        : [
            { label: "高頻 F", col: V.acc2, border: V.acc3 },
            { label: "中頻 M", col: K.mix(V.deep, cssAcc, 0.48), border: V.acc },
            { label: "低頻 R", col: K.mix(cssCard, V.deep, 0.55), border: V.line2 },
            { label: "空儲位", col: cssBg, border: cssLine }
          ];
      legItems.forEach(function (it) {
        var iw = 16 + meas(it.label, bodyF, "") + 8;
        if (lx + iw > w - pad) return;
        c.fillStyle = it.col;
        c.strokeStyle = it.border;
        c.lineWidth = 1;
        K.roundRect(c, lx, legY - 5, 12, 10, 2);
        c.fill();
        c.stroke();
        drawT(it.label, lx + 16, legY + 0.5, bodyF, neutralSub, "left", "", true, false);
        lx += iw;
      });
      if (!simPlaced && lx + 8 + simBW <= w - pad) {
        drawLocalSimBadge(w - pad, legY);
        simPlaced = true;
      }
      if (!cardMode && lx < w - 180) {
        var arrowW = 24 + meas("揀貨動線", bodyF, "") + 8;
        if (lx + arrowW <= w - pad) {
          c.strokeStyle = V.acc3;
          c.lineWidth = 1.6;
          K.ln(c, lx, legY, lx + 18, legY);
          drawArrowHead(c, lx + 20, legY, 0, 6, V.acc3);
          drawT("揀貨動線", lx + 24, legY + 0.5, bodyF, neutralSub, "left", "", true, false);
          lx += arrowW;
        }
        var goldTxt = "黃金區 R1–R2 (懸停看料號)";
        if (lx + 16 + meas(goldTxt, bodyF, "") <= w - pad) {
          c.strokeStyle = V.acc3;
          c.lineWidth = 1.2;
          c.setLineDash([4, 2]);
          c.strokeRect(lx, legY - 5, 12, 10);
          c.setLineDash([]);
          drawT(goldTxt, lx + 16, legY + 0.5, bodyF, neutralSub, "left", "", true, false);
        }
      }

      var rLblW = Math.ceil(meas("R6", bodyF, "700"));
      var ML = Math.max(cardMode ? 32 : 48, Math.ceil((rLblW + 12) / 8) * 8);
      var MR = cardMode ? 8 : 16;
      var MT = Math.ceil((legY + bodyF * 0.5 + 8) / 8) * 8;
      var dockH = Math.max(24, bodyF + 8);
      var MB = dockH + 16;
      var W = w - ML - MR, H = h - MT - MB;

      var aisleX = ML + W * 0.5;
      var aisleW = Math.max(24, Math.round(W * 0.095 / 8) * 8);
      var dockTxt = cardMode ? "▼ 出貨口" : "▼ 出貨口 SHIPPING DOCK";
      var dockTxtW = meas(dockTxt, bodyF, "700");
      var dockW = Math.min(W * 0.72, Math.max(cardMode ? 120 : 208, dockTxtW + 24));
      var dockX = aisleX - dockW / 2, dockY = h - dockH - 8;

      function cellRect(r, cl) {
        var invR = 6 - r;
        var rowBandH = (H - 16) / 6;
        var aisleGap = (invR >= 2 ? 8 : 0) + (invR >= 4 ? 8 : 0);
        var cy = MT + invR * rowBandH + aisleGap;
        var ch = Math.max(10, rowBandH - 8);
        var halfW = (W - aisleW) / 2;
        var cw = Math.max(10, (halfW / 4) - 8);
        var cx = cl <= 4
          ? (ML + (cl - 1) * (halfW / 4) + 4)
          : (aisleX + aisleW / 2 + (cl - 5) * (halfW / 4) + 4);
        return { x: cx, y: cy, w: cw, h: ch, cx: cx + cw / 2, cy: cy + ch / 2 };
      }

      // 1. 中央主走道底槽
      c.fillStyle = V.pane;
      c.fillRect(aisleX - aisleW / 2, MT, aisleW, dockY - MT);
      c.strokeStyle = cssLine;
      c.lineWidth = 1;
      c.strokeRect(aisleX - aisleW / 2 + 0.5, MT + 0.5, aisleW - 1, dockY - MT - 1);

      // 2. 繪製單一青色色相深淺熱力格（格內不塞文字，代碼全移 hover）
      hitCells = [];
      cells.forEach(function (cell) {
        var rc = cellRect(cell.row, cell.col);
        var subC = cell.col <= 4 ? cell.col : (cell.col - 4);
        if (cell.empty) {
          c.fillStyle = cssBg;
          K.roundRect(c, rc.x, rc.y, rc.w, rc.h, 3);
          c.fill();
          c.strokeStyle = cssLine;
          c.lineWidth = 1;
          c.stroke();
          hitCells.push({
            x: rc.x, y: rc.y, w: rc.w, h: rc.h,
            tip: cell.wh + "-R" + cell.row + "-C" + subC + "｜空儲位｜模擬資料"
          });
          return;
        }
        var grad = c.createLinearGradient(rc.x, rc.y, rc.x, rc.y + rc.h);
        if (cell.fmr === "F") {
          grad.addColorStop(0, V.acc3);
          grad.addColorStop(1, cssAcc);
        } else if (cell.fmr === "M") {
          grad.addColorStop(0, K.mix(V.deep, cssAcc, 0.58));
          grad.addColorStop(1, V.deep);
        } else {
          grad.addColorStop(0, K.mix(cssCard, V.deep, 0.62));
          grad.addColorStop(1, cssCard);
        }

        c.fillStyle = grad;
        K.roundRect(c, rc.x, rc.y, rc.w, rc.h, 3);
        c.fill();
        K.specEdge(c, rc.x + 2, rc.y + 1, Math.max(0, rc.w - 4), cell.fmr === "F" ? 0.24 : 0.08);
        c.strokeStyle = cell.fmr === "F" ? V.acc3 : (cell.fmr === "M" ? V.acc : V.line2);
        c.lineWidth = cell.misplaced ? 1.8 : 1;
        if (cell.misplaced) c.setLineDash([4, 2]);
        K.roundRect(c, rc.x + 0.5, rc.y + 0.5, rc.w - 1, rc.h - 1, 3);
        c.stroke();
        c.setLineDash([]);

        if (cell.misplaced) {
          K.kvPort(c, rc.x + rc.w - 6, rc.y + 6, true);
        }

        hitCells.push({
          x: rc.x, y: rc.y, w: rc.w, h: rc.h,
          tip: cell.wh + "-R" + cell.row + "-C" + subC + "｜" + (cell.sku || "") + " " + cell.fullName + "｜" + cell.fmr + "類 頻率:" + cell.freq + (cell.misplaced ? "｜⚠ 遠區錯放，建議移至黃金儲位 R1–R2" : (cell.golden ? "｜★ 黃金儲位" : "")) + "｜模擬資料"
        });
      });

      // 3. 黃金儲位區外框
      var gTopLeft = cellRect(2, 1), gBotRight = cellRect(1, 8);
      var gx = gTopLeft.x - 4, gy = gTopLeft.y - 4;
      var gw = (gBotRight.x + gBotRight.w) - gTopLeft.x + 8;
      var gh = (gBotRight.y + gBotRight.h) - gTopLeft.y + 8;
      c.strokeStyle = V.acc3;
      c.lineWidth = 1.4;
      c.setLineDash([5, 3]);
      c.strokeRect(gx, gy, gw, gh);
      c.setLineDash([]);
      var gLab = cardMode ? "★ 黃金區" : "★ 黃金儲位區 R1–R2";
      var gLw = meas(gLab, bodyF, "700") + 12, gLh = bodyF + 6;
      c.fillStyle = V.pane;
      K.roundRect(c, gx + 8, gy - gLh / 2, gLw, gLh, 3);
      c.fill();
      c.strokeStyle = V.acc3;
      c.lineWidth = 1;
      c.stroke();
      drawT(gLab, gx + 14, gy + 0.5, bodyF, V.acc3, "left", "700", false, false);

      // 左側列標示
      for (var rr = 1; rr <= 6; rr++) {
        var rRect = cellRect(rr, 1);
        drawT("R" + rr, ML - 6, rRect.cy, bodyF, rr <= 2 ? V.acc3 : neutralSub, "right", rr <= 2 ? "700" : "600", false, false);
      }

      // 4. 揀貨動線：單一細線＋方向箭頭（取代點串粒子）
      var r5L = cellRect(5, 2), r3R = cellRect(3, 7), r2L = cellRect(2, 3), r1R = cellRect(1, 6);
      var routePts = [
        [r5L.cx, r5L.cy],
        [aisleX - 4, r5L.cy],
        [aisleX - 4, r3R.cy],
        [r3R.cx, r3R.cy],
        [aisleX + 4, r3R.cy],
        [aisleX + 4, r2L.cy],
        [r2L.cx, r2L.cy],
        [aisleX, r2L.cy],
        [aisleX, r1R.cy],
        [r1R.cx, r1R.cy],
        [aisleX, r1R.cy],
        [aisleX, dockY - 4]
      ];
      c.save();
      c.lineJoin = "round";
      c.lineCap = "round";
      c.strokeStyle = cssBg;
      c.lineWidth = 5;
      K.orthPath(c, routePts, 6);
      c.strokeStyle = V.acc3;
      c.lineWidth = 1.6;
      K.orthPath(c, routePts, 6);
      c.restore();

      // 沿動線補清晰方向箭頭（起點、轉折、主走道終點）
      drawArrowHead(c, aisleX - 6, r5L.cy, 0, 7, V.acc3);
      drawArrowHead(c, aisleX + 4, (r3R.cy + r2L.cy) * 0.5, Math.PI / 2, 7, V.acc3);
      drawArrowHead(c, aisleX, dockY - 3, Math.PI / 2, 8, V.acc3);
      K.kvPort(c, routePts[0][0], routePts[0][1], true);
      K.hotPacket(c, routePts, (t % 120) / 120, V.acc3, compact ? 2.2 : 3.0);

      // 5. 底部出貨口（單一青色）
      var dockPulse = 0.5 + 0.5 * Math.sin(t * 0.35);
      c.fillStyle = K.mix(cssAcc, V.acc3, dockPulse * 0.45);
      K.roundRect(c, dockX, dockY, dockW, dockH, 4);
      c.fill();
      K.activeHalo(c, dockX, dockY, dockW, dockH, 6);
      drawT(dockTxt, aisleX, dockY + dockH / 2 + 0.5, bodyF, cssBg, "center", "700", false, false);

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
      cv.__a23TextAudit = { id: 41, scale: +dispScale.toFixed(4), clientW: +dispW.toFixed(1), logicW: w, minEffPx: isFinite(minEff) ? minEff : 0, minKpiEffPx: isFinite(minKpiEff) ? minKpiEff : 0, headerOverlaps: hdrOverlaps, headerItems: _audHdr, itemCount: _audItems.length };
      if (cv.dataset) cv.dataset.a23Audit = JSON.stringify(cv.__a23TextAudit);

      return "T+" + Math.round(t) + "f";
    }, { fps: o.fps || 18, onTick: o.onTick, loop: o.loop });
  }

  /* =========================================================================
   * #38 invPareto — 柏拉圖 ABC 累積曲線
   * 120 SKU 依年消耗金額降冪長條 + 累積百分比折線（終點=100%）；
   * 80%/95% 截斷線與 A/B/C 分色；動畫依序長出，越過截斷線時該線閃一下。
   * ========================================================================= */
  function invPareto(cv, d, opt) {
    var o = opt || {};
    var inv = resolveInvData(d);
    var skus = (inv.skus && inv.skus.length) ? inv.skus.slice() : [];
    var items = skus.map(function (sk) {
      var ann = sk.annual_usage_value || (sk.daily_usage * 365 * sk.unit_price) || 1;
      return { sku: sk, ann: ann };
    }).sort(function (a, b) { return b.ann - a.ann; });

    var totalAnn = items.reduce(function (acc, it) { return acc + it.ann; }, 0) || 1;
    var cum = 0, idx80 = items.length - 1, idx95 = items.length - 1, found80 = false, found95 = false;
    items.forEach(function (it, idx) {
      cum += it.ann;
      it.pct = (it.ann / totalAnn) * 100;
      it.cumPct = (cum / totalAnn) * 100;
      if (!found80 && it.cumPct >= 80) { idx80 = idx; found80 = true; }
      if (!found95 && it.cumPct >= 95) { idx95 = idx; found95 = true; }
      it.tier = (it.sku.abc === "A" || it.sku.abc === "B" || it.sku.abc === "C")
        ? it.sku.abc
        : (idx <= idx80 ? "A" : (idx <= idx95 ? "B" : "C"));
    });
    if (items.length) items[items.length - 1].cumPct = 100.0;

    var hitBars = [];
    bindHover(cv, function (x, y) {
      for (var i = 0; i < hitBars.length; i++) {
        var r = hitBars[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.tip;
      }
      return "INV 02 · 柏拉圖 ABC 累積曲線（120 SKU 年消耗金額降冪，模擬資料）";
    });

    /* §6.7（2026-11-16 S11）：A/B/C 改主題單色階（亮→暗）、累積線改亮墨＋熱封包尖端、截斷線埠點；建立後 seek 50% 當代表幀（縮圖不再空白） */
    var TX = g.A23Tex, K = TX.kit(TX.theme("#38bdf8")), V = K.V;
    var nFrames = 120;
    var N = Math.max(1, items.length);
    var t80 = (idx80 / N * 0.85 + 0.08) * (nFrames - 1);
    var t95 = (idx95 / N * 0.85 + 0.08) * (nFrames - 1);

    var ctl = driver(nFrames, function (t) {
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420 || h < 250;
      var F = function (sz) { return fsz(w, compact, sz); };
      var prog = t / (nFrames - 1);

      c.font = "700 " + F(13) + "px 'Microsoft JhengHei',system-ui,sans-serif";
      var headTitle = fitText(c, o.title || "INV 02 · 柏拉圖 ABC 價值集中度", w - (w >= 560 || !compact ? 86 : 64));
      text(c, headTitle, 10, 14, F(13), FG, "left", "700");

      var legY = compact ? 28 : 32;
      c.font = F(11) + "px 'Microsoft JhengHei',system-ui,sans-serif";
      text(c, fitText(c, "■ A類(前80%)  ■ B類(80–95%)  ■ C類(95–100%)  — 累積%", w - 20), 10, legY, F(11), DIM, "left");

      var ML = compact ? 44 : 58, MR = compact ? 38 : 48;
      var MT = compact ? 42 : 52, MB = compact ? 28 : 34;
      var W = Math.max(60, w - ML - MR), H = Math.max(50, h - MT - MB);
      var maxAnn = items.length ? items[0].ann : 1;

      // 水平格線與雙 Y 軸刻度
      c.strokeStyle = V.line;
      c.lineWidth = 1;
      for (var g = 0; g <= 5; g++) {
        var pctVal = g * 20;
        var gy = MT + H - (pctVal / 100) * H;
        c.beginPath();
        c.moveTo(ML, gy);
        c.lineTo(ML + W, gy);
        c.stroke();
        text(c, pctVal + "%", ML + W + 6, gy, F(11), DIM, "left");
        var leftVal = (maxAnn * (pctVal / 100)) / 10000;
        text(c, Math.round(leftVal) + "萬", ML - 6, gy, F(11), DIM, "right");
      }

      // 80% / 95% 截斷線（越過時閃爍）
      var flash80 = Math.exp(-Math.pow((t - t80) / 3.6, 2));
      var flash95 = Math.exp(-Math.pow((t - t95) / 3.6, 2));

      function drawCutoff(pctCut, color, flash, lbl) {
        var cy = MT + H - (pctCut / 100) * H;
        c.save();
        c.setLineDash([6, 4]);
        if (flash > 0.05) {
          c.strokeStyle = color;
          c.lineWidth = 6 * flash;
          c.globalAlpha = 0.28 * flash;
          c.beginPath();
          c.moveTo(ML, cy);
          c.lineTo(ML + W, cy);
          c.stroke();

          c.strokeStyle = "#ffffff";
          c.lineWidth = 2 + 1.5 * flash;
          c.globalAlpha = 0.5 + 0.5 * flash;
        } else {
          c.strokeStyle = color;
          c.lineWidth = 1.4;
          c.globalAlpha = 0.78;
        }
        c.beginPath();
        c.moveTo(ML, cy);
        c.lineTo(ML + W, cy);
        c.stroke();
        c.setLineDash([]);
        c.restore();
        text(c, lbl + (flash > 0.35 ? " ⚡" : ""), ML + 6, cy - (compact ? 7 : 9), F(11), flash > 0.35 ? "#ffffff" : color, "left", "700");
      }

      // 長條依序長出
      var stepW = W / N;
      var bw = Math.max(1.2, stepW - (stepW > 4 ? 1 : 0));
      var pts = [];
      var lastCum = 0, lastIdx = 0;
      hitBars = [];

      for (var i = 0; i < N; i++) {
        var it = items[i];
        var startP = (i / N) * 0.85;
        var gRaw = Math.max(0, Math.min(1, (prog - startP) / 0.15));
        var gVal = ease(gRaw);
        var bx = ML + i * stepW;
        var fullH = (it.ann / maxAnn) * H;
        var bh = fullH * gVal;
        var bCol = it.tier === "A" ? V.acc2 : (it.tier === "B" ? K.mix(V.deep, V.acc, 0.45) : K.mix(V.pane, V.deep, 0.8));

        if (bh > 0.3) {
          c.fillStyle = bCol;
          c.globalAlpha = 0.86;
          c.fillRect(bx, MT + H - bh, bw, bh);
          c.globalAlpha = 1;
        }

        if (gRaw > 0.02) {
          var px = bx + bw * 0.5;
          var py = MT + H - (it.cumPct / 100) * H;
          pts.push([px, py, it.cumPct]);
          lastCum = it.cumPct;
          lastIdx = i;
        }

        hitBars.push({
          x: bx, y: MT, w: Math.max(4, stepW), h: H,
          tip: "#" + (i + 1) + " " + it.sku.name + " [" + it.tier + "類]｜年消耗:" + Math.round(it.ann / 10000) + "萬 (" + it.pct.toFixed(1) + "%)｜累積:" + it.cumPct.toFixed(1) + "%"
        });
      }

      drawCutoff(80, V.acc3, flash80, "80% A/B界線 (#" + (idx80 + 1) + ")");
      drawCutoff(95, V.acc2, flash95, "95% B/C界線 (#" + (idx95 + 1) + ")");
      K.kvPort(c, ML, MT + H * 0.2, flash80 > 0.35 || prog * 120 > t80); K.kvPort(c, ML, MT + H * 0.05, flash95 > 0.35 || prog * 120 > t95);

      // 累積百分比折線
      if (pts.length > 1) {
        c.strokeStyle = V.ink;
        c.lineWidth = compact ? 1.6 : 2;
        c.beginPath();
        pts.forEach(function (pt, pi) {
          if (pi === 0) c.moveTo(pt[0], pt[1]);
          else c.lineTo(pt[0], pt[1]);
        });
        c.stroke();

        var tipPt = pts[pts.length - 1];
        K.hotPacket(c, pts.slice(-12).map(function (pq) { return [pq[0], pq[1]]; }), 1, V.acc3, compact ? 2.6 : 3.4);

        var cumTxt = "累積 " + (prog >= 0.999 ? "100.0" : lastCum.toFixed(1)) + "%";
        text(c, cumTxt, Math.min(ML + W - 46, tipPt[0] + 6), (tipPt[1] < MT + H * 0.3 ? tipPt[1] + 16 : Math.max(MT + 10, tipPt[1] - 12)), Math.max(F(11), K.infoFont(w)), V.acc3, "left", "700");
      }

      // X 軸標籤
      text(c, "SKU #1", ML, MT + H + 14, F(11), DIM, "left");
      text(c, "A:" + (idx80 + 1) + " / B:" + (idx95 - idx80) + " / C:" + (N - idx95 - 1) + " (共" + N + "料)", ML + W * 0.5, MT + H + 14, F(11), FG, "center");
      text(c, "#" + N, ML + W, MT + H + 14, F(11), DIM, "right");

      drawSimBadge(c, w, 14, compact);
      return (lastIdx + 1) + " / " + N;
    }, { fps: o.fps || 24, onTick: o.onTick, loop: o.loop });
    ctl.seek(Math.round((nFrames - 1) * 0.5));
    return ctl;
  }

  /* =========================================================================
   * #39 invAbcXyz — ABC×XYZ 九宮格策略矩陣
   * 3×3 格顯示 SKU 數與庫存金額佔比，底色對應金額；格內散點 X=CV、大小=庫存金額；
   * 動畫逐月推進，點跨格移動並留短軌跡；每格角落標建議策略。
   * ========================================================================= */
  function invAbcXyz(cv, d, opt) {
    var o = opt || {};
    var inv = resolveInvData(d);
    var skus = (inv.skus && inv.skus.length) ? inv.skus : [];
    var months = (inv.months && inv.months.length) ? inv.months : ["2026-01", "2026-02", "2026-03", "2026-04"];
    var nFrames = months.length;

    var STRATEGY = {
      AX: "JIT連續補貨", AY: "動態ROP滾動", AZ: "預測+安全時",
      BX: "定期定量補", BY: "雙箱週期檢", BZ: "緩衝+交期控",
      CX: "低頻自動補", CY: "合併採購降本", CZ: "MTO接單才買"
    };

    function xyzFromCv(cvVal) {
      return cvVal < 0.25 ? 0 : (cvVal < 0.55 ? 1 : 2);
    }
    function cvNormX(cvVal) {
      if (cvVal < 0.25) return Math.max(0.06, Math.min(0.94, cvVal / 0.25)) / 3;
      if (cvVal < 0.55) return (1 + Math.max(0.06, Math.min(0.94, (cvVal - 0.25) / 0.30))) / 3;
      return (2 + Math.max(0.06, Math.min(0.94, (cvVal - 0.55) / 0.55))) / 3;
    }
    function skuStateAt(sk, idx, tVal) {
      var k = Math.max(0, Math.min(nFrames - 1, Math.floor(tVal)));
      var k2 = Math.min(nFrames - 1, k + 1);
      var u = ease(Math.max(0, Math.min(1, tVal - k)));
      var cvs = sk.monthly_cv || [sk.cv || 0.3];
      var vals = sk.monthly_inv_value || [sk.inv_value || 10000];
      var c0 = cvs[k % cvs.length], c1 = cvs[k2 % cvs.length];
      var v0 = vals[k % vals.length], v1 = vals[k2 % vals.length];
      var cvNow = lerp(c0, c1, u);
      var valNow = lerp(v0, v1, u);
      var rowI = sk.abc === "A" ? 0 : (sk.abc === "B" ? 1 : 2);
      var colI = xyzFromCv(cvNow);
      var yNorm = (rowI + 0.24 + 0.52 * (((idx * 37 + 13) % 100) / 100)) / 3;
      var xNorm = cvNormX(cvNow);
      return { cv: cvNow, val: valNow, row: rowI, col: colI, xNorm: xNorm, yNorm: yNorm };
    }

    var hitDots = [];
    bindHover(cv, function (x, y) {
      for (var i = hitDots.length - 1; i >= 0; i--) {
        var r = hitDots[i];
        var dx = x - r.x, dy = y - r.y;
        if (dx * dx + dy * dy <= (r.r + 4) * (r.r + 4)) return r.tip;
      }
      return "INV 03 · ABC×XYZ 九宮格策略矩陣（X=需求變異 CV，大小=庫存金額，模擬資料）";
    });

    return driver(nFrames, function (t) {
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420 || h < 260;
      var F = function (sz) { return fsz(w, compact, sz); };
      var kCur = Math.max(0, Math.min(nFrames - 1, Math.floor(t + 0.5)));
      var mLabel = months[kCur] || "";

      c.font = "700 " + F(13) + "px 'Microsoft JhengHei',system-ui,sans-serif";
      text(c, fitText(c, (o.title || "INV 03 · ABC×XYZ 策略九宮格") + " · " + mLabel, w - (w >= 560 || !compact ? 86 : 64)), 10, 14, F(13), FG, "left", "700");

      var ML = compact ? 34 : 52, MR = compact ? 12 : 18;
      var MT = compact ? 42 : 54, MB = compact ? 22 : 28;
      var W = Math.max(90, w - ML - MR), H = Math.max(90, h - MT - MB);
      var cw = W / 3, ch = H / 3;

      var states = skus.map(function (sk, idx) { return skuStateAt(sk, idx, t); });
      var counts = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      var vals = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      var totVal = 0, maxCellVal = 1;

      states.forEach(function (st) {
        counts[st.row][st.col] += 1;
        vals[st.row][st.col] += st.val;
        totVal += st.val;
      });
      totVal = totVal || 1;
      for (var rr = 0; rr < 3; rr++) {
        for (var cc = 0; cc < 3; cc++) maxCellVal = Math.max(maxCellVal, vals[rr][cc]);
      }

      var abcRows = ["A類(高價)", "B類(中價)", "C類(低價)"];
      var xyzCols = ["X 穩定 (CV<0.25)", "Y 波動 (0.25–0.55)", "Z 劇烈 (CV≥0.55)"];
      var abcShort = ["A", "B", "C"], xyzShort = ["X", "Y", "Z"];

      for (var cIdx = 0; cIdx < 3; cIdx++) {
        text(c, compact ? xyzShort[cIdx] : xyzCols[cIdx], ML + cw * (cIdx + 0.5), MT - (compact ? 10 : 13), F(11), DIM, "center", "700");
      }
      for (var rIdx = 0; rIdx < 3; rIdx++) {
        text(c, compact ? abcShort[rIdx] : abcRows[rIdx].slice(0, 2), ML - 8, MT + ch * (rIdx + 0.5), F(11), DIM, "right", "700");
      }

      // 繪製 3×3 格子（底色深淺對應金額佔比）
      for (var r = 0; r < 3; r++) {
        for (var cl = 0; cl < 3; cl++) {
          var gx = ML + cl * cw, gy = MT + r * ch;
          var share = vals[r][cl] / totVal;
          var intensity = Math.max(0.08, Math.min(0.85, (vals[r][cl] / maxCellVal) * 0.78 + 0.08));
          c.fillStyle = mix("#0f172a", r === 0 ? "#0369a1" : (r === 1 ? "#b45309" : "#047857"), intensity);
          c.fillRect(gx + 1, gy + 1, cw - 2, ch - 2);
          c.strokeStyle = "#334155";
          c.lineWidth = 1;
          c.strokeRect(gx + 1, gy + 1, cw - 2, ch - 2);

          var code = abcShort[r] + xyzShort[cl];
          var hdrTxt = compact ? (code + " " + counts[r][cl]) : (code + " · " + counts[r][cl] + "顆 (" + (share * 100).toFixed(1) + "%)");
          text(c, hdrTxt, gx + 6, gy + (compact ? 9 : 12), F(11), "#f8fafc", "left", "700");
          text(c, STRATEGY[code], gx + cw - 6, gy + ch - (compact ? 9 : 11), F(11), "#cbd5e1", "right");
        }
      }

      // 繪製散點＋短軌跡（確定性由 t-0.25, t-0.5 計算）
      hitDots = [];
      skus.forEach(function (sk, idx) {
        var st = states[idx];
        var dCol = st.row === 0 ? "#38bdf8" : (st.row === 1 ? "#facc15" : "#34d399");
        var rad = Math.max(compact ? 2.2 : 3.0, Math.min(compact ? 6.5 : 9.5, Math.sqrt(st.val / 15000) * 1.4));

        for (var k = 3; k >= 1; k--) {
          var tPrev = Math.max(0, t - k * 0.22);
          var sp = skuStateAt(sk, idx, tPrev);
          c.fillStyle = dCol;
          c.globalAlpha = (4 - k) * 0.14;
          c.beginPath();
          c.arc(ML + sp.xNorm * W, MT + sp.yNorm * H, Math.max(1.5, rad * (1 - k * 0.16)), 0, 6.2832);
          c.fill();
        }
        c.globalAlpha = 0.88;
        var px = ML + st.xNorm * W, py = MT + st.yNorm * H;
        c.fillStyle = dCol;
        c.beginPath();
        c.arc(px, py, rad, 0, 6.2832);
        c.fill();
        c.globalAlpha = 1;
        c.strokeStyle = "#0b1220";
        c.lineWidth = 1;
        c.stroke();

        hitDots.push({
          x: px, y: py, r: rad,
          tip: sk.name + " [" + abcShort[st.row] + xyzShort[st.col] + "]｜CV=" + st.cv.toFixed(2) + "｜庫存金額:" + Math.round(st.val / 1000) + "K｜策略:" + STRATEGY[abcShort[st.row] + xyzShort[st.col]]
        });
      });

      text(c, "總SKU=" + skus.length + " (9格合計=" + counts.flat().reduce(function (a, b) { return a + b; }, 0) + ") · X軸=需求變異 CV", ML, h - 10, F(11), DIM, "left");
      drawSimBadge(c, w, 14, compact);
      return mLabel;
    }, { fps: o.fps || 1.2, onTick: o.onTick, loop: o.loop });
  }

  /* =========================================================================
   * #42 invTradeoff — What-If 服務水準取捨曲線
   * X=服務水準 (90%–99.9%)，雙軸畫「庫存持有成本」與「缺貨風險」及交會建議區；
   * 游標沿 X 來回掃並顯示「釋放資金／增加缺貨率」；opt.serviceLevel 可固定游標。
   * ========================================================================= */
  function invTradeoff(cv, d, opt) {
    var o = opt || {};
    var fixedSL = (typeof o.serviceLevel === "number") ? Math.max(90, Math.min(99.9, o.serviceLevel)) : null;
    var inv = resolveInvData(d);
    var skus = (inv.skus && inv.skus.length) ? inv.skus : [];
    var totalValWan = Math.max(400, skus.reduce(function (a, s) { return a + (s.inv_value || 0); }, 0) / 10000);

    // 服務水準 -> Z 分位數近似
    function zScore(slPct) {
      var p = Math.max(0.5, Math.min(0.9995, slPct / 100));
      var t = Math.sqrt(-2 * Math.log(1 - p));
      var c0 = 2.515517, c1 = 0.802853, c2 = 0.010328;
      var d1 = 1.432788, d2 = 0.189269, d3 = 0.001308;
      return t - (c0 + c1 * t + c2 * t * t) / (1 + d1 * t + d2 * t * t + d3 * t * t * t);
    }

    var BASE_SL = 95.0;
    var baseZ = zScore(BASE_SL);
    function holdCostAt(slPct) {
      // 持有成本（萬元）：隨 Z 線性成長＋高水位非線性倉儲溢價
      var z = zScore(slPct);
      return totalValWan * (0.14 + 0.085 * z + 0.018 * Math.max(0, z - 1.6) * Math.max(0, z - 1.6));
    }
    function stockoutRiskAt(slPct) {
      // 缺貨風險率 (%) 與換算缺貨衝擊
      return Math.max(0.1, 100 - slPct);
    }

    var ptsN = 100;
    var curve = [];
    var minHC = 1e9, maxHC = -1e9;
    for (var i = 0; i < ptsN; i++) {
      var sl = 90 + (9.9 * i) / (ptsN - 1);
      var hc = holdCostAt(sl);
      var sr = stockoutRiskAt(sl);
      minHC = Math.min(minHC, hc);
      maxHC = Math.max(maxHC, hc);
      curve.push({ sl: sl, hc: hc, sr: sr });
    }
    var baseHC = holdCostAt(BASE_SL);
    var baseSR = stockoutRiskAt(BASE_SL);
    var nFrames = 120;

    var ctlRef = null;
    var drawFn = function (t) {
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420 || h < 250;
      var F = function (sz) { return fsz(w, compact, sz); };

      var curSL = fixedSL !== null
        ? fixedSL
        : (90 + 9.9 * (0.5 - 0.5 * Math.cos((t / (nFrames - 1)) * Math.PI * 2)));

      c.font = "700 " + F(13) + "px 'Microsoft JhengHei',system-ui,sans-serif";
      text(c, fitText(c, o.title || "INV 06 · What-If 服務水準取捨曲線", w - (w >= 560 || !compact ? 86 : 64)), 10, 14, F(13), FG, "left", "700");

      var ML = compact ? 48 : 62, MR = compact ? 42 : 56;
      var MT = compact ? 42 : 52, MB = compact ? 28 : 34;
      var W = Math.max(70, w - ML - MR), H = Math.max(60, h - MT - MB);

      function sx(slVal) { return ML + ((slVal - 90) / 9.9) * W; }
      function syHC(hcVal) { return MT + H - ((hcVal - minHC * 0.92) / (maxHC * 1.06 - minHC * 0.92)) * H; }
      function sySR(srVal) { return MT + H - (srVal / 10.5) * H; }

      // 建議交會區帶 (95.5% - 97.5%)
      var zx0 = sx(95.5), zx1 = sx(97.5);
      c.fillStyle = "rgba(16,185,129,0.16)";
      c.fillRect(zx0, MT, zx1 - zx0, H);
      c.strokeStyle = "rgba(16,185,129,0.5)";
      c.setLineDash([3, 3]);
      c.strokeRect(zx0, MT, zx1 - zx0, H);
      c.setLineDash([]);
      text(c, "建議區", (zx0 + zx1) / 2, MT + 12, F(11), "#34d399", "center", "700");

      // 水平格線與雙軸刻度
      c.strokeStyle = "#1e293b";
      c.lineWidth = 1;
      for (var g = 0; g <= 4; g++) {
        var gy = MT + (H * g) / 4;
        c.beginPath();
        c.moveTo(ML, gy);
        c.lineTo(ML + W, gy);
        c.stroke();
        var hcTick = lerp(maxHC * 1.06, minHC * 0.92, g / 4);
        var srTick = lerp(10.5, 0, g / 4);
        text(c, Math.round(hcTick) + "萬", ML - 6, gy, F(11), "#38bdf8", "right");
        text(c, srTick.toFixed(1) + "%", ML + W + 6, gy, F(11), "#f43f5e", "left");
      }

      // X 軸刻度
      [90, 92.5, 95, 97.5, 99.9].forEach(function (xv) {
        text(c, xv + "%", sx(xv), MT + H + 14, F(11), xv === 95 ? "#facc15" : DIM, "center");
      });

      // 持有成本曲線 (天藍)
      c.strokeStyle = "#38bdf8";
      c.lineWidth = 2.6;
      c.beginPath();
      curve.forEach(function (pt, i) {
        var px = sx(pt.sl), py = syHC(pt.hc);
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      });
      c.stroke();

      // 缺貨風險曲線 (玫紅)
      c.strokeStyle = "#f43f5e";
      c.lineWidth = 2.6;
      c.beginPath();
      curve.forEach(function (pt, i) {
        var px = sx(pt.sl), py = sySR(pt.sr);
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      });
      c.stroke();

      // 圖例
      text(c, "— 庫存持有成本 (左軸)", ML, MT - 12, F(11), "#38bdf8", "left", "700");
      text(c, "— 缺貨風險率 (右軸)", ML + W, MT - 12, F(11), "#f43f5e", "right", "700");

      // 游標與即時試算卡片
      var curHC = holdCostAt(curSL), curSR = stockoutRiskAt(curSL);
      var releaseCash = baseHC - curHC; // >0 表示釋放資金，<0 表示需增資
      var deltaRisk = curSR - baseSR;   // >0 表示增加缺貨率
      var cx = sx(curSL), cyHC = syHC(curHC), cySR = sySR(curSR);

      c.strokeStyle = "#facc15";
      c.lineWidth = 1.6;
      c.setLineDash([4, 3]);
      c.beginPath();
      c.moveTo(cx, MT);
      c.lineTo(cx, MT + H);
      c.stroke();
      c.setLineDash([]);

      c.fillStyle = "#38bdf8"; c.beginPath(); c.arc(cx, cyHC, 5, 0, 6.2832); c.fill();
      c.fillStyle = "#f43f5e"; c.beginPath(); c.arc(cx, cySR, 5, 0, 6.2832); c.fill();

      var cardW = compact ? 148 : 196, cardH = compact ? 58 : 70;
      var cardX = cx + 10 + cardW > ML + W ? cx - cardW - 10 : cx + 10;
      var cardY = MT + 24;
      c.fillStyle = "rgba(11,18,32,0.92)";
      c.strokeStyle = "#facc15";
      c.lineWidth = 1.2;
      c.fillRect(cardX, cardY, cardW, cardH);
      c.strokeRect(cardX, cardY, cardW, cardH);

      var cashTxt = "釋放資金: " + (releaseCash >= 0 ? "+" : "") + Math.round(releaseCash) + "萬";
      var riskTxt = "增加缺貨率: " + (deltaRisk >= 0 ? "+" : "") + deltaRisk.toFixed(1) + "%";
      text(c, "SL = " + curSL.toFixed(1) + "% (基準95%)", cardX + 8, cardY + 13, F(11), "#facc15", "left", "700");
      text(c, cashTxt, cardX + 8, cardY + (compact ? 30 : 35), F(11), releaseCash >= 0 ? "#10b981" : "#f59e0b", "left", "700");
      text(c, riskTxt, cardX + 8, cardY + (compact ? 47 : 56), F(11), deltaRisk > 0 ? "#fb7185" : "#34d399", "left", "700");

      drawSimBadge(c, w, 14, compact);
      return "SL " + curSL.toFixed(1) + "%";
    };

    ctlRef = driver(nFrames, drawFn, { fps: o.fps || 20, onTick: o.onTick, loop: o.loop });
    ctlRef.setServiceLevel = function (slVal) {
      fixedSL = (typeof slVal === "number") ? Math.max(90, Math.min(99.9, slVal)) : null;
      ctlRef.redraw();
    };
    return ctlRef;
  }

  A23.invCccBar = invCccBar;
  A23.invPareto = invPareto;
  A23.invAbcXyz = invAbcXyz;
  A23.invBulletWall = invBulletWall;
  A23.invWarehouseHeat = invWarehouseHeat;
  A23.invTradeoff = invTradeoff;
  g.A23Charts = A23;
})(window);
