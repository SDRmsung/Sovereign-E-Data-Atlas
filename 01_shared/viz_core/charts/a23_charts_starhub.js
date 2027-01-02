/* A23 Charts — #99 starSensorHub v2：星狀感測匯流（2026-12-22 質感重做）
 * 中央點雲球＋各站曲線束匯入；正常＝●實線、警告＝▲虛線、危急＝◆虛線（形狀＋線型＋顏色＋文字）。
 * data: { title, hub:{label}, stations:[{name,code,status:"ok|warn|crit",value,angle}] }；示意資料。
 * 繪圖 helper 與 a23_charts_secgov.js 同源（各檔自足，避免載入順序依賴）。零 Math.random、零 Date.now。
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || (g.A23Charts = {});
  var N = 120, TAU = Math.PI * 2;
  var SANS = "Inter, 'Segoe UI', 'Noto Sans TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', sans-serif";
  var LOW = "#3f9e94", MED = "#f59e0b", HIGH = "#fb7185", CRIT = "#ef4444";
  function sevCol(s) { return s === "crit" || s === "bad" ? CRIT : s === "high" ? HIGH : s === "med" || s === "warn" ? MED : LOW; }
  function sevTxt(s) { return s === "crit" || s === "bad" ? "危急" : s === "high" ? "高" : s === "med" || s === "warn" ? "中" : "低"; }

  /* 影片渲染頁設 window.__a23Text=false：不畫文字，標籤框與文字面板一併收掉 */
  function noText() { return g.__a23Text === false; }
  function setFont(c, px, wt) { c.font = (wt || 500) + " " + px + "px " + SANS; }
  function text(c, s, x, y, px, col, al, wt, maxW) {
    setFont(c, px, wt); s = String(s);
    if (maxW && c.measureText(s).width > maxW) { while (s.length > 1 && c.measureText(s + "…").width > maxW) s = s.slice(0, -1); s += "…"; }
    c.textAlign = al || "left"; c.textBaseline = "middle"; c.fillStyle = col; c.fillText(s, x, y);
    return c.measureText(s).width;
  }
  function chipW(c, s, px, wt) { setFont(c, px, wt); return c.measureText(s).width + px * 1.1; }
  function chip(c, T, s, x, y, px, bg, bd, col, wt, al) {
    var w = chipW(c, s, px, wt), h = px * 1.7; if (noText()) return w; var x0 = al === "left" ? x : al === "right" ? x - w : x - w / 2;
    T.roundRect(c, x0, y - h / 2, w, h, px * 0.42); c.fillStyle = bg; c.fill();
    if (bd) { c.strokeStyle = bd; c.lineWidth = 1; c.stroke(); }
    text(c, s, x0 + w / 2, y + px * 0.04, px, col, "center", wt);
    return w;
  }
  function glow(c, x, y, r, col, a, T) {
    var gr = c.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, T.rgba(col, a)); gr.addColorStop(0.45, T.rgba(col, a * 0.34)); gr.addColorStop(1, T.rgba(col, 0));
    c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function bez(p, u) {
    var v = 1 - u, a = v * v * v, b = 3 * v * v * u, d = 3 * v * u * u, e = u * u * u;
    return [a * p[0] + b * p[2] + d * p[4] + e * p[6], a * p[1] + b * p[3] + d * p[5] + e * p[7]];
  }
  function curve(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); c.stroke(); }
  function hcurve(x0, y0, x1, y1) { var m = (x1 - x0) * 0.52; return [x0, y0, x0 + m, y0, x1 - m, y1, x1, y1]; }
  function lg(c, x0, y0, x1, y1, stops) { var q = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { q.addColorStop(s[0], s[1]); }); return q; }
  function comet(c, T, p, u, col, r) {
    var fade = Math.min(1, u * 8, (1 - u) * 8);
    for (var i = 0; i < 7; i++) {
      var w = u - i * 0.012; if (w < 0) break;
      var b = bez(p, w); c.fillStyle = T.rgba(i ? col : "#ffffff", (i ? 0.45 - i * 0.055 : 0.95) * fade);
      c.beginPath(); c.arc(b[0], b[1], r * (1 - i * 0.09), 0, TAU); c.fill();
    }
  }
  function mark(c, sev, x, y, r) {
    c.beginPath();
    if (sev === "crit" || sev === "bad") { c.moveTo(x, y - r * 1.25); c.lineTo(x + r * 1.25, y); c.lineTo(x, y + r * 1.25); c.lineTo(x - r * 1.25, y); }
    else if (sev === "high" || sev === "warn" || sev === "med") { c.moveTo(x, y - r * 1.1); c.lineTo(x + r * 1.1, y + r * 0.85); c.lineTo(x - r * 1.1, y + r * 0.85); }
    else c.arc(x, y, r * 0.9, 0, TAU);
    c.closePath(); c.fill();
  }
  function icon(c, k, x, y, s, col) {
    c.save(); c.translate(x, y); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(1.1, s * 0.15); c.lineCap = c.lineJoin = "round"; c.beginPath();
    if (k === "clock") { c.arc(0, 0, s * 0.8, 0, TAU); c.moveTo(0, -s * 0.42); c.lineTo(0, 0); c.lineTo(s * 0.34, s * 0.2); }
    else if (k === "doc") { c.moveTo(-s * 0.58, -s * 0.8); c.lineTo(s * 0.2, -s * 0.8); c.lineTo(s * 0.58, -s * 0.4); c.lineTo(s * 0.58, s * 0.8); c.lineTo(-s * 0.58, s * 0.8); c.closePath(); c.moveTo(-s * 0.25, 0); c.lineTo(s * 0.25, 0); c.moveTo(-s * 0.25, s * 0.35); c.lineTo(s * 0.25, s * 0.35); }
    else if (k === "db") { c.ellipse(0, -s * 0.5, s * 0.62, s * 0.26, 0, 0, TAU); c.moveTo(-s * 0.62, -s * 0.5); c.lineTo(-s * 0.62, s * 0.5); c.ellipse(0, s * 0.5, s * 0.62, s * 0.26, 0, Math.PI, 0, true); c.lineTo(s * 0.62, -s * 0.5); c.moveTo(-s * 0.62, 0); c.ellipse(0, 0, s * 0.62, s * 0.26, 0, Math.PI, 0, true); }
    else if (k === "code") { c.moveTo(-s * 0.35, -s * 0.5); c.lineTo(-s * 0.85, 0); c.lineTo(-s * 0.35, s * 0.5); c.moveTo(s * 0.35, -s * 0.5); c.lineTo(s * 0.85, 0); c.lineTo(s * 0.35, s * 0.5); }
    else if (k === "list") { for (var i = -1; i < 2; i++) { c.moveTo(-s * 0.7, i * s * 0.5); c.lineTo(-s * 0.68, i * s * 0.5); c.moveTo(-s * 0.3, i * s * 0.5); c.lineTo(s * 0.75, i * s * 0.5); } }
    else if (k === "key") { c.arc(-s * 0.38, s * 0.38, s * 0.42, 0, TAU); c.moveTo(-s * 0.08, s * 0.08); c.lineTo(s * 0.75, -s * 0.75); c.moveTo(s * 0.4, -s * 0.4); c.lineTo(s * 0.7, -s * 0.1); }
    else { c.moveTo(0, -s * 0.9); c.quadraticCurveTo(s * 0.1, -s * 0.1, s * 0.9, 0); c.quadraticCurveTo(s * 0.1, s * 0.1, 0, s * 0.9); c.quadraticCurveTo(-s * 0.1, s * 0.1, -s * 0.9, 0); c.quadraticCurveTo(-s * 0.1, -s * 0.1, 0, -s * 0.9); }
    c.stroke(); c.restore();
  }
  function disc(c, T, x, y, r, col, k) {
    c.fillStyle = lg(c, x, y - r, x, y + r, [[0, T.mix(T.V.card, col, 0.3)], [1, T.mix(T.V.card, col, 0.08)]]);
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = T.rgba(col, 0.7); c.lineWidth = 1.2; c.stroke();
    if (k) icon(c, k, x, y, r * 0.46, T.mix(col, "#ffffff", 0.45));
  }

  function frame(W, H, T) {
    var nt = noText(), small = nt || W < 540, f = small ? 13 : Math.max(16, T.infoFont(W) * 1.12), pad = Math.round(W * (small ? 0.036 : 0.03));
    return { W: W, H: H, small: small, pad: pad, fL: Math.round(f * 1.6), fM: Math.round(f), fS: Math.round(f * 0.85), top: nt ? pad : pad + Math.round(f) * 1.9, z: nt ? Math.max(1, Math.min(W, H) / 330) : 1 };
  }
  function ground(c, L, T) {
    c.fillStyle = lg(c, 0, 0, 0, L.H, [[0, T.mix(T.V.card, T.V.acc, 0.05)], [1, T.V.bg]]); c.fillRect(0, 0, L.W, L.H);
  }
  function title(c, L, T, s, r) {
    var y = L.pad + L.fM * 0.55; text(c, s, L.pad, y, L.fM, T.V.ink, "left", 600);
    text(c, L.small ? "示意" : r, L.W - L.pad, y, L.fS, T.V.dim, "right", 500);
  }

  /* 播放器：靜態層快取＋動態層 */
  function player(cv, o, T, layout, stat, dyn) {
    o = o || {}; var fps = o.fps || 12, base = null, L = null, key = "", t = 0, playing = false, last = 0, raf = 0;
    function draw() {
      var d = g.devicePixelRatio || 1, r = cv.getBoundingClientRect();
      var W = +cv.dataset.w || Math.max(1, Math.round(r.width)), H = +cv.dataset.h || Math.max(1, Math.round(r.height)), k = W + "x" + H + "@" + d;
      if (k !== key) {
        cv.width = W * d; cv.height = H * d; key = k; L = layout(W, H);
        base = document.createElement("canvas"); base.width = cv.width; base.height = cv.height;
        var b = base.getContext("2d"); b.setTransform(d, 0, 0, d, 0, 0); ground(b, L, T); stat(b, L);
      }
      var c = cv.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(base, 0, 0); c.setTransform(d, 0, 0, d, 0, 0);
      c.save(); dyn(c, L, (t % N) / N); c.restore();
      if (o.onTick) o.onTick(t, N, "Frame " + (Math.floor(t) + 1) + "/" + N);
    }
    function tick(ts) {
      if (!playing) return;
      if (last) t += (ts - last) / 1000 * fps;
      last = ts; if (t >= N) t = o.loop === false ? N - 1 : t % N;
      draw(); raf = requestAnimationFrame(tick);
    }
    function pause() { playing = false; cancelAnimationFrame(raf); }
    var ctl = { n: N, fps: fps, pause: pause, stop: pause,
      play: function () { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); },
      seek: function (x) { t = Math.max(0, Math.min(N - 1, x)); draw(); }, redraw: function () { key = ""; draw(); } };
    Object.defineProperty(ctl, "t", { get: function () { return t; } });
    Object.defineProperty(ctl, "playing", { get: function () { return playing; } });
    ctl.seek(o.t0 || 0); return ctl;
  }

  /* ================= #99 星狀感測匯流 ================= */
  var D99 = { title: "星狀感測匯流", hub: { label: "VSS" }, stations: [
    { name: "配電盤", code: "Q239001", status: "warn", value: "62 °C", angle: -148 },
    { name: "輸送機", code: "Q17097276", status: "ok", value: "1.2 m/s", angle: -32 },
    { name: "火警燈", code: "Q2994716", status: "crit", value: "迴路異常", angle: 148 },
    { name: "HVAC", code: "Q584049", status: "warn", value: "28.4 °C", angle: 90 },
    { name: "排風機", code: "Q322418", status: "ok", value: "940 rpm", angle: 32 }] };
  function stTxt(s) { return s === "ok" ? "正常" : s === "crit" ? "危急" : "警告"; }
  function starSensorHub(cv, data, o) {
    var D = Object.assign({}, D99, data || {}), T = g.A23Tex.kit(g.A23Tex.theme("#22d3ee")), V = T.V, PT = [];
    for (var i = 0; i < 620; i++) { var y = 1 - 2 * (i + 0.5) / 620, q = Math.sqrt(1 - y * y), a = i * 2.399963, j = 0.93 + 0.07 * T.hh(i, 2); PT.push([Math.cos(a) * q * j, y * j, Math.sin(a) * q * j]); }
    return player(cv, o, T, function (W, H) {
      var L = frame(W, H, T);
      L.cx = L.small ? L.W * 0.5 : L.W * 0.335; L.cy = (L.top + L.H - L.pad) / 2 + (L.small ? 0 : 2);
      L.R = L.small ? 44 * L.z : L.H * 0.158;
      var rx = L.small ? L.W * 0.365 : L.W * 0.24, ry = (L.H - L.pad - L.top) * (L.small ? 0.36 : 0.375), n = D.stations.length;
      L.st = D.stations.map(function (s, i) {
        var a = (typeof s.angle === "number" ? s.angle : -90 + 360 * i / n) * Math.PI / 180, x = L.cx + Math.cos(a) * rx, y = L.cy + Math.sin(a) * ry;
        var u = Math.atan2(y - L.cy, x - L.cx), dx = Math.cos(u), dy = Math.sin(u), P = [], m = L.small ? 9 : 15;
        for (var k = 0; k < m; k++) {
          var f = k / (m - 1) - 0.5, b = f * L.R * 1.5, e = u + f * 1.15;
          P.push([x, y, x - dx * rx * 0.3 - dy * b * 0.75, y - dy * ry * 0.3 + dx * b * 0.75, L.cx + Math.cos(e) * L.R * 1.75, L.cy + Math.sin(e) * L.R * 1.75, L.cx + Math.cos(e) * L.R * 0.98, L.cy + Math.sin(e) * L.R * 0.98]);
        }
        return { d: s, x: x, y: y, P: P, col: s.status === "ok" ? LOW : s.status === "crit" ? CRIT : MED };
      });
      return L;
    }, function (c, L) {
      var bad = D.stations.filter(function (s) { return s.status !== "ok"; }).length;
      c.globalCompositeOperation = "lighter";
      glow(c, L.cx, L.cy, L.R * 3.3, V.acc, 0.34, T);
      L.st.forEach(function (s) {
        glow(c, s.x, s.y, L.R * 0.95, s.col, s.d.status === "ok" ? 0.2 : 0.42, T);
        s.P.forEach(function (p, k) {
          var mid = 1 - Math.abs(k / (s.P.length - 1) - 0.5) * 1.5;
          c.strokeStyle = lg(c, p[0], p[1], p[6], p[7], [[0, T.rgba(s.col, 0.2 + 0.5 * mid)], [1, T.rgba(V.acc, 0.12 + 0.3 * mid)]]);
          c.lineWidth = 0.8 + mid * 0.7; c.setLineDash(s.d.status === "ok" ? [] : [9, 4]); curve(c, p);
        });
        c.setLineDash([]);
      });
      c.globalCompositeOperation = "source-over";
      L.st.forEach(function (s) { s.P.forEach(function (p, k) { if (k % 3 === 1) T.kvPort(c, p[6], p[7], s.d.status === "ok"); }); });
      var r = L.small ? 11 * L.z : 17;
      L.st.forEach(function (s) {
        c.fillStyle = T.mix(V.card, s.col, 0.2); c.beginPath(); c.arc(s.x, s.y, r, 0, TAU); c.fill(); c.strokeStyle = s.col; c.lineWidth = 1.5; c.stroke();
        c.fillStyle = T.mix(s.col, "#ffffff", 0.25); mark(c, s.d.status, s.x, s.y, r * 0.42);
        var up = s.y < L.cy - 4, y = s.y + (up ? -1 : 1) * (r + L.fS * 0.95);
        text(c, s.d.name, s.x, y, L.small ? L.fS : L.fM, V.ink, "center", 600);
      });
      title(c, L, T, D.title, "示意資料");
      if (L.small) { chip(c, T, bad + " 站異常", L.pad, L.H - L.pad - 8, L.fS, T.rgba(CRIT, 0.16), T.rgba(HIGH, 0.45), T.mix(HIGH, "#ffffff", 0.3), 600, "left"); return; }
      var x0 = L.W * 0.665, x1 = L.W - L.pad, n = D.stations.length, y0 = L.top + 74, avail = L.H - L.pad - y0, cap = Math.max(1, Math.floor(avail / 56));
      /* 站數超過可讀列數：異常優先，其餘收成一行 */
      var rows = D.stations.map(function (s, i) { return { s: s, i: i }; });
      if (n > cap) rows = rows.sort(function (a, b) { return ({ crit: 0, warn: 1, ok: 2 }[a.s.status] - { crit: 0, warn: 1, ok: 2 }[b.s.status]) || a.i - b.i; }).slice(0, cap - 1);
      var rh = Math.min(72, avail / Math.min(n, cap));
      if (rows.length < n) text(c, "另 " + (n - rows.length) + " 站", x0 + 24, y0 + rh * (rows.length + 0.5), L.fS, V.dim, "left", 500);
      text(c, String(bad), x0, L.top + 24, L.fL * 1.0, bad ? T.mix(HIGH, "#ffffff", 0.15) : V.ink, "left", 600);
      var bw = chipW(c, "", L.fL) * 0 + (setFont(c, L.fL, 600), c.measureText(String(bad)).width);
      text(c, "站異常，共 " + n + " 站", x0 + bw + 10, L.top + 27, L.fM, V.txt, "left", 500);
      rows.forEach(function (row, ri) {
        var s = row.s, i = row.i, y = y0 + rh * ri, m = y + rh * 0.5, col = L.st[i].col;
        c.fillStyle = lg(c, x0, 0, x1, 0, [[0, T.rgba(V.acc3, 0.16)], [1, T.rgba(V.acc3, 0)]]); c.fillRect(x0, y, x1 - x0, 1); T.specEdge(c, x0, y, 24, 0.22);
        c.fillStyle = col; mark(c, s.status, x0 + 7, m - L.fS * 0.72, 6);
        text(c, s.name, x0 + 24, m - L.fS * 0.72, L.fM, V.ink, "left", 600, 92);
        text(c, stTxt(s.status) + (s.code && x1 - x0 > 250 ? " · " + s.code : ""), x0 + 24, m + L.fS * 0.82, L.fS, V.dim, "left", 500, 138);
        text(c, s.value || "—", x1, m - L.fS * 0.72, L.fM, s.status === "ok" ? V.txt : T.mix(col, "#ffffff", 0.3), "right", 600, 110);
        var sx = x1 - 100, base = m + rh * 0.3, pts = [];
        for (var k = 0; k < 22; k++) { var v = 0.25 + 0.3 * T.hh(i * 40 + k, 6) + (s.status === "ok" ? 0 : Math.pow(k / 21, 3) * 0.55); pts.push([sx + k * 100 / 21, base - v * rh * 0.32]); }
        c.beginPath(); pts.forEach(function (p, k) { c[k ? "lineTo" : "moveTo"](p[0], p[1]); }); c.strokeStyle = T.rgba(col, 0.95); c.lineWidth = 1.5; c.stroke();
        c.lineTo(x1, base); c.lineTo(sx, base); c.closePath(); c.fillStyle = lg(c, 0, base - rh * 0.32, 0, base, [[0, T.rgba(col, 0.3)], [1, T.rgba(col, 0)]]); c.fill();
      });
    }, function (c, L, ph) {
      c.globalCompositeOperation = "lighter";
      L.st.forEach(function (s, i) {
        var bad = s.d.status !== "ok", m = L.small ? 5 : 9;
        for (var k = 0; k < m; k++) comet(c, T, s.P[(k * 4 + i) % s.P.length], (ph * (bad ? 4 : 2) + k / m + i * 0.13) % 1, s.col, L.small ? 1.5 : 2.1);
      });
      c.globalCompositeOperation = "source-over";
      var R = L.R, ca = Math.cos(ph * TAU), sa = Math.sin(ph * TAU);
      c.fillStyle = (function () { var q = c.createRadialGradient(L.cx - R * 0.3, L.cy - R * 0.4, 0, L.cx, L.cy, R); q.addColorStop(0, T.mix(V.bg, V.acc, 0.3)); q.addColorStop(1, T.mix(V.bg, V.acc, 0.07)); return q; })();
      c.beginPath(); c.arc(L.cx, L.cy, R, 0, TAU); c.fill();
      PT.forEach(function (p) {
        var x = p[0] * ca + p[2] * sa, z = p[2] * ca - p[0] * sa, d = (z + 1) / 2, s = (L.small ? 0.7 : 1) + d * (L.small ? 0.8 : 1.3);
        c.fillStyle = T.rgba(d > 0.8 ? V.acc3 : V.acc, 0.12 + d * d * 0.85); c.fillRect(L.cx + x * R - s / 2, L.cy + p[1] * R - s / 2, s, s);
      });
      c.strokeStyle = T.rgba(V.acc2, 0.55); c.lineWidth = 1.2; c.beginPath(); c.arc(L.cx, L.cy, R, 0, TAU); c.stroke();
      chip(c, T, (D.hub && D.hub.label) || "HUB", L.cx, L.cy, L.fM, T.rgba(V.bg, 0.8), T.rgba(V.acc2, 0.4), V.ink, 600);
    });
  }

  A23.starSensorHub = starSensorHub;
})(window);
