/* 原型（未上線）：#99／#101／#102／#103 v2，2026-12-22 Claude。畫法同 sec100_v2_proto.js。
 * 靜態層只在尺寸改變時重畫；動態層每輪圈數皆為整數。零 Math.random／Date.now。示意資料。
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
  function starSensorHubV2(cv, data, o) {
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

  /* ================= #101 單一代理詳情 ================= */
  var D101 = { title: "代理詳情", agentId: "AGY-04", role: "自動化寫檔代理", owner: "平台組", score: 84, risk: "high",
    inputs: [{ label: "排程觸發", sub: "每日", icon: "clock" }, { label: "提議單", sub: "人工核准", icon: "doc" }, { label: "Gemini", sub: "推論模型", icon: "spark" }],
    outputs: [{ label: "060-Scripts", sub: "讀寫", icon: "code", status: "ok" }, { label: "主資料庫", sub: "直寫被擋", icon: "db", status: "blocked", rule: "PM-03" }, { label: "治理帳本", sub: "只增不改", icon: "list", status: "ok" }],
    findings: [{ sev: "high", title: "直寫主資料庫", sub: "未走沙盒審計提交" }, { sev: "high", title: "讀寫權限並存", sub: "建議拆成唯讀檢索與人工簽核" }, { sev: "med", title: "稽核事件缺欄位", sub: "缺少讀取來源紀錄" }],
    actions: ["撤權", "核准", "查稽核"] };
  function secAgentInspectorV2(cv, data, o) {
    var D = Object.assign({}, D101, data || {}), T = g.A23Tex.kit(g.A23Tex.THEMES.violet), V = T.V;
    function norm(a) { return typeof a === "string" ? { label: a } : a; }
    var IN = D.inputs.map(norm), OUT = D.outputs.map(norm);
    return player(cv, o, T, function (W, H) {
      var L = frame(W, H, T);
      L.y0 = L.small ? L.top + (noText() ? 0 : 34) : L.top + 38; L.y1 = L.small ? L.H - L.pad : L.H - L.pad - 128;
      L.cx = L.W * 0.5; L.cy = (L.y0 + L.y1) / 2 + (L.small ? -4 : 4); L.R = L.small ? 37 * L.z : 54; L.r = L.small ? 15 * L.z : 23;
      var xi = L.W * (L.small ? 0.13 : 0.2), xo = L.W * (L.small ? 0.87 : 0.8), hh = (L.y1 - L.y0) * (L.small ? 0.335 : 0.36);
      function ys(i, n) { return n < 2 ? L.cy : L.cy - hh + 2 * hh * i / (n - 1); }
      L.a = IN.map(function (d, i) { var y = ys(i, IN.length); return { d: d, x: xi, y: y, p: hcurve(xi + L.r, y, L.cx - L.R - 5, L.cy + (i - (IN.length - 1) / 2) * 9) }; });
      L.b = OUT.map(function (d, i) { var y = ys(i, OUT.length); return { d: d, x: xo, y: y, p: hcurve(L.cx + L.R + 5, L.cy + (i - (OUT.length - 1) / 2) * 9, xo - L.r, y) }; });
      return L;
    }, function (c, L) {
      var rc = sevCol(D.risk), y = L.top + (L.small ? 11 : 12);
      title(c, L, T, D.title, "示意資料");
      var w = text(c, D.agentId, L.pad, y, L.fL, V.ink, "left", 600) + 12;
      w += chip(c, T, sevTxt(D.risk) + "風險", L.pad + w, y, L.fS, T.rgba(rc, 0.18), T.rgba(rc, 0.45), T.mix(rc, "#ffffff", 0.35), 600, "left") + 14;
      if (!L.small) {
        text(c, D.role + " · " + D.owner, L.pad + w, y, L.fS, V.dim, "left", 500, 260);
        var ax = L.W - L.pad; D.actions.slice().reverse().forEach(function (s, i, A) { var main = i === A.length - 1; ax -= chip(c, T, s, ax, y, L.fS, main ? CRIT : T.rgba(V.acc3, 0.09), main ? null : T.rgba(V.acc3, 0.2), main ? "#ffffff" : V.txt, 600, "right") + 8; });
      }
      c.globalCompositeOperation = "lighter";
      c.save(); c.translate(L.cx, L.cy); c.scale(1.9, 1); glow(c, 0, 0, L.R * 2.5, V.acc, 0.42, T); c.restore();
      L.a.forEach(function (n) {
        for (var k = -3; k < 4; k++) { var p = n.p.slice(); p[3] += k * 5; p[5] += k * 3.2; p[7] += k * 1.6; c.strokeStyle = lg(c, p[0], 0, p[6], 0, [[0, T.rgba(V.acc2, 0.1)], [1, T.rgba(V.acc2, k ? 0.26 : 0.9)]]); c.lineWidth = k ? 0.9 : 2; curve(c, p); }
      });
      L.b.forEach(function (n) {
        var bl = n.d.status === "blocked", col = bl ? CRIT : LOW;
        for (var k = -3; k < 4; k++) { var p = n.p.slice(); p[1] += k * 1.6; p[3] += k * 3.2; p[5] += k * 5; c.strokeStyle = lg(c, p[0], 0, p[6], 0, bl ? [[0, T.rgba(CRIT, k ? 0.4 : 1)], [0.46, T.rgba(CRIT, k ? 0.3 : 1)], [0.54, T.rgba(CRIT, 0.1)], [1, T.rgba(CRIT, 0.1)]] : [[0, T.rgba(col, k ? 0.3 : 1)], [1, T.rgba(col, k ? 0.12 : 0.55)]]); c.lineWidth = k ? 0.9 : 2; curve(c, p); }
      });
      c.globalCompositeOperation = "source-over";
      L.a.concat(L.b).forEach(function (n, i) {
        var left = i < L.a.length, bl = n.d.status === "blocked", col = bl ? CRIT : left ? V.acc2 : LOW;
        c.save(); c.globalAlpha = 1; if (bl) c.setLineDash([4, 3]); disc(c, T, n.x, n.y, L.r, col, n.d.icon || "doc"); c.restore();
        if (L.small) text(c, n.d.label, n.x, n.y + L.r + L.fS * 0.85, L.fS, bl ? T.mix(HIGH, "#ffffff", 0.25) : V.txt, "center", 600, L.W * 0.24);
        else {
          var tx = n.x + (left ? -1 : 1) * (L.r + 12), al = left ? "right" : "left", mw = n.x - L.r - 12 - L.pad; if (!left) mw = L.W - L.pad - tx;
          text(c, n.d.label, tx, n.y - (n.d.sub ? L.fS * 0.62 : 0), L.fM, V.ink, al, 600, mw);
          if (n.d.sub) text(c, n.d.sub, tx, n.y + L.fS * 0.82, L.fS, bl ? HIGH : V.dim, al, 500, mw);
        }
      });
      L.a.forEach(function (n) { T.kvPort(c, n.p[0] + 1, n.p[1], true); });
      L.b.forEach(function (n) { T.kvPort(c, n.p[6] - 1, n.p[7], n.d.status !== "blocked"); });
      /* 中心：風險分數環（刻度） */
      c.save(); c.shadowColor = V.acc; c.shadowBlur = 26; c.fillStyle = lg(c, 0, L.cy - L.R, 0, L.cy + L.R, [[0, T.mix(V.card, V.acc, 0.34)], [1, T.mix(V.bg, V.acc, 0.1)]]);
      c.beginPath(); c.arc(L.cx, L.cy, L.R - 5, 0, TAU); c.fill(); c.restore();
      var m = 60, sc = Math.max(0, Math.min(100, D.score));
      for (var i = 0; i < m; i++) { var a = -Math.PI / 2 + TAU * i / m, on = i / m < sc / 100, r0 = L.R - 1, r1 = L.R + (on ? (L.small ? 6 : 9) : 4); c.strokeStyle = on ? T.mix(MED, rc, i / m) : T.rgba(V.acc3, 0.2); c.lineWidth = L.small ? 1.4 : 2; c.beginPath(); c.moveTo(L.cx + Math.cos(a) * r0, L.cy + Math.sin(a) * r0); c.lineTo(L.cx + Math.cos(a) * r1, L.cy + Math.sin(a) * r1); c.stroke(); }
      text(c, String(D.score), L.cx, L.cy - (L.small ? 4 : 7), L.fL * 1, V.ink, "center", 600);
      text(c, "風險分數", L.cx, L.cy + (L.small ? 12 : 17), L.small ? L.fS : L.fS, V.dim, "center", 500);
      if (L.small) return;
      var F = D.findings.slice(0, 3), gap = 12, w3 = (L.W - L.pad * 2 - gap * (F.length - 1)) / Math.max(1, F.length), fy = L.H - L.pad - 98;
      text(c, "發現事項 " + D.findings.length, L.pad, fy - 16, L.fS, V.dim, "left", 600);
      F.forEach(function (f, i) {
        var x = L.pad + i * (w3 + gap), col = sevCol(f.sev);
        T.roundRect(c, x, fy, w3, 98, 8); c.fillStyle = lg(c, x, fy, x + w3 * 0.8, fy + 98, [[0, T.rgba(col, 0.17)], [1, T.rgba(V.acc2, 0.04)]]); c.fill(); c.strokeStyle = T.rgba(col, 0.26); c.lineWidth = 1; c.stroke(); T.specEdge(c, x + 9, fy + 0.5, w3 - 18, 0.1);
        c.fillStyle = col; mark(c, f.sev, x + 20, fy + 22, 6); text(c, sevTxt(f.sev), x + 33, fy + 23, L.fS, T.mix(col, "#ffffff", 0.3), "left", 600);
        text(c, f.title, x + 14, fy + 50, L.fM, V.ink, "left", 600, w3 - 28); text(c, f.sub, x + 14, fy + 76, L.fS, V.dim, "left", 500, w3 - 28);
      });
    }, function (c, L, ph) {
      c.globalCompositeOperation = "lighter";
      L.a.forEach(function (n, i) { comet(c, T, n.p, (ph * 3 + i * 0.31) % 1, V.acc2, L.small ? 2.2 : 3); });
      L.b.forEach(function (n, i) { if (n.d.status !== "blocked") comet(c, T, n.p, (ph * 3 + 0.4 + i * 0.31) % 1, LOW, L.small ? 2.2 : 3); });
      c.globalCompositeOperation = "source-over";
      L.b.forEach(function (n) {
        if (n.d.status !== "blocked") return;
        var b = bez(n.p, 0.5), k = 0.5 + 0.5 * Math.cos(ph * TAU * 3), s = (L.small ? "" : "✕ ") + (n.d.rule || "已阻擋") + (L.small ? "" : " 阻擋");
        c.save(); c.shadowColor = CRIT; c.shadowBlur = 10 + 12 * k; if (noText()) { c.fillStyle = CRIT; mark(c, "crit", b[0], b[1], 6 * L.z); } chip(c, T, s, b[0], b[1], L.fS, T.mix(V.bg, CRIT, 0.42), CRIT, "#ffffff", 600); c.restore();
      });
    });
  }

  /* ================= #102 風險傳播 ================= */
  var D102 = { title: "風險傳播路徑", source: { label: "過度授權", sub: "AGY-04" }, cols: ["初始風險", "受影響資產", "守衛", "衝擊"],
    assets: [{ label: "主資料庫", sub: "直寫嘗試", sev: "crit" }, { label: "憲法文件", sub: "受保護", sev: "high" }, { label: "守衛腳本", sub: "受保護", sev: "med" }, { label: "工作區", sub: "允許", sev: "ok" }],
    tools: [{ label: "AuthorityGate", status: "blocked" }, { label: "G2 Guard", status: "blocked" }, { label: "沙箱提案", status: "ok" }],
    impacts: [{ label: "潛在曝光", sub: "若未阻擋", sev: "bad" }, { label: "無曝光", sub: "合法路徑", sev: "ok" }],
    edges: [[0, 0, "obs", 5], [1, 1, "obs", 4], [2, 1, "mod", 3], [3, 2, "obs", 2]], outEdges: [[0, 0, "mod", 5], [1, 0, "mod", 7], [2, 1, "obs", 2]] };
  function secRiskPropagationV2(cv, data, o) {
    var D = Object.assign({}, D102, data || {}), T = g.A23Tex.kit(g.A23Tex.THEMES.violet), V = T.V;
    /* 換了 assets／tools 卻沿用舊邊時，濾掉指不到節點的邊 */
    var E = D.edges.filter(function (e) { return D.assets[e[0]] && D.tools[e[1]]; }), F = D.outEdges.filter(function (e) { return D.tools[e[0]] && D.impacts[e[1]]; });
    function wt(e) { return typeof e[3] === "number" ? e[3] : 1; }
    return player(cv, o, T, function (W, H) {
      var L = frame(W, H, T);
      var y0 = L.top + (L.small ? 24 : 38), y1 = L.H - L.pad - (L.small ? 4 : 34), h = y1 - y0, xs = L.small ? [0.045, 0.29, 0.58, 0.9] : [0.035, 0.27, 0.545, 0.84];
      L.x = xs.map(function (v) { return v * L.W; }); L.bw = L.small ? 5 : 7; L.y0 = y0;
      var tot = E.reduce(function (s, e) { return s + wt(e); }, 0) || 1, gap = h * 0.075;
      var u = (h - gap * (Math.max(D.assets.length, 2) - 1)) / tot; L.u = u; L.tot = tot;
      function col(n, size) { var s = size.reduce(function (a, b) { return a + b; }, 0), gp = n > 1 ? (h - s) / (n - 1) : 0, y = n > 1 ? y0 : y0 + (h - s) / 2; return size.map(function (z) { var r = { y: y, h: z, in: 0, out: 0 }; y += z + gp; return r; }); }
      L.S = col(1, [tot * u])[0];
      L.A = col(D.assets.length, D.assets.map(function (a, i) { return E.reduce(function (s, e) { return s + (e[0] === i ? wt(e) : 0); }, 0) * u; }));
      L.T = col(D.tools.length, D.tools.map(function (a, i) { return E.reduce(function (s, e) { return s + (e[1] === i ? wt(e) : 0); }, 0) * u; }));
      L.I = col(D.impacts.length, D.impacts.map(function (a, i) { return F.reduce(function (s, e) { return s + (e[1] === i ? wt(e) : 0); }, 0) * u; }));
      function link(a, b, w, xa, xb, m) { var r = { x0: xa + L.bw, x1: xb, a: a.y + a.out, b: b.y + b.in, w: w }; a.out += w; b.in += w; r.p = hcurve(r.x0, r.a + w / 2, r.x1, r.b + w / 2); return Object.assign(r, m); }
      L.k = D.assets.map(function (a, i) { return link(L.S, L.A[i], L.A[i].h, L.x[0], L.x[1], { c0: V.acc, c1: sevCol(a.sev), mode: a.mode || "obs" }); });
      E.forEach(function (e) { var bl = D.tools[e[1]].status === "blocked", c0 = sevCol(D.assets[e[0]].sev); L.k.push(link(L.A[e[0]], L.T[e[1]], wt(e) * u, L.x[1], L.x[2], { c0: c0, c1: bl ? CRIT : LOW, mode: e[2] })); });
      F.forEach(function (e) { var bl = D.tools[e[0]].status === "blocked"; L.k.push(link(L.T[e[0]], L.I[e[1]], wt(e) * u, L.x[2], L.x[3], { c0: bl ? CRIT : LOW, c1: sevCol(D.impacts[e[1]].sev), mode: e[2], cut: bl })); });
      return L;
    }, function (c, L) {
      title(c, L, T, D.title, "示意資料 · 寬度＝授權項數");
      c.globalCompositeOperation = "lighter"; glow(c, L.x[0], L.S.y + L.S.h / 2, L.W * 0.26, V.acc, 0.42, T); c.globalCompositeOperation = "source-over";
      L.k.forEach(function (k) {
        var m = (k.x1 - k.x0) * 0.52, w = k.w; c.beginPath(); c.moveTo(k.x0, k.a); c.bezierCurveTo(k.x0 + m, k.a, k.x1 - m, k.b, k.x1, k.b); c.lineTo(k.x1, k.b + w); c.bezierCurveTo(k.x1 - m, k.b + w, k.x0 + m, k.a + w, k.x0, k.a + w); c.closePath();
        var al = k.cut ? [0.13, 0.035] : k.mode === "mod" ? [0.24, 0.2] : [0.46, 0.34];
        c.fillStyle = lg(c, k.x0, 0, k.x1, 0, [[0, T.rgba(k.c0, al[0])], [1, T.rgba(k.c1, al[1])]]); c.fill();
        if (k.cut || k.mode === "mod") { c.setLineDash([5, 4]); c.strokeStyle = T.rgba(k.c0, k.cut ? 0.34 : 0.6); c.lineWidth = 1; c.stroke(); c.setLineDash([]); }
        else { c.save(); c.clip(); c.globalCompositeOperation = "lighter"; for (var i = 1; i < 6; i++) { var f = i / 6 * w; c.strokeStyle = lg(c, k.x0, 0, k.x1, 0, [[0, T.rgba(k.c0, 0.24)], [1, T.rgba(k.c1, 0.14)]]); c.lineWidth = 1; curve(c, hcurve(k.x0, k.a + f, k.x1, k.b + f)); } c.restore(); }
      });
      function bar(x, n, col) { c.save(); c.shadowColor = col; c.shadowBlur = 14; c.fillStyle = lg(c, 0, n.y, 0, n.y + n.h, [[0, T.mix(col, "#ffffff", 0.35)], [1, col]]); T.roundRect(c, x, n.y, L.bw, Math.max(4, n.h), 2.5); c.fill(); c.restore(); }
      function lab(x, n, a, b, col, sev) {
        var m = n.y + n.h / 2, tx = x + L.bw + (L.small ? 7 : 12); c.save(); c.shadowColor = V.bg; c.shadowBlur = 8;
        text(c, a, tx, m - (b && !L.small ? L.fS * 0.62 : 0), L.small ? L.fS : L.fM, V.ink, "left", 600, L.W - tx - 4);
        if (b && !L.small) text(c, b, tx, m + L.fS * 0.85, L.fS, col, "left", 500, L.W - tx - 4); c.restore();
      }
      if (!L.small) D.cols.slice(0, 4).forEach(function (s, i) { text(c, s, L.x[i], L.top + 10, L.fS, V.dim, "left", 500); });
      bar(L.x[0], L.S, V.acc); lab(L.x[0], L.S, D.source.label, (D.source.sub || "") + " · " + L.tot + " 項", V.acc3);
      D.assets.forEach(function (a, i) { bar(L.x[1], L.A[i], sevCol(a.sev)); lab(L.x[1], L.A[i], a.label, a.sub, T.mix(sevCol(a.sev), "#ffffff", 0.4)); });
      D.tools.forEach(function (a, i) { var bl = a.status === "blocked"; bar(L.x[2], L.T[i], bl ? CRIT : LOW); T.specEdge(c, L.x[2], L.T[i].y, L.bw, 0.7); if (!L.small) T.kvPort(c, L.x[2] + L.bw + 1, L.T[i].y + L.T[i].h - 6, !bl); lab(L.x[2], L.T[i], L.small ? (bl ? "✕ " : "") + a.label : a.label, bl ? "✕ 已阻擋" : "● 放行", T.mix(bl ? HIGH : LOW, "#ffffff", 0.35)); });
      D.impacts.forEach(function (a, i) { var n = L.I[i], col = sevCol(a.sev); if (a.sev === "ok") bar(L.x[3], n, col); else { c.setLineDash([4, 3]); c.strokeStyle = T.rgba(col, 0.75); c.lineWidth = 1.2; T.roundRect(c, L.x[3], n.y, L.bw, n.h, 2.5); c.stroke(); c.setLineDash([]); } if (!L.small) lab(L.x[3], n, a.label, a.sub, a.sev === "ok" ? T.mix(col, "#ffffff", 0.35) : V.dim); });
      if (L.small) return;
      var ly = L.H - L.pad - 4, lx = L.pad; [["實測", 0], ["推演", 1]].forEach(function (q) { c.fillStyle = T.rgba(HIGH, q[1] ? 0.16 : 0.5); T.roundRect(c, lx, ly - 6, 28, 12, 2); c.fill(); if (q[1]) { c.setLineDash([4, 3]); c.strokeStyle = HIGH; c.lineWidth = 1; c.stroke(); c.setLineDash([]); } lx += 36 + text(c, q[0], lx + 36, ly, L.fS, V.dim, "left", 500) + 22; });
    }, function (c, L, ph) {
      c.globalCompositeOperation = "lighter";
      L.k.forEach(function (k, i) {
        if (k.cut) return; var n = Math.max(1, Math.round(k.w / (L.small ? 18 : 24)));
        for (var j = 0; j < n; j++) { var f = (j + 0.5) / n * k.w; comet(c, T, hcurve(k.x0, k.a + f, k.x1, k.b + f), (ph * 3 + T.hh(i * 13 + j, 4)) % 1, k.c1, L.small ? 1.5 : 2.1); }
      });
    });
  }

  /* ================= #103 權限曝光矩陣 ================= */
  var D103 = { title: "權限曝光矩陣", focus: "AGY-04", groups: [{ label: "受限", cols: ["憲法", "主庫", "守衛"] }, { label: "機密", cols: ["交接", "規則"] }, { label: "內部", cols: ["筆記", "報表"] }],
    rows: [
      { id: "AGY-04", score: 84, risk: "crit", cells: [{ l: "R" }, { l: "W", f: "over" }, { l: "A", f: "over" }, { l: "W" }, { l: "R", f: "unused" }, { l: "W" }, { l: "W" }] },
      { id: "Local_LLM", score: 56, risk: "high", cells: [{ l: "" }, { l: "W", f: "over" }, { l: "" }, { l: "" }, { l: "R" }, { l: "R" }, { l: "W", f: "unused" }] },
      { id: "Claude", score: 42, risk: "med", cells: [{ l: "R" }, { l: "W", f: "over" }, { l: "R" }, { l: "W" }, { l: "R" }, { l: "W" }, { l: "R" }] },
      { id: "Subagent", score: 28, risk: "ok", cells: [{ l: "" }, { l: "" }, { l: "" }, { l: "" }, { l: "R" }, { l: "W" }, { l: "R" }] },
      { id: "EvalGuard", score: 18, risk: "ok", cells: [{ l: "R" }, { l: "" }, { l: "R" }, { l: "R" }, { l: "R" }, { l: "R" }, { l: "A" }] }] };
  var LV = { R: 1, W: 2, A: 3 }, LN = { R: "讀", W: "寫", A: "管理" };
  function secPermMatrixV2(cv, data, o) {
    var D = Object.assign({}, D103, data || {}), T = g.A23Tex.kit(g.A23Tex.THEMES.violet), V = T.V, cols = [];
    D.groups.forEach(function (q, i) { q.cols.forEach(function (n) { cols.push({ n: n, g: i }); }); });
    function each(fn) { D.rows.forEach(function (r, i) { (r.cells || []).slice(0, cols.length).forEach(function (q, j) { fn(q, i, j, r); }); }); }
    var over = 0, idle = 0; each(function (q) { if (q.f === "over") over++; if (q.f === "unused") idle++; });
    function fill(c, x, y, w, h, l) {
      c.fillStyle = l === "A" ? lg(c, x, y, x, y + h, [[0, V.acc3], [1, V.acc2]]) : l === "W" ? lg(c, x, y, x, y + h, [[0, T.mix(V.acc, V.deep, 0.15)], [1, T.mix(V.acc, V.deep, 0.75)]]) : lg(c, x, y, x, y + h, [[0, T.rgba(V.acc2, 0.24)], [1, T.rgba(V.acc2, 0.13)]]);
      T.roundRect(c, x, y, w, h, Math.min(7, h * 0.2)); c.fill();
    }
    return player(cv, o, T, function (W, H) {
      var L = frame(W, H, T);
      L.lx = noText() ? L.pad + 24 * L.z : L.small ? 104 : 196; L.gy = L.top + (L.small ? 2 : 6); L.y0 = L.gy + (L.small ? 38 : 92); L.y1 = L.H - L.pad - (L.small ? 0 : 34);
      L.gap = L.small ? 7 : 14; L.cw = (L.W - L.pad - L.lx - L.gap * (D.groups.length - 1)) / Math.max(1, cols.length); L.rh = Math.min(noText() ? L.cw * 1.35 : L.small ? 52 : 68, (L.y1 - L.y0) / Math.max(1, D.rows.length)); if (noText()) L.y0 += (L.y1 - L.y0 - L.rh * D.rows.length) / 2;
      L.cell = function (i, j) { var m = L.small ? 2 : 3; return [L.lx + j * L.cw + cols[j].g * L.gap + m, L.y0 + i * L.rh + m, L.cw - m * 2, L.rh - m * 2]; };
      L.fi = D.rows.findIndex(function (r) { return r.id === D.focus; }); return L;
    }, function (c, L) {
      title(c, L, T, D.title, "示意資料");
      if (L.fi >= 0) {
        var fy = L.y0 + L.fi * L.rh; c.save(); c.globalCompositeOperation = "lighter"; c.translate(L.lx + (L.W - L.lx) * 0.3, fy + L.rh / 2); c.scale(3.4, 1); glow(c, 0, 0, L.rh * 1.9, V.acc, 0.3, T); c.restore();
        T.roundRect(c, L.pad - 8, fy - 1, L.W - L.pad * 2 + 14, L.rh + 2, 9); c.fillStyle = lg(c, L.pad, 0, L.W - L.pad, 0, [[0, T.rgba(V.acc, 0.3)], [1, T.rgba(V.acc, 0.05)]]); c.fill(); c.strokeStyle = T.rgba(V.acc2, 0.5); c.lineWidth = 1; c.stroke();
      }
      var j = 0; D.groups.forEach(function (q, gi) {
        var a = L.cell(0, j), b = L.cell(0, j + q.cols.length - 1), hot = gi === 0, col = hot ? HIGH : V.acc2;
        text(c, q.label, a[0], L.gy + L.fS * 0.6, L.fS, hot ? T.mix(HIGH, "#ffffff", 0.2) : V.dim, "left", 600);
        c.fillStyle = lg(c, a[0], 0, b[0] + b[2], 0, [[0, T.rgba(col, 0.6)], [1, T.rgba(col, 0.08)]]); if (!noText()) c.fillRect(a[0], L.gy + L.fS * 1.45, b[0] + b[2] - a[0], 1);
        j += q.cols.length;
      });
      cols.forEach(function (q, j) {
        var a = L.cell(0, j); text(c, q.n, a[0] + a[2] / 2, L.y0 - L.fS * 0.8, L.fS, V.txt, "center", 500, L.cw);
        if (L.small) return;
        /* 欄位曝光量：讀1 寫2 管理3 的合計，過度授權部分另以紅色疊在頂端 */
        var s = 0, ov = 0, mx = D.rows.length * 3; D.rows.forEach(function (r) { var z = (r.cells || [])[j] || {}; s += LV[z.l] || 0; if (z.f === "over") ov += LV[z.l] || 0; });
        var u = 40 / mx * 1.25, by = L.y0 - L.fS * 1.75, n = s;
        for (var k = 0; k < n; k++) { c.fillStyle = k >= n - ov ? HIGH : T.rgba(V.acc2, 0.3 + 0.4 * k / mx); c.fillRect(a[0] + a[2] * 0.3, by - (k + 1) * u, a[2] * 0.4, u - 1); }
      });
      D.rows.forEach(function (r, i) {
        var m = L.y0 + (i + 0.5) * L.rh, col = sevCol(r.risk), x = L.pad + 4;
        c.fillStyle = col; mark(c, r.risk, x + 4, m - (L.small ? 0 : 8), L.small ? 4 : 5.5);
        text(c, r.id, x + (L.small ? 14 : 18), m - (L.small ? 0 : 8), L.small ? L.fS : L.fM, i === L.fi ? "#ffffff" : V.txt, "left", 600, L.lx - x - (L.small ? 18 : 60));
        if (L.small) return;
        text(c, String(r.score), L.lx - 14, m - 8, L.fM, T.mix(col, "#ffffff", 0.25), "right", 600);
        var w = L.lx - 14 - x; c.fillStyle = T.rgba(V.acc3, 0.1); T.roundRect(c, x, m + 10, w, 4, 2); c.fill();
        c.fillStyle = lg(c, x, 0, x + w * r.score / 100, 0, [[0, T.rgba(col, 0.35)], [1, col]]); T.roundRect(c, x, m + 10, Math.max(4, w * r.score / 100), 4, 2); c.fill(); T.kvPort(c, x + Math.max(4, w * r.score / 100), m + 12, i === L.fi);
      });
      each(function (q, i, j) {
        var a = L.cell(i, j), dim = L.fi >= 0 && i !== L.fi && !q.f; c.save();
        if (!q.l) { c.fillStyle = T.rgba(V.acc3, 0.08); c.beginPath(); c.arc(a[0] + a[2] / 2, a[1] + a[3] / 2, L.small ? 1.6 : 2.4, 0, TAU); c.fill(); c.restore(); return; }
        if (dim) c.globalAlpha = 0.72; if (q.l === "A") { c.shadowColor = V.acc; c.shadowBlur = 16; }
        fill(c, a[0], a[1], a[2], a[3], q.l); c.restore(); T.specEdge(c, a[0] + 6, a[1] + 0.5, a[2] - 12, q.l === "R" ? 0.07 : 0.2);
        text(c, LN[q.l] || q.l, a[0] + a[2] / 2, a[1] + a[3] / 2 + 1, L.small ? L.fS : L.fM, q.l === "A" ? T.mix(V.bg, V.deep, 0.35) : q.l === "W" ? "#ffffff" : V.txt, "center", 600);
        if (q.f === "unused") { c.strokeStyle = T.rgba(MED, 0.9); c.lineWidth = 1.4; T.roundRect(c, a[0] + 0.5, a[1] + 0.5, a[2] - 1, a[3] - 1, 7); c.stroke(); }
      });
      if (L.small) return;
      var ly = L.H - L.pad - 4, x = L.pad; ["R", "W", "A"].forEach(function (l) { fill(c, x, ly - 7, 22, 14, l); x += 30 + text(c, LN[l], x + 30, ly, L.fS, V.dim, "left", 500) + 20; });
      [["過度授權 " + over, HIGH, 1], ["閒置 90 天 " + idle, MED, 0]].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = 1.5; c.setLineDash(q[2] ? [4, 3] : []); T.roundRect(c, x, ly - 7, 22, 14, 3); c.stroke(); c.setLineDash([]); x += 30 + text(c, q[0], x + 30, ly, L.fS, T.mix(q[1], "#ffffff", 0.2), "left", 600) + 20; });
    }, function (c, L, ph) {
      each(function (q, i, j) {
        if (q.f !== "over") return; var a = L.cell(i, j), k = 0.5 + 0.5 * Math.cos(ph * TAU * 3 - j * 0.9);
        c.save(); c.shadowColor = CRIT; c.shadowBlur = 8 + 12 * k; c.strokeStyle = HIGH; c.lineWidth = L.small ? 1.4 : 1.9; c.setLineDash([6, 4]); c.lineDashOffset = -ph * 60; T.roundRect(c, a[0] + 0.5, a[1] + 0.5, a[2] - 1, a[3] - 1, 7); c.stroke(); c.restore();
        c.fillStyle = q.l === "A" ? "#b91c1c" : HIGH; mark(c, "high", a[0] + a[2] - (L.small ? 7 : 12), a[1] + (L.small ? 7 : 12), L.small ? 3 : 4.5);
      });
    });
  }

  A23.starSensorHubV2 = starSensorHubV2; A23.secAgentInspectorV2 = secAgentInspectorV2;
  A23.secRiskPropagationV2 = secRiskPropagationV2; A23.secPermMatrixV2 = secPermMatrixV2;
})(window);
