/* A23 Charts — MNL 玻璃魔方套組 (#71 glassMonolith)
 * 來源：vault 內 Monolith 筆記（Monolith 首屏逆向：3×3×3 導角立方、單層轉動、四材質、邊緣流光、底座光盤）
 * Canvas 2D 程序化渲染（零模型、零貼圖；原文 WebGL/PBR 以 2D 近似：Lambert＋Fresnel 邊光＋條紋折射偽影）。
 * 保證 seek(t) 100% 決定性重繪（零 Math.random、零 Date.now；亂數一律 K.hh）。
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || {};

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
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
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

  /* ── 3D 小工具（純函式） ── */
  function rot(p, ax, a) {
    var cs = Math.cos(a), sn = Math.sin(a), x = p[0], y = p[1], z = p[2];
    if (ax === 0) return [x, y * cs - z * sn, y * sn + z * cs];
    if (ax === 1) return [x * cs + z * sn, y, -x * sn + z * cs];
    return [x * cs - y * sn, x * sn + y * cs, z];
  }
  function smooth(e) { return e * e * (3 - 2 * e); }
  function roundQuad(c, P, rad) {
    var m0 = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2];
    c.beginPath(); c.moveTo(m0[0], m0[1]);
    for (var i = 1; i <= 4; i++) {
      var a = P[i % 4], b = P[(i + 1) % 4], pv = P[(i + 3) % 4];
      var ux = pv[0] - a[0], uy = pv[1] - a[1], vx = b[0] - a[0], vy = b[1] - a[1], l1 = Math.hypot(ux, uy), l2 = Math.hypot(vx, vy);
      var cs = (l1 && l2) ? (ux * vx + uy * vy) / (l1 * l2) : 1, th = Math.acos(Math.max(-1, Math.min(1, cs)));
      /* 銳角防爆：切點距離 r/tan(θ/2) 不得超過鄰邊 45% */
      var rr = Math.max(0, Math.min(rad, 0.45 * Math.min(l1, l2) * Math.tan(th / 2)));
      c.arcTo(a[0], a[1], b[0], b[1], rr);
    }
    c.closePath();
  }

  function glassMonolith(cv, _data, opt) {
    var TX = g.A23Tex; if (!TX) throw new Error("A23Tex missing");
    var K = TX.kit(TX.theme("#38bdf8")), V = K.V, AUR = "#c084fc";
    var o = opt || {}, nFrames = 60;
    var MATS = [
      { id: "OBSIDIAN", spec: "T.15 · IOR 1.60", ior: 1.60 },
      { id: "GLASS", spec: "T.98 · IOR 1.52", ior: 1.52 },
      { id: "AURORA", spec: "T.92 · IRID 1.0", ior: 1.30 },
      { id: "CHROME", spec: "M1.0 · R.03", ior: 0 }
    ];
    var AX = [1, 0, 2, 1], LAY = [1, 1, -1, -1], AXN = ["X", "Y", "Z"];
    var HS = 0.43, LIT = [-0.35, 0.65, 0.68];
    var ll = Math.hypot(LIT[0], LIT[1], LIT[2]); LIT = [LIT[0] / ll, LIT[1] / ll, LIT[2] / ll];
    var CUB = [];
    for (var cx0 = -1; cx0 <= 1; cx0++) for (var cy0 = -1; cy0 <= 1; cy0++) for (var cz0 = -1; cz0 <= 1; cz0++) CUB.push([cx0, cy0, cz0]);
    var DIRS = [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]];
    var LOOP = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1], [-1, -1, 1], [-1, -1, -1]];
    var NF = 26;

    return driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h, compact = w < 380;
      var f = K.infoFont(w), F = compact ? f + 2 : f, pad = compact ? 6 : 10, gap = compact ? 5 : 8, topH = compact ? 16 : 22;
      var u = K.clamp(t / (nFrames - 1), 0, 1), q = Math.min(3, Math.floor(u * 4)), qu = u * 4 - q, M = MATS[q];
      var tw = smooth(K.clamp((qu - 0.3) / 0.4, 0, 1)) * Math.PI / 2 * LAY[q], twDeg = Math.round(Math.abs(tw) * 180 / Math.PI);
      var twisting = qu > 0.3 && qu < 0.7;
      var yaw = u * Math.PI * 2 + 0.62, pitch = 0.44 + 0.07 * Math.sin(u * Math.PI * 2), roll = -0.2;

      K.dotGrid(c, 0, 0, w, h, compact ? 6 : 8, V.dot);
      K.tx(c, K.fitM(c, compact ? "MONOLITH · 3×3×3" : "MONOLITH · GLASS CUBE · 3×3×3 · ZERO ASSET", w * 0.62, F, "700"), pad, topH * 0.5, F, V.dim, "left", "700");
      K.tx(c, "MAT " + (q + 1) + "/4 · " + M.id, w - pad, topH * 0.5, F, V.acc2, "right", "700");

      function head(b, l, r) {
        K.pane(c, b); K.specEdge(c, b.x + 3, b.y + 1, b.w - 6);
        var hy = b.y + 4 + F * 0.5;
        K.tx(c, K.fitM(c, l, b.w * (r ? 0.58 : 0.9), F, "700"), b.x + 6, hy, F, V.dim, "left", "700");
        if (r) K.tx(c, K.fitM(c, r, b.w * 0.4, F, "700"), b.x + b.w - 6, hy, F, V.acc2, "right", "700");
        return b.y + F + 8;
      }

      /* ── 版面：桌面 [RENDER | MATERIAL／SHADER／PIPELINE]；小卡 RENDER 上＋[MAT|SHADER] 下 ── */
      var y0 = topH, availH = h - pad - y0, bR, bM, bS, bK = null;
      if (!compact) {
        var rW = Math.round((w - pad * 2 - gap) * 0.6), rx = pad + rW + gap, cW = w - pad - rx;
        var mH = Math.round(F + 12 + 4 * (F + 8)), sH = Math.round((availH - mH - gap * 2) * 0.5);
        bR = { x: pad, y: y0, w: rW, h: availH };
        bM = { x: rx, y: y0, w: cW, h: mH };
        bS = { x: rx, y: y0 + mH + gap, w: cW, h: sH };
        bK = { x: rx, y: bS.y + sH + gap, w: cW, h: availH - mH - sH - gap * 2 };
      } else {
        var rH = Math.round((availH - gap) * 0.6), hw = (w - pad * 2 - gap) / 2;
        bR = { x: pad, y: y0, w: w - pad * 2, h: rH };
        bM = { x: pad, y: y0 + rH + gap, w: hw, h: availH - rH - gap };
        bS = { x: pad + hw + gap, y: bM.y, w: hw, h: bM.h };
      }

      /* ── 01 RENDER：底座光盤＋神經垂絲＋魔方本體＋邊緣流光 ── */
      var rTop = head(bR, "01 RENDER · PROCEDURAL", "PMREM · ACES");
      var ri = { x: bR.x + 2, y: rTop, w: bR.w - 4, h: bR.y + bR.h - rTop - 2 };
      c.save(); c.beginPath(); c.rect(ri.x, ri.y, ri.w, ri.h); c.clip();
      var ccx = ri.x + ri.w * 0.5, ccy = ri.y + ri.h * 0.46, S = Math.min(ri.w, ri.h) * 0.165;
      var baseY = ccy + S * 2.25, prx = S * 1.9;
      function proj(p) { var k = 1 / (1 - p[2] * 0.06); return [ccx + p[0] * S * k, ccy - p[1] * S * k]; }
      function view(p) { return rot(rot(rot(p, 1, yaw), 0, pitch), 2, roll); }

      /* 背光暈 */
      var ag = c.createRadialGradient(ccx, ccy, 0, ccx, ccy, S * 3.2);
      ag.addColorStop(0, K.rgba(q === 2 ? AUR : V.acc, 0.16)); ag.addColorStop(1, K.rgba(V.acc, 0));
      c.fillStyle = ag; c.fillRect(ri.x, ri.y, ri.w, ri.h);
      /* 神經垂絲（底座下彎曲貝茲） */
      for (var fi = 0; fi < NF; fi++) {
        var sx = ccx + (K.hh(fi, 11) - 0.5) * 2 * prx * 0.92, ex = sx + (sx - ccx) * (0.4 + K.hh(fi, 12) * 0.9), ey = ri.y + ri.h + 2;
        var c1y = baseY + (ey - baseY) * (0.35 + K.hh(fi, 13) * 0.3);
        c.strokeStyle = K.rgba(V.acc2, 0.08 + 0.18 * K.hh(fi, 14)); c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(sx, baseY); c.bezierCurveTo(sx, c1y, ex, c1y, ex, ey); c.stroke();
        if (fi % 5 === 0) {
          var pf = (u * 5 + K.hh(fi, 15)) % 1, it = 1 - pf;
          var bx = it * it * it * sx + 3 * it * it * pf * sx + 3 * it * pf * pf * ex + pf * pf * pf * ex;
          var by = it * it * it * baseY + 3 * it * it * pf * c1y + 3 * it * pf * pf * c1y + pf * pf * pf * ey;
          c.fillStyle = V.acc3; c.beginPath(); c.arc(bx, by, 1.3, 0, Math.PI * 2); c.fill();
        }
      }
      /* 底座光盤與水平光束 */
      var bl = c.createLinearGradient(ri.x, 0, ri.x + ri.w, 0);
      bl.addColorStop(0, K.rgba(V.acc, 0)); bl.addColorStop(0.5, K.rgba(V.acc3, 0.85)); bl.addColorStop(1, K.rgba(V.acc, 0));
      c.strokeStyle = bl; c.lineWidth = 1; K.ln(c, ri.x, Math.round(baseY) + 0.5, ri.x + ri.w, Math.round(baseY) + 0.5);
      c.save(); c.translate(ccx, baseY); c.scale(1, 0.11);
      var pg = c.createRadialGradient(0, 0, 0, 0, 0, prx);
      pg.addColorStop(0, "rgba(255,255,255,0.95)"); pg.addColorStop(0.22, K.rgba(V.acc3, 0.7));
      pg.addColorStop(0.6, K.rgba(V.acc, 0.2)); pg.addColorStop(1, K.rgba(V.acc, 0));
      c.fillStyle = pg; c.beginPath(); c.arc(0, 0, prx, 0, Math.PI * 2); c.fill(); c.restore();

      /* 收集面：單層轉動 → 視角旋轉 → 背面剔除 → 畫家排序 */
      var faces = [];
      for (var ci = 0; ci < CUB.length; ci++) {
        var cb = CUB[ci], inL = cb[AX[q]] === LAY[q];
        for (var di = 0; di < 6; di++) {
          var a = DIRS[di][0], sg = DIRS[di][1], b1 = (a + 1) % 3, b2 = (a + 2) % 3;
          var nrm = [0, 0, 0]; nrm[a] = sg;
          if (inL) nrm = rot(nrm, AX[q], tw);
          nrm = view(nrm);
          if (nrm[2] <= 0.06) continue;
          var P = [], W = [], zs = 0, ss = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
          for (var k = 0; k < 4; k++) {
            var p = [cb[0], cb[1], cb[2]];
            p[a] += sg * HS; p[b1] += ss[k][0] * HS; p[b2] += ss[k][1] * HS;
            if (inL) p = rot(p, AX[q], tw);
            W.push(p); var vp = view(p); zs += vp[2]; P.push(proj(vp));
          }
          faces.push({ P: P, W: W, n: nrm, z: zs / 4, outer: cb[a] === sg, ci: ci });
        }
      }
      faces.sort(function (A, B) { return A.z - B.z; });

      function styleFace(fc, m) {
        var P = fc.P, n = fc.n, lam = Math.max(0, n[0] * LIT[0] + n[1] * LIT[1] + n[2] * LIT[2]), fres = Math.pow(1 - n[2], 2);
        var e = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), rad = Math.max(1, e * 0.2);
        var gr = c.createLinearGradient(P[0][0], P[0][1], P[2][0], P[2][1]);
        if (m === 0) { gr.addColorStop(0, K.mix(V.bg, V.acc, 0.06 + 0.2 * lam)); gr.addColorStop(1, V.bg); }
        else if (m === 1) { gr.addColorStop(0, "rgba(255,255,255," + (0.06 + 0.17 * lam).toFixed(3) + ")"); gr.addColorStop(1, K.rgba(V.acc3, 0.04)); }
        else if (m === 2) { gr.addColorStop(0, K.rgba(AUR, 0.1 + 0.2 * lam)); gr.addColorStop(1, K.rgba(V.acc, 0.05 + 0.12 * fres)); }
        else { gr.addColorStop(0, "rgba(255,255,255," + (0.3 + 0.62 * lam).toFixed(3) + ")"); gr.addColorStop(0.46, V.mute); gr.addColorStop(0.54, V.bg); gr.addColorStop(1, V.txt); }
        roundQuad(c, P, rad); c.fillStyle = gr; c.fill();
        if (m === 1 || m === 2) {
          c.strokeStyle = m === 1 ? "rgba(255,255,255,0.08)" : K.rgba(AUR, 0.12); c.lineWidth = 0.7;
          for (var bi = 1; bi <= 5; bi++) {
            var ft = bi / 6;
            K.ln(c, K.lerp(P[0][0], P[1][0], ft), K.lerp(P[0][1], P[1][1], ft), K.lerp(P[3][0], P[2][0], ft), K.lerp(P[3][1], P[2][1], ft));
          }
        }
        roundQuad(c, P, rad);
        c.strokeStyle = m === 3 ? "rgba(255,255,255,0.4)" : K.rgba(m === 2 ? AUR : V.acc2, 0.18 + 0.45 * fres + (m === 0 ? 0.1 : 0));
        c.lineWidth = 0.8; c.stroke();
      }
      for (var fj = 0; fj < faces.length; fj++) styleFace(faces[fj], q);

      /* 邊緣流光：外表面每條邊依世界座標行進波點亮（雙層描邊代替 shadowBlur，省效能） */
      var ph = u * 8;
      c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
      for (var fk = 0; fk < faces.length; fk++) {
        var fc = faces[fk]; if (!fc.outer) continue;
        for (var ek = 0; ek < 4; ek++) {
          var wa = fc.W[ek], wb = fc.W[(ek + 1) % 4];
          var wc = (wa[0] + wb[0]) * 0.5 * 0.9 + (wa[1] + wb[1]) * 0.5 * 1.1 + (wa[2] + wb[2]) * 0.5 * 0.7;
          var br = Math.pow(0.5 + 0.5 * Math.sin((ph - wc * 0.32) * Math.PI * 2), 6) * (q === 3 ? 0.6 : 1);
          if (br < 0.06) continue;
          var pa = fc.P[ek], pb = fc.P[(ek + 1) % 4];
          c.strokeStyle = K.rgba(V.acc, 0.22 * br); c.lineWidth = 3.2; K.ln(c, pa[0], pa[1], pb[0], pb[1]);
          c.strokeStyle = K.rgba(V.acc3, 0.85 * br); c.lineWidth = 0.9; K.ln(c, pa[0], pa[1], pb[0], pb[1]);
        }
      }
      c.restore();
      /* 熱封包：沿大立方斜六角環行（光軌） */
      var ring = LOOP.map(function (v) { return proj(view([v[0] * 1.45, v[1] * 1.45, v[2] * 1.45])); });
      K.hotPacket(c, ring, (u * 3) % 1, V.acc2, compact ? 2.2 : 2.6);
      K.hotPacket(c, ring, (u * 3 + 0.5) % 1, V.acc2, compact ? 2.2 : 2.6);

      /* 轉動層註解：中心方塊埠點 → 曼哈頓引線 → 右上標籤 */
      var cc = [0, 0, 0]; cc[AX[q]] = LAY[q] * 1.45;
      var cp = proj(view(rot(cc, AX[q], tw)));
      var lbl = "TWIST " + AXN[AX[q]] + (LAY[q] > 0 ? "+1" : "-1") + " · " + twDeg + "°";
      c.font = "700 " + F + "px " + K.MONO;
      var lw = c.measureText(lbl).width, ly = ri.y + F * 0.5 + 4, lx = ri.x + ri.w - 6, lx0 = lx - lw - 5;
      c.strokeStyle = twisting ? V.acc2 : V.line2; c.lineWidth = 1; c.setLineDash([2, 2]);
      K.orthPath(c, [[cp[0], cp[1]], [cp[0], ly], [lx0, ly]], 3); c.setLineDash([]);
      K.kvPort(c, cp[0], cp[1], twisting);
      K.tx(c, lbl, lx, ly, F, twisting ? V.ink : V.dim, "right", "700");
      /* 材質切換掃描線 */
      if (qu < 0.1) {
        var sy = Math.round(ri.y + ri.h * (qu / 0.1)) + 0.5;
        c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 1; K.ln(c, ri.x, sy, ri.x + ri.w, sy);
      }
      c.restore();
      var bf = compact ? 10 : F + 6;
      K.tx(c, M.id, bR.x + 8, bR.y + bR.h - bf * 0.5 - 6, bf, V.ink, "left", "700");

      /* ── 02 MATERIAL：四材質列＋色票＋唯一作用列光暈 ── */
      var mTop = head(bM, compact ? "02 MAT" : "02 MATERIAL STATE", (q + 1) + "/4");
      var rowH = compact ? Math.max(F + 4, (bM.y + bM.h - mTop - 4) / 4) : F + 8;
      for (var mi = 0; mi < 4; mi++) {
        var ry = Math.round(mTop + rowH * (mi + 0.5)), act = mi === q, sw = Math.round(F + 1);
        if (act) K.activeHalo(c, bM.x + 5, ry - rowH * 0.5 + 2, bM.w - 10, rowH - 4, 10);
        var sx0 = bM.x + 6, sy0 = ry - sw * 0.5, sg2 = c.createLinearGradient(sx0, sy0, sx0 + sw, sy0 + sw);
        if (mi === 0) { sg2.addColorStop(0, V.line2); sg2.addColorStop(1, V.bg); }
        else if (mi === 1) { sg2.addColorStop(0, "rgba(255,255,255,0.55)"); sg2.addColorStop(1, K.rgba(V.acc, 0.2)); }
        else if (mi === 2) { sg2.addColorStop(0, AUR); sg2.addColorStop(1, V.acc); }
        else { sg2.addColorStop(0, "rgba(255,255,255,0.95)"); sg2.addColorStop(0.5, V.mute); sg2.addColorStop(1, V.txt); }
        K.roundRect(c, sx0, sy0, sw, sw, 2); c.fillStyle = sg2; c.fill();
        c.strokeStyle = act ? V.acc2 : V.line2; c.lineWidth = 1; K.roundRect(c, sx0 + 0.5, sy0 + 0.5, sw - 1, sw - 1, 2); c.stroke();
        K.leader(c, MATS[mi].id, compact ? MATS[mi].spec.split(" · ")[0] : MATS[mi].spec, sx0 + sw + 5, bM.x + bM.w - 6, ry, F, act);
        K.kvPort(c, bM.x + 0.5, ry, act);
      }

      /* ── 03 SHADER：Fresnel 曲線＋邊緣流光遮罩顯影（每材質重顯影） ── */
      var sTop = head(bS, compact ? "03 FRESNEL" : "03 SHADER · FRESNEL × EDGE", compact ? null : "F0 " + (M.ior ? Math.pow((M.ior - 1) / (M.ior + 1), 2).toFixed(3) : "0.900"));
      var si = { x: bS.x + 8, y: sTop + 2, w: bS.w - 16, h: bS.y + bS.h - sTop - 8 };
      var F0 = M.ior ? Math.pow((M.ior - 1) / (M.ior + 1), 2) : 0.9;
      K.develop(c, si, K.clamp(qu / 0.85, 0, 1), function (cx, col, lit) {
        cx.strokeStyle = V.line; cx.lineWidth = 1;
        K.ln(cx, si.x, si.y + si.h - 0.5, si.x + si.w, si.y + si.h - 0.5); K.ln(cx, si.x + 0.5, si.y, si.x + 0.5, si.y + si.h);
        cx.strokeStyle = col; cx.lineWidth = lit ? 1.6 : 1; cx.beginPath();
        for (var xi = 0; xi <= 40; xi++) {
          var th = xi / 40 * Math.PI / 2, fr = F0 + (1 - F0) * Math.pow(1 - Math.cos(th), 5);
          var px = si.x + si.w * xi / 40, py = si.y + si.h - Math.pow(fr, 0.45) * (si.h - 2);
          if (xi) cx.lineTo(px, py); else cx.moveTo(px, py);
        }
        cx.stroke();
        cx.strokeStyle = lit ? K.rgba(V.acc3, 0.55) : col; cx.lineWidth = 0.8; cx.setLineDash([2, 2]); cx.beginPath();
        for (var xj = 0; xj <= 40; xj++) {
          var mv = Math.pow(0.5 + 0.5 * Math.sin((ph - xj / 40 * 2) * Math.PI * 2), 4);
          var qx = si.x + si.w * xj / 40, qy = si.y + si.h - mv * si.h * 0.45 - 1;
          if (xj) cx.lineTo(qx, qy); else cx.moveTo(qx, qy);
        }
        cx.stroke(); cx.setLineDash([]);
      });
      if (!compact) {
        K.tx(c, "θ 0→90°", si.x + si.w, si.y + si.h - F * 0.6, F, V.mute, "right", "600");
        K.tx(c, "F(θ)", si.x + 4, si.y + F * 0.6, F, V.dim, "left", "600");
      }

      /* ── 04 PIPELINE：鍵值區塊（桌面） ── */
      if (bK && bK.h > F * 3) {
        var kTop = head(bK, "04 PIPELINE · NO ASSET", null);
        K.kvBlock(c, { x: bK.x + 3, y: kTop, w: bK.w - 6, h: bK.y + bK.h - kTop - 2 }, [
          ["TWIST", AXN[AX[q]] + (LAY[q] > 0 ? "+1" : "-1") + " " + twDeg + "°", twisting],
          ["GEOM", "27 × RoundedBox", false],
          ["ENV", "PMREM procedural", false],
          ["BLOOM", ".85 / .80 / .60", false],
          ["TONE", "ACES Filmic", false],
          ["BUDGET", "60fps · DPR≤2", false]
        ], F, bK.x + 0.5);
      }
      return "Frame " + (Math.round(t) + 1) + "/" + nFrames;
    }, o);
  }

  /* ── Anti-Corruption Layer: 離屏 WebGL GLSL 粒子池＋Noise Mask 消散引擎 ── */
  var _dissolveGL = null;
  function createDissolveACL() {
    if (_dissolveGL) return _dissolveGL;
    var off = document.createElement("canvas");
    off.width = 480; off.height = 360;
    var gl = null;
    try {
      gl = off.getContext("webgl", { alpha: true, antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: false }) ||
           off.getContext("experimental-webgl", { alpha: true, antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: false });
    } catch (_e) { gl = null; }
    if (!gl) {
      _dissolveGL = { backend: "2D-FALLBACK", render: null };
      return _dissolveGL;
    }

    function compile(type, src) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }
    function link(vsSrc, fsSrc) {
      var vs = compile(gl.VERTEX_SHADER, vsSrc), fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      var p = gl.createProgram();
      gl.attachShader(p, vs); gl.attachShader(p, fs);
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
      return p;
    }

    var VS_CARD = [
      "attribute vec2 aPos;",
      "attribute vec2 aUv;",
      "uniform vec2 uPtr;",
      "uniform float uRadius;",
      "uniform float uStrength;",
      "uniform float uPhase;",
      "uniform float uAspect;",
      "varying vec2 vUv;",
      "varying float vDisp;",
      "float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }",
      "float vnoise(vec2 p){",
      "  vec2 i = floor(p), f = fract(p);",
      "  vec2 u = f * f * (3.0 - 2.0 * f);",
      "  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x),",
      "             mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x), u.y);",
      "}",
      "void main(){",
      "  vUv = aUv;",
      "  vec2 dVec = (aUv - uPtr) * vec2(uAspect, 1.0);",
      "  float d = length(dVec);",
      "  float m = smoothstep(uRadius, 0.0, d) * uStrength;",
      "  float n = vnoise(aUv * 7.5 + vec2(uPhase * 0.4, -uPhase * 0.3));",
      "  vDisp = m;",
      "  vec2 dir = d > 0.0001 ? normalize(dVec) : vec2(0.0, 1.0);",
      "  vec2 displaced = aPos + dir * m * (0.045 + 0.04 * n);",
      "  gl_Position = vec4(displaced, 0.0, 1.0);",
      "}"
    ].join("\n");

    var FS_CARD = [
      "precision mediump float;",
      "varying vec2 vUv;",
      "varying float vDisp;",
      "uniform vec2 uPtr;",
      "uniform float uRadius;",
      "uniform float uStrength;",
      "uniform float uPhase;",
      "uniform float uScale;",
      "uniform float uAspect;",
      "uniform vec3 uColAcc;",
      "uniform vec3 uColEmber;",
      "uniform vec3 uColBg;",
      "float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }",
      "float vnoise(vec2 p){",
      "  vec2 i = floor(p), f = fract(p);",
      "  vec2 u = f * f * (3.0 - 2.0 * f);",
      "  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x),",
      "             mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x), u.y);",
      "}",
      "float fbm(vec2 p){",
      "  float v = 0.0, a = 0.55;",
      "  for(int i = 0; i < 3; i++){ v += a * vnoise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.48; }",
      "  return v;",
      "}",
      "void main(){",
      "  vec2 p = vUv * vec2(uAspect, 1.0);",
      "  float n = fbm(vUv * uScale + vec2(uPhase * 0.22, -uPhase * 0.14));",
      "  float d = length((vUv - uPtr) * vec2(uAspect, 1.0));",
      "  float field = smoothstep(uRadius, 0.0, d) * uStrength;",
      "  float thresh = field * 1.12;",
      "  if(n < thresh) discard;",
      "  // 程序化戰術晶格面板紋理",
      "  vec2 g = abs(fract(vUv * vec2(14.0, 9.0) - 0.5) - 0.5) / 0.04;",
      "  float gridLine = 1.0 - min(min(g.x, g.y), 1.0);",
      "  float ring = smoothstep(0.015, 0.0, abs(length((vUv - vec2(0.5)) * vec2(uAspect, 1.0)) - 0.34));",
      "  float diag = smoothstep(0.45, 0.55, sin((vUv.x * 3.0 + vUv.y * 2.0 - uPhase * 0.6) * 6.2831));",
      "  float border = step(0.02, vUv.x) * step(0.02, vUv.y) * step(vUv.x, 0.98) * step(vUv.y, 0.98);",
      "  vec3 base = mix(uColBg * 1.45, uColAcc * 0.28, 0.35 + 0.35 * diag);",
      "  base += uColAcc * (0.24 * gridLine + 0.45 * ring);",
      "  base = mix(uColAcc * 0.65, base, border);",
      "  float lit = smoothstep(uRadius * 1.9, uRadius * 0.6, d) * uStrength;",
      "  base *= 0.6 + 0.75 * lit; // polish S3: wall dim 40%, hover-radius lit",
      "  float edgeBand = 1.0 - smoothstep(0.0, 0.14, n - thresh);",
      "  float hotMask = step(0.02, thresh);",
      "  vec3 ember = mix(uColAcc, uColEmber, smoothstep(0.25, 0.85, edgeBand));",
      "  vec3 col = mix(base, ember * 1.55, edgeBand * hotMask);",
      "  gl_FragColor = vec4(col, 0.95);",
      "}"
    ].join("\n");

    var VS_PTS = [
      "attribute vec4 aSeed;",
      "attribute vec2 aOrig;",
      "uniform float uPhase;",
      "uniform float uMode;",
      "uniform float uRadius;",
      "uniform float uStrength;",
      "uniform float uAspect;",
      "uniform float uDpr;",
      "varying float vLife;",
      "varying float vKind;",
      "vec2 autoPtr(float ph){",
      "  float a = ph * 6.2831853;",
      "  return vec2(0.5 + 0.30 * cos(a), 0.5 + 0.22 * sin(a * 2.0));",
      "}",
      "void main(){",
      "  float age;",
      "  vec2 birth;",
      "  if(uMode > 0.5){",
      "    age = clamp((uPhase - aSeed.z), 0.0, 1.0);",
      "    birth = aOrig;",
      "  } else {",
      "    age = fract(uPhase * (0.75 + 0.5 * aSeed.w) + aSeed.z);",
      "    float emitPh = uPhase - age * 0.22;",
      "    birth = autoPtr(emitPh) + (aOrig - 0.5) * uRadius * 0.85;",
      "  }",
      "  float ang = aSeed.x * 6.2831853 + age * (2.6 * (aSeed.y - 0.5));",
      "  float spd = (0.08 + 0.22 * aSeed.w) * uStrength;",
      "  vec2 drift = vec2(cos(ang), sin(ang)) * age * spd + vec2(0.0, age * 0.07);",
      "  vec2 uv = birth + vec2(drift.x / uAspect, drift.y);",
      "  vec2 ndc = uv * 2.0 - 1.0;",
      "  gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);",
      "  float life = sin(age * 3.14159265);",
      "  vLife = (age >= 0.99 || age <= 0.001) ? 0.0 : life;",
      "  vKind = aSeed.y;",
      "  gl_PointSize = clamp((2.2 + 5.2 * aSeed.w) * life * uDpr, 0.0, 14.0);",
      "}"
    ].join("\n");

    var FS_PTS = [
      "precision mediump float;",
      "varying float vLife;",
      "varying float vKind;",
      "uniform vec3 uColAcc;",
      "uniform vec3 uColEmber;",
      "void main(){",
      "  if(vLife <= 0.01) discard;",
      "  vec2 c = gl_PointCoord - 0.5;",
      "  float r = length(c);",
      "  if(r > 0.5) discard;",
      "  float glow = pow(1.0 - r * 2.0, 1.8);",
      "  vec3 col = mix(uColAcc, uColEmber, smoothstep(0.35, 0.85, vKind));",
      "  gl_FragColor = vec4(col * 1.4, glow * vLife * 0.92);",
      "}"
    ].join("\n");

    var progCard = link(VS_CARD, FS_CARD);
    var progPts = link(VS_PTS, FS_PTS);
    if (!progCard || !progPts) {
      _dissolveGL = { backend: "2D-FALLBACK", render: null };
      return _dissolveGL;
    }

    /* Card subdivided grid 24x16 */
    var GX = 24, GY = 16, vArr = [], idxArr = [];
    for (var iy = 0; iy <= GY; iy++) {
      for (var ix = 0; ix <= GX; ix++) {
        var u = ix / GX, v = iy / GY;
        var px = (u - 0.5) * 1.68, py = (0.5 - v) * 1.48;
        vArr.push(px, py, u, v);
      }
    }
    for (var jy = 0; jy < GY; jy++) {
      for (var jx = 0; jx < GX; jx++) {
        var a = jy * (GX + 1) + jx, b = a + 1, c0 = a + GX + 1, d0 = c0 + 1;
        idxArr.push(a, b, c0, b, d0, c0);
      }
    }
    var cardVBO = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cardVBO);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vArr), gl.STATIC_DRAW);
    var cardIBO = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, cardIBO);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idxArr), gl.STATIC_DRAW);
    var cardCount = idxArr.length;

    /* Recycled GPU Point Pool (512 motes) */
    var POOL = 512, seedArr = new Float32Array(POOL * 4), origArr = new Float32Array(POOL * 2);
    function hh0(i, s) { var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
    for (var pi = 0; pi < POOL; pi++) {
      seedArr[pi * 4] = hh0(pi, 11);
      seedArr[pi * 4 + 1] = hh0(pi, 23);
      seedArr[pi * 4 + 2] = pi / POOL;
      seedArr[pi * 4 + 3] = hh0(pi, 37);
      var ang0 = hh0(pi, 41) * Math.PI * 2, rad0 = Math.sqrt(hh0(pi, 53));
      origArr[pi * 2] = 0.5 + 0.5 * Math.cos(ang0) * rad0;
      origArr[pi * 2 + 1] = 0.5 + 0.5 * Math.sin(ang0) * rad0;
    }
    var seedVBO = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, seedVBO);
    gl.bufferData(gl.ARRAY_BUFFER, seedArr, gl.DYNAMIC_DRAW);
    var origVBO = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, origVBO);
    gl.bufferData(gl.ARRAY_BUFFER, origArr, gl.DYNAMIC_DRAW);

    function locMap(prog, unifs, attrs) {
      var o = { u: {}, a: {} };
      unifs.forEach(function (k) { o.u[k] = gl.getUniformLocation(prog, k); });
      attrs.forEach(function (k) { o.a[k] = gl.getAttribLocation(prog, k); });
      return o;
    }
    var lc = locMap(progCard, ["uPtr", "uRadius", "uStrength", "uPhase", "uScale", "uAspect", "uColAcc", "uColEmber", "uColBg"], ["aPos", "aUv"]);
    var lp = locMap(progPts, ["uPhase", "uMode", "uRadius", "uStrength", "uAspect", "uDpr", "uColAcc", "uColEmber"], ["aSeed", "aOrig"]);

    _dissolveGL = {
      backend: "WEBGL-GLSL",
      POOL: POOL,
      canvas: off,
      seedArr: seedArr,
      origArr: origArr,
      render: function (w, h, o) {
        var dpr = Math.min(2, g.devicePixelRatio || 1);
        var pw = Math.max(64, Math.round(w * dpr)), ph = Math.max(64, Math.round(h * dpr));
        if (off.width !== pw || off.height !== ph) { off.width = pw; off.height = ph; }
        gl.viewport(0, 0, pw, ph);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);

        var asp = w / Math.max(1, h);
        /* Pass 1: Surface Dissolve Shader */
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(progCard);
        gl.bindBuffer(gl.ARRAY_BUFFER, cardVBO);
        gl.enableVertexAttribArray(lc.a.aPos);
        gl.vertexAttribPointer(lc.a.aPos, 2, gl.FLOAT, false, 16, 0);
        gl.enableVertexAttribArray(lc.a.aUv);
        gl.vertexAttribPointer(lc.a.aUv, 2, gl.FLOAT, false, 16, 8);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, cardIBO);

        gl.uniform2f(lc.u.uPtr, o.ptrX, o.ptrY);
        gl.uniform1f(lc.u.uRadius, o.radius);
        gl.uniform1f(lc.u.uStrength, o.strength);
        gl.uniform1f(lc.u.uPhase, o.phase);
        gl.uniform1f(lc.u.uScale, o.noiseScale);
        gl.uniform1f(lc.u.uAspect, asp);
        gl.uniform3f(lc.u.uColAcc, o.colAcc[0], o.colAcc[1], o.colAcc[2]);
        gl.uniform3f(lc.u.uColEmber, o.colEmber[0], o.colEmber[1], o.colEmber[2]);
        gl.uniform3f(lc.u.uColBg, o.colBg[0], o.colBg[1], o.colBg[2]);
        gl.drawElements(gl.TRIANGLES, cardCount, gl.UNSIGNED_SHORT, 0);

        /* Pass 2: Recycled GPU Point Pool */
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.useProgram(progPts);
        gl.bindBuffer(gl.ARRAY_BUFFER, seedVBO);
        if (o.interactive) {
          gl.bufferData(gl.ARRAY_BUFFER, o.ringSeeds, gl.DYNAMIC_DRAW);
        } else {
          gl.bufferData(gl.ARRAY_BUFFER, seedArr, gl.DYNAMIC_DRAW);
        }
        gl.enableVertexAttribArray(lp.a.aSeed);
        gl.vertexAttribPointer(lp.a.aSeed, 4, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, origVBO);
        if (o.interactive) {
          gl.bufferData(gl.ARRAY_BUFFER, o.ringOrigs, gl.DYNAMIC_DRAW);
        } else {
          gl.bufferData(gl.ARRAY_BUFFER, origArr, gl.DYNAMIC_DRAW);
        }
        gl.enableVertexAttribArray(lp.a.aOrig);
        gl.vertexAttribPointer(lp.a.aOrig, 2, gl.FLOAT, false, 0, 0);

        gl.uniform1f(lp.u.uPhase, o.interactive ? o.liveAge : o.phase);
        gl.uniform1f(lp.u.uMode, o.interactive ? 1.0 : 0.0);
        gl.uniform1f(lp.u.uRadius, o.radius);
        gl.uniform1f(lp.u.uStrength, o.strength);
        gl.uniform1f(lp.u.uAspect, asp);
        gl.uniform1f(lp.u.uDpr, dpr);
        gl.uniform3f(lp.u.uColAcc, o.colAcc[0], o.colAcc[1], o.colAcc[2]);
        gl.uniform3f(lp.u.uColEmber, o.colEmber[0], o.colEmber[1], o.colEmber[2]);
        gl.drawArrays(gl.POINTS, 0, POOL);

        return off;
      }
    };
    return _dissolveGL;
  }

  /* ── #82 hoverParticleDissolve：GPU 粒子池 × Noise Mask 懸停消散戰情組件 ── */
  function hoverParticleDissolve(cv, _data, opt) {
    var TX = g.A23Tex; if (!TX) throw new Error("A23Tex missing");
    var K = TX.kit(TX.theme("#38bdf8")), V = K.V, EMBER = "#f59e0b";
    var o = opt || {}, nFrames = 90, POOL = 512;
    var acl = createDissolveACL();

    /* 環形粒子緩衝池（Interactive Hover 模式專用，零 GC 配置） */
    var ringSeeds = new Float32Array(POOL * 4), ringOrigs = new Float32Array(POOL * 2);
    for (var ri0 = 0; ri0 < POOL; ri0++) {
      ringSeeds[ri0 * 4] = K.hh(ri0, 11);
      ringSeeds[ri0 * 4 + 1] = K.hh(ri0, 23);
      ringSeeds[ri0 * 4 + 2] = -99.0;
      ringSeeds[ri0 * 4 + 3] = K.hh(ri0, 37);
      ringOrigs[ri0 * 2] = 0.5;
      ringOrigs[ri0 * 2 + 1] = 0.5;
    }

    var hover = { active: false, uvX: 0.5, uvY: 0.5, lastX: 0.5, lastY: 0.5, ringIdx: 0, liveAge: 0, emitted: 0, vp: null };
    var ctlRef = null;

    function emitRing(ux, uy, count) {
      for (var k = 0; k < count; k++) {
        var idx = hover.ringIdx;
        var jitA = K.hh(idx + hover.emitted, 71) * Math.PI * 2;
        var jitR = 0.02 + 0.09 * K.hh(idx + hover.emitted, 83);
        ringOrigs[idx * 2] = K.clamp(ux + Math.cos(jitA) * jitR, 0.03, 0.97);
        ringOrigs[idx * 2 + 1] = K.clamp(uy + Math.sin(jitA) * jitR, 0.03, 0.97);
        ringSeeds[idx * 4 + 2] = hover.liveAge;
        hover.ringIdx = (idx + 1) % POOL;
        hover.emitted++;
      }
    }

    if (o.interactive !== false && !cv.__dissolveBound) {
      cv.__dissolveBound = true;
      cv.style.cursor = "crosshair";
      cv.addEventListener("pointermove", function (e) {
        if (!hover.vp) return;
        var rect = cv.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var scaleX = (+cv.dataset.w || rect.width) / rect.width;
        var scaleY = (+cv.dataset.h || rect.height) / rect.height;
        var cx = (e.clientX - rect.left) * scaleX;
        var cy = (e.clientY - rect.top) * scaleY;
        var vp = hover.vp;
        var ux = K.clamp((cx - vp.x) / Math.max(1, vp.w), 0.02, 0.98);
        var uy = K.clamp((cy - vp.y) / Math.max(1, vp.h), 0.02, 0.98);
        hover.active = true;
        var dist = Math.hypot(ux - hover.lastX, uy - hover.lastY);
        if (dist >= 0.006 || hover.emitted === 0) {
          var burst = Math.min(24, Math.max(4, Math.round(dist * 260)));
          hover.liveAge += 0.035;
          emitRing(ux, uy, burst);
          hover.lastX = ux; hover.lastY = uy;
        }
        hover.uvX = ux; hover.uvY = uy;
        if (ctlRef && !ctlRef.playing) ctlRef.redraw();
      });
      cv.addEventListener("pointerleave", function () {
        hover.active = false;
        if (ctlRef && !ctlRef.playing) ctlRef.redraw();
      });
    }

    function hexToVec(h) {
      h = h.replace("#", "");
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
    }
    var colAcc = hexToVec(V.acc), colEmber = hexToVec(EMBER), colBg = hexToVec(V.bg);

    function drawFallback2D(c, vp, ph, ptrX, ptrY, rad, str) {
      c.save(); c.beginPath(); c.rect(vp.x, vp.y, vp.w, vp.h); c.clip();
      var cols = 22, rows = 14, cw = vp.w / cols, ch = vp.h / rows;
      for (var r0 = 0; r0 < rows; r0++) {
        for (var c0 = 0; c0 < cols; c0++) {
          var u = (c0 + 0.5) / cols, v = (r0 + 0.5) / rows;
          var n = K.hh(c0 * 31 + r0, Math.floor(ph * 12));
          var d = Math.hypot((u - ptrX) * (vp.w / Math.max(1, vp.h)), v - ptrY);
          var f = K.clamp(1 - d / rad, 0, 1) * str;
          if (n < f * 1.1) continue;
          var edge = n < f * 1.1 + 0.16 && f > 0.04;
          var lit = K.clamp(1 - d / (rad * 1.9), 0, 1) * str; /* polish S3: dim wall, lit near hover */
          c.fillStyle = edge ? K.rgba(EMBER, 0.9) : K.rgba(V.acc, (0.13 + 0.18 * n) * (1 + 1.6 * lit));
          c.fillRect(vp.x + c0 * cw + 1, vp.y + r0 * ch + 1, Math.max(1, cw - 2), Math.max(1, ch - 2));
        }
      }
      var gx = vp.x + ptrX * vp.w, gy = vp.y + ptrY * vp.h, gr0 = Math.max(vp.w, vp.h) * rad * 0.9;
      var gg = c.createRadialGradient(gx, gy, 0, gx, gy, gr0);
      gg.addColorStop(0, K.rgba(EMBER, 0.28 * str)); gg.addColorStop(1, K.rgba(EMBER, 0));
      c.globalCompositeOperation = "lighter";
      c.fillStyle = gg; c.fillRect(gx - gr0, gy - gr0, gr0 * 2, gr0 * 2);
      for (var pi = 0; pi < 96; pi++) {
        var age = (ph * 1.5 + pi / 96) % 1;
        var ang = K.hh(pi, 11) * Math.PI * 2 + age * 2.2;
        var px = vp.x + (ptrX + Math.cos(ang) * age * 0.18) * vp.w;
        var py = vp.y + (ptrY + Math.sin(ang) * age * 0.18 - age * 0.06) * vp.h;
        c.fillStyle = K.rgba(pi % 3 === 0 ? EMBER : V.acc3, Math.sin(age * Math.PI) * 0.85);
        c.beginPath(); c.arc(px, py, 1.5 + 2 * Math.sin(age * Math.PI), 0, Math.PI * 2); c.fill();
      }
      c.globalCompositeOperation = "source-over";
      c.restore();
    }

    ctlRef = driver(nFrames, function (t) {
      var s = fit(cv, V.bg), c = s.c, w = s.w, h = s.h, compact = w < 380;
      var f = K.infoFont(w), F = compact ? f + 2 : f, pad = compact ? 6 : 10, gap = compact ? 5 : 8, topH = compact ? 16 : 22;
      var u = K.clamp(t / (nFrames - 1), 0, 1);
      var ph = u * 2.0;
      if (hover.active) hover.liveAge += 0.022;

      K.dotGrid(c, 0, 0, w, h, compact ? 6 : 8, V.dot);
      K.tx(c, K.fitM(c, compact ? "SHADER · PARTICLE DISSOLVE" : "SHADER · HOVER PARTICLE DISSOLVE · GPU POOL + NOISE MASK", w * 0.68, F, "700"), pad, topH * 0.5, F, V.dim, "left", "700");
      K.tx(c, hover.active ? "HOVER ACTIVE" : acl.backend, w - pad, topH * 0.5, F, hover.active ? EMBER : V.acc2, "right", "700");

      function head(b, l, r) {
        K.pane(c, b); K.specEdge(c, b.x + 3, b.y + 1, b.w - 6);
        var hy = b.y + 4 + F * 0.5;
        K.tx(c, K.fitM(c, l, b.w * (r ? 0.58 : 0.9), F, "700"), b.x + 6, hy, F, V.dim, "left", "700");
        if (r) K.tx(c, K.fitM(c, r, b.w * 0.4, F, "700"), b.x + b.w - 6, hy, F, V.acc2, "right", "700");
        return b.y + F + 8;
      }

      var bodyY = topH + 2, bodyH = h - bodyY - pad, bodyW = w - pad * 2;
      var leftW = compact ? bodyW : Math.round(bodyW * 0.61), rightX = pad + leftW + gap, rightW = bodyW - leftW - gap;
      var bV = { x: pad, y: bodyY, w: leftW, h: compact ? Math.round(bodyH * 0.64) : bodyH };
      var bM = compact ? { x: pad, y: bV.y + bV.h + gap, w: bodyW, h: bodyH - bV.h - gap } : { x: rightX, y: bodyY, w: rightW, h: Math.round(bodyH * 0.34) };
      var bP = compact ? null : { x: rightX, y: bM.y + bM.h + gap, w: rightW, h: Math.round(bodyH * 0.24) };
      var bK = compact ? null : { x: rightX, y: bP.y + bP.h + gap, w: rightW, h: bodyY + bodyH - (bP.y + bP.h + gap) };

      /* ── 01 SHADER VIEWPORT：WebGL 粒子池與 Noise Mask 消散主視口 ── */
      var vTop = head(bV, compact ? "01 DISSOLVE" : "01 SHADER · GPU DISSOLVE", hover.active ? "POINTER LOCK" : "AUTO SCAN");
      var vp = { x: bV.x + 6, y: vTop + 2, w: bV.w - 12, h: bV.y + bV.h - vTop - 8 };
      hover.vp = vp;
      var autoA = ph * Math.PI * 2;
      var ptrX = hover.active ? hover.uvX : (0.5 + 0.30 * Math.cos(autoA));
      var ptrY = hover.active ? hover.uvY : (0.5 + 0.22 * Math.sin(autoA * 2.0));
      var radius = 0.34, strength = hover.active ? 1.0 : (0.78 + 0.22 * Math.sin(ph * Math.PI * 4)), noiseScale = 6.5;

      if (acl.render) {
        var glCanvas = acl.render(vp.w, vp.h, {
          ptrX: ptrX, ptrY: ptrY, radius: radius, strength: strength, phase: ph, noiseScale: noiseScale,
          colAcc: colAcc, colEmber: colEmber, colBg: colBg,
          interactive: hover.active, liveAge: hover.liveAge, ringSeeds: ringSeeds, ringOrigs: ringOrigs
        });
        c.drawImage(glCanvas, vp.x, vp.y, vp.w, vp.h);
      } else {
        drawFallback2D(c, vp, ph, ptrX, ptrY, radius, strength);
      }

      /* 游標鎖定準星與消散影響圈（疊加於主畫布 2D 層） */
      var pxX = vp.x + ptrX * vp.w, pxY = vp.y + ptrY * vp.h, pxR = radius * vp.h;
      c.save(); c.beginPath(); c.rect(vp.x, vp.y, vp.w, vp.h); c.clip();
      c.setLineDash([3, 3]); c.strokeStyle = hover.active ? K.rgba(EMBER, 0.78) : K.rgba(V.acc2, 0.45);
      c.lineWidth = 1; c.beginPath(); c.arc(pxX, pxY, pxR, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
      c.strokeStyle = hover.active ? EMBER : V.acc3; c.lineWidth = 1.2;
      K.ln(c, pxX - 8, pxY, pxX + 8, pxY); K.ln(c, pxX, pxY - 8, pxX, pxY + 8);
      if (!compact) {
        K.tx(c, "UV(" + ptrX.toFixed(2) + "," + ptrY.toFixed(2) + ")", K.clamp(pxX + 10, vp.x + 4, vp.x + vp.w - 86), K.clamp(pxY - 10, vp.y + 10, vp.y + vp.h - 10), F, hover.active ? EMBER : V.acc3, "left", "600");
      }
      c.restore();
      if (!compact) {
        K.tx(c, hover.active ? "移動游標觸發即時消散" : "懸停此視口可接管消散場", vp.x + 6, vp.y + vp.h - F * 0.65, F, V.dim, "left", "600");
      }

      /* ── 02 NOISE MASK：FBM 閾值剖面與顯影曲線 ── */
      var mTop = head(bM, compact ? "02 NOISE MASK" : "02 FBM NOISE MASK", "SCALE " + noiseScale.toFixed(1));
      var mi = { x: bM.x + 8, y: mTop + 2, w: bM.w - 16, h: bM.y + bM.h - mTop - 8 };
      var discardPct = Math.round(K.clamp(strength * 0.38, 0, 0.95) * 100);
      K.activeHalo(c, bM.x + 4, bM.y + 4, bM.w - 8, bM.h - 8, hover.active ? 14 : 7);
      K.develop(c, mi, K.clamp(0.35 + 0.65 * Math.abs(Math.sin(ph * Math.PI)), 0, 1), function (cx, col, lit) {
        var cutY = mi.y + mi.h * (1 - strength * 0.52);
        cx.strokeStyle = EMBER; cx.lineWidth = 1; cx.setLineDash([2, 2]);
        K.ln(cx, mi.x, cutY, mi.x + mi.w, cutY); cx.setLineDash([]);
        cx.strokeStyle = col; cx.lineWidth = lit ? 1.6 : 1; cx.beginPath();
        for (var xi = 0; xi <= 48; xi++) {
          var xx = xi / 48;
          var ny = 0.5 + 0.34 * Math.sin(xx * 11 + ph * 4) + 0.14 * Math.cos(xx * 23 - ph * 6);
          var py = mi.y + mi.h * (1 - K.clamp(ny, 0.05, 0.95));
          if (xi) cx.lineTo(mi.x + mi.w * xx, py); else cx.moveTo(mi.x + mi.w * xx, py);
        }
        cx.stroke();
      });
      if (!compact) {
        K.tx(c, "DISCARD < THRESH", mi.x + 4, mi.y + F * 0.6, F, EMBER, "left", "600");
        K.tx(c, discardPct + "% MASKED", mi.x + mi.w - 4, mi.y + F * 0.6, F, V.ink, "right", "600");
      }

      /* ── 03 GPU POINT POOL：環形緩衝粒子池狀態 ── */
      if (bP && bP.h > F * 3) {
        var pTop = head(bP, "03 GPU POINT POOL", POOL + " RING");
        var activeCount = hover.active ? Math.min(POOL, Math.max(32, Math.round(POOL * 0.62))) : Math.round(POOL * (0.45 + 0.35 * strength));
        var ratio = activeCount / POOL;
        var barX = bP.x + 10, barW = bP.w - 20, barY = pTop + 6, barH = Math.max(8, Math.round(F * 0.95));
        K.roundRect(c, barX, barY, barW, barH, 3); c.fillStyle = V.track; c.fill();
        K.roundRect(c, barX, barY, Math.max(4, barW * ratio), barH, 3); c.fillStyle = hover.active ? EMBER : V.acc; c.fill();
        K.kvPort(c, bP.x + 0.5, barY + barH * 0.5, true);
        var lY = barY + barH + F + 4;
        if (lY < bP.y + bP.h - 4) K.leader(c, "ACTIVE MOTES", activeCount + " / " + POOL, barX, bP.x + bP.w - 8, lY, F, hover.active);
        if (lY + F + 4 < bP.y + bP.h - 2) K.leader(c, "RECYCLE", "BUFFER SUBDATA", barX, bP.x + bP.w - 8, lY + F + 4, F, false);
      }

      /* ── 04 TELEMETRY：Shader 管線遙測鍵值 ── */
      if (bK && bK.h > F * 3) {
        var kTop = head(bK, "04 SHADER TELEMETRY", null);
        K.kvBlock(c, { x: bK.x + 3, y: kTop, w: bK.w - 6, h: bK.y + bK.h - kTop - 2 }, [
          ["BACKEND", acl.backend, acl.render != null],
          ["POOL", POOL + " GPU PTS", false],
          ["RADIUS", (radius * 100).toFixed(0) + "% UV", hover.active],
          ["MASK", "3-OCTAVE FBM", false],
          ["VERTEX", "24×16 GRID DISP", false],
          ["MODE", hover.active ? "LIVE HOVER" : "SEEK SYNC", hover.active]
        ], F, bK.x + 0.5);
      }

      return "Frame " + (Math.round(t) + 1) + "/" + nFrames;
    }, o);
    return ctlRef;
  }

  A23.glassMonolith = glassMonolith;
  A23.hoverParticleDissolve = hoverParticleDissolve;
  g.A23Charts = A23;
})(window);
