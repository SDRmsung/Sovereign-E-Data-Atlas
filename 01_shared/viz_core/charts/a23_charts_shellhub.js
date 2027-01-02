/* A23 Charts — #92 signalShellHub：訊號殼體樞紐（OmniQuant 14/17 EXECUTION TOPOLOGY 借鏡，模擬資料）
 * 雙瓣點雲體（青／洋紅）＋左側 N 個輸入埠、右側 N 個輸出埠（具名＋數值小卡）＋束狀光纖與流動光點。
 * data 可注入 {title,ins:[[name,val]],outs:[[name,val]]}；seek(t) 決定性重繪（零 Math.random、零 Date.now）。
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || {};
  var BG = "#03060a", CY = "#22d3ee", MG = "#e879f9", GRN = "#4ade80", AMB = "#fbbf24", TXT = "#cbd5e1", DIM = "#64748b", LINE = "#16222e";
  var MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Microsoft JhengHei', monospace";
  var N = 60, NP = 1500;
  var DEMO = {
    title: "SIGNAL SHELL · 8 INPUTS → SHELL → 8 ROUTES",
    ins: [["BINANCE", "+0.42"], ["CHAINLINK", "-0.08"], ["ORDERBK", "0.61"], ["FUNDING", "+0.03"], ["NEWS", "0.27"], ["ONCHAIN", "-0.15"], ["DEPTH", "0.74"], ["SENTIMENT", "0.33"]],
    outs: [["EDGE", "3.1%"], ["SIZE", "$140"], ["ROUTE", "A>B"], ["GATE", "OPEN"], ["HEDGE", "0.35"], ["EXIT", "T+8s"], ["RISK", "LOW"], ["FILL", "98%"]]
  };
  var PTS = (function () {            /* 固定種子：雙瓣橢球點雲 */
    var s = 20261202, a = [], i;
    function r() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    function gs() { return (r() + r() + r() - 1.5) * 0.8; }
    for (i = 0; i < NP; i++) {
      var lobe = i % 5 < 3 ? 0 : 1;
      a.push({ x: (lobe ? 0.42 : -0.36) + gs() * (lobe ? 0.34 : 0.42), y: gs() * (lobe ? 0.3 : 0.38), z: gs() * 0.34, l: lobe });
    }
    return a;
  })();
  function fit(cv) {
    var d = g.devicePixelRatio || 1, r = cv.getBoundingClientRect();
    var w = +cv.dataset.w || Math.max(1, Math.round(r.width)), h = +cv.dataset.h || Math.max(1, Math.round(r.height));
    if (cv.__w !== w || cv.__h !== h || cv.__d !== d) { cv.width = w * d; cv.height = h * d; cv.__w = w; cv.__h = h; cv.__d = d; }
    var c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = BG; c.fillRect(0, 0, w, h); return { c: c, w: w, h: h };
  }
  function tx(c, s, x, y, col, px, al) { c.fillStyle = col; c.font = px + "px " + MONO; c.textAlign = al || "left"; c.fillText(s, x, y); }
  function bez(p0, p1, p2, p3, u) {
    var v = 1 - u, a = v * v * v, b = 3 * v * v * u, d = 3 * v * u * u, e = u * u * u;
    return [a * p0[0] + b * p1[0] + d * p2[0] + e * p3[0], a * p0[1] + b * p1[1] + d * p2[1] + e * p3[1]];
  }
  function signalShellHub(cv, data, opt) {
    var D = {}, k; for (k in DEMO) D[k] = DEMO[k];
    for (k in (data || {})) if (data[k] != null) D[k] = data[k];
    var o = opt || {}, fps = o.fps || 1.5;
    function draw(t) {
      var f = fit(cv), c = f.c, W = f.w, H = f.h, s = Math.max(0.6, Math.min(W / 640, H / 420));
      var T = g.A23Tex && g.A23Tex.kit ? g.A23Tex.kit(g.A23Tex.theme("#22d3ee")) : null;
      var fs = T ? Math.max(8, Math.round(T.infoFont(W))) : Math.max(8, Math.round(9 * s)), pad = 8 * s, top = pad + fs * 2.2, bot = H - pad;
      tx(c, D.title, W / 2, pad + fs, CY, fs + 1, "center");
      var cx = W / 2, cy = (top + bot) / 2, R = Math.min(W * 0.17, (bot - top) * 0.42), ph = t / N;
      var ang = ph * Math.PI * 2, ca = Math.cos(ang), sa = Math.sin(ang);
      var cw = W * 0.17, ch = Math.max(fs * 2.1, (bot - top) / Math.max(D.ins.length, D.outs.length) * 0.78);
      function ports(list, left) {
        var n = list.length, st = (bot - top - ch) / Math.max(1, n - 1), out = [];
        list.forEach(function (p, i) {
          var x = left ? pad : W - pad - cw, y = top + i * st, lit = Math.floor(ph * n * 2 + (left ? 0 : n)) % n === i;
          c.strokeStyle = lit ? (left ? CY : MG) : LINE; c.lineWidth = 1; c.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.round(cw), Math.round(ch));
          if (T && lit) T.activeHalo(c, x, y, cw, ch, 6);
          tx(c, p[0], x + 4 * s, y + ch * 0.4, DIM, fs - 1);
          tx(c, p[1], x + cw - 4 * s, y + ch * 0.82, lit ? GRN : TXT, fs, "right");
          out.push([left ? x + cw : x, y + ch / 2, lit]);
        });
        return out;
      }
      var L = ports(D.ins, true), Rr = ports(D.outs, false);
      /* 束狀光纖 */
      [[L, -1, CY], [Rr, 1, MG]].forEach(function (G) {
        G[0].forEach(function (p, i) {
          var tgt = [cx + G[1] * R * 0.78, cy + (p[1] - cy) * 0.32], dx = Math.abs(tgt[0] - p[0]) * 0.55;
          for (var j = -1; j <= 1; j++) {
            var p0 = [p[0], p[1]], p3 = [tgt[0], tgt[1] + j * 3 * s];
            var p1 = [p[0] - G[1] * -dx, p[1]], p2 = [tgt[0] + G[1] * -dx * 0.6, tgt[1] + j * 3 * s];
            c.beginPath(); c.moveTo(p0[0], p0[1]); c.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
            c.strokeStyle = G[2]; c.globalAlpha = p[2] ? 0.55 : 0.18; c.lineWidth = j === 0 ? 1.2 : 0.7; c.stroke();
            if (j === 0) {
              var u = (ph * 3 + i * 0.125) % 1, q = bez(p0, p1, p2, p3, G[1] < 0 ? u : 1 - u);
              c.globalAlpha = 1;
              if (T && p[2]) { var w = [0, 0.33, 0.66, 1].map(function (z) { return bez(p0, p1, p2, p3, G[1] < 0 ? z : 1 - z); }); T.hotPacket(c, w, G[1] < 0 ? u : 1 - u, GRN, 2.4 * s); }
              else { c.fillStyle = G[2]; c.beginPath(); c.arc(q[0], q[1], 1.5 * s, 0, 6.2832); c.fill(); }
            }
          }
        });
      });
      c.globalAlpha = 1;
      /* 雙瓣點雲體 */
      PTS.forEach(function (p) {
        var x = p.x * ca + p.z * sa, z = -p.x * sa + p.z * ca, k2 = 0.55 + 0.45 * (z + 0.5);
        var px = cx + x * R * 2.1, py = cy + p.y * R * 2.1, mix = Math.max(0, 1 - Math.abs(p.x) * 3);
        c.globalAlpha = Math.max(0.15, Math.min(0.95, k2 * 0.8)); c.fillStyle = mix > 0.35 ? "#a78bfa" : p.l ? MG : CY;
        c.fillRect(px, py, 1.4 * s, 1.4 * s);
      });
      c.globalAlpha = 1;
      tx(c, "FRAME " + (Math.round(t) + 1) + "/" + N, cx, bot, DIM, fs - 1, "center");
      return "Frame " + (Math.round(t) + 1) + "/" + N;
    }
    var t = 0, playing = false, last = 0, raf = 0;
    function tick(ts) {
      if (!playing) return; if (last) t += (ts - last) / 1000 * fps; last = ts;
      if (t > N - 1) t = o.loop === false ? N - 1 : 0;
      var lbl = draw(t); if (o.onTick) o.onTick(t, N, lbl); raf = requestAnimationFrame(tick);
    }
    function pause() { playing = false; cancelAnimationFrame(raf); }
    var ctl = {
      n: N, play: function () { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); },
      pause: pause, stop: pause,
      seek: function (x) { t = Math.max(0, Math.min(N - 1, x)); var l = draw(t); if (o.onTick) o.onTick(t, N, l); },
      redraw: function () { var l = draw(t); if (o.onTick) o.onTick(t, N, l); }
    };
    Object.defineProperty(ctl, "t", { get: function () { return t; } });
    Object.defineProperty(ctl, "playing", { get: function () { return playing; } });
    ctl.seek(o.t0 != null ? o.t0 : 0);
    return ctl;
  }
  A23.signalShellHub = signalShellHub;
  g.A23Charts = A23;
})(window);
