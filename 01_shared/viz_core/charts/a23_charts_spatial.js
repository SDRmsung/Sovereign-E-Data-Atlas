/* A23 Charts — #104–#106 SPA 空間動線與旅遊戰情組件（2027-01-02 新建）
 * #104 isochroneCompare    ：等時圈可達範圍對照（雙樞紐 15/30 分鐘輻射多邊形＋景點點位＋時間掃描波）
 * #105 verticalSection     ：高差縱剖面電梯鏈（雙段地形／車站樓層橫切＋電梯井光柱＋動態升降封包）
 * #106 transitSchematicMap ：多圖層示意地圖（常顯軌道骨幹＋景點／住宿／餐飲三圖層分層點亮與外部 layers 控管）
 * 全部支援 data 注入覆寫（缺省回退西雅圖三日遊示意資料）；零 Math.random、零 Date.now。
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || (g.A23Charts = {});
  var N = 120, TAU = Math.PI * 2;
  var SANS = "Inter, 'Segoe UI', 'Noto Sans TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', sans-serif";
  var OK = "#10b981", WARN = "#f59e0b", CRIT = "#ef4444";

  function noText() { return g.__a23Text === false; }
  function reducedMotion() {
    try { return !!(g.matchMedia && g.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; }
  }
  function setFont(c, px, wt) { c.font = (wt || 500) + " " + px + "px " + SANS; }
  function drawTxt(c, s, x, y, px, col, al, wt, maxW) {
    if (noText()) return 0;
    setFont(c, px, wt); s = String(s);
    if (maxW && c.measureText(s).width > maxW) {
      while (s.length > 1 && c.measureText(s + "…").width > maxW) s = s.slice(0, -1);
      s += "…";
    }
    c.textAlign = al || "left"; c.textBaseline = "middle"; c.fillStyle = col;
    c.fillText(s, x, y);
    return c.measureText(s).width;
  }
  function gradLin(c, x0, y0, x1, y1, stops) {
    var q = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s) { q.addColorStop(s[0], s[1]); });
    return q;
  }
  function gradRad(c, x, y, r, col, a, T) {
    var gr = c.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, T.rgba(col, a));
    gr.addColorStop(0.5, T.rgba(col, a * 0.3));
    gr.addColorStop(1, T.rgba(col, 0));
    c.fillStyle = gr;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function makeLayout(W, H, T) {
    var nt = noText(), small = nt || W < 540;
    var f = small ? 12 : Math.max(14, T.infoFont(W) * 1.08);
    var pad = Math.round(W * (small ? 0.032 : 0.028));
    return {
      W: W, H: H, small: small, pad: pad,
      fL: Math.round(f * 1.45), fM: Math.round(f), fS: Math.round(f * 0.84),
      top: nt ? pad : pad + Math.round(f * 1.95),
      bot: H - pad - (small ? 4 : Math.round(f * 1.45))
    };
  }
  function paintGround(c, L, T) {
    c.fillStyle = gradLin(c, 0, 0, 0, L.H, [[0, T.mix(T.V.card, T.V.acc, 0.06)], [1, T.V.bg]]);
    c.fillRect(0, 0, L.W, L.H);
    T.specEdge(c, L.pad, L.pad - 2, L.W - L.pad * 2, 0.08);
  }
  function paintHeader(c, L, T, titleStr, subStr) {
    var y = L.pad + L.fM * 0.55;
    drawTxt(c, titleStr, L.pad, y, L.fM, T.V.ink, "left", 700, L.W * 0.62);
    drawTxt(c, L.small ? "SPA" : subStr, L.W - L.pad, y, L.fS, T.V.dim, "right", 500, L.W * 0.35);
  }
  function badge(c, T, label, x, y, px, col, align) {
    if (noText()) return 0;
    setFont(c, px, 600);
    var w = c.measureText(label).width + px * 1.15, h = px * 1.65;
    var x0 = align === "right" ? x - w : align === "center" ? x - w / 2 : x;
    T.roundRect(c, x0, y - h / 2, w, h, px * 0.42);
    c.fillStyle = T.rgba(col, 0.16); c.fill();
    c.strokeStyle = T.rgba(col, 0.62); c.lineWidth = 1; c.stroke();
    drawTxt(c, label, x0 + w / 2, y + 0.5, px, col, "center", 600);
    return w;
  }
  function makePlayer(cv, o, T, stat, dyn) {
    o = o || {};
    var fps = o.fps || 12, base = null, L = null, key = "", t = 0, playing = false, last = 0, raf = 0;
    function draw() {
      var d = g.devicePixelRatio || 1, r = cv.getBoundingClientRect();
      var W = +cv.dataset.w || Math.max(1, Math.round(r.width));
      var H = +cv.dataset.h || Math.max(1, Math.round(r.height));
      var k = W + "x" + H + "@" + d;
      if (k !== key) {
        cv.width = W * d; cv.height = H * d; key = k;
        var nt = noText(), small = nt || W < 540, f = small ? 12 : Math.max(14, T.infoFont(W) * 1.08), pad = Math.round(W * (small ? 0.032 : 0.028));
        L = { W: W, H: H, small: small, pad: pad, fL: Math.round(f * 1.45), fM: Math.round(f), fS: Math.round(f * 0.84), top: nt ? pad : pad + Math.round(f * 1.95), bot: H - pad - (small ? 4 : Math.round(f * 1.45)) };
        base = document.createElement("canvas"); base.width = cv.width; base.height = cv.height;
        var b = base.getContext("2d"); b.setTransform(d, 0, 0, d, 0, 0);
        paintGround(b, L, T); stat(b, L);
      }
      var c = cv.getContext("2d");
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(base, 0, 0);
      c.setTransform(d, 0, 0, d, 0, 0);
      c.save(); dyn(c, L, (t % N) / N); c.restore();
      if (o.onTick) o.onTick(t, N, "Frame " + (Math.floor(t) + 1) + "/" + N);
    }
    function tick(ts) {
      if (!playing) return;
      if (last) t += (ts - last) / 1000 * (reducedMotion() ? fps * 0.25 : fps);
      last = ts; if (t >= N) t = o.loop === false ? N - 1 : t % N;
      draw(); raf = requestAnimationFrame(tick);
    }
    function pause() { playing = false; cancelAnimationFrame(raf); }
    var ctl = {
      n: N, fps: fps, pause: pause, stop: pause,
      play: function () { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); },
      seek: function (x) { t = Math.max(0, Math.min(N - 1, x)); draw(); },
      redraw: function () { key = ""; draw(); }
    };
    Object.defineProperty(ctl, "t", { get: function () { return t; } });
    Object.defineProperty(ctl, "playing", { get: function () { return playing; } });
    ctl.seek(o.t0 || 0);
    return ctl;
  }

  /* ================= #104 SPA 01 · 等時圈可達範圍對照 ================= */
  var DEMO_104 = {
    title: "等時圈可達範圍對照",
    subtitle: "15 / 30 分鐘步行＋軌道範圍（示意）",
    unit: "分",
    rings: [30, 15],
    hubs: [
      {
        id: "A", name: "A 市中心 Westlake", tag: "15 分含 4 點", seed: 11, focus: true,
        spots: [
          { name: "Pike Place", dx: -0.52, dy: -0.18, min: 10, kind: "must" },
          { name: "Waterfront", dx: -0.48, dy: 0.34, min: 15, kind: "must" },
          { name: "Colman Dock", dx: -0.30, dy: 0.62, min: 18, kind: "weather" },
          { name: "Monorail 站", dx: 0.24, dy: -0.36, min: 6, kind: "transit" },
          { name: "美術館 SAM", dx: 0.44, dy: 0.26, min: 12, kind: "backup" }
        ]
      },
      {
        id: "B", name: "B Seattle Center", tag: "15 分含 3 點", seed: 29, focus: false,
        spots: [
          { name: "Space Needle", dx: -0.46, dy: -0.26, min: 5, kind: "weather" },
          { name: "Chihuly", dx: -0.42, dy: 0.24, min: 6, kind: "must" },
          { name: "MoPOP", dx: 0.30, dy: -0.32, min: 7, kind: "backup" },
          { name: "Kerry Park", dx: -0.18, dy: -0.68, min: 22, kind: "weather" },
          { name: "Pike Place", dx: 0.36, dy: 0.64, min: 24, kind: "must" }
        ]
      }
    ]
  };

  function isoPoly(cx, cy, rx, ry, seed, T) {
    var pts = [], segs = 14;
    for (var i = 0; i < segs; i++) {
      var a = (i / segs) * TAU;
      var wob = 0.88 + 0.24 * T.hh(i + seed * 7, seed);
      pts.push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob]);
    }
    return pts;
  }

  function isochroneCompare(cv, data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#14b8a6"));
    var D = Object.assign({}, DEMO_104, data || {});
    var hubs = Array.isArray(D.hubs) && D.hubs.length ? D.hubs.slice(0, 2) : DEMO_104.hubs;
    var rings = Array.isArray(D.rings) && D.rings.length ? D.rings : [30, 15];
    var maxMin = Math.max.apply(null, rings.concat([30]));

    function panelBoxes(L) {
      var gap = Math.round(L.W * 0.022), availW = L.W - L.pad * 2 - gap;
      var pw = Math.floor(availW / hubs.length), ph = L.bot - L.top;
      return hubs.map(function (_, i) { return { x: L.pad + i * (pw + gap), y: L.top, w: pw, h: ph }; });
    }

    return makePlayer(cv, opt, T, function stat(c, L) {
      paintHeader(c, L, T, D.title || DEMO_104.title, D.subtitle || DEMO_104.subtitle);
      var boxes = panelBoxes(L);
      boxes.forEach(function (b, hi) {
        var hb = hubs[hi];
        var inner = T.pane(c, b, hb.id + " · ISOCHRONE", hb.tag || "");
        if (hb.focus) T.activeHalo(c, b.x, b.y, b.w, b.h, 10);
        T.specEdge(c, b.x + 4, b.y + 1, b.w - 8, 0.14);
        var cx = inner.x + inner.w * 0.5, cy = inner.y + inner.h * 0.53;
        var R = Math.min(inner.w * 0.42, inner.h * 0.39);
        drawTxt(c, hb.name, inner.x + 10, inner.y + L.fS * 0.9, L.fS, T.V.ink, "left", 700, inner.w * 0.72);
        /* 繪製由外而內的不規則等時圈 */
        rings.forEach(function (m, ri) {
          var frac = m / maxMin;
          var col = ri === 0 ? WARN : T.V.acc;
          var pts = isoPoly(cx, cy, R * frac * 1.06, R * frac * 0.92, (hb.seed || 7) + m, T);
          c.beginPath();
          pts.forEach(function (p, idx) { if (idx === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); });
          c.closePath();
          c.fillStyle = T.rgba(col, ri === 0 ? 0.10 : 0.18); c.fill();
          c.setLineDash(ri === 0 ? [5, 4] : []);
          c.strokeStyle = T.rgba(col, 0.75); c.lineWidth = 1.5; c.stroke();
          c.setLineDash([]);
          if (!L.small) drawTxt(c, m + (D.unit || "分"), cx + R * frac * 0.94, cy - R * frac * 0.55, L.fS * 0.9, col, "left", 600);
        });
        /* 中心樞紐光暈 */
        gradRad(c, cx, cy, R * 0.34, T.V.acc, 0.38, T);
        /* 靜態連線與景點節點 */
        (hb.spots || []).forEach(function (sp) {
          var sx = cx + sp.dx * R, sy = cy + sp.dy * R;
          var col = sp.kind === "weather" ? WARN : sp.kind === "must" ? OK : T.V.acc2;
          c.strokeStyle = T.rgba(col, 0.35); c.lineWidth = 1.2;
          c.setLineDash([2, 3]); c.beginPath(); c.moveTo(cx, cy); c.lineTo(sx, sy); c.stroke(); c.setLineDash([]);
          /* 形狀雙編碼：必去＝圓、天氣＝三角、其餘＝方 */
          c.fillStyle = col;
          c.beginPath();
          if (sp.kind === "weather") {
            c.moveTo(sx, sy - 5); c.lineTo(sx + 5, sy + 4); c.lineTo(sx - 5, sy + 4); c.closePath();
          } else if (sp.kind === "must") {
            c.arc(sx, sy, 4.5, 0, TAU);
          } else {
            c.rect(sx - 4, sy - 4, 8, 8);
          }
          c.fill();
          if (!L.small) {
            var al = sp.dx < -0.15 ? "right" : "left";
            var ox = sp.dx < -0.15 ? -8 : 8;
            drawTxt(c, sp.name + " " + sp.min + "m", sx + ox, sy, L.fS * 0.88, T.V.txt, al, 500, inner.w * 0.36);
          }
        });
        /* 中心樞紐徽章 */
        c.fillStyle = T.V.acc; c.beginPath(); c.arc(cx, cy, L.small ? 6 : 8, 0, TAU); c.fill();
        c.strokeStyle = "#ffffff"; c.lineWidth = 1.5; c.stroke();
        drawTxt(c, hb.id, cx, cy + 0.5, L.small ? 8 : 10, "#ffffff", "center", 700);
      });
      if (!L.small) {
        T.leader(c, "● 必去 / ▲ 天氣 / ■ 備案", "等時圈＝步行＋軌道估算", L.pad, L.W - L.pad, L.H - L.pad * 0.55, L.fS * 0.85, false);
      }
    }, function dyn(c, L, u) {
      var boxes = panelBoxes(L);
      boxes.forEach(function (b, hi) {
        var hb = hubs[hi];
        var inner = { x: b.x + 2, y: b.y + 11, w: b.w - 4, h: b.h - 13 };
        var cx = inner.x + inner.w * 0.5, cy = inner.y + inner.h * 0.53;
        var R = Math.min(inner.w * 0.42, inner.h * 0.39);
        /* 等時脈衝掃描環 */
        var pr = R * (0.15 + 0.85 * u);
        c.save();
        c.strokeStyle = T.rgba(T.V.acc3, (1 - u) * 0.65);
        c.lineWidth = 1.8;
        c.beginPath(); c.arc(cx, cy, pr, 0, TAU); c.stroke();
        /* 沿線發射可達探測封包 */
        var spots = hb.spots || [];
        if (spots.length) {
          var idx = Math.floor(u * spots.length) % spots.length;
          var sp = spots[idx];
          var sx = cx + sp.dx * R, sy = cy + sp.dy * R;
          var sub = (u * spots.length) % 1;
          T.hotPacket(c, [[cx, cy], [sx, sy]], sub, T.V.acc3, L.small ? 2.2 : 3);
        }
        c.restore();
      });
    });
  }

  /* ================= #105 SPA 02 · 高差縱剖面電梯鏈 ================= */
  var DEMO_105 = {
    title: "高差縱剖面與電梯鏈",
    subtitle: "無障礙垂直動線示意（高差＋轉乘）",
    sections: [
      {
        id: "S1", name: "Pike Place → 海濱步道", delta: "高差 ~30m", badge: "電梯＋緩坡", focus: true,
        levels: [
          { name: "市場層 Pike Place", elev: "+30m", tag: "起點" },
          { name: "Overlook Walk 空橋", elev: "+16m", tag: "觀景平台" },
          { name: "Waterfront 海濱步道", elev: "0m", tag: "海平面" }
        ]
      },
      {
        id: "S2", name: "Westlake 輕軌 ↔ Monorail", delta: "地下 → 3F", badge: "認 Exit A2", focus: false,
        levels: [
          { name: "Monorail 商場 3 樓", elev: "+12m", tag: "往太空針" },
          { name: "地面 5th & Pine", elev: "0m", tag: "轉乘大廳" },
          { name: "Link 輕軌地下月台", elev: "-14m", tag: "往機場" }
        ]
      }
    ]
  };

  function verticalSection(cv, data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#14b8a6"));
    var D = Object.assign({}, DEMO_105, data || {});
    var secs = Array.isArray(D.sections) && D.sections.length ? D.sections.slice(0, 2) : DEMO_105.sections;

    function panelBoxes(L) {
      var gap = Math.round(L.W * 0.022), availW = L.W - L.pad * 2 - gap;
      var pw = Math.floor(availW / secs.length), ph = L.bot - L.top;
      return secs.map(function (_, i) { return { x: L.pad + i * (pw + gap), y: L.top, w: pw, h: ph }; });
    }

    return makePlayer(cv, opt, T, function stat(c, L) {
      paintHeader(c, L, T, D.title || DEMO_105.title, D.subtitle || DEMO_105.subtitle);
      var boxes = panelBoxes(L);
      boxes.forEach(function (b, si) {
        var sc = secs[si];
        var inner = T.pane(c, b, sc.id + " · ELEVATION", sc.delta || "");
        if (sc.focus) T.activeHalo(c, b.x, b.y, b.w, b.h, 10);
        T.specEdge(c, b.x + 4, b.y + 1, b.w - 8, 0.14);
        drawTxt(c, sc.name, inner.x + 10, inner.y + L.fS * 0.95, L.fS, T.V.ink, "left", 700, inner.w * 0.68);
        if (!L.small && sc.badge) badge(c, T, sc.badge, inner.x + inner.w - 10, inner.y + L.fS * 0.95, L.fS * 0.82, OK, "right");

        var lvs = sc.levels || [];
        var topY = inner.y + inner.h * 0.24, botY = inner.y + inner.h * 0.86;
        var shaftX = inner.x + inner.w * 0.18, shaftW = Math.max(20, inner.w * 0.10);
        /* 電梯井光柱 */
        c.fillStyle = gradLin(c, shaftX, topY, shaftX + shaftW, botY, [
          [0, T.rgba(T.V.acc, 0.28)], [0.5, T.rgba(T.V.acc, 0.12)], [1, T.rgba(T.V.acc, 0.24)]
        ]);
        T.roundRect(c, shaftX, topY - 12, shaftW, botY - topY + 24, 5); c.fill();
        c.strokeStyle = T.rgba(T.V.acc2, 0.72); c.lineWidth = 1.4; c.stroke();
        drawTxt(c, "電梯井", shaftX + shaftW / 2, topY - 22, L.fS * 0.8, T.V.acc3, "center", 600);

        /* 各樓層橫切板＋正交接駁虛線 */
        var slabX = shaftX + shaftW + inner.w * 0.09, slabW = inner.x + inner.w - slabX - 12;
        var slabH = Math.max(22, (botY - topY) * 0.20);
        lvs.forEach(function (lv, li) {
          var fy = lvs.length > 1 ? topY + (botY - topY) * (li / (lvs.length - 1)) : (topY + botY) / 2;
          /* 樓層橫切板 */
          c.fillStyle = gradLin(c, slabX, fy - slabH / 2, slabX + slabW, fy + slabH / 2, [
            [0, T.rgba(T.V.acc, 0.16)], [1, T.rgba(T.V.card, 0.9)]
          ]);
          T.roundRect(c, slabX, fy - slabH / 2, slabW, slabH, 4); c.fill();
          c.strokeStyle = li === 0 ? T.rgba(OK, 0.7) : T.V.line2; c.lineWidth = 1.1; c.stroke();
          /* 電梯到樓層之正交接駁線 */
          c.setLineDash([4, 3]); c.strokeStyle = T.rgba(T.V.acc2, 0.75); c.lineWidth = 1.5;
          T.orthPath(c, [[shaftX + shaftW, fy], [slabX, fy]], 2);
          c.setLineDash([]);
          drawTxt(c, lv.name, slabX + 10, fy, L.fS * 0.92, T.V.ink, "left", 600, slabW * 0.68);
          if (!L.small) {
            drawTxt(c, lv.elev || "", slabX + slabW - 10, fy, L.fS * 0.85, T.V.acc3, "right", 700);
          }
        });
      });
      if (!L.small) {
        T.leader(c, "縱剖面電梯鏈", "出發前核對 Sound Transit / 場站維修公告", L.pad, L.W - L.pad, L.H - L.pad * 0.55, L.fS * 0.85, false);
      }
    }, function dyn(c, L, u) {
      var boxes = panelBoxes(L);
      boxes.forEach(function (b, si) {
        var inner = { x: b.x + 2, y: b.y + 11, w: b.w - 4, h: b.h - 13 };
        var topY = inner.y + inner.h * 0.24, botY = inner.y + inner.h * 0.86;
        var shaftX = inner.x + inner.w * 0.18, shaftW = Math.max(20, inner.w * 0.10);
        var cx = shaftX + shaftW / 2;
        /* 來回升降車廂封包 */
        var phase = (u + si * 0.35) % 1;
        var ping = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
        var pts = [[cx, botY], [cx, topY]];
        T.hotPacket(c, pts, ping, OK, L.small ? 3 : 4);
        var carY = botY + (topY - botY) * ping;
        gradRad(c, cx, carY, 16, OK, 0.45, T);
        T.roundRect(c, shaftX + 3, carY - 7, shaftW - 6, 14, 3);
        c.fillStyle = T.rgba(OK, 0.35); c.fill();
        c.strokeStyle = OK; c.lineWidth = 1.2; c.stroke();
      });
    });
  }

  /* ================= #106 SPA 03 · 多圖層示意地圖 ================= */
  var DEMO_106 = {
    title: "多圖層軌道示意地圖",
    subtitle: "輕軌骨幹常顯 × 景點／住宿／餐飲分層切換",
    layers: null, /* null＝動畫輪播各層；或傳 ["sights","hotels","food"] 固定顯示 */
    backbone: {
      waterX: 0.24,
      rail: [[0.56, 0.14], [0.56, 0.88]],
      railLabel: "Link 輕軌 1 Line",
      monorail: [[0.56, 0.48], [0.36, 0.24]],
      monorailLabel: "Monorail 2m",
      stations: [{ name: "Westlake 站", x: 0.56, y: 0.48 }, { name: "Symphony 站", x: 0.56, y: 0.68 }]
    },
    pois: [
      { layer: "sights", name: "Space Needle", x: 0.33, y: 0.22 },
      { layer: "sights", name: "Pike Place", x: 0.38, y: 0.48 },
      { layer: "sights", name: "Waterfront", x: 0.30, y: 0.62 },
      { layer: "sights", name: "渡輪碼頭", x: 0.29, y: 0.78 },
      { layer: "hotels", name: "1 Sheraton", x: 0.74, y: 0.54 },
      { layer: "hotels", name: "2 Westin", x: 0.68, y: 0.24 },
      { layer: "hotels", name: "3 Mayflower", x: 0.65, y: 0.44 },
      { layer: "food", name: "鼎泰豐", x: 0.74, y: 0.68 },
      { layer: "food", name: "Luke's 龍蝦堡", x: 0.36, y: 0.40 },
      { layer: "food", name: "Victrola 咖啡", x: 0.46, y: 0.58 }
    ]
  };

  function transitSchematicMap(cv, data, opt) {
    var T = g.A23Tex.kit(g.A23Tex.theme("#14b8a6"));
    var D = Object.assign({}, DEMO_106, data || {});
    var bb = D.backbone || DEMO_106.backbone;
    var pois = Array.isArray(D.pois) && D.pois.length ? D.pois : DEMO_106.pois;
    var layerOrder = ["sights", "hotels", "food"];
    var layerMeta = {
      sights: { label: "■ 景點", col: OK, shape: "sq" },
      hotels: { label: "● 住宿", col: T.V.acc2, shape: "cir" },
      food: { label: "▲ 餐飲", col: WARN, shape: "tri" }
    };

    function mapBox(L) {
      var sideW = L.small ? 0 : Math.round(L.W * 0.25);
      var gap = sideW ? Math.round(L.W * 0.018) : 0;
      return {
        map: { x: L.pad, y: L.top, w: L.W - L.pad * 2 - sideW - gap, h: L.bot - L.top },
        side: sideW ? { x: L.W - L.pad - sideW, y: L.top, w: sideW, h: L.bot - L.top } : null
      };
    }

    return makePlayer(cv, opt, T, function stat(c, L) {
      paintHeader(c, L, T, D.title || DEMO_106.title, D.subtitle || DEMO_106.subtitle);
      var B = mapBox(L);
      var mi = T.pane(c, B.map, "SCHEMATIC MAP", "北 ↑");
      T.specEdge(c, B.map.x + 4, B.map.y + 1, B.map.w - 8, 0.14);
      /* 海灣／水岸底紋（漸層非平塗） */
      var wx = mi.x + mi.w * (bb.waterX || 0.24);
      c.fillStyle = gradLin(c, mi.x, mi.y, wx, mi.y, [[0, T.rgba(T.V.acc, 0.20)], [1, T.rgba(T.V.acc, 0.03)]]);
      T.roundRect(c, mi.x + 2, mi.y + 2, wx - mi.x, mi.h - 4, 4); c.fill();
      /* 軌道骨幹：常顯 */
      var railPts = (bb.rail || []).map(function (p) { return [mi.x + mi.w * p[0], mi.y + mi.h * p[1]]; });
      if (railPts.length >= 2) {
        c.strokeStyle = T.rgba(T.V.acc2, 0.78); c.lineWidth = 4;
        T.orthPath(c, railPts, 6);
        if (!L.small) drawTxt(c, bb.railLabel || "Rail", railPts[1][0] + 8, railPts[1][1] - 4, L.fS * 0.84, T.V.acc3, "left", 600);
      }
      var monoPts = (bb.monorail || []).map(function (p) { return [mi.x + mi.w * p[0], mi.y + mi.h * p[1]]; });
      if (monoPts.length >= 2) {
        c.setLineDash([6, 4]); c.strokeStyle = T.rgba(WARN, 0.8); c.lineWidth = 2.6;
        T.orthPath(c, monoPts, 6); c.setLineDash([]);
        if (!L.small) drawTxt(c, bb.monorailLabel || "Branch", (monoPts[0][0] + monoPts[1][0]) / 2 + 8, (monoPts[0][1] + monoPts[1][1]) / 2, L.fS * 0.82, WARN, "left", 600);
      }
      /* 常顯車站節點 */
      (bb.stations || []).forEach(function (st) {
        var sx = mi.x + mi.w * st.x, sy = mi.y + mi.h * st.y;
        c.fillStyle = T.V.card; c.strokeStyle = "#ffffff"; c.lineWidth = 2;
        c.beginPath(); c.arc(sx, sy, L.small ? 5 : 6.5, 0, TAU); c.fill(); c.stroke();
        if (!L.small) drawTxt(c, st.name, sx + 10, sy, L.fS * 0.86, T.V.ink, "left", 700);
      });
      /* 右側圖層資訊卡（大圖顯示） */
      if (B.side) {
        var si = T.pane(c, B.side, "LAYERS", "3 層");
        T.activeHalo(c, B.side.x, B.side.y, B.side.w, B.side.h, 8);
        var rows = layerOrder.map(function (k) {
          var cnt = pois.filter(function (p) { return p.layer === k; }).length;
          return [layerMeta[k].label, cnt + " 點"];
        });
        rows.unshift(["━ 軌道骨幹", "常顯"]);
        T.kvBlock(c, si.x + 8, si.y + 12, si.w - 16, rows, { f: L.fS * 0.9, gap: Math.round(L.fS * 2.1) });
      }
    }, function dyn(c, L, u) {
      var B = mapBox(L);
      var mi = { x: B.map.x + 2, y: B.map.y + 11, w: B.map.w - 4, h: B.map.h - 13 };
      /* 軌道封包流動 */
      var railPts = (bb.rail || []).map(function (p) { return [mi.x + mi.w * p[0], mi.y + mi.h * p[1]]; });
      if (railPts.length >= 2) T.hotPacket(c, railPts, u, T.V.acc3, L.small ? 2.4 : 3.2);
      var monoPts = (bb.monorail || []).map(function (p) { return [mi.x + mi.w * p[0], mi.y + mi.h * p[1]]; });
      if (monoPts.length >= 2) T.hotPacket(c, monoPts, (u * 2) % 1, WARN, L.small ? 2.0 : 2.6);

      /* 決定啟用圖層：外部 data.layers 優先；否則 4 段循環（全開 → 景點 → 住宿 → 餐飲） */
      var activeSet = {};
      if (Array.isArray(D.layers) && D.layers.length) {
        D.layers.forEach(function (k) { activeSet[k] = true; });
      } else {
        var phase = Math.floor(u * 4) % 4;
        if (phase === 0) layerOrder.forEach(function (k) { activeSet[k] = true; });
        else activeSet[layerOrder[phase - 1]] = true;
      }

      /* 繪製各圖層 POI（非啟用層淡化至 16% 維持空間感） */
      pois.forEach(function (p) {
        var meta = layerMeta[p.layer] || layerMeta.sights;
        var on = !!activeSet[p.layer];
        var px = mi.x + mi.w * p.x, py = mi.y + mi.h * p.y;
        c.save();
        c.globalAlpha = on ? 1 : 0.16;
        if (on) gradRad(c, px, py, L.small ? 11 : 15, meta.col, 0.34, T);
        c.fillStyle = meta.col;
        c.beginPath();
        if (meta.shape === "sq") c.rect(px - 4.5, py - 4.5, 9, 9);
        else if (meta.shape === "tri") { c.moveTo(px, py - 5.5); c.lineTo(px + 5.5, py + 4.5); c.lineTo(px - 5.5, py + 4.5); c.closePath(); }
        else c.arc(px, py, 5, 0, TAU);
        c.fill();
        if (on && !L.small) {
          drawTxt(c, p.name, px + 8, py, L.fS * 0.85, T.V.ink, "left", 600, mi.w * 0.24);
        }
        c.restore();
      });

      /* 底部圖層狀態膠囊 */
      if (!L.small) {
        var bx = B.map.x + 10, by = B.map.y + B.map.h - L.fS * 1.15;
        layerOrder.forEach(function (k) {
          var meta = layerMeta[k];
          var w = badge(c, T, (activeSet[k] ? "● " : "○ ") + meta.label.slice(2), bx, by, L.fS * 0.82, activeSet[k] ? meta.col : T.V.dim, "left");
          bx += w + 8;
        });
      }
    });
  }

  A23.isochroneCompare = isochroneCompare;
  A23.verticalSection = verticalSection;
  A23.transitSchematicMap = transitSchematicMap;
})(window);
