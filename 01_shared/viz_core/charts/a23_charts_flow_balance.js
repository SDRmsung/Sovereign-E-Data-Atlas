/* A23 Charts — 基礎圖表擴充（流向、橋接、存量平衡、部門與網絡：#93–#98）
 * #93 alluvial       沖積圖 Alluvial Diagram
 * #94 tAccount       雙邊對稱圖 / T型帳 T-Account
 * #95 stackedBar100  100% 堆疊長條圖 100% Stacked Bar
 * #96 flowMatrix     資金流量矩陣 From-Whom-To-Whom Matrix
 * #97 circularFlow   循環流向圖 Circular Flow Diagram
 * #98 stockFlow      存量-流量圖 Stock-and-Flow Diagram
 * 載入順序：在 a23_charts.js 之後，掛載函式至 window.A23Charts。
 * 保證 seek(t) 100% 決定性重繪（零閉包累加狀態、零 Math.random、零 Date.now）。
 */
(function (g) {
  "use strict";
  var A = g.A23Charts, H = A._h;
  var PAL = H.PAL, BG = H.BG, FG = H.FG, DIM = H.DIM;
  var col = H.col, lerp = H.lerp, ease = H.ease, fit = H.fit, driver = H.driver, text = H.text, fmtv = H.fmtv, resolveD = H.resolveD;

  function fitTxt(c, s, maxW) {
    s = String(s || "");
    if (c.measureText(s).width <= maxW) return s;
    while (s.length > 1 && c.measureText(s + "…").width > maxW) s = s.slice(0, -1);
    return s + "…";
  }

  function rrect(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r);
    else c.rect(x, y, w, h);
  }

  function arrowHead(c, x, y, ang, size, color) {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(-size, -size * 0.55);
    c.lineTo(-size * 0.72, 0);
    c.lineTo(-size, size * 0.55);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    c.restore();
  }

  /* #93 Alluvial Diagram 沖積圖 — 多期資產類別流向轉移（總量守恆） */
  var DEF_ALLUVIAL = {
    title: "機構投資組合跨期流向 (沖積圖)",
    unit: "億",
    years: ["2022", "2023", "2024", "2025", "2026"],
    cats: [
      { name: "公債", color: "#38bdf8", vals: [340, 290, 250, 220, 240] },
      { name: "投資級債", color: "#10b981", vals: [220, 250, 270, 250, 260] },
      { name: "全球股票", color: "#a78bfa", vals: [230, 260, 310, 350, 320] },
      { name: "現金部位", color: "#f59e0b", vals: [130, 110, 80, 70, 80] },
      { name: "另類資產", color: "#f43f5e", vals: [80, 90, 90, 110, 100] }
    ]
  };

  function alluvial(cv, d, opt) {
    var o = opt || {};
    return driver(60, function (t) {
      var dd = resolveD(d);
      var years = dd.years || DEF_ALLUVIAL.years;
      var cats = dd.cats || DEF_ALLUVIAL.cats;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ML = compact ? 16 : 32, MR = compact ? 52 : 84, MT = compact ? 32 : 42, MB = compact ? 24 : 32;
      var W = w - ML - MR, H = h - MT - MB;
      var nY = years.length, nC = cats.length;

      text(c, dd.title || o.title || DEF_ALLUVIAL.title, 12, 14, compact ? 10 : 12, FG);
      text(c, o.note || "總量守恆 1,000 " + (dd.unit || "億"), w - 12, 14, compact ? 9 : 10, DIM, "right");

      var colTotals = years.map(function (_, yi) {
        return cats.reduce(function (acc, ct) { return acc + (ct.vals[yi] || 0); }, 0) || 1;
      });
      var gap = compact ? 3 : 5;
      var availH = H - gap * (nC - 1);
      var nodeW = compact ? 10 : 16;
      var colX = years.map(function (_, yi) {
        return ML + (nY > 1 ? yi / (nY - 1) * (W - nodeW) : 0);
      });

      var rects = years.map(function (_, yi) {
        var y = MT;
        return cats.map(function (ct) {
          var bh = Math.max(2, (ct.vals[yi] || 0) / colTotals[yi] * availH);
          var r = { y: y, h: bh, v: ct.vals[yi] || 0 };
          y += bh + gap;
          return r;
        });
      });

      var phase = (t / 59) * (nY - 1);
      var activeSpan = Math.min(nY - 2, Math.floor(phase));
      var spanU = phase - activeSpan;

      // Draw alluvial ribbons between consecutive years
      for (var yi = 0; yi < nY - 1; yi++) {
        var x0 = colX[yi] + nodeW, x1 = colX[yi + 1], mx = (x0 + x1) / 2;
        var isAct = yi === activeSpan;
        for (var ci = 0; ci < nC; ci++) {
          var a = rects[yi][ci], b = rects[yi + 1][ci];
          c.beginPath();
          c.moveTo(x0, a.y);
          c.bezierCurveTo(mx, a.y, mx, b.y, x1, b.y);
          c.lineTo(x1, b.y + b.h);
          c.bezierCurveTo(mx, b.y + b.h, mx, a.y + a.h, x0, a.y + a.h);
          c.closePath();
          c.fillStyle = cats[ci].color || col(ci);
          c.globalAlpha = isAct ? 0.56 : 0.24;
          c.fill();

          if (isAct) {
            var py0 = a.y + a.h * 0.5, py1 = b.y + b.h * 0.5;
            var iu = 1 - spanU;
            var px = iu * iu * iu * x0 + 3 * iu * iu * spanU * mx + 3 * iu * spanU * spanU * mx + spanU * spanU * spanU * x1;
            var py = iu * iu * iu * py0 + 3 * iu * iu * spanU * py0 + 3 * iu * spanU * spanU * py1 + spanU * spanU * spanU * py1;
            c.globalAlpha = 0.95;
            c.fillStyle = "#ffffff";
            c.beginPath();
            c.arc(px, py, compact ? 2 : 3, 0, 6.2832);
            c.fill();
          }
        }
      }
      c.globalAlpha = 1;

      // Draw stacked nodes & labels
      for (var yj = 0; yj < nY; yj++) {
        var nx = colX[yj];
        var isYearHi = (yj === activeSpan || yj === activeSpan + 1);
        text(c, years[yj], nx + nodeW / 2, MT + H + (compact ? 11 : 14), compact ? 9 : 11, isYearHi ? "#38bdf8" : DIM, "center");
        for (var cj = 0; cj < nC; cj++) {
          var rc = rects[yj][cj];
          c.fillStyle = cats[cj].color || col(cj);
          c.fillRect(nx, rc.y, nodeW, rc.h);
          if (yj === nY - 1) {
            var lbl = compact ? cats[cj].name.slice(0, 3) : (cats[cj].name + " " + rc.v);
            text(c, lbl, nx + nodeW + 5, rc.y + rc.h / 2, compact ? 8 : 10, FG, "left");
          } else if (!compact && rc.h >= 16) {
            text(c, String(rc.v), nx + nodeW / 2, rc.y + rc.h / 2, 8.5, "#050912", "center");
          }
        }
      }
    }, Object.assign({ fps: 12 }, o));
  }

  /* #94 T-Account Balance 雙邊對稱圖 / T型帳 — Assets = Liabilities + Equity */
  var DEF_TACCOUNT = {
    title: "雙邊對稱 T 型帳 · 資產＝負債＋權益",
    unit: "M",
    frames: [
      {
        label: "Q1",
        assets: [
          { name: "現金及約當", v: 520, c: "#10b981" },
          { name: "應收帳款", v: 460, c: "#34d399" },
          { name: "存貨", v: 380, c: "#14b8a6" },
          { name: "固定資產", v: 840, c: "#38bdf8" }
        ],
        right: [
          { name: "應付帳款", v: 410, c: "#f43f5e", side: "負債" },
          { name: "長期負債", v: 740, c: "#fb7185", side: "負債" },
          { name: "實收資本", v: 650, c: "#f59e0b", side: "權益" },
          { name: "保留盈餘", v: 400, c: "#eab308", side: "權益" }
        ]
      },
      {
        label: "Q2",
        assets: [
          { name: "現金及約當", v: 610, c: "#10b981" },
          { name: "應收帳款", v: 490, c: "#34d399" },
          { name: "存貨", v: 350, c: "#14b8a6" },
          { name: "固定資產", v: 900, c: "#38bdf8" }
        ],
        right: [
          { name: "應付帳款", v: 440, c: "#f43f5e", side: "負債" },
          { name: "長期負債", v: 760, c: "#fb7185", side: "負債" },
          { name: "實收資本", v: 650, c: "#f59e0b", side: "權益" },
          { name: "保留盈餘", v: 500, c: "#eab308", side: "權益" }
        ]
      },
      {
        label: "Q3",
        assets: [
          { name: "現金及約當", v: 680, c: "#10b981" },
          { name: "應收帳款", v: 530, c: "#34d399" },
          { name: "存貨", v: 410, c: "#14b8a6" },
          { name: "固定資產", v: 930, c: "#38bdf8" }
        ],
        right: [
          { name: "應付帳款", v: 460, c: "#f43f5e", side: "負債" },
          { name: "長期負債", v: 820, c: "#fb7185", side: "負債" },
          { name: "實收資本", v: 680, c: "#f59e0b", side: "權益" },
          { name: "保留盈餘", v: 590, c: "#eab308", side: "權益" }
        ]
      },
      {
        label: "Q4",
        assets: [
          { name: "現金及約當", v: 760, c: "#10b981" },
          { name: "應收帳款", v: 520, c: "#34d399" },
          { name: "存貨", v: 390, c: "#14b8a6" },
          { name: "固定資產", v: 980, c: "#38bdf8" }
        ],
        right: [
          { name: "應付帳款", v: 470, c: "#f43f5e", side: "負債" },
          { name: "長期負債", v: 780, c: "#fb7185", side: "負債" },
          { name: "實收資本", v: 700, c: "#f59e0b", side: "權益" },
          { name: "保留盈餘", v: 700, c: "#eab308", side: "權益" }
        ]
      }
    ]
  };

  function tAccount(cv, d, opt) {
    var o = opt || {};
    return driver(60, function (t) {
      var dd = resolveD(d);
      var F = dd.frames || DEF_TACCOUNT.frames;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var nF = F.length;
      var pos = (t / 59) * (nF - 1);
      var i = Math.min(nF - 2, Math.floor(pos)), j = Math.min(nF - 1, i + 1), u = ease(pos - i);
      var A = F[i], B = F[j];

      var assets = A.assets.map(function (it, idx) {
        return { name: it.name, c: it.c, v: lerp(it.v, (B.assets[idx] || it).v, u) };
      });
      var right = A.right.map(function (it, idx) {
        return { name: it.name, c: it.c, side: it.side, v: lerp(it.v, (B.right[idx] || it).v, u) };
      });
      var sumA = assets.reduce(function (p, q) { return p + q.v; }, 0);
      var sumR = right.reduce(function (p, q) { return p + q.v; }, 0);
      var sumL = right.filter(function (x) { return x.side === "負債"; }).reduce(function (p, q) { return p + q.v; }, 0);
      var sumE = sumR - sumL;
      var maxTot = 2700;

      var qLabel = (u < 0.5 ? A.label : B.label);
      text(c, (dd.title || o.title || DEF_TACCOUNT.title) + " · " + qLabel, 12, 14, compact ? 10 : 12, FG);
      text(c, "A = L + E  (Δ=0 ✓)", w - 12, 14, compact ? 9 : 10, "#10b981", "right");

      var ML = compact ? 16 : 44, MR = compact ? 16 : 44, MT = compact ? 38 : 48, MB = compact ? 34 : 42;
      var W = w - ML - MR, H = h - MT - MB;
      var cx = w / 2, gap = compact ? 14 : 26;
      var colW = Math.min(compact ? 120 : 210, (W - gap) / 2);
      var lx = cx - gap / 2 - colW, rx = cx + gap / 2;

      // T-Account classic top bar & vertical center divider
      c.strokeStyle = "#38bdf8"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(lx - 8, MT - 10); c.lineTo(rx + colW + 8, MT - 10); c.stroke();
      c.strokeStyle = "#334155"; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(cx, MT - 10); c.lineTo(cx, MT + H + 4); c.stroke();

      text(c, "借方 · 資產 Assets", lx + colW / 2, MT - 20, compact ? 9 : 10.5, "#10b981", "center");
      text(c, "貸方 · 負債＋權益 (L + E)", rx + colW / 2, MT - 20, compact ? 9 : 10.5, "#f59e0b", "center");

      var totH = (sumA / maxTot) * H;
      var baseLine = MT + H;
      var topY = baseLine - totH;

      // Equality dashed horizontal guide across both columns
      c.strokeStyle = "rgba(16,185,129,0.55)"; c.lineWidth = 1; c.setLineDash([4, 3]);
      c.beginPath(); c.moveTo(lx - 6, topY); c.lineTo(rx + colW + 6, topY); c.stroke();
      c.setLineDash([]);
      text(c, "=", cx, topY, compact ? 11 : 14, "#10b981", "center");

      // Draw Left (Assets) bottom-up
      var curY = baseLine;
      assets.forEach(function (it) {
        var bh = (it.v / sumA) * totH;
        curY -= bh;
        c.fillStyle = it.c;
        c.globalAlpha = 0.88;
        c.fillRect(lx, curY + 0.5, colW, Math.max(1, bh - 1));
        c.globalAlpha = 1;
        if (bh >= 14) {
          var lbl = compact ? fitTxt(c, it.name, colW - 8) : (it.name + " " + Math.round(it.v));
          text(c, lbl, lx + colW / 2, curY + bh / 2, compact ? 8.5 : 10, "#050912", "center");
        }
      });

      // Draw Right (Liabilities + Equity) bottom-up
      var curRY = baseLine;
      right.forEach(function (it) {
        var bh = (it.v / sumR) * totH;
        curRY -= bh;
        c.fillStyle = it.c;
        c.globalAlpha = 0.88;
        c.fillRect(rx, curRY + 0.5, colW, Math.max(1, bh - 1));
        c.globalAlpha = 1;
        if (bh >= 14) {
          var lbl = compact ? fitTxt(c, it.name, colW - 8) : (it.name + " " + Math.round(it.v));
          text(c, lbl, rx + colW / 2, curRY + bh / 2, compact ? 8.5 : 10, "#050912", "center");
        }
      });

      // Footer balance equation
      var fy = MT + H + (compact ? 16 : 22);
      text(c, "資產總額 " + Math.round(sumA) + "M", lx + colW / 2, fy, compact ? 9 : 10.5, "#10b981", "center");
      text(c, "負債 " + Math.round(sumL) + " + 權益 " + Math.round(sumE) + " = " + Math.round(sumR) + "M", rx + colW / 2, fy, compact ? 8.5 : 10.5, "#f59e0b", "center");
    }, Object.assign({ fps: 12 }, o));
  }

  /* #95 100% Stacked Bar 100% 堆疊長條圖 — 總量鎖定 100% 相對結構 */
  var DEF_STACKED100 = {
    title: "資產配置 100% 堆疊長條圖",
    bars: ["保守型", "穩健型", "平衡型", "成長型", "積極型"],
    series: [
      { name: "現金", c: "#64748b" },
      { name: "公債", c: "#38bdf8" },
      { name: "投資級債", c: "#10b981" },
      { name: "全球股市", c: "#a78bfa" },
      { name: "另類資產", c: "#f59e0b" }
    ],
    frames: [
      {
        label: "基準期",
        data: [
          [30, 40, 20, 8, 2],
          [18, 32, 26, 20, 4],
          [10, 22, 24, 36, 8],
          [6, 12, 18, 52, 12],
          [4, 6, 10, 62, 18]
        ]
      },
      {
        label: "升息防禦",
        data: [
          [42, 34, 16, 6, 2],
          [28, 30, 22, 15, 5],
          [18, 24, 22, 28, 8],
          [12, 16, 18, 42, 12],
          [8, 10, 12, 52, 18]
        ]
      },
      {
        label: "降息擴張",
        data: [
          [20, 44, 22, 12, 2],
          [12, 34, 24, 25, 5],
          [6, 20, 22, 42, 10],
          [4, 10, 14, 58, 14],
          [2, 5, 8, 66, 19]
        ]
      }
    ]
  };

  function stackedBar100(cv, d, opt) {
    var o = opt || {};
    return driver(60, function (t) {
      var dd = resolveD(d);
      var bars = dd.bars || DEF_STACKED100.bars;
      var ser = dd.series || DEF_STACKED100.series;
      var F = dd.frames || DEF_STACKED100.frames;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var nF = F.length;
      var pos = (t / 59) * (nF - 1);
      var i = Math.min(nF - 2, Math.floor(pos)), j = Math.min(nF - 1, i + 1), u = ease(pos - i);
      var A = F[i], B = F[j];

      text(c, (dd.title || o.title || DEF_STACKED100.title) + " · " + (u < 0.5 ? A.label : B.label), 12, 14, compact ? 10 : 12, FG);

      // Legend
      var legX = w - 12;
      if (!compact) {
        for (var si = ser.length - 1; si >= 0; si--) {
          var lb = ser[si].name;
          c.font = "10px 'Microsoft JhengHei',system-ui,sans-serif";
          var tw = c.measureText(lb).width;
          legX -= tw;
          text(c, lb, legX, 14, 10, DIM, "left");
          legX -= 12;
          c.fillStyle = ser[si].c;
          c.fillRect(legX, 10, 8, 8);
          legX -= 10;
        }
      }

      var ML = compact ? 34 : 46, MR = 16, MT = compact ? 30 : 38, MB = compact ? 26 : 32;
      var W = w - ML - MR, H = h - MT - MB;

      // Grid lines 0%..100%
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      [0, 25, 50, 75, 100].forEach(function (pct) {
        var gy = MT + H - (pct / 100) * H;
        c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke();
        text(c, pct + "%", ML - 6, gy, compact ? 8.5 : 9.5, DIM, "right");
      });

      var slot = W / bars.length;
      var bw = Math.min(compact ? 38 : 74, slot * 0.62);
      bars.forEach(function (bName, bi) {
        var raw = ser.map(function (_, si) {
          return lerp(A.data[bi][si], B.data[bi][si], u);
        });
        var sum = raw.reduce(function (p, q) { return p + q; }, 0) || 1;
        var bx = ML + bi * slot + (slot - bw) / 2;
        var curY = MT + H;
        raw.forEach(function (val, si) {
          var pct = (val / sum) * 100;
          var sh = (pct / 100) * H;
          curY -= sh;
          c.fillStyle = ser[si].c;
          c.fillRect(bx, curY + 0.5, bw, Math.max(0, sh - 1));
          if (sh >= (compact ? 14 : 16)) {
            text(c, Math.round(pct) + "%", bx + bw / 2, curY + sh / 2, compact ? 8 : 9.5, "#050912", "center");
          }
        });
        c.strokeStyle = "#334155"; c.lineWidth = 1;
        c.strokeRect(bx, MT, bw, H);
        text(c, bName, bx + bw / 2, MT + H + (compact ? 12 : 15), compact ? 8.5 : 10.5, FG, "center");
      });
    }, Object.assign({ fps: 12 }, o));
  }

  /* #96 From-Whom-To-Whom Matrix 資金流量矩陣 — 行來源＝列運用 守恆矩陣 */
  var DEF_FLOW_MATRIX = {
    title: "IMF 部門資金流量矩陣 (From-Whom-To-Whom)",
    unit: "十億",
    sectors: ["家戶", "非金企", "金融", "政府", "國外"],
    frames: [
      {
        label: "2025 Q4",
        // Row = Source (From-Whom), Col = Use (To-Whom); row sums == col sums for balanced flow
        m: [
          [0, 120, 480, 160, 40],
          [260, 0, 210, 140, 190],
          [320, 410, 0, 220, 150],
          [180, 130, 190, 0, 80],
          [40, 140, 220, 60, 0]
        ]
      },
      {
        label: "2026 Q1",
        m: [
          [0, 140, 510, 170, 50],
          [280, 0, 230, 150, 210],
          [350, 440, 0, 240, 160],
          [190, 140, 200, 0, 90],
          [50, 150, 250, 60, 0]
        ]
      }
    ]
  };

  function flowMatrix(cv, d, opt) {
    var o = opt || {};
    return driver(60, function (t) {
      var dd = resolveD(d);
      var sec = dd.sectors || DEF_FLOW_MATRIX.sectors;
      var F = dd.frames || DEF_FLOW_MATRIX.frames;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var n = sec.length;
      var nF = F.length;
      var pos = (t / 59) * (nF - 1);
      var i = Math.min(nF - 2, Math.floor(pos)), j = Math.min(nF - 1, i + 1), u = ease(pos - i);
      var mat = sec.map(function (_, r) {
        return sec.map(function (_, cl) {
          return lerp(F[i].m[r][cl], F[j].m[r][cl], u);
        });
      });

      var rowSums = mat.map(function (row) { return row.reduce(function (a, b) { return a + b; }, 0); });
      var colSums = sec.map(function (_, cl) { return mat.reduce(function (a, row) { return a + row[cl]; }, 0); });
      var grand = rowSums.reduce(function (a, b) { return a + b; }, 0);
      var maxCell = 0;
      mat.forEach(function (row) { row.forEach(function (v) { maxCell = Math.max(maxCell, v); }); });
      maxCell = maxCell || 1;

      text(c, (dd.title || o.title || DEF_FLOW_MATRIX.title) + " · " + (u < 0.5 ? F[i].label : F[j].label), 12, 14, compact ? 9.5 : 12, FG);
      text(c, "Σ行=" + Math.round(grand) + " = Σ列", w - 12, 14, compact ? 8.5 : 10, "#10b981", "right");

      var ML = compact ? 52 : 84, MR = compact ? 14 : 24, MT = compact ? 44 : 58, MB = compact ? 18 : 24;
      var W = w - ML - MR, H = h - MT - MB;
      var cw = W / (n + 1), ch = H / (n + 1);
      var hiIdx = Math.floor((t / 60) * n) % n;

      text(c, "來源↓ \\ 運用→", ML - 6, MT - 12, compact ? 7.5 : 9, DIM, "right");

      // Col headers + Σ header
      for (var cl = 0; cl < n; cl++) {
        var cx = ML + cl * cw + cw / 2;
        text(c, sec[cl], cx, MT - 12, compact ? 8.5 : 10, cl === hiIdx ? "#38bdf8" : FG, "center");
      }
      text(c, "來源Σ", ML + n * cw + cw / 2, MT - 12, compact ? 8.5 : 10, "#f59e0b", "center");

      // Cells
      for (var r = 0; r < n; r++) {
        var ry = MT + r * ch;
        text(c, sec[r], ML - 6, ry + ch / 2, compact ? 8.5 : 10, r === hiIdx ? "#38bdf8" : FG, "right");
        for (var cl2 = 0; cl2 < n; cl2++) {
          var v = mat[r][cl2];
          var x = ML + cl2 * cw;
          var ratio = v / maxCell;
          var isHi = (r === hiIdx || cl2 === hiIdx);
          c.fillStyle = r === cl2 ? "#0f172a" : ("rgba(56,189,248," + (0.08 + ratio * 0.72).toFixed(2) + ")");
          c.fillRect(x + 1, ry + 1, cw - 2, ch - 2);
          c.strokeStyle = isHi ? "rgba(56,189,248,0.65)" : "#1e293b";
          c.lineWidth = isHi ? 1.2 : 0.8;
          c.strokeRect(x + 1, ry + 1, cw - 2, ch - 2);
          text(c, v > 0 ? String(Math.round(v)) : "—", x + cw / 2, ry + ch / 2, compact ? 8.5 : 10, v > maxCell * 0.55 ? "#050912" : (v > 0 ? FG : DIM), "center");
        }
        // Row total cell
        var sx = ML + n * cw;
        c.fillStyle = "rgba(245,158,11,0.14)";
        c.fillRect(sx + 1, ry + 1, cw - 2, ch - 2);
        text(c, String(Math.round(rowSums[r])), sx + cw / 2, ry + ch / 2, compact ? 8.5 : 10, "#fbbf24", "center");
      }

      // Bottom col total row
      var by = MT + n * ch;
      text(c, "運用Σ", ML - 6, by + ch / 2, compact ? 8.5 : 10, "#10b981", "right");
      for (var cl3 = 0; cl3 < n; cl3++) {
        var cx3 = ML + cl3 * cw;
        c.fillStyle = "rgba(16,185,129,0.14)";
        c.fillRect(cx3 + 1, by + 1, cw - 2, ch - 2);
        text(c, String(Math.round(colSums[cl3])), cx3 + cw / 2, by + ch / 2, compact ? 8.5 : 10, "#34d399", "center");
      }
      // Grand total corner
      c.fillStyle = "rgba(16,185,129,0.28)";
      c.fillRect(ML + n * cw + 1, by + 1, cw - 2, ch - 2);
      text(c, String(Math.round(grand)), ML + n * cw + cw / 2, by + ch / 2, compact ? 8.5 : 10.5, "#ffffff", "center");
    }, Object.assign({ fps: 12 }, o));
  }

  /* #97 Circular Flow Diagram 循環流向圖 — 四部門 貨幣順時針 × 商品服務逆時針 */
  var DEF_CIRCULAR = {
    title: "總體經濟四部門循環流向圖",
    sectors: [
      { name: "家戶 Households", sub: "消費 / 儲蓄", c: "#38bdf8" },
      { name: "企業 Firms", sub: "生產 / 投資", c: "#10b981" },
      { name: "政府 Government", sub: "稅收 / 支出", c: "#f59e0b" },
      { name: "國外 Rest of World", sub: "出口 / 進口", c: "#a78bfa" }
    ],
    cwLabels: ["要素所得 $680", "政府採購 $240", "進口支付 $190", "匯回與移轉 $150"],
    ccwLabels: ["勞動力與資本", "公共服務與法制", "進口商品服務", "出口商品服務"]
  };

  function circularFlow(cv, d, opt) {
    var o = opt || {};
    return driver(60, function (t) {
      var dd = resolveD(d);
      var secs = dd.sectors || DEF_CIRCULAR.sectors;
      var cwL = dd.cwLabels || DEF_CIRCULAR.cwLabels;
      var ccwL = dd.ccwLabels || DEF_CIRCULAR.ccwLabels;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ph = t / 60;

      text(c, dd.title || o.title || DEF_CIRCULAR.title, 12, 14, compact ? 10 : 12, FG);
      text(c, "↻ 貨幣流   ↺ 商品服務流", w - 12, 14, compact ? 8.5 : 10, "#10b981", "right");

      var cx = w / 2, cy = h / 2 + 8;
      var R = Math.min(w, h) * (compact ? 0.31 : 0.34);
      var rOut = R * 1.06, rIn = R * 0.72;

      // Outer ring: Clockwise Money Flow
      c.strokeStyle = "rgba(16,185,129,0.45)";
      c.lineWidth = compact ? 2 : 3;
      c.beginPath(); c.arc(cx, cy, rOut, 0, 6.2832); c.stroke();

      // Inner ring: Counter-clockwise Goods & Services Flow
      c.strokeStyle = "rgba(56,189,248,0.45)";
      c.lineWidth = compact ? 1.5 : 2.2;
      c.setLineDash([5, 4]);
      c.beginPath(); c.arc(cx, cy, rIn, 0, 6.2832); c.stroke();
      c.setLineDash([]);

      // Moving particles & arrowheads on both rings
      for (var k = 0; k < 4; k++) {
        var baseAng = -Math.PI / 2 + k * (Math.PI / 2) + Math.PI / 4;
        // Static arrowheads showing direction
        var ao = baseAng;
        arrowHead(c, cx + Math.cos(ao) * rOut, cy + Math.sin(ao) * rOut, ao + Math.PI / 2, compact ? 6 : 8, "#10b981");
        arrowHead(c, cx + Math.cos(ao) * rIn, cy + Math.sin(ao) * rIn, ao - Math.PI / 2, compact ? 5 : 7, "#38bdf8");

        if (!compact) {
          text(c, cwL[k], cx + Math.cos(ao) * (rOut + 22), cy + Math.sin(ao) * (rOut + 18), 9, "#34d399", "center");
          text(c, ccwL[k], cx + Math.cos(ao) * (rIn - 20), cy + Math.sin(ao) * (rIn - 18), 8.5, "#7dd3fc", "center");
        }

        // Animated clockwise money dots
        var aCW = -Math.PI / 2 + (ph + k * 0.25) * 6.2832;
        c.fillStyle = "#10b981";
        c.beginPath(); c.arc(cx + Math.cos(aCW) * rOut, cy + Math.sin(aCW) * rOut, compact ? 2.8 : 4, 0, 6.2832); c.fill();

        // Animated counter-clockwise goods dots
        var aCCW = -Math.PI / 2 - (ph + k * 0.25) * 6.2832;
        c.fillStyle = "#38bdf8";
        c.beginPath(); c.arc(cx + Math.cos(aCCW) * rIn, cy + Math.sin(aCCW) * rIn, compact ? 2.4 : 3.4, 0, 6.2832); c.fill();
      }

      // Center BoP / National Income badge
      text(c, "國民所得與", cx, cy - 6, compact ? 8.5 : 10, DIM, "center");
      text(c, "國際收支平衡", cx, cy + 8, compact ? 8.5 : 10, FG, "center");

      // 4 Sector Boxes (Top, Right, Bottom, Left)
      var bw = compact ? 74 : 114, bh = compact ? 30 : 40;
      secs.forEach(function (sc, idx) {
        var ang = -Math.PI / 2 + idx * (Math.PI / 2);
        var sx = cx + Math.cos(ang) * R, sy = cy + Math.sin(ang) * R;
        c.fillStyle = "#070d1a";
        c.strokeStyle = sc.c;
        c.lineWidth = 1.6;
        rrect(c, sx - bw / 2, sy - bh / 2, bw, bh, 8);
        c.fill(); c.stroke();
        var nm = compact ? sc.name.split(" ")[0] : sc.name;
        text(c, nm, sx, sy - (compact ? 0 : 6), compact ? 9.5 : 10.5, FG, "center");
        if (!compact) text(c, sc.sub, sx, sy + 9, 8.5, sc.c, "center");
      });
    }, Object.assign({ fps: 12 }, o));
  }

  /* #98 Stock-and-Flow Diagram 存量-流量圖 — dS/dt = Inflow − Outflow */
  var DEF_STOCK_FLOW = {
    title: "存量-流量系統動態圖 (Stock-and-Flow)",
    stockName: "現金／流動性存量 S(t)",
    inName: "營收與資本流入 (+)",
    outName: "支出與償債流出 (−)",
    initStock: 500,
    cap: 1000
  };

  function stockFlow(cv, d, opt) {
    var o = opt || {};
    return driver(60, function (t) {
      var dd = resolveD(d);
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var N = 60, ph = t / (N - 1);

      // Compute deterministic trajectory S(k) for k=0..N-1
      var histS = [], histIn = [], histOut = [];
      var curS = dd.initStock || DEF_STOCK_FLOW.initStock;
      var cap = dd.cap || DEF_STOCK_FLOW.cap;
      for (var k = 0; k < N; k++) {
        var u = k / (N - 1);
        var inf = 42 + 24 * Math.sin(u * 6.2832);
        var outf = 38 + 18 * Math.cos(u * 6.2832 * 1.2);
        histIn.push(inf);
        histOut.push(outf);
        histS.push(curS);
        curS = Math.max(80, Math.min(cap - 40, curS + (inf - outf) * 1.6));
      }
      var idx = Math.min(N - 1, Math.round(ph * (N - 1)));
      var nowS = histS[idx], nowIn = histIn[idx], nowOut = histOut[idx], net = nowIn - nowOut;

      text(c, dd.title || o.title || DEF_STOCK_FLOW.title, 12, 14, compact ? 9.5 : 12, FG);
      text(c, "dS/dt = " + (net >= 0 ? "+" : "") + net.toFixed(1), w - 12, 14, compact ? 9 : 11, net >= 0 ? "#10b981" : "#f43f5e", "right");

      var topH = h * 0.56;
      var cy = 28 + topH / 2;
      var boxW = compact ? 104 : 176, boxH = compact ? 58 : 84;
      var bx = w / 2 - boxW / 2, by = cy - boxH / 2;

      // Inflow pipe (left cloud -> tank)
      var clLx = compact ? 22 : 44, clRx = w - (compact ? 22 : 44);
      c.strokeStyle = "#10b981"; c.lineWidth = compact ? 3 : 4;
      c.beginPath(); c.moveTo(clLx + 16, cy); c.lineTo(bx - 6, cy); c.stroke();
      arrowHead(c, bx - 2, cy, 0, compact ? 7 : 9, "#10b981");

      // Outflow pipe (tank -> right cloud)
      c.strokeStyle = "#f43f5e"; c.lineWidth = compact ? 3 : 4;
      c.beginPath(); c.moveTo(bx + boxW, cy); c.lineTo(clRx - 18, cy); c.stroke();
      arrowHead(c, clRx - 14, cy, 0, compact ? 7 : 9, "#f43f5e");

      // Source & Sink clouds
      [clLx, clRx].forEach(function (cxC, ci) {
        c.fillStyle = "#0f172a"; c.strokeStyle = "#475569"; c.lineWidth = 1.4;
        c.beginPath(); c.arc(cxC, cy, compact ? 12 : 16, 0, 6.2832); c.fill(); c.stroke();
        text(c, ci === 0 ? "來源" : "去向", cxC, cy, compact ? 7.5 : 9, DIM, "center");
      });

      // Flow Valves (bowtie symbol)
      var vxIn = (clLx + 16 + bx) / 2, vxOut = (bx + boxW + clRx - 18) / 2;
      [[vxIn, "#10b981", "+" + nowIn.toFixed(0), dd.inName || DEF_STOCK_FLOW.inName],
       [vxOut, "#f43f5e", "−" + nowOut.toFixed(0), dd.outName || DEF_STOCK_FLOW.outName]].forEach(function (vf) {
        var vx = vf[0], vc = vf[1], vs = compact ? 6 : 8;
        c.fillStyle = "#050912"; c.strokeStyle = vc; c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(vx - vs, cy - vs); c.lineTo(vx + vs, cy + vs);
        c.lineTo(vx + vs, cy - vs); c.lineTo(vx - vs, cy + vs);
        c.closePath(); c.fill(); c.stroke();
        text(c, vf[2], vx, cy - (compact ? 14 : 18), compact ? 8.5 : 10, vc, "center");
        if (!compact) text(c, vf[3], vx, cy + 20, 8.5, DIM, "center");
      });

      // Animated droplets in pipes
      for (var dIdx = 0; dIdx < 3; dIdx++) {
        var du = (ph * 3 + dIdx / 3) % 1;
        c.fillStyle = "#34d399";
        c.beginPath(); c.arc(lerp(clLx + 18, bx - 8, du), cy, compact ? 2 : 3, 0, 6.2832); c.fill();
        c.fillStyle = "#fb7185";
        c.beginPath(); c.arc(lerp(bx + boxW + 4, clRx - 20, du), cy, compact ? 2 : 3, 0, 6.2832); c.fill();
      }

      // Stock Tank (rectangle with animated fill level)
      c.fillStyle = "#070d1a";
      c.fillRect(bx, by, boxW, boxH);
      var fillFrac = Math.max(0.05, Math.min(0.95, nowS / cap));
      var fh = boxH * fillFrac;
      c.fillStyle = "rgba(56,189,248,0.28)";
      c.fillRect(bx + 2, by + boxH - fh, boxW - 4, fh - 1);
      c.strokeStyle = "#38bdf8"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(bx + 2, by + boxH - fh); c.lineTo(bx + boxW - 2, by + boxH - fh); c.stroke();
      c.strokeStyle = "#cbd5e1"; c.lineWidth = 1.8;
      c.strokeRect(bx, by, boxW, boxH);

      text(c, compact ? "存量 S(t)" : (dd.stockName || DEF_STOCK_FLOW.stockName), w / 2, by - (compact ? 9 : 12), compact ? 8.5 : 10, "#38bdf8", "center");
      text(c, Math.round(nowS) + " / " + cap, w / 2, cy, compact ? 11 : 14, "#ffffff", "center");

      // Feedback loop dashed arc from Stock back to Outflow valve
      c.strokeStyle = "rgba(234,179,8,0.55)"; c.lineWidth = 1.2; c.setLineDash([3, 3]);
      c.beginPath();
      c.moveTo(w / 2 + boxW * 0.25, by);
      c.quadraticCurveTo((w / 2 + vxOut) / 2, by - (compact ? 18 : 26), vxOut, cy - 10);
      c.stroke();
      c.setLineDash([]);

      // Bottom synchronized S(t) trajectory trace
      var spL = compact ? 24 : 44, spR = compact ? 16 : 28;
      var spT = by + boxH + (compact ? 22 : 34), spB = h - (compact ? 14 : 20);
      var spW = w - spL - spR, spH = Math.max(24, spB - spT);
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      c.strokeRect(spL, spT, spW, spH);
      c.beginPath();
      for (var k2 = 0; k2 <= idx; k2++) {
        var px2 = spL + (k2 / (N - 1)) * spW;
        var py2 = spT + spH - (histS[k2] / cap) * spH;
        if (k2 === 0) c.moveTo(px2, py2); else c.lineTo(px2, py2);
      }
      c.strokeStyle = "#38bdf8"; c.lineWidth = 1.8; c.stroke();
      var curPx = spL + (idx / (N - 1)) * spW, curPy = spT + spH - (nowS / cap) * spH;
      c.fillStyle = "#ffffff";
      c.beginPath(); c.arc(curPx, curPy, 3, 0, 6.2832); c.fill();
      if (!compact) text(c, "存量時間軌跡 S(t)", spL + 6, spT + 9, 8.5, DIM, "left");
    }, Object.assign({ fps: 12 }, o));
  }

  Object.assign(A, {
    alluvial: alluvial,
    tAccount: tAccount,
    stackedBar100: stackedBar100,
    flowMatrix: flowMatrix,
    circularFlow: circularFlow,
    stockFlow: stockFlow
  });
})(window);
