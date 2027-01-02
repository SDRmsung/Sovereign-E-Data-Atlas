/* 原型（未上線）：#100 secAgentOverview v2 質感樣板，2026-12-22 Claude
 * 目的：定 SEC 系列的質感基準；用戶認可後才走 sandbox_run.py propose 併入 a23_charts_secgov.js。
 * 資料語義：每個小點＝1 項授權（示意資料）；KPI 全部由 clusters 計算，不另寫死。
 * data: { title, hub:{label,unit,assets}, focus:{cluster,label}, clusters:[{name,agents,angle,low,med,high,crit}] }
 * 靜態層只在尺寸改變時重畫；動態層只畫聚焦流與脈衝。零 Math.random／Date.now。
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || (g.A23Charts = {});
  var N = 120, TAU = Math.PI * 2;
  var SANS = "Inter, 'Segoe UI', 'Noto Sans TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', sans-serif";
  var LOW = "#3f9e94", MED = "#f59e0b", HIGH = "#fb7185", CRIT = "#ef4444";
  var RISK = { low: LOW, med: MED, high: HIGH, crit: CRIT };

  var DEMO = {
    title: "代理安全總覽",
    hub: { label: "受限資料", unit: "項資產", assets: 14 },
    focus: { cluster: 1, label: "AGY-04" },
    clusters: [
      { name: "Claude", agents: 3, angle: -148, low: 34, med: 6, high: 2, crit: 0 },
      { name: "AGY", agents: 4, angle: -28, low: 40, med: 10, high: 6, crit: 2 },
      { name: "子代理", agents: 2, angle: 32, low: 24, med: 4, high: 1, crit: 0 },
      { name: "排程", agents: 1, angle: 90, low: 15, med: 3, high: 1, crit: 0 },
      { name: "地端模型", agents: 2, angle: 148, low: 22, med: 5, high: 3, crit: 1 },
      { name: "守衛", agents: 1, angle: -90, low: 18, med: 2, high: 0, crit: 0 }
    ]
  };

  /* 相容舊契約：agents 為陣列時，改為計數並由 risk 累計各級 */
  function normCluster(cl) {
    var r;
    function clean(o) {
      ["agents", "low", "med", "high", "crit"].forEach(function (k) { var v = Math.floor(+o[k]); o[k] = isFinite(v) && v > 0 ? v : 0; });
      o.name = o.name == null ? "未命名" : String(o.name); return o;
    }
    if (!Array.isArray(cl.agents)) return clean(Object.assign({ agents: 1, low: 0, med: 0, high: 0, crit: 0 }, cl));
    r = Object.assign({ low: 0, med: 0, high: 0, crit: 0 }, cl, { agents: cl.agents.filter(Boolean).length });
    cl.agents.forEach(function (a) { if (a) r[a.risk === "crit" || a.risk === "bad" ? "crit" : a.risk === "high" ? "high" : a.risk === "med" || a.risk === "warn" ? "med" : "low"]++; });
    return clean(r);
  }
  /* 影片渲染頁設 window.__a23Text=false：不畫文字，標籤框與文字面板一併收掉 */
  function noText() { return g.__a23Text === false; }
  function sum(list, f) { return list.reduce(function (s, x) { return s + (f(x) || 0); }, 0); }
  function bez(p, u) {
    var v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
    return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]];
  }
  function text(c, s, x, y, px, col, al, wt) {
    c.font = (wt || 500) + " " + px + "px " + SANS;
    c.textAlign = al || "left"; c.textBaseline = "middle"; c.fillStyle = col;
    c.fillText(s, x, y);
    return c.measureText(s).width;
  }

  /* 群集點陣：以群心為圓心、朝外側展開的同心弧；風險越高越靠外緣 */
  function dotsOf(cl, ci, gx, gy, out, k, T) {
    var total = cl.low + cl.med + cl.high + cl.crit, pts = [], r = 30 * k, gap = 10.4 * k, half = 1.95, row = 0;
    while (pts.length < total) {
      var cap = Math.max(3, Math.floor(half * 2 * r / gap)), n = Math.min(cap, total - pts.length);
      var span = (n - 1) * gap / r;
      for (var i = 0; i < n; i++) {
        var a = out - span / 2 + i * gap / r;
        pts.push({ x: gx + Math.cos(a) * r, y: gy + Math.sin(a) * r, a: a, key: row + T.hh(ci * 97 + pts.length, 3) * 1.7 });
      }
      r += gap; row++;
    }
    pts.slice().sort(function (p, q) { return q.key - p.key; }).forEach(function (p, i) {
      p.risk = i < cl.crit ? "crit" : i < cl.crit + cl.high ? "high" : i < cl.crit + cl.high + cl.med ? "med" : "low";
    });
    return pts;
  }

  function layout(W, H, D, T) {
    var small = noText() || W < 540, pad = Math.round(W * (small ? 0.036 : 0.03));
    var f1 = small ? 13 : Math.max(16, T.infoFont(W) * 1.12);
    var L = { W: W, H: H, small: small, pad: pad, fL: Math.round(f1 * 1.6), fM: Math.round(f1), fS: Math.round(f1 * 0.85) };
    L.kpiY = pad + L.fM * 1.9;
    L.kpiH = small ? L.fL * 2.05 : L.fL * 2.15;
    L.top = noText() ? pad : L.kpiY + L.kpiH;
    L.bot = H - pad - (small ? 0 : L.fS * 1.6);
    if (noText()) { var nhx = Math.min(L.bot - L.top, W * 1.15), mid = (L.top + L.bot) / 2; L.top = mid - nhx / 2; L.bot = mid + nhx / 2; }
    var nh = L.bot - L.top;
    L.cx = W * 0.5; L.cy = L.top + nh * 0.5;
    L.k = Math.min(W / 960 * (small ? 1.36 : 1.04), nh / 350);
    L.hubR = 31 * L.k + (small ? 3 : 0);
    var rx = W * (small ? 0.335 : 0.35), ry = nh * (small ? 0.305 : 0.30), rv = nh * 0.5 - 56 * L.k;
    L.cls = D.clusters.map(function (cl, i) {
      var a = (typeof cl.angle === "number" ? cl.angle : -90 + 360 * i / D.clusters.length) * Math.PI / 180;
      var gx = L.cx + Math.cos(a) * rx, gy = L.cy + Math.sin(a) * (Math.abs(Math.cos(a)) < 0.35 ? rv : ry);
      var out = Math.atan2(gy - L.cy, gx - L.cx);
      return { d: cl, x: gx, y: gy, out: out, dots: dotsOf(cl, i, gx, gy, out, L.k, T) };
    });
    var fc = L.cls[D.focus.cluster] || L.cls[0];
    L.fc = fc; L.fp = null;
    if (!fc || !fc.dots.length) return L; /* 沒有代理或該群沒有授權：不畫聚焦線 */
    /* 聚焦點：該群中風險最高、最靠右外緣者 */
    var order = { crit: 3, high: 2, med: 1, low: 0 };
    L.fp = fc.dots.slice().sort(function (p, q) { return (order[q.risk] - order[p.risk]) || (q.x - p.x); })[0];
    return L;
  }

  function linkPath(L, cl, p) {
    var dx = Math.cos(cl.out), dy = Math.sin(cl.out), hr = L.hubR * 1.05;
    /* 兩個控制點都拉向群心軸線，讓線先成束、再於樞紐散開 */
    var sp = (Math.atan2(p.y - cl.y, p.x - cl.x) - cl.out);
    sp = Math.atan2(Math.sin(sp), Math.cos(sp));
    var ha = cl.out + sp * 0.34;
    return [p.x, p.y, cl.x - dx * 34 * L.k - dy * sp * 16 * L.k, cl.y - dy * 34 * L.k + dx * sp * 16 * L.k,
      L.cx + Math.cos(ha) * hr * 3.1, L.cy + Math.sin(ha) * hr * 2.3,
      L.cx + Math.cos(ha) * hr, L.cy + Math.sin(ha) * hr];
  }
  function stroke(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); c.stroke(); }

  function glow(c, x, y, r, stops) {
    var gr = c.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(function (s) { gr.addColorStop(s[0], s[1]); });
    c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2);
  }

  var masks = null; /* 靜態層標籤的外框；流動光點以此避開文字 */
  function chip(c, T, s, x, y, px, bg, bd, col, wt) {
    c.font = (wt || 500) + " " + px + "px " + SANS;
    var w = c.measureText(s).width + px * 1.1, h = px * 1.75;
    if (noText()) return w;
    if (masks) masks.push([x - w / 2, y - h / 2, w, h]);
    T.roundRect(c, x - w / 2, y - h / 2, w, h, px * 0.42);
    c.fillStyle = bg; c.fill();
    if (bd) { c.strokeStyle = bd; c.lineWidth = 1; c.stroke(); }
    text(c, s, x, y + px * 0.04, px, col, "center", wt);
    return w;
  }

  function dbIcon(c, x, y, s, col) {
    c.save(); c.strokeStyle = col; c.lineWidth = Math.max(1.2, s * 0.13); c.lineCap = "round";
    var w = s * 0.62, e = s * 0.24, i;
    c.beginPath(); c.ellipse(x, y - s * 0.55, w, e, 0, 0, TAU); c.stroke();
    c.beginPath(); c.moveTo(x - w, y - s * 0.55); c.lineTo(x - w, y + s * 0.55); c.moveTo(x + w, y - s * 0.55); c.lineTo(x + w, y + s * 0.55); c.stroke();
    for (i = 0; i < 2; i++) { c.beginPath(); c.ellipse(x, y + s * 0.55 * i, w, e, 0, 0, Math.PI); c.stroke(); }
    c.restore();
  }

  function drawStatic(c, L, D, T) {
    var V = T.V, W = L.W, H = L.H;
    var bg = c.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, T.mix(V.card, V.acc, 0.05)); bg.addColorStop(1, V.bg);
    c.fillStyle = bg; c.fillRect(0, 0, W, H);

    /* 紅色輻射：三層，越外越淡，範圍壓過群集內緣 */
    c.save(); c.globalCompositeOperation = "lighter";
    c.save(); c.translate(L.cx, L.cy); c.scale(1.55, 1);
    glow(c, 0, 0, 225 * L.k, [[0, T.rgba(CRIT, 0.40)], [0.28, T.rgba(CRIT, 0.20)], [0.62, T.rgba(CRIT, 0.06)], [1, T.rgba(CRIT, 0)]]);
    c.restore();
    glow(c, L.cx, L.cy, 92 * L.k, [[0, T.rgba(HIGH, 0.42)], [0.5, T.rgba(CRIT, 0.16)], [1, T.rgba(CRIT, 0)]]);

    /* 曲線束 */
    L.cls.forEach(function (cl, ci) {
      cl.dots.forEach(function (p, i) {
        if (p.risk === "low" && T.hh(ci * 31 + i, 9) > 0.34) return;
        var q = linkPath(L, cl, p), hot = p.risk !== "low";
        var gr = c.createLinearGradient(q[0], q[1], q[6], q[7]);
        gr.addColorStop(0, T.rgba(RISK[p.risk], hot ? 0.34 : 0.16));
        gr.addColorStop(1, T.rgba(CRIT, hot ? 0.36 : 0.14));
        c.strokeStyle = gr; c.lineWidth = hot ? 1.05 : 0.8;
        stroke(c, q);
      });
    });
    c.restore();

    /* 群集：暗底暈→點→數字 */
    L.cls.forEach(function (cl) {
      cl.dots.forEach(function (p) {
        var hot = p.risk === "high" || p.risk === "crit", r = (hot ? 4.0 : 3.4) * L.k + (L.small ? 0.35 : 0);
        if (hot) glow(c, p.x, p.y, r * 3.2, [[0, T.rgba(RISK[p.risk], 0.42)], [1, T.rgba(RISK[p.risk], 0)]]);
        c.fillStyle = p.risk === "low" ? T.rgba(LOW, 0.62 + 0.38 * T.hh(Math.round(p.x), 5)) : RISK[p.risk];
        c.beginPath();
        if (p.risk === "crit") { c.moveTo(p.x, p.y - r * 1.45); c.lineTo(p.x + r * 1.45, p.y); c.lineTo(p.x, p.y + r * 1.45); c.lineTo(p.x - r * 1.45, p.y); c.closePath(); }
        else c.arc(p.x, p.y, r, 0, TAU);
        c.fill();
      });
      var R = 19 * L.k + (L.small ? 1.5 : 0);
      c.fillStyle = V.card; c.beginPath(); c.arc(cl.x, cl.y, R, 0, TAU); c.fill();
      c.strokeStyle = T.rgba(V.acc3, 0.16); c.lineWidth = 1; c.stroke();
      text(c, String(cl.d.agents), cl.x, cl.y + 0.5, L.fM, V.ink, "center", 600);
      var ver = Math.abs(Math.cos(cl.out)) < 0.35;
      var off = ver ? R + L.fS * 1.25 : R + L.fS * 0.6;
      c.font = "500 " + L.fS + "px " + SANS;
      var tw = c.measureText(cl.d.name).width + L.fS * 1.1;
      var lx = ver ? cl.x : cl.x - Math.sign(Math.cos(cl.out)) * (off + tw / 2), ly = ver ? cl.y - Math.sign(Math.sin(cl.out)) * off : cl.y;
      chip(c, T, cl.d.name, lx, ly, L.fS, T.rgba(V.bg, 0.78), null, V.txt, 500);
    });

    L.cls.forEach(function (cl) { T.kvPort(c, L.cx + Math.cos(cl.out) * (L.hubR + 5), L.cy + Math.sin(cl.out) * (L.hubR + 5), true); });

    /* 樞紐 */
    var hg = c.createRadialGradient(L.cx, L.cy - L.hubR * 0.5, 0, L.cx, L.cy, L.hubR);
    hg.addColorStop(0, T.mix(V.card, CRIT, 0.34)); hg.addColorStop(1, T.mix(V.bg, CRIT, 0.12));
    c.save(); c.shadowColor = T.rgba(CRIT, 0.8); c.shadowBlur = 22 * L.k;
    c.fillStyle = hg; c.beginPath(); c.arc(L.cx, L.cy, L.hubR, 0, TAU); c.fill(); c.restore();
    c.strokeStyle = T.rgba(HIGH, 0.9); c.lineWidth = 1.5; c.beginPath(); c.arc(L.cx, L.cy, L.hubR, 0, TAU); c.stroke();
    dbIcon(c, L.cx, L.cy, L.hubR * 0.46, T.mix(V.ink, HIGH, 0.25));
    if (!L.small) {
      var y0 = L.cy + L.hubR + L.fS * 1.35;
      chip(c, T, D.hub.label + (D.hub.assets == null ? "" : "  " + D.hub.assets + " " + D.hub.unit), L.cx, y0, L.fS, T.rgba(V.bg, 0.86), T.rgba(CRIT, 0.32), V.ink, 600);
    }

    if (noText()) return;
    /* 標題＋KPI：不套框，只用一條細分隔線與字級建立層次 */
    text(c, D.title, L.pad, L.pad + L.fM * 0.55, L.fM, V.ink, "left", 600);
    if (D.clusters.length) text(c, L.small ? "示意" : "示意資料 · 每點＝1 項授權", W - L.pad, L.pad + L.fM * 0.55, L.fS, V.dim, "right", 500);
    var cs = D.clusters, hi = sum(cs, function (x) { return x.high + x.crit; });
    var all = sum(cs, function (x) { return x.low + x.med + x.high + x.crit; });
    var K = [["代理", sum(cs, function (x) { return x.agents; }), cs.length + " 個角色群", V.dim],
      ["授權項", all, "全部來源", V.dim],
      ["高風險", hi, sum(cs, function (x) { return x.crit; }) + " 項危急", hi ? HIGH : V.dim],
      ["受限資產", D.hub.assets == null ? "—" : D.hub.assets, D.hub.assets == null ? "未提供" : "需人工核准", V.dim]];
    var gap = L.small ? 6 : 12, w = (W - L.pad * 2 - gap * 3) / 4;
    K.forEach(function (k, i) {
      var x = L.pad + i * (w + gap), y = L.kpiY, on = i === 2 && hi > 0, h = L.kpiH - 6;
      var kg = c.createLinearGradient(x, y, x, y + h);
      kg.addColorStop(0, on ? T.rgba(CRIT, 0.17) : T.rgba(V.acc2, 0.085)); kg.addColorStop(1, on ? T.rgba(CRIT, 0.05) : T.rgba(V.acc2, 0.03));
      T.roundRect(c, x, y, w, h, 8); c.fillStyle = kg; c.fill();
      c.strokeStyle = on ? T.rgba(HIGH, 0.42) : T.rgba(V.acc3, 0.12); c.lineWidth = 1; c.stroke();
      T.specEdge(c, x + 9, y + 0.5, w - 18, on ? 0.14 : 0.07);
      var ip = L.small ? 8 : 14;
      text(c, k[0], x + ip, y + h * 0.27, L.fS, on ? T.mix(HIGH, V.ink, 0.45) : V.dim, "left", 500);
      var nw = text(c, String(k[1]), x + ip, y + h * 0.69, L.fL, V.ink, "left", 600);
      if (!L.small) text(c, k[2], x + ip + nw + 10, y + h * 0.73, L.fS, k[3], "left", 500);
    });

    if (!D.clusters.length) {
      text(c, "目前沒有代理資料", L.cx, L.cy + L.hubR + L.fS * 1.35 + L.fM * 2.2, L.fM, V.txt, "center", 600);
      return;
    }
    /* 圖例 */
    if (!L.small) {
      var lx = L.pad, ly = H - L.pad - L.fS * 0.1;
      [["低", "low"], ["中", "med"], ["高", "high"], ["危急", "crit"]].forEach(function (it) {
        c.fillStyle = RISK[it[1]]; c.beginPath();
        if (it[1] === "crit") { c.moveTo(lx + 5, ly - 6); c.lineTo(lx + 11, ly); c.lineTo(lx + 5, ly + 6); c.lineTo(lx - 1, ly); c.closePath(); } else c.arc(lx + 5, ly, 4.2, 0, TAU);
        c.fill();
        lx += 17 + text(c, it[0], lx + 17, ly, L.fS, V.dim, "left", 500) + 20;
      });
    }
  }

  /* 流動層：每條已畫的線都有光點流向樞紐；點陣由內而外輪流亮起。圈數皆為整數，首尾無跳位 */
  function restoreLabels(c, L, base, d) {
    var R = Math.ceil(19 * L.k + (L.small ? 1.5 : 0));
    function put(x, y, w, h) {
      x = Math.floor(x * d); y = Math.floor(y * d); w = Math.ceil(w * d) + 1; h = Math.ceil(h * d) + 1;
      c.drawImage(base, x, y, w, h, x / d, y / d, w / d, h / d);
    }
    L.masks.forEach(function (m) { put(m[0], m[1], m[2], m[3]); });
    c.save(); c.beginPath();
    L.cls.forEach(function (cl) { c.moveTo(cl.x + R, cl.y); c.arc(cl.x, cl.y, R, 0, TAU); });
    c.clip(); L.cls.forEach(function (cl) { put(cl.x - R, cl.y - R, R * 2, R * 2); }); c.restore();
  }
  /* 光暈貼圖與連線路徑只算一次；型錄頁同時播放多張卡，逐點建漸層會卡頓 */
  function flowCache(L, T) {
    var sp = {};
    Object.keys(RISK).forEach(function (k) {
      var m = document.createElement("canvas"); m.width = m.height = 48;
      glow(m.getContext("2d"), 24, 24, 24, [[0, T.rgba(RISK[k], 1)], [1, T.rgba(RISK[k], 0)]]); sp[k] = m;
    });
    var items = [];
    L.cls.forEach(function (cl, ci) { cl.dots.forEach(function (p, di) {
      var hot = p.risk === "high" || p.risk === "crit", h = T.hh(ci * 31 + di, 17);
      items.push({ p: p, ci: ci, hot: hot, h: h, dd: Math.hypot(p.x - cl.x, p.y - cl.y) / (60 * L.k), s0: T.hh(ci * 31 + di, 23), head: T.mix(RISK[p.risk], "#ffffff", 0.65),
        q: p === L.fp || (p.risk === "low" && T.hh(ci * 31 + di, 9) > 0.34) ? null : linkPath(L, cl, p) });
    }); });
    return { sp: sp, items: items };
  }
  function drawFlowLite(c, L, T, ph) {
    var F = L.flow || (L.flow = flowCache(L, T)), z = Math.max(0.8, L.k), i;
    c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
    F.items.forEach(function (m) {
      var p = m.p, w = Math.pow(0.5 + 0.5 * Math.cos(TAU * (ph * 4 - m.dd - m.ci / L.cls.length)), 6);
      if (m.hot) w = Math.max(w, 0.35 + 0.35 * Math.cos(TAU * (ph * 6 + m.h)));
      if (w > 0.04) { var r = (m.hot ? 13 : 8.5) * z; c.globalAlpha = 0.75 * w; c.drawImage(F.sp[p.risk], p.x - r, p.y - r, r * 2, r * 2); }
      if (!m.q) return;
      var u0 = (ph * (m.h > 0.5 ? 4 : 3) + m.s0) % 1, f = Math.min(1, u0 * 8, (1 - u0) * 8), a = bez(m.q, u0);
      var hx = a[0], hy = a[1], rr = (m.hot ? 2.5 : 1.9) * z;
      c.strokeStyle = RISK[p.risk];
      for (i = 1; i < 5; i++) {
        var u = u0 - i * 0.026; if (u < 0) break;
        var b = bez(m.q, u); c.globalAlpha = 0.62 * f * (1 - i / 5); c.lineWidth = rr * (1.7 - i * 0.3);
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); a = b;
      }
      c.globalAlpha = 0.95 * f; c.fillStyle = m.head; c.beginPath(); c.arc(hx, hy, rr, 0, TAU); c.fill();
    });
    var beat = 0.5 + 0.5 * Math.cos(TAU * ph * 6), R = L.hubR * (2.3 + 0.7 * beat);
    c.globalAlpha = 0.10 + 0.20 * beat; c.drawImage(F.sp.high, L.cx - R, L.cy - R, R * 2, R * 2);
    c.restore();
  }
  function drawFlow(c, L, T, ph) {
    var z = Math.max(0.8, L.k), i;
    c.save();
    c.globalCompositeOperation = "lighter";
    L.cls.forEach(function (cl, ci) {
      cl.dots.forEach(function (p, di) {
        var hot = p.risk === "high" || p.risk === "crit", h = T.hh(ci * 31 + di, 17), col = RISK[p.risk];
        var dd = Math.hypot(p.x - cl.x, p.y - cl.y) / (60 * L.k);
        var w = Math.pow(0.5 + 0.5 * Math.cos(TAU * (ph * 4 - dd - ci / L.cls.length)), 6);
        if (hot) w = Math.max(w, 0.35 + 0.35 * Math.cos(TAU * (ph * 6 + h)));
        if (w > 0.04) glow(c, p.x, p.y, (hot ? 13 : 8.5) * z, [[0, T.rgba(col, 0.75 * w)], [1, T.rgba(col, 0)]]);
        if (p === L.fp || (p.risk === "low" && T.hh(ci * 31 + di, 9) > 0.34)) return;
        var q = linkPath(L, cl, p), u0 = (ph * (h > 0.5 ? 4 : 3) + T.hh(ci * 31 + di, 23)) % 1;
        for (i = 0; i < 18; i++) {
          var u = u0 - i * 0.006; if (u < 0) break;
          var b = bez(q, u), f = Math.min(1, u * 8, (1 - u0) * 8) * (1 - i / 18);
          c.fillStyle = T.rgba(i ? col : T.mix(col, "#ffffff", 0.65), (i ? 0.3 : 0.95) * f);
          c.beginPath(); c.arc(b[0], b[1], ((hot ? 2.5 : 1.9) - i * 0.08) * z, 0, TAU); c.fill();
        }
      });
    });
    var beat = 0.5 + 0.5 * Math.cos(TAU * ph * 6);
    glow(c, L.cx, L.cy, L.hubR * (2.3 + 0.7 * beat), [[0, T.rgba(HIGH, 0.10 + 0.20 * beat)], [1, T.rgba(CRIT, 0)]]);
    c.restore();
  }

  function drawFocus(c, L, D, T, ph) {
    var V = T.V, p = L.fp, q = p && linkPath(L, L.fc, p), i;
    if (p) {
    var gr = c.createLinearGradient(q[0], q[1], q[6], q[7]);
    gr.addColorStop(0, V.acc3); gr.addColorStop(0.6, V.acc); gr.addColorStop(1, T.rgba(HIGH, 0.9));
    c.save(); c.lineCap = "round"; c.strokeStyle = gr;
    c.shadowColor = V.acc; c.shadowBlur = 14 * L.k; c.lineWidth = Math.max(1.6, 2.5 * L.k); stroke(c, q);
    c.restore();
    /* 流光：每輪 3 圈（整數），首尾無跳位 */
    c.save(); c.globalCompositeOperation = "lighter";
    for (var s = 0; s < 2; s++) for (i = 0; i < 9; i++) {
      var u = (ph * 3 + s * 0.5) % 1 - i * 0.011; if (u < 0) continue;
      var b = bez(q, u), rr = (3.4 - i * 0.28) * Math.max(0.7, L.k), fade = Math.min(1, u * 8, (1 - u) * 8);
      c.fillStyle = T.rgba(i ? V.acc2 : "#ffffff", (i ? 0.42 - i * 0.04 : 0.95) * fade);
      c.beginPath(); c.arc(b[0], b[1], rr, 0, TAU); c.fill();
    }
    c.restore();
    }
    /* 樞紐脈衝：每輪 3 次 */
    c.save(); c.globalCompositeOperation = "lighter";
    for (i = 0; i < 2; i++) {
      var w = (ph * 3 + i * 0.5) % 1;
      c.strokeStyle = T.rgba(HIGH, 0.34 * (1 - w) * Math.min(1, w * 6)); c.lineWidth = 1.2;
      c.beginPath(); c.arc(L.cx, L.cy, L.hubR * (1 + w * 1.05), 0, TAU); c.stroke();
    }
    c.restore();
    if (!p) return;
    c.save(); c.strokeStyle = V.acc3; c.lineWidth = 1.6; c.shadowColor = V.acc; c.shadowBlur = 12;
    c.beginPath(); c.arc(p.x, p.y, 8.5 * L.k + 1, 0, TAU); c.stroke(); c.restore();
    /* 名牌放在點陣外側下方，依左右邊界自動內縮 */
    c.font = "600 " + L.fS + "px " + SANS;
    var tw = c.measureText(D.focus.label).width + L.fS * 1.1;
    var tx = Math.max(L.pad + tw / 2, Math.min(L.W - L.pad - tw / 2, p.x + tw * 0.5 + 14 * L.k));
    var ty = p.y + (tx - tw / 2 < p.x + 10 * L.k ? L.fS * 1.7 : 0);
    chip(c, T, D.focus.label, tx, ty, L.fS, V.acc, null, "#ffffff", 600);
  }

  function secAgentOverviewV2(cv, data, opt) {
    var D = Object.assign({}, DEMO, data || {}), o = opt || {}, fps = o.fps || 12;
    D.hub = Object.assign({}, DEMO.hub, D.hub); D.focus = Object.assign({}, DEMO.focus, D.focus); 
    var given = !!data && "clusters" in data;
    /* 有接資料卻沒給受限資產數時顯示「—」，不拿示意數字充數 */
    if (given && !(data.hub && data.hub.assets != null)) D.hub.assets = null;
    D.clusters = (Array.isArray(D.clusters) ? D.clusters : []).filter(Boolean).map(normCluster);
    if (given && !data.focus && D.clusters.length) {
      var si = data.selected ? data.clusters.filter(Boolean).findIndex(function (x) { return Array.isArray(x.agents) && x.agents.some(function (a) { return a && a.id === data.selected; }); }) : -1;
      D.focus = si >= 0 ? { cluster: si, label: data.selected } : { cluster: 0, label: D.clusters[0].name };
    }
    var T = g.A23Tex.kit(g.A23Tex.THEMES.violet), base = null, L = null, key = "";
    function draw(t) {
      var d = g.devicePixelRatio || 1, r = cv.getBoundingClientRect();
      var W = +cv.dataset.w || Math.max(1, Math.round(r.width)), H = +cv.dataset.h || Math.max(1, Math.round(r.height));
      var k = W + "x" + H + "@" + d;
      if (k !== key) {
        cv.width = W * d; cv.height = H * d; key = k;
        L = layout(W, H, D, T);
        base = document.createElement("canvas"); base.width = cv.width; base.height = cv.height;
        var b = base.getContext("2d"); b.setTransform(d, 0, 0, d, 0, 0); masks = []; drawStatic(b, L, D, T); L.masks = masks; masks = null;
      }
      var c = cv.getContext("2d");
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(base, 0, 0); c.setTransform(d, 0, 0, d, 0, 0);
      if (noText()) drawFlow(c, L, T, (t % N) / N);
      else { drawFlowLite(c, L, T, (t % N) / N); restoreLabels(c, L, base, d); }
      drawFocus(c, L, D, T, (t % N) / N);
    }
    var t = 0, playing = false, last = 0, raf = 0;
    function say() { if (o.onTick) o.onTick(t, N, "Frame " + (Math.floor(t) + 1) + "/" + N); }
    function tick(ts) {
      if (!playing) return;
      if (last) t += (ts - last) / 1000 * fps;
      last = ts;
      if (t >= N) t = o.loop === false ? N - 1 : t % N;
      draw(t); say(); raf = requestAnimationFrame(tick);
    }
    function pause() { playing = false; cancelAnimationFrame(raf); }
    var ctl = { n: N, fps: fps, pause: pause, stop: pause,
      play: function () { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); },
      seek: function (x) { t = Math.max(0, Math.min(N - 1, x)); draw(t); say(); },
      redraw: function () { key = ""; draw(t); say(); } };
    Object.defineProperty(ctl, "t", { get: function () { return t; } });
    Object.defineProperty(ctl, "playing", { get: function () { return playing; } });
    ctl.seek(o.t0 || 0);
    return ctl;
  }
  A23.secAgentOverviewV2 = secAgentOverviewV2;
})(window);
