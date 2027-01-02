/* A23 Charts v4（19 型：+#6 waterfall #9 scatter；v3：#24 gauge #4 donut #5 histogram #18 boxPlot） — 零依賴 Canvas 動態圖表（n05 型錄 #1 #8 #10 #12 #20）
 * 用法：A23Charts.barRace(canvas, frames, opt) → 控制器 {play,pause,seek,t,n,playing}
 * 資料契約見 00_notes/n05_dynamic_chart_catalog.md；離線可用，不需 CDN／CORS。 */
(function (g) {
  "use strict";
  var PAL = ["#10b981","#38bdf8","#f59e0b","#f43f5e","#a78bfa","#14b8a6","#eab308","#fb7185","#60a5fa","#34d399","#f97316","#c084fc"];
  var BG = "#0b1220", FG = "#e2e8f0", DIM = "#64748b";
  var RAMP = ["#0b1220","#1e3a8a","#0ea5e9","#10b981","#facc15","#f43f5e"];
  function col(i) { return PAL[i % PAL.length]; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function ease(u) { return u * u * (3 - 2 * u); }
  function fit(cv) {
    var d = window.devicePixelRatio || 1, r = cv.getBoundingClientRect();
    var w = +cv.dataset.w || Math.max(1, Math.round(r.width)), h = +cv.dataset.h || Math.max(1, Math.round(r.height)); /* data-w/h：固定邏輯尺寸，縮圖用 */
    if (cv.__w !== w || cv.__h !== h || cv.__d !== d) { cv.width = w * d; cv.height = h * d; cv.__w = w; cv.__h = h; cv.__d = d; }
    var c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = BG; c.fillRect(0, 0, w, h);
    return { c: c, w: w, h: h };
  }
  function hex2rgb(h) { return [1, 3, 5].map(function (k) { return parseInt(h.substr(k, 2), 16); }); }
  function mix(a, b, f) { var A = hex2rgb(a), B = hex2rgb(b); return "rgb(" + A.map(function (x, i) { return Math.round(lerp(x, B[i], f)); }).join(",") + ")"; }
  function ramp(u) { u = Math.max(0, Math.min(1, u)); var n = RAMP.length - 1, p = u * n, i = Math.min(n - 1, Math.floor(p)); return mix(RAMP[i], RAMP[i + 1], p - i); }
  function driver(n, draw, o) {
    o = o || {};
    var fps = o.fps || 1.5, t = 0, playing = false, last = 0, raf = 0;
    function tick(ts) {
      if (!playing) return;
      if (last) t += (ts - last) / 1000 * fps;
      last = ts;
      if (t > n - 1) { if (o.loop === false) { t = n - 1; playing = false; } else t = 0; }
      draw(t); if (o.onTick) o.onTick(t);
      raf = requestAnimationFrame(tick);
    }
    var ctl = {
      n: n,
      play: function () { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); },
      pause: function () { playing = false; cancelAnimationFrame(raf); },
      seek: function (x) { t = Math.max(0, Math.min(n - 1, x)); draw(t); },
      redraw: function () { draw(t); }
    };
    Object.defineProperty(ctl, "t", { get: function () { return t; } });
    Object.defineProperty(ctl, "playing", { get: function () { return playing; } });
    ctl.seek(0);
    return ctl;
  }
  function text(c, s, x, y, size, color, align) {
    c.font = size + "px 'Microsoft JhengHei',system-ui,sans-serif"; c.fillStyle = color || FG; c.textAlign = align || "left"; c.textBaseline = "middle"; c.fillText(s, x, y);
  }

  /* #1 Bar Chart Race — frames: [{label, values:{名稱:數值}}] */

  function resolveD(d) { return typeof d === "function" ? d() : (d || {}); }

  /* #31 §6.7（2026-11-16 S12）：星團環佈局（phyllotaxis 不重疊）＋階層式邊捆綁（Holten β=0.85）＋密度透明度 α=1-(1-A)^(1/n)＋標籤徑向避讓；
     CLUSTER SPEC 鍵值＋SOURCE 子窗（取代浮窗）＋BUNDLE MATRIX 插畫顯影；保留 dd.cats/callouts/activeCallout/alert 注入介面 */

  function barRace(cv, frames, opt) {
    var o = opt || {}, topN = o.topN || 10, keys = [];
    frames.forEach(function (f) { Object.keys(f.values).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    var ranks = frames.map(function (f) {
      var arr = keys.slice().sort(function (a, b) { return (f.values[b] || 0) - (f.values[a] || 0); }), r = {};
      arr.forEach(function (k, i) { r[k] = i; }); return r;
    });
    var maxV = 0; frames.forEach(function (f) { keys.forEach(function (k) { maxV = Math.max(maxV, f.values[k] || 0); }); });
    return driver(frames.length, function (t) {
      var s = fit(cv), c = s.c, i = Math.min(Math.max(frames.length - 2, 0), Math.floor(t)), j = Math.min(frames.length - 1, i + 1);
      var u = ease(Math.min(1, t - i)), L = 92, R = 64, T = 30, rowH = (s.h - T - 10) / topN;
      var cur = keys.map(function (k, ki) {
        return { k: k, ci: ki, v: lerp(frames[i].values[k] || 0, frames[j].values[k] || 0, u), p: lerp(ranks[i][k], ranks[j][k], u) };
      }).filter(function (d) { return d.p < topN; });
      text(c, o.title || "", 12, 16, 13, DIM);
      text(c, (u < 0.5 ? frames[i] : frames[j]).label, s.w - 12, s.h - 28, 38, "rgba(226,232,240,.18)", "right");
      cur.forEach(function (d) {
        var y = T + d.p * rowH, bw = Math.max(1, d.v / maxV * (s.w - L - R));
        c.fillStyle = col(d.ci); c.globalAlpha = 0.9; c.fillRect(L, y + 2, bw, rowH - 5); c.globalAlpha = 1;
        text(c, d.k, L - 8, y + rowH / 2, 12, FG, "right");
        text(c, Math.round(d.v).toLocaleString("en-US"), L + bw + 6, y + rowH / 2, 11, DIM, "left");
      });
    }, o);
  }

  /* #8 Animated Bubble — frames: [{label, points:[{id,x,y,r,g}]}] */
  function bubble(cv, frames, opt) {
    var o = opt || {}, ids = [], X = [1e18, -1e18], Y = [1e18, -1e18], RM = 0;
    frames.forEach(function (f) { f.points.forEach(function (p) {
      if (ids.indexOf(p.id) < 0) ids.push(p.id);
      X[0] = Math.min(X[0], p.x); X[1] = Math.max(X[1], p.x); Y[0] = Math.min(Y[0], p.y); Y[1] = Math.max(Y[1], p.y); RM = Math.max(RM, p.r);
    }); });
    var px = (X[1] - X[0]) * 0.08 || 1, py = (Y[1] - Y[0]) * 0.08 || 1;
    X = [X[0] - px, X[1] + px]; Y = [Y[0] - py, Y[1] + py];
    var maps = frames.map(function (f) { var m = {}; f.points.forEach(function (p) { m[p.id] = p; }); return m; });
    return driver(frames.length, function (t) {
      var s = fit(cv), c = s.c, i = Math.min(Math.max(frames.length - 2, 0), Math.floor(t)), j = Math.min(frames.length - 1, i + 1), u = ease(Math.min(1, t - i));
      var ML = 46, MB = 30, MT = 24, MR = 14, W = s.w - ML - MR, H = s.h - MT - MB;
      function sx(v) { return ML + (v - X[0]) / (X[1] - X[0]) * W; }
      function sy(v) { return MT + H - (v - Y[0]) / (Y[1] - Y[0]) * H; }
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      for (var k = 0; k <= 4; k++) {
        var gx = ML + W * k / 4, gy = MT + H * k / 4;
        c.beginPath(); c.moveTo(gx, MT); c.lineTo(gx, MT + H); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke();
        text(c, (lerp(X[0], X[1], k / 4)).toFixed(1), gx, MT + H + 12, 10, DIM, "center");
        text(c, (lerp(Y[1], Y[0], k / 4)).toFixed(1), ML - 6, gy, 10, DIM, "right");
      }
      text(c, o.xLabel || "x", ML + W / 2, s.h - 6, 11, DIM, "center");
      text(c, o.yLabel || "y", 4, 10, 11, DIM, "left");
      text(c, (u < 0.5 ? frames[i] : frames[j]).label, s.w - 12, MT + 24, 34, "rgba(226,232,240,.18)", "right");
      var pts = ids.map(function (id, ci) {
        var a = maps[i][id] || maps[j][id], b = maps[j][id] || a; if (!a) return null;
        return { id: id, ci: ci, x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), r: lerp(a.r, b.r, u) };
      }).filter(Boolean).sort(function (a, b) { return b.r - a.r; });
      pts.forEach(function (p, idx) {
        var rad = 4 + Math.sqrt(p.r / RM) * (o.rMax || 30);
        c.beginPath(); c.arc(sx(p.x), sy(p.y), rad, 0, 6.2832); c.fillStyle = col(p.ci); c.globalAlpha = 0.55; c.fill(); c.globalAlpha = 1;
        c.strokeStyle = col(p.ci); c.stroke();
        if (idx < (o.labelTop || 6)) text(c, p.id, sx(p.x), sy(p.y) - rad - 7, 10, FG, "center");
      });
    }, o);
  }

  /* #10 Animated Heatmap — m:{rows:[], cols:[], z:[[rows×cols]]}；逐欄揭示＋游標 */
  function heatmap(cv, m, opt) {
    var o = opt || {}, lo = 1e18, hi = -1e18;
    m.z.forEach(function (r) { r.forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); }); });
    if (o.min != null) lo = o.min; if (o.max != null) hi = o.max;
    return driver(m.cols.length, function (t) {
      var s = fit(cv), c = s.c, ML = o.labelW || 70, MT = 26, MB = 6, MR = 10, nR = m.rows.length, nC = m.cols.length;
      var cw = (s.w - ML - MR) / nC, rh = (s.h - MT - MB) / nR, cur = Math.floor(t);
      text(c, o.title || "", 12, 12, 12, DIM);
      for (var j = 0; j < nC; j++) {
        if (j % 3 === 0) text(c, m.cols[j], ML + j * cw + cw / 2, MT - 8, 9, DIM, "center");
        if (j > cur) continue;
        c.globalAlpha = j === cur ? Math.min(1, t - cur + 0.25) : 1;
        for (var i = 0; i < nR; i++) { c.fillStyle = ramp((m.z[i][j] - lo) / (hi - lo || 1)); c.fillRect(ML + j * cw, MT + i * rh, cw - 1, rh - 1); }
        c.globalAlpha = 1;
      }
      for (var r = 0; r < nR; r++) text(c, m.rows[r], ML - 6, MT + r * rh + rh / 2, 11, FG, "right");
      c.strokeStyle = "#f8fafc"; c.lineWidth = 1.5; c.strokeRect(ML + cur * cw, MT, cw - 1, s.h - MT - MB);
    }, o);
  }

  /* #12 Sankey — d:{nodes:[{id,layer}], links:[{s,t,v}]}；連續流動粒子 */
  function sankey(cv, d, opt) {
    var o = opt || {}, nodeW = 12, byId = {}, layers = 0;
    d.nodes.forEach(function (n) { byId[n.id] = n; n.in = 0; n.out = 0; layers = Math.max(layers, n.layer + 1); });
    d.links.forEach(function (l) { byId[l.s].out += l.v; byId[l.t].in += l.v; });
    d.nodes.forEach(function (n) { n.val = Math.max(n.in, n.out); n.oo = 0; n.io = 0; });
    function layout(s) {
      var pad = 12, gap = 8, k = 1e18, cols = [];
      for (var L = 0; L < layers; L++) {
        var ns = d.nodes.filter(function (n) { return n.layer === L; }), sum = ns.reduce(function (a, n) { return a + n.val; }, 0);
        cols.push(ns); k = Math.min(k, (s.h - 2 * pad - gap * (ns.length - 1)) / (sum || 1));
      }
      cols.forEach(function (ns, L) {
        var rPad = (typeof o.rightPad === "number") ? o.rightPad : 90;
        var y = pad, x = pad + L * ((s.w - 2 * pad - nodeW - rPad) / Math.max(1, layers - 1));
        ns.forEach(function (n) { n.x = x; n.y = y; n.h = Math.max(2, n.val * k); y += n.h + gap; n.oo = 0; n.io = 0; });
      });
      return k;
    }
    function pt(l, u) {
      var x0 = l.x0, x1 = l.x1, mx = (x0 + x1) / 2, a = 1 - u;
      return [a*a*a*x0 + 3*a*a*u*mx + 3*a*u*u*mx + u*u*u*x1, a*a*a*l.y0 + 3*a*a*u*l.y0 + 3*a*u*u*l.y1 + u*u*u*l.y1];
    }
    return driver(120, function (t) {
      var s = fit(cv), c = s.c, k = layout(s), ph = t / 120;
      d.links.forEach(function (l, li) {
        var a = byId[l.s], b = byId[l.t], th = l.v * k;
        l.x0 = a.x + nodeW; l.x1 = b.x; l.y0 = a.y + a.oo + th / 2; l.y1 = b.y + b.io + th / 2; a.oo += th; b.io += th;
        var mx = (l.x0 + l.x1) / 2;
        c.beginPath(); c.moveTo(l.x0, l.y0 - th / 2); c.bezierCurveTo(mx, l.y0 - th / 2, mx, l.y1 - th / 2, l.x1, l.y1 - th / 2);
        c.lineTo(l.x1, l.y1 + th / 2); c.bezierCurveTo(mx, l.y1 + th / 2, mx, l.y0 + th / 2, l.x0, l.y0 + th / 2); c.closePath();
        c.fillStyle = col(d.nodes.indexOf(a)); c.globalAlpha = 0.28; c.fill(); c.globalAlpha = 1;
        var np = Math.max(1, Math.min(6, Math.round(th / 5)));
        for (var q = 0; q < np; q++) {
          var p = pt(l, (ph * 2 + q / np + li * 0.13) % 1);
          c.beginPath(); c.arc(p[0], p[1] + (q % 3 - 1) * th / 4, 1.8, 0, 6.2832); c.fillStyle = "#f8fafc"; c.globalAlpha = 0.85; c.fill(); c.globalAlpha = 1;
        }
      });
      var colX = [];
      d.nodes.forEach(function (n, i) {
        colX[n.layer] = n.x;
        c.fillStyle = col(i); c.fillRect(n.x, n.y, nodeW, n.h);
      });
      d.nodes.forEach(function (n) {
        var lbl = (typeof o.labelMap === "function") ? o.labelMap(n.id) : (o.labelMap && o.labelMap[n.id]) || n.id;
        var txt = lbl + " " + Math.round(n.val).toLocaleString("en-US");
        var isLast = n.layer >= layers - 1;
        var align = (o.rightLabelLeft && isLast) ? "right" : "left";
        var lx = (align === "right") ? n.x - 4 : n.x + nodeW + 4;
        var ly = n.y + n.h / 2;
        var lines = [txt];
        var fSize = 11;
        var fontFam = window.A23_FONT || "'Microsoft JhengHei',sans-serif";
        if (o.labelFit && !isLast && align === "left" && typeof colX[n.layer + 1] === "number") {
          c.save();
          c.font = fSize + "px " + fontFam;
          var availFit = colX[n.layer + 1] - lx - 6;
          if (availFit > 0 && c.measureText(txt).width > availFit) {
            var ci = txt.indexOf(":");
            if (ci > 0 && ci < txt.length - 1) {
              lines = [txt.slice(0, ci + 1), txt.slice(ci + 1).replace(/^\s+/, "")];
            } else {
              var spF = txt.indexOf(" ");
              if (spF > 0) lines = [txt.slice(0, spF), txt.slice(spF + 1)];
            }
            var maxW = 0;
            lines.forEach(function (ln) { maxW = Math.max(maxW, c.measureText(ln).width); });
            while (fSize > 9 && maxW > availFit) {
              fSize -= 1;
              c.font = fSize + "px " + fontFam;
              maxW = 0;
              lines.forEach(function (ln) { maxW = Math.max(maxW, c.measureText(ln).width); });
            }
          }
          c.restore();
        } else if (o.labelWrap && isLast && align === "left") {
          c.save();
          c.font = fSize + "px " + fontFam;
          var avail = s.w - 4 - lx;
          if (c.measureText(txt).width > avail) {
            var sp = txt.indexOf(" ");
            if (sp > 0) lines = [txt.slice(0, sp), txt.slice(sp + 1)];
          }
          c.restore();
        }
        var lh = fSize + 3;
        if (o.labelBg) {
          c.save();
          c.font = fSize + "px " + fontFam;
          var tw = 0;
          lines.forEach(function (ln) { tw = Math.max(tw, c.measureText(ln).width); });
          if (align === "left" && lx + tw > s.w - 4) lx = Math.max(4, s.w - 4 - tw);
          if (align === "right" && lx - tw < 4) lx = Math.min(s.w - 4, 4 + tw);
          var bx = (align === "right") ? lx - tw - 3 : lx - 3;
          var bh = lines.length * lh + 2;
          c.fillStyle = "rgba(11, 18, 32, 0.78)";
          c.fillRect(bx, ly - bh / 2, tw + 6, bh);
          c.restore();
        }
        if (lines.length === 1) {
          text(c, lines[0], lx, ly, fSize, FG, align);
        } else {
          lines.forEach(function (ln, idx) {
            text(c, ln, lx, ly + (idx - (lines.length - 1) / 2) * lh, fSize, FG, align);
          });
        }
      });
    }, { fps: 30 });
  }

  /* #20 Flow Map — d:{nodes:[{name,lon,lat}], arcs:[{from,to,v}]}；opt.drawBase(ctx,proj,w,h) 可掛底圖 */
  function flowMap(cv, d, opt) {
    var o = opt || {}, byN = {}, b = [1e18, -1e18, 1e18, -1e18], vmax = 0;
    d.nodes.forEach(function (n) { byN[n.name] = n; b[0] = Math.min(b[0], n.lon); b[1] = Math.max(b[1], n.lon); b[2] = Math.min(b[2], n.lat); b[3] = Math.max(b[3], n.lat); });
    d.arcs.forEach(function (a) { vmax = Math.max(vmax, a.v); });
    return driver(120, function (t) {
      var s = fit(cv), c = s.c, pad = 36, k0 = Math.cos((b[2] + b[3]) / 2 * Math.PI / 180);
      var dx = (b[1] - b[0]) * k0 || 1, dy = (b[3] - b[2]) || 1, sc = Math.min((s.w - 2 * pad) / dx, (s.h - 2 * pad) / dy);
      var ox = (s.w - dx * sc) / 2, oy = (s.h - dy * sc) / 2;
      function proj(n) { return [ox + (n.lon - b[0]) * k0 * sc, s.h - oy - (n.lat - b[2]) * sc]; }
      if (o.drawBase) o.drawBase(c, proj, s.w, s.h);
      var ph = t / 120;
      d.arcs.forEach(function (a, ai) {
        var p0 = proj(byN[a.from]), p1 = proj(byN[a.to]), mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
        var dxl = p1[0] - p0[0], dyl = p1[1] - p0[1], cx = mx - dyl * 0.25, cy = my + dxl * 0.25, wd = 0.8 + 3.2 * a.v / vmax;
        c.beginPath(); c.moveTo(p0[0], p0[1]); c.quadraticCurveTo(cx, cy, p1[0], p1[1]);
        c.strokeStyle = "#38bdf8"; c.globalAlpha = 0.22; c.lineWidth = wd; c.stroke(); c.globalAlpha = 1;
        for (var q = 0; q < 10; q++) {
          var u = ((ph * 2 + ai * 0.17) % 1) - q * 0.012; if (u < 0 || u > 1) continue; var w = 1 - u;
          c.beginPath(); c.arc(w*w*p0[0] + 2*w*u*cx + u*u*p1[0], w*w*p0[1] + 2*w*u*cy + u*u*p1[1], wd * (1 - q / 12) + 0.6, 0, 6.2832);
          c.fillStyle = "#f8fafc"; c.globalAlpha = 1 - q / 10; c.fill(); c.globalAlpha = 1;
        }
      });
      d.nodes.forEach(function (n, i) {
        var p = proj(n); c.beginPath(); c.arc(p[0], p[1], 4, 0, 6.2832); c.fillStyle = col(i); c.fill();
        text(c, n.name, p[0] + 7, p[1], 10, FG, "left");
      });
      if (o.note) text(c, o.note, 12, 14, 11, DIM);
    }, { fps: 30 });
  }

  /* #2 Animated Line — d:{x:[標籤], series:[{name, values:[]}]}；逐點生長 */
  function line(cv, d, opt) {
    var o = opt || {}, n = d.x.length, lo = 1e18, hi = -1e18;
    d.series.forEach(function (s) { s.values.forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); }); });
    var pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
    return driver(n, function (t) {
      var s = fit(cv), c = s.c, ML = 44, MR = 74, MT = 22, MB = 26, W = s.w - ML - MR, H = s.h - MT - MB, k = Math.min(n - 1, Math.floor(t));
      function sx(i) { return ML + W * i / Math.max(1, n - 1); }
      function sy(v) { return MT + H - (v - lo) / (hi - lo) * H; }
      text(c, o.title || "", 12, 11, 12, DIM);
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      for (var g = 0; g <= 4; g++) {
        var gy = MT + H * g / 4; c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke();
        text(c, lerp(hi, lo, g / 4).toFixed(o.dec == null ? 2 : o.dec), ML - 6, gy, 10, DIM, "right");
      }
      for (var i = 0; i < n; i += 3) text(c, d.x[i], sx(i), MT + H + 13, 10, DIM, "center");
      c.strokeStyle = "rgba(248,250,252,.5)"; c.beginPath(); c.moveTo(sx(t), MT); c.lineTo(sx(t), MT + H); c.stroke();
      d.series.forEach(function (se, si) {
        var v = se.values, f = t - k, hx = sx(k), hy = sy(v[k]);
        c.beginPath(); c.moveTo(sx(0), sy(v[0]));
        for (var q = 1; q <= k; q++) c.lineTo(sx(q), sy(v[q]));
        if (k < n - 1) { hx = lerp(sx(k), sx(k + 1), f); hy = lerp(sy(v[k]), sy(v[k + 1]), f); c.lineTo(hx, hy); }
        c.strokeStyle = col(si); c.lineWidth = 2; c.stroke();
        c.beginPath(); c.arc(hx, hy, 3.5, 0, 6.2832); c.fillStyle = col(si); c.fill();
        text(c, se.name, ML + W + 6, hy, 10, col(si), "left");
      });
    }, o);
  }

  /* #15 Treemap — frames:[{label, values:{名稱:數值}}]；矩形隨時間重排 */
  function squarify(items, x, y, w, h) {
    var total = items.reduce(function (a, i) { return a + i.v; }, 0), out = [];
    if (total <= 0) return out;
    var arr = items.map(function (i) { return { k: i.k, a: i.v * w * h / total }; });
    var rx = x, ry = y, rw = w, rh = h, row = [];
    function worst(r, side) { var s = 0, mx = 0, mn = 1e18; r.forEach(function (q) { s += q.a; mx = Math.max(mx, q.a); mn = Math.min(mn, q.a); }); return Math.max(side * side * mx / (s * s), s * s / (side * side * mn)); }
    function flush() {
      var s = row.reduce(function (a, r) { return a + r.a; }, 0);
      if (rw >= rh) { var cw = s / rh, cy = ry; row.forEach(function (r) { var hh = r.a / cw; out.push({ k: r.k, x: rx, y: cy, w: cw, h: hh }); cy += hh; }); rx += cw; rw -= cw; }
      else { var ch = s / rw, cx = rx; row.forEach(function (r) { var ww = r.a / ch; out.push({ k: r.k, x: cx, y: ry, w: ww, h: ch }); cx += ww; }); ry += ch; rh -= ch; }
      row = [];
    }
    arr.forEach(function (it) { var side = Math.min(rw, rh); if (row.length && worst(row.concat([it]), side) > worst(row, side)) { flush(); side = Math.min(rw, rh); } row.push(it); });
    if (row.length) flush();
    return out;
  }
  function treemap(cv, frames, opt) {
    var o = opt || {}, keys = [];
    frames.forEach(function (f) { Object.keys(f.values).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    var keyIdx = {}; keys.forEach(function (k, idx) { keyIdx[k] = idx; });
    return driver(frames.length, function (t) {
      var s = fit(cv), c = s.c, i = Math.min(Math.max(frames.length - 2, 0), Math.floor(t)), j = Math.min(frames.length - 1, i + 1), u = ease(Math.min(1, t - i));
      text(c, (o.title || "") + "　" + (u < 0.5 ? frames[i] : frames[j]).label, 12, 11, 12, DIM);
      var items = keys.map(function (k) {
        return { k: k, v: Math.max(0.5, lerp(frames[i].values[k] || 0, frames[j].values[k] || 0, u)) };
      }).sort(function (a, b) { return b.v - a.v; });
      squarify(items, 4, 24, s.w - 8, s.h - 30).forEach(function (r) {
        var ki = keyIdx[r.k];
        c.fillStyle = col(ki); c.globalAlpha = 0.85; c.fillRect(r.x, r.y, r.w - 2, r.h - 2); c.globalAlpha = 1;
        if (r.w > 44 && r.h > 28) {
          text(c, r.k, r.x + 6, r.y + 12, 12, "#0b1220", "left");
          text(c, Math.round(lerp(frames[i].values[r.k] || 0, frames[j].values[r.k] || 0, u)).toLocaleString("en-US"), r.x + 6, r.y + 27, 11, "#0b1220", "left");
        }
      });
    }, o);
  }

  /* #19 Animated Choropleth — d:{features:[{name, ring:[[lon,lat]..]} 或 {key, name, rings:[[...],...]}], frames:[{label,values:{key:v}}]}
   * v2：支援多環（真實行政區界，01_shared/geo/tw_towns_2021_rings.js）、key 對值、無資料區塗灰不標字（opt.empty）、opt.fitData 只以有值區定框 */
  function choropleth(cv, d, opt) {
    var o = opt || {}, b = [1e18, -1e18, 1e18, -1e18], lo = 1e18, hi = -1e18;
    function RS(f) { return f.rings || [f.ring]; }
    function KEY(f) { return f.key || f.name; }
    var keys = {}; d.frames.forEach(function (fr) { Object.keys(fr.values).forEach(function (k) { keys[k] = 1; }); });
    d.features.forEach(function (f) { if (o.fitData && !keys[KEY(f)]) return; RS(f).forEach(function (r) { r.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); }); }); });
    d.frames.forEach(function (f) { Object.keys(f.values).forEach(function (k) { lo = Math.min(lo, f.values[k]); hi = Math.max(hi, f.values[k]); }); });
    if (o.min != null) lo = o.min; if (o.max != null) hi = o.max;
    return driver(d.frames.length, function (t) {
      var s = fit(cv), c = s.c, pad = 26, k0 = Math.cos((b[2] + b[3]) / 2 * Math.PI / 180), dx = (b[1] - b[0]) * k0, dy = b[3] - b[2];
      var sc = Math.min((s.w - 2 * pad - 60) / dx, (s.h - 2 * pad) / dy), ox = (s.w - 60 - dx * sc) / 2, oy = (s.h - dy * sc) / 2;
      function P(p) { return [ox + (p[0] - b[0]) * k0 * sc, s.h - oy - (p[1] - b[2]) * sc]; }
      var i = Math.min(Math.max(d.frames.length - 2, 0), Math.floor(t)), j = Math.min(d.frames.length - 1, i + 1), u = ease(Math.min(1, t - i));
      text(c, (o.title || "") + "　" + (u < 0.5 ? d.frames[i] : d.frames[j]).label, 12, 12, 12, DIM);
      var labels = []; c.save(); c.beginPath(); c.rect(0, 20, s.w - 52, s.h - 34); c.clip();
      d.features.forEach(function (f) {
        var a = d.frames[i].values[KEY(f)], a2 = d.frames[j].values[KEY(f)], has = a != null || a2 != null;
        var v = has ? lerp(a == null ? a2 : a, a2 == null ? a : a2, u) : 0, best = null, bn = -1;
        c.beginPath();
        RS(f).forEach(function (r) {
          var cx = 0, cy = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
          r.forEach(function (p, q) { var pp = P(p); q ? c.lineTo(pp[0], pp[1]) : c.moveTo(pp[0], pp[1]); cx += pp[0]; cy += pp[1]; x0 = Math.min(x0, pp[0]); x1 = Math.max(x1, pp[0]); y0 = Math.min(y0, pp[1]); y1 = Math.max(y1, pp[1]); });
          c.closePath(); var ar = (x1 - x0) * (y1 - y0); if (ar > bn) { bn = ar; best = [cx / r.length, cy / r.length]; }
        });
        c.fillStyle = has ? ramp((v - lo) / (hi - lo || 1)) : (o.empty || "#1e293b"); c.fill();
        c.strokeStyle = o.stroke || BG; c.lineWidth = o.lineWidth || 1.5; c.stroke();
        if (has && o.labels !== false && best) labels.push([f.label || f.name, v, best, bn]);
      });
      c.restore();
      /* v3 標籤避讓：面積大者先放原位；小區撞到就試 8 方向偏移＋引線；全撞只畫點（2026-11-03） */
      c.font = "10px sans-serif"; var placed = [], OFF = [[0, 0], [0, -22], [0, 22], [30, 0], [-30, 0], [26, -20], [-26, -20], [26, 20], [-26, 20], [0, -40], [0, 40], [48, 0], [-48, 0], [44, -36], [-44, -36], [44, 36], [-44, 36], [0, -58], [0, 58], [70, 0], [-70, 0], [64, -44], [-64, -44], [64, 44], [-64, 44]];
      function hit(r) { for (var q = 0; q < placed.length; q++) { var P2 = placed[q]; if (r[0] < P2[2] && r[2] > P2[0] && r[1] < P2[3] && r[3] > P2[1]) return true; } return r[0] < 0 || r[2] > s.w - 52 || r[1] < 20 || r[3] > s.h - 14; }
      labels.sort(function (A, B) { return B[3] - A[3]; }).forEach(function (L) {
        var vs = L[1].toFixed(o.dec == null ? 2 : o.dec), bw = Math.max(c.measureText(L[0]).width, c.measureText(vs).width) + 4, bh = 24, x = L[2][0], y = L[2][1], ok = null;
        for (var q = 0; q < OFF.length && !ok; q++) { var X = x + OFF[q][0], Y = y + OFF[q][1], r = [X - bw / 2, Y - bh / 2, X + bw / 2, Y + bh / 2]; if (!hit(r)) ok = [X, Y, r, q]; }
        if (!ok) { c.fillStyle = "#f8fafc"; c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); return; }
        placed.push(ok[2]);
        if (ok[3]) { c.strokeStyle = "rgba(248,250,252,.55)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(ok[0], ok[1] + (ok[1] > y ? -bh / 2 : bh / 2)); c.stroke(); c.fillStyle = "#f8fafc"; c.beginPath(); c.arc(x, y, 1.8, 0, 7); c.fill(); c.fillStyle = "rgba(15,23,42,.72)"; c.fillRect(ok[2][0], ok[2][1], bw, bh); }
        text(c, L[0], ok[0], ok[1] - 6, 10, "#f8fafc", "center"); text(c, vs, ok[0], ok[1] + 7, 10, "#f8fafc", "center");
      });
      for (var g = 0; g < 80; g++) { c.fillStyle = ramp(1 - g / 79); c.fillRect(s.w - 40, 30 + g * 2.5, 14, 2.6); }
      text(c, hi.toFixed(2), s.w - 22, 24, 10, DIM, "center"); text(c, lo.toFixed(2), s.w - 22, 238, 10, DIM, "center");
      if (o.note) text(c, o.note, 12, s.h - 10, 10, DIM, "left");
    }, o);
  }

  /* #14 Network / Force-Directed — d:{nodes:[{id,w}], edges:[{s,t,w,neg}]}；力導向收斂＋邊上脈衝 */
  function network(cv, d, opt) {
    var o = opt || {}, N = d.nodes.length, pos = {}, vel = {}, alpha = 1, idx = {};
    d.nodes.forEach(function (n, i) { var a = i / N * 6.2832; pos[n.id] = [Math.cos(a) * 0.3, Math.sin(a) * 0.3]; vel[n.id] = [0, 0]; idx[n.id] = i; });
    var wmax = Math.max.apply(null, d.nodes.map(function (n) { return n.w; }));
    function step() {
      var ids = d.nodes.map(function (n) { return n.id; });
      ids.forEach(function (a) { ids.forEach(function (b) {
        if (a === b) return; var dx = pos[a][0] - pos[b][0], dy = pos[a][1] - pos[b][1], r2 = dx * dx + dy * dy + 0.001, f = 0.014 / r2;
        vel[a][0] += dx * f * alpha; vel[a][1] += dy * f * alpha; }); });
      d.edges.forEach(function (e) {
        var dx = pos[e.t][0] - pos[e.s][0], dy = pos[e.t][1] - pos[e.s][1], l = Math.sqrt(dx * dx + dy * dy) || 0.01, f = (l - 0.7 * (1.15 - e.w)) * 0.06 * alpha;
        vel[e.s][0] += dx / l * f; vel[e.s][1] += dy / l * f; vel[e.t][0] -= dx / l * f; vel[e.t][1] -= dy / l * f; });
      ids.forEach(function (a) { vel[a][0] -= pos[a][0] * 0.02 * alpha; vel[a][1] -= pos[a][1] * 0.02 * alpha; pos[a][0] += vel[a][0]; pos[a][1] += vel[a][1]; vel[a][0] *= 0.82; vel[a][1] *= 0.82; });
      alpha = Math.max(0.03, alpha * 0.985);
    }
    function cloneMap(m) {
      var out = {};
      for (var id in m) if (Object.prototype.hasOwnProperty.call(m, id)) out[id] = [m[id][0], m[id][1]];
      return out;
    }
    function saveSnap() { return { pos: cloneMap(pos), vel: cloneMap(vel), alpha: alpha }; }
    function loadSnap(sp) { pos = cloneMap(sp.pos); vel = cloneMap(sp.vel); alpha = sp.alpha; }
    var snaps = [saveSnap()];
    function seekTo(k) {
      if (k < snaps.length) { loadSnap(snaps[k]); return; }
      loadSnap(snaps[snaps.length - 1]);
      while (snaps.length <= k) { step(); snaps.push(saveSnap()); }
    }
    return driver(240, function (t) {
      var s = fit(cv), c = s.c; seekTo(Math.min(480, Math.max(0, 2 * Math.floor(t) + 2)));
      var sc0 = Math.min(s.w, s.h) * 0.42, sc = sc0, cx = s.w / 2, cy = s.h / 2, ph = t / 240;
      if (N) {
        var pad = 24, aw = Math.max(1, s.w - 2 * pad), ah = Math.max(1, s.h - 2 * pad);
        for (var it = 0; it < 3; it++) {
          var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
          d.nodes.forEach(function (n) {
            var p = pos[n.id], r = 6 + Math.sqrt(n.w / wmax) * 14;
            minX = Math.min(minX, p[0] - r / sc); maxX = Math.max(maxX, p[0] + r / sc);
            minY = Math.min(minY, p[1] - (r + 20) / sc); maxY = Math.max(maxY, p[1] + r / sc);
          });
          var sc1 = Math.min(sc0, aw / Math.max(1e-6, maxX - minX), ah / Math.max(1e-6, maxY - minY));
          if (Math.abs(sc1 - sc) < 1e-4) { sc = sc1; break; }
          sc = sc1;
        }
        var bL = Infinity, bR = -Infinity, bT = Infinity, bB = -Infinity;
        d.nodes.forEach(function (n) {
          var p = pos[n.id], r = 6 + Math.sqrt(n.w / wmax) * 14;
          bL = Math.min(bL, p[0] * sc - r); bR = Math.max(bR, p[0] * sc + r);
          bT = Math.min(bT, p[1] * sc - r - 20); bB = Math.max(bB, p[1] * sc + r);
        });
        cx = s.w / 2 - (bL + bR) * 0.5;
        cy = s.h / 2 - (bT + bB) * 0.5;
      }
      function X(id) { return cx + pos[id][0] * sc; } function Y(id) { return cy + pos[id][1] * sc; }
      text(c, o.title || "", 12, 12, 12, DIM);
      d.edges.forEach(function (e, ei) {
        c.beginPath(); c.moveTo(X(e.s), Y(e.s)); c.lineTo(X(e.t), Y(e.t));
        c.strokeStyle = e.neg ? "#f43f5e" : "#38bdf8"; c.globalAlpha = 0.15 + 0.5 * e.w; c.lineWidth = 0.6 + 3 * e.w; c.stroke(); c.globalAlpha = 1;
        var u = (ph * 3 + ei * 0.21) % 1; c.beginPath(); c.arc(lerp(X(e.s), X(e.t), u), lerp(Y(e.s), Y(e.t), u), 2, 0, 6.2832); c.fillStyle = "#f8fafc"; c.fill();
      });
      d.nodes.forEach(function (n) {
        var r = 6 + Math.sqrt(n.w / wmax) * 14; c.beginPath(); c.arc(X(n.id), Y(n.id), r, 0, 6.2832); c.fillStyle = col(idx[n.id]); c.globalAlpha = 0.85; c.fill(); c.globalAlpha = 1;
        text(c, n.id, X(n.id), Y(n.id) - r - 7, 10, FG, "center");
      });
      if (o.note) text(c, o.note, 12, s.h - 10, 10, DIM, "left");
    }, { fps: 30 });
  }


  /* ===== 第三批（v2-2026-11-03）：#3 Streamgraph、#11 Radar、#13 Chord、#16 Sunburst ===== */
  function fmtv(v, dec) { return (+v).toFixed(dec == null ? 1 : dec); }

  /* #3 Animated Area / Streamgraph — d:{x:[標籤], series:[{name, values:[n]}]}；opt.mode:"stream"(預設置中)|"stack" */
  function streamgraph(cv, d, opt) {
    var o = opt || {}, n = d.x.length, m = d.series.length, tot = [], mx = 0;
    for (var i = 0; i < n; i++) { var s0 = 0; for (var j = 0; j < m; j++) s0 += Math.max(0, d.series[j].values[i] || 0); tot.push(s0); mx = Math.max(mx, s0); }
    mx = mx || 1;
    return driver(n, function (t) {
      var s = fit(cv), c = s.c, ML = 14, MR = 96, MT = 24, MB = 24, W = s.w - ML - MR, H = s.h - MT - MB, stream = o.mode !== "stack";
      function sx(i) { return ML + W * i / Math.max(1, n - 1); }
      function base(i) { return stream ? MT + (H - tot[i] / mx * H) / 2 : MT + H - tot[i] / mx * H; }
      text(c, o.title || "", 12, 11, 12, DIM);
      for (var g2 = 0; g2 < n; g2 += Math.max(1, Math.round(n / 8))) text(c, d.x[g2], sx(g2), MT + H + 13, 10, DIM, "center");
      var k = Math.min(n - 1, Math.floor(t)), f = t - k, xe = k < n - 1 ? lerp(sx(k), sx(k + 1), f) : sx(k);
      c.save(); c.beginPath(); c.rect(ML - 1, 0, xe - ML + 2, s.h); c.clip();
      var acc = []; for (var a = 0; a < n; a++) acc.push(base(a));
      d.series.forEach(function (se, si) {
        var top = acc.slice(), bot = acc.map(function (y, q) { return y + Math.max(0, se.values[q] || 0) / mx * H; });
        c.beginPath(); c.moveTo(sx(0), top[0]);
        for (var q = 1; q < n; q++) { var xm = (sx(q - 1) + sx(q)) / 2; c.bezierCurveTo(xm, top[q - 1], xm, top[q], sx(q), top[q]); }
        c.lineTo(sx(n - 1), bot[n - 1]);
        for (var r = n - 2; r >= 0; r--) { var xm2 = (sx(r + 1) + sx(r)) / 2; c.bezierCurveTo(xm2, bot[r + 1], xm2, bot[r], sx(r), bot[r]); }
        c.closePath(); c.fillStyle = col(si); c.globalAlpha = 0.78; c.fill(); c.globalAlpha = 1;
        acc = bot;
      });
      c.restore();
      c.strokeStyle = "rgba(248,250,252,.5)"; c.beginPath(); c.moveTo(xe, MT); c.lineTo(xe, MT + H); c.stroke();
      var y0 = base(k);
      d.series.forEach(function (se, si) {
        var v0 = se.values[k] || 0, v1 = k < n - 1 ? se.values[k + 1] || 0 : v0, v = lerp(v0, v1, f), h = Math.max(0, v) / mx * H;
        text(c, se.name + " " + fmtv(v, o.dec), ML + W + 6, MT + 8 + si * 15, 10, col(si), "left");
        y0 += h;
      });
      text(c, d.x[k], xe, MT - 8, 10, FG, "center");
      if (o.note) text(c, o.note, 12, s.h - 6, 10, DIM, "left");
    }, o);
  }

  /* #11 Animated Radar — d:{axes:[軸名], max:數值或[每軸上限], frames:[{label, series:[{name, values:[同 axes 長度]}]}]} */
  function radar(cv, d, opt) {
    var o = opt || {}, A = d.axes.length, F = d.frames;
    function mxOf(i) { return Array.isArray(d.max) ? d.max[i] : (d.max || 1); }
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, cx = s.w / 2, cy = s.h / 2 + 10, R = Math.max(30, Math.min(s.w / 2 - 70, s.h / 2 - 36));
      var k = Math.min(F.length - 1, Math.floor(t)), f = ease(t - k), F0 = F[k], F1 = F[Math.min(F.length - 1, k + 1)];
      text(c, (o.title || "") + "　" + F0.label, 12, 11, 12, DIM);
      function P(i, u) { var ang = -Math.PI / 2 + i * 2 * Math.PI / A; return [cx + Math.cos(ang) * R * u, cy + Math.sin(ang) * R * u]; }
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      for (var ring = 1; ring <= 4; ring++) { c.beginPath(); for (var i = 0; i <= A; i++) { var p = P(i % A, ring / 4); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
      for (var i2 = 0; i2 < A; i2++) { var e = P(i2, 1), l = P(i2, 1.13); c.beginPath(); c.moveTo(cx, cy); c.lineTo(e[0], e[1]); c.stroke(); text(c, d.axes[i2], l[0], l[1], 10, FG, l[0] < cx - 4 ? "right" : l[0] > cx + 4 ? "left" : "center"); }
      F0.series.forEach(function (se, si) {
        var se1 = (F1.series[si] || se);
        c.beginPath();
        for (var q = 0; q <= A; q++) { var ax = q % A, v = lerp(se.values[ax], se1.values[ax], f), p2 = P(ax, Math.max(0, Math.min(1.05, v / mxOf(ax)))); q ? c.lineTo(p2[0], p2[1]) : c.moveTo(p2[0], p2[1]); }
        c.closePath(); c.fillStyle = col(si); c.globalAlpha = 0.22; c.fill(); c.globalAlpha = 1; c.strokeStyle = col(si); c.lineWidth = 2; c.stroke();
        text(c, "■ " + se.name, s.w - 12, 30 + si * 15, 10, col(si), "right");
      });
      if (o.note) text(c, o.note, 12, s.h - 10, 10, DIM, "left");
    }, o);
  }

  /* #13 Chord — d:{names:[N], frames:[{label, matrix:N×N（m[i][j]＝i→j）}]}；弧長＝流出＋流入，帶流向粒子 */
  function chord(cv, d, opt) {
    var o = opt || {}, N = d.names.length, F = d.frames, nf = F.length;
    return driver(nf, function (t) {
      var s = fit(cv), c = s.c, cx = s.w / 2, cy = s.h / 2 + 8, R = Math.max(30, Math.min(s.w, s.h) / 2 - 52), k = Math.min(nf - 1, Math.floor(t)), f = ease(t - k);
      var M0 = F[k].matrix, M1 = F[Math.min(nf - 1, k + 1)].matrix, M = [], gs = [], tot = 0, i, j;
      for (i = 0; i < N; i++) { M.push([]); for (j = 0; j < N; j++) M[i].push(i === j ? 0 : Math.max(0, lerp(M0[i][j], M1[i][j], f))); }
      for (i = 0; i < N; i++) { var g0 = 0; for (j = 0; j < N; j++) g0 += M[i][j] + M[j][i]; gs.push(g0); tot += g0; }
      tot = tot || 1;
      var gap = 0.05, span = 2 * Math.PI - gap * N, st = [], cur = -Math.PI / 2, outS = {}, inS = {};
      for (i = 0; i < N; i++) {
        st.push(cur); var a = cur;
        for (j = 0; j < N; j++) { var w = M[i][j] / tot * span; outS[i + "_" + j] = [a, a + w]; a += w; }
        for (j = 0; j < N; j++) { var w2 = M[j][i] / tot * span; inS[j + "_" + i] = [a, a + w2]; a += w2; }
        cur = a + gap;
      }
      text(c, (o.title || "") + "　" + F[k].label, 12, 11, 12, DIM);
      var ph = t / (o.fps || 1.5);
      function p(an, rr) { return [cx + Math.cos(an) * (rr || R), cy + Math.sin(an) * (rr || R)]; }
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
        if (M[i][j] <= 0) continue;
        var A = outS[i + "_" + j], B = inS[i + "_" + j], A0 = p(A[0]), B0 = p(B[0]);
        c.beginPath(); c.moveTo(A0[0], A0[1]); c.arc(cx, cy, R, A[0], A[1]);
        c.quadraticCurveTo(cx, cy, B0[0], B0[1]); c.arc(cx, cy, R, B[0], B[1]); c.quadraticCurveTo(cx, cy, A0[0], A0[1]);
        c.fillStyle = col(i); c.globalAlpha = 0.32; c.fill(); c.globalAlpha = 1;
        var S = p((A[0] + A[1]) / 2), E = p((B[0] + B[1]) / 2), u = (ph * 0.45 + i * 0.13 + j * 0.07) % 1;
        var x = (1 - u) * (1 - u) * S[0] + 2 * (1 - u) * u * cx + u * u * E[0], y = (1 - u) * (1 - u) * S[1] + 2 * (1 - u) * u * cy + u * u * E[1];
        c.beginPath(); c.arc(x, y, 2.2, 0, 6.2832); c.fillStyle = "#f8fafc"; c.fill();
      }
      for (i = 0; i < N; i++) {
        var a0 = st[i], a1 = st[i] + gs[i] / tot * span; if (a1 - a0 <= 0) continue;
        c.beginPath(); c.arc(cx, cy, R + 10, a0, a1); c.arc(cx, cy, R + 2, a1, a0, true); c.closePath(); c.fillStyle = col(i); c.fill();
        var am = (a0 + a1) / 2, L = p(am, R + 18), ca = Math.cos(am);
        text(c, d.names[i], L[0], L[1], 10, FG, ca > 0.25 ? "left" : ca < -0.25 ? "right" : "center");
      }
      if (o.note) text(c, o.note, 12, s.h - 10, 10, DIM, "left");
    }, { fps: o.fps || 0.6, loop: o.loop, onTick: o.onTick });
  }

  /* #16 Sunburst — d:{x:[時間標籤], tree:{name, children:[{name, values:[n]} 或 {name, children}]}}；角度隨時間補間 */
  function sunburst(cv, d, opt) {
    var o = opt || {}, n = d.x.length;
    function val(nd, t) { if (nd.children) return nd.children.reduce(function (a, ch) { return a + val(ch, t); }, 0); var k = Math.min(n - 1, Math.floor(t)), f = t - k; return lerp(nd.values[k], nd.values[Math.min(n - 1, k + 1)], f); }
    function depth(nd) { return nd.children ? 1 + Math.max.apply(null, nd.children.map(depth)) : 0; }
    var D = depth(d.tree);
    return driver(n, function (t) {
      var s = fit(cv), c = s.c, cx = s.w / 2, cy = s.h / 2 + 8, R = Math.min(s.w, s.h) / 2 - 22, r0 = R * 0.22, ring = (R - r0) / Math.max(1, D), k = Math.min(n - 1, Math.floor(t));
      text(c, (o.title || "") + "　" + d.x[k], 12, 11, 12, DIM);
      var total = val(d.tree, t) || 1;
      c.beginPath(); c.arc(cx, cy, r0 - 2, 0, 6.2832); c.fillStyle = "#111a2e"; c.fill();
      text(c, d.tree.name, cx, cy - 7, 11, FG, "center"); text(c, fmtv(total, o.dec), cx, cy + 9, 11, DIM, "center");
      function draw(nd, a0, a1, lv, ci) {
        if (!nd.children) return;
        var cur = a0, sum = val(nd, t) || 1;
        nd.children.forEach(function (ch, idx) {
          var v = val(ch, t), a = (a1 - a0) * v / sum, cc = lv === 0 ? col(idx) : mix(col(ci), "#f8fafc", Math.min(0.55, 0.12 + idx * 0.1));
          var ri = r0 + lv * ring, ro = ri + ring - 2;
          if (a > 0.002) {
            c.beginPath(); c.arc(cx, cy, ro, cur, cur + a); c.arc(cx, cy, ri, cur + a, cur, true); c.closePath(); c.fillStyle = cc; c.globalAlpha = 0.9 - lv * 0.12; c.fill(); c.globalAlpha = 1;
            c.strokeStyle = BG; c.lineWidth = 1; c.stroke();
            if (a * (ri + ro) / 2 > 34) { var am = cur + a / 2, rm = (ri + ro) / 2; text(c, ch.name, cx + Math.cos(am) * rm, cy + Math.sin(am) * rm, 10, "#0b1220", "center"); }
          }
          draw(ch, cur, cur + a, lv + 1, lv === 0 ? idx : ci);
          cur += a;
        });
      }
      draw(d.tree, -Math.PI / 2, Math.PI * 1.5, 0, 0);
      if (o.note) text(c, o.note, 12, s.h - 10, 10, DIM, "left");
    }, o);
  }

  /* ===== v3 第 1 批台灣資料（2026-11-03）：#24 Gauge／#4 Donut／#5 Histogram／#18 Box ===== */
  function fr(frames, t) { var n = frames.length, k = Math.min(n - 1, Math.floor(t)), u = ease(t - k); return { k: k, k2: Math.min(n - 1, k + 1), u: k < n - 1 ? u : 0 }; }
  /* #24 Gauge — d:{frames:[{label,value,low?,high?,n?}]}；opt:{min,max,bands:[[到值,色]],unit,pct} */
  function gauge(cv, d, opt) {
    var o = opt || {}, F = d.frames, mn = o.min == null ? 0 : o.min, mx = o.max == null ? 1 : o.max;
    var bands = o.bands || [[0.2, "#f43f5e"], [0.8, "#10b981"], [1, "#f59e0b"]];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2], v = lerp(A.value, B.value, p.u);
      var cx = s.w / 2, cy = s.h * 0.56, R = Math.min(s.w * 0.36, s.h * 0.4), a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
      function ang(x) { return a0 + (a1 - a0) * Math.max(0, Math.min(1, (x - mn) / (mx - mn))); }
      text(c, (o.title || "") + "　" + A.label, 12, 11, 12, DIM);
      var prev = mn; bands.forEach(function (b) {
        c.beginPath(); c.arc(cx, cy, R, ang(prev), ang(b[0])); c.strokeStyle = b[1]; c.globalAlpha = 0.28; c.lineWidth = R * 0.16; c.stroke(); c.globalAlpha = 1; prev = b[0];
      });
      var bc = bands[bands.length - 1][1]; for (var i = 0; i < bands.length; i++) if (v <= bands[i][0]) { bc = bands[i][1]; break; }
      c.beginPath(); c.arc(cx, cy, R, a0, ang(v)); c.strokeStyle = bc; c.lineWidth = R * 0.16; c.lineCap = "round"; c.stroke(); c.lineCap = "butt";
      for (var g2 = 0; g2 <= 10; g2++) { var ag = a0 + (a1 - a0) * g2 / 10, r1 = R - R * 0.14, r2 = R - R * (g2 % 5 ? 0.2 : 0.26);
        c.beginPath(); c.moveTo(cx + Math.cos(ag) * r1, cy + Math.sin(ag) * r1); c.lineTo(cx + Math.cos(ag) * r2, cy + Math.sin(ag) * r2); c.strokeStyle = DIM; c.lineWidth = 1; c.stroke(); }
      var an = ang(v); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(an) * R * 0.78, cy + Math.sin(an) * R * 0.78); c.strokeStyle = FG; c.lineWidth = 2.5; c.stroke();
      c.beginPath(); c.arc(cx, cy, 5, 0, 6.2832); c.fillStyle = FG; c.fill();
      var big = o.pct === false ? fmtv(v, o.dec) : (v * 100).toFixed(o.dec == null ? 1 : o.dec) + "%";
      text(c, big, cx, cy + R * 0.42, Math.max(16, Math.round(R * 0.3)), bc, "center");
      if (o.unit) text(c, o.unit, cx, cy + R * 0.42 + Math.max(14, R * 0.24), 11, DIM, "center");
      if (A.low != null) text(c, "缺車站 " + A.low + "／滿位站 " + A.high + "（共 " + A.n + "）", cx, s.h - 12, 10, DIM, "center");
      text(c, o.pct === false ? fmtv(mn, 0) : Math.round(mn * 100) + "%", cx + Math.cos(a0) * R, cy + Math.sin(a0) * R + 16, 10, DIM, "center");
      text(c, o.pct === false ? fmtv(mx, 0) : Math.round(mx * 100) + "%", cx + Math.cos(a1) * R, cy + Math.sin(a1) * R + 16, 10, DIM, "center");
    }, o);
  }
  /* #4 Pie / Donut — d:{frames:[{label,values:{類別:數值}}]}；扇區角度隨時間補間 */
  function donut(cv, d, opt) {
    var o = opt || {}, F = d.frames, keys = [];
    F.forEach(function (f) { Object.keys(f.values).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var vs = keys.map(function (k) { return lerp(A.values[k] || 0, B.values[k] || 0, p.u); }), tot = vs.reduce(function (a, b) { return a + b; }, 0) || 1;
      var leg = s.w > 360, cx = leg ? s.w * 0.36 : s.w / 2, cy = s.h / 2 + 8, R = Math.min(leg ? s.w * 0.3 : s.w / 2, s.h / 2) - 22, r0 = R * (o.hole == null ? 0.58 : o.hole);
      text(c, (o.title || "") + "　" + A.label, 12, 11, 12, DIM);
      var cur = -Math.PI / 2;
      vs.forEach(function (v, i) {
        var a = 6.2832 * v / tot; if (a <= 0) return;
        c.beginPath(); c.arc(cx, cy, R, cur, cur + a); c.arc(cx, cy, r0, cur + a, cur, true); c.closePath(); c.fillStyle = col(i); c.fill(); c.strokeStyle = BG; c.lineWidth = 1.5; c.stroke();
        if (a > 0.32) { var am = cur + a / 2, rm = (R + r0) / 2; text(c, Math.round(100 * v / tot) + "%", cx + Math.cos(am) * rm, cy + Math.sin(am) * rm, 10, "#0b1220", "center"); }
        cur += a;
      });
      text(c, fmtv(tot, 0), cx, cy - 6, 15, FG, "center"); text(c, o.unit || "合計", cx, cy + 11, 10, DIM, "center");
      if (leg) keys.forEach(function (k, i) {
        var y = cy - keys.length * 9 + i * 18; c.fillStyle = col(i); c.fillRect(s.w * 0.7, y - 5, 10, 10);
        text(c, (o.short ? o.short(k) : k) + " " + Math.round(vs[i]), s.w * 0.7 + 15, y, 10, FG, "left");
      });
      if (o.note) text(c, o.note, 12, s.h - 10, 10, DIM, "left");
    }, o);
  }
  /* #5 Histogram — d:{frames:[{label,values:[原始數值]}]}；opt:{min,max,bins,unit,mark:[閾值]} */
  function histogram(cv, d, opt) {
    var o = opt || {}, F = d.frames, lo = o.min, hi = o.max;
    if (lo == null || hi == null) { var a = 1e18, b = -1e18; F.forEach(function (f) { f.values.forEach(function (v) { a = Math.min(a, v); b = Math.max(b, v); }); }); if (lo == null) lo = Math.floor(a); if (hi == null) hi = Math.ceil(b); }
    var nb = o.bins || 18, w = (hi - lo) / nb;
    var H = F.map(function (f) { var h = []; for (var i = 0; i < nb; i++) h.push(0); f.values.forEach(function (v) { h[Math.max(0, Math.min(nb - 1, Math.floor((v - lo) / w)))]++; }); return h; });
    var ymax = 0; H.forEach(function (h) { h.forEach(function (v) { ymax = Math.max(ymax, v); }); });
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), ML = 36, MR = 12, MT = 26, MB = 36, W = s.w - ML - MR, Hh = s.h - MT - MB, A = F[p.k];
      text(c, (o.title || "") + "　" + A.label, 12, 11, 12, DIM);
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      for (var g = 0; g <= 4; g++) { var gy = MT + Hh * g / 4; c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke(); text(c, Math.round(ymax * (1 - g / 4)), ML - 5, gy, 9, DIM, "right"); }
      var sum = 0, cnt = 0, bw = W / nb;
      for (var i = 0; i < nb; i++) {
        var v = lerp(H[p.k][i], H[p.k2][i], p.u), bh = Hh * v / (ymax || 1), mid = lo + w * (i + 0.5);
        c.fillStyle = ramp(0.25 + 0.75 * i / (nb - 1)); c.fillRect(ML + i * bw + 1, MT + Hh - bh, bw - 2, bh);
        sum += mid * v; cnt += v;
        if (i % Math.ceil(nb / 6) === 0 && i < nb - 2) text(c, fmtv(lo + w * i, 0), ML + i * bw, MT + Hh + 12, 9, DIM, "center");
      }
      text(c, fmtv(hi, 0) + (o.unit || ""), ML + W, MT + Hh + 12, 9, DIM, "right");
      var mu = sum / (cnt || 1), mx = ML + (mu - lo) / (hi - lo) * W;
      c.setLineDash([4, 3]); c.strokeStyle = "#f8fafc"; c.beginPath(); c.moveTo(mx, MT); c.lineTo(mx, MT + Hh); c.stroke(); c.setLineDash([]);
      text(c, "平均 " + fmtv(mu, 1) + (o.unit || "") + "　n=" + Math.round(cnt), Math.min(mx + 5, ML + W - 110), MT + 6, 10, FG, "left");
      (o.mark || []).forEach(function (m) { var x = ML + (m - lo) / (hi - lo) * W; c.strokeStyle = "rgba(244,63,94,.6)"; c.beginPath(); c.moveTo(x, MT + 12); c.lineTo(x, MT + Hh); c.stroke(); });
      if (o.note) text(c, o.note, 12, s.h - 7, 9, DIM, "left");
    }, o);
  }
  /* #18 Box Plot — d:{groups:[名], frames:[{label, stats:[{lo,q1,med,q3,hi,n}|null]}]}；五數隨時間補間 */
  function boxPlot(cv, d, opt) {
    var o = opt || {}, F = d.frames, G = d.groups, lo = 1e18, hi = -1e18;
    F.forEach(function (f) { f.stats.forEach(function (q) { if (q) { lo = Math.min(lo, q.lo); hi = Math.max(hi, q.hi); } }); });
    if (o.min != null) lo = o.min; if (o.max != null) hi = o.max;
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), ML = 34, MR = 10, MT = 26, MB = 34, W = s.w - ML - MR, H = s.h - MT - MB, A = F[p.k], B = F[p.k2];
      function sy(v) { return MT + H - (v - lo) / (hi - lo) * H; }
      text(c, (o.title || "") + "　" + A.label, 12, 11, 12, DIM);
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      for (var g = 0; g <= 4; g++) { var v = lerp(hi, lo, g / 4), gy = sy(v); c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke(); text(c, fmtv(v, 0), ML - 5, gy, 9, DIM, "right"); }
      var bw = W / G.length;
      G.forEach(function (gname, i) {
        var a = A.stats[i], b = B.stats[i] || a; if (!a) return;
        function L(k) { return lerp(a[k], b[k], p.u); }
        var x = ML + bw * (i + 0.5), hw = Math.max(3, bw * 0.32), cc = ramp(0.3 + 0.7 * (L("med") - lo) / (hi - lo));
        c.strokeStyle = DIM; c.beginPath(); c.moveTo(x, sy(L("lo"))); c.lineTo(x, sy(L("q1"))); c.moveTo(x, sy(L("q3"))); c.lineTo(x, sy(L("hi")));
        c.moveTo(x - hw / 2, sy(L("lo"))); c.lineTo(x + hw / 2, sy(L("lo"))); c.moveTo(x - hw / 2, sy(L("hi"))); c.lineTo(x + hw / 2, sy(L("hi"))); c.stroke();
        c.fillStyle = cc; c.globalAlpha = 0.85; c.fillRect(x - hw, sy(L("q3")), hw * 2, Math.max(1, sy(L("q1")) - sy(L("q3")))); c.globalAlpha = 1;
        c.strokeStyle = "#f8fafc"; c.lineWidth = 2; c.beginPath(); c.moveTo(x - hw, sy(L("med"))); c.lineTo(x + hw, sy(L("med"))); c.stroke(); c.lineWidth = 1;
        var nm = o.short ? o.short(gname) : gname;
        c.save(); c.translate(x, MT + H + 6); c.rotate(G.length > 8 ? -0.9 : 0); text(c, nm, 0, 4, 9, DIM, G.length > 8 ? "right" : "center"); c.restore();
      });
      if (o.note) text(c, o.note, s.w - 10, 11, 9, DIM, "right");
    }, o);
  }

    /* ===== v4 第 5 批（待實作 12 型全部上線）：2026-11-03 ===== */

  /* #6 Waterfall — d:{frames:[{label, base, items:[{name, delta}], end}]}；各區增減項目 */
  function waterfall(cv, d, opt) {
    var o = opt || {}, F = d.frames, lo = 1e18, hi = -1e18;
    F.forEach(function (f) {
      var b = f.base != null ? f.base : (f.start || 0), e = f.end != null ? f.end : b;
      lo = Math.min(lo, b, e); hi = Math.max(hi, b, e);
      var cur = b;
      (f.items || f.steps || []).forEach(function (it) {
        var dv = it.delta != null ? it.delta : (it.v || 0);
        cur += dv; lo = Math.min(lo, cur); hi = Math.max(hi, cur);
      });
    });
    var pad = Math.max(1, (hi - lo) * 0.12); lo -= pad; hi += pad;
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var ML = 42, MR = 14, MT = 28, MB = 36, W = s.w - ML - MR, H = s.h - MT - MB;
      function sy(v) { return MT + H - (v - lo) / (hi - lo) * H; }
      text(c, (o.title || "全市可借車起訖與行政區增減") + "　" + A.label, 12, 12, 12, DIM);
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      for (var g = 0; g <= 4; g++) {
        var v = lerp(hi, lo, g / 4), gy = sy(v);
        c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke();
        text(c, fmtv(v, 0), ML - 6, gy, 9, DIM, "right");
      }
      var aItems = A.items || A.steps || [], bItems = B.items || B.steps || [];
      var n = aItems.length + 2, bw = W / n;
      var curStart = lerp(A.base != null ? A.base : A.start, B.base != null ? B.base : B.start, p.u);
      var bars = [{ name: "起點", a: lo, b: curStart, c: "#38bdf8", dv: null }];
      var prev = curStart;
      aItems.forEach(function (it, i) {
        var b_it = bItems[i] || it;
        var dv = lerp(it.delta != null ? it.delta : it.v, b_it.delta != null ? b_it.delta : b_it.v, p.u);
        bars.push({ name: it.name, a: prev, b: prev + dv, c: dv >= 0 ? "#10b981" : "#f43f5e", dv: dv });
        prev += dv;
      });
      var curEnd = lerp(A.end != null ? A.end : prev, B.end != null ? B.end : prev, p.u);
      bars.push({ name: "終點", a: lo, b: curEnd, c: "#a78bfa", dv: null });

      bars.forEach(function (bar, i) {
        var bx = ML + bw * i + bw * 0.12, bw_act = bw * 0.76;
        var y1 = sy(Math.max(bar.a, bar.b)), y2 = sy(Math.min(bar.a, bar.b));
        var bh = Math.max(2, y2 - y1);
        c.fillStyle = bar.c; c.globalAlpha = 0.88;
        c.fillRect(bx, y1, bw_act, bh); c.globalAlpha = 1;
        if (i < bars.length - 1) {
          var connY = sy(bar.b);
          c.strokeStyle = DIM; c.setLineDash([2, 2]);
          c.beginPath(); c.moveTo(bx + bw_act, connY); c.lineTo(bx + bw, connY); c.stroke();
          c.setLineDash([]);
        }
        var valStr = bar.dv != null ? (bar.dv > 0 ? "+" : "") + fmtv(bar.dv, 0) : fmtv(bar.b, 0);
        text(c, valStr, bx + bw_act / 2, y1 - 6, 9, FG, "center");
        c.save(); c.translate(bx + bw_act / 2, MT + H + 8);
        c.rotate(n > 7 ? -0.65 : 0);
        text(c, bar.name, 0, 4, 9, DIM, n > 7 ? "right" : "center");
        c.restore();
      });
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #7 Funnel — d:{stages:[階段名], frames:[{label, countries:[{name, values:[v]}]}]}；漏斗各階段轉換 */
  function funnel(cv, d, opt) {
    var o = opt || {}, F = d.frames, stages = d.stages || ["上網族群", "商品查詢", "線上購物", "跨境網購"];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var ML = 16, MR = 16, MT = 28, MB = 20, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "數位經濟使用漏斗") + "　" + A.label, 12, 12, 12, DIM);
      var countriesA = A.countries || [], countriesB = B.countries || countriesA;
      var c0A = countriesA[0] || { values: [90, 75, 60, 30] }, c0B = countriesB[0] || c0A;
      var vals = stages.map(function (_, si) {
        return lerp(c0A.values[si] || 0, c0B.values[si] || 0, p.u);
      });
      var maxV = 100, sh = (H - (stages.length - 1) * 6) / stages.length;
      var cx = ML + W * 0.42;
      stages.forEach(function (stName, i) {
        var curV = vals[i], nextV = i < stages.length - 1 ? vals[i + 1] : curV * 0.75;
        var wTop = (curV / maxV) * (W * 0.65);
        var wBot = (nextV / maxV) * (W * 0.65);
        var yTop = MT + i * (sh + 6);
        var yBot = yTop + sh;
        c.beginPath();
        c.moveTo(cx - wTop / 2, yTop); c.lineTo(cx + wTop / 2, yTop);
        c.lineTo(cx + wBot / 2, yBot); c.lineTo(cx - wBot / 2, yBot);
        c.closePath();
        c.fillStyle = col(i); c.globalAlpha = 0.85; c.fill(); c.globalAlpha = 1;
        c.strokeStyle = BG; c.lineWidth = 1.5; c.stroke();
        text(c, stName + " " + fmtv(curV, 0) + "%", cx, yTop + sh / 2, Math.min(12, Math.max(9, s.w / 40)), "#0b1220", "center");
        if (i > 0) {
          var conv = curV / (vals[i - 1] || 1) * 100;
          text(c, "轉換 " + fmtv(conv, 0) + "%", cx + wTop / 2 + 10, yTop, 9, DIM, "left");
        }
      });
      // Right side country comparisons if space allows
      if (s.w > 380 && countriesA.length > 1) {
        var rx = ML + W * 0.76;
        text(c, "主要經濟體對比", rx, MT + 4, 10, FG, "left");
        countriesA.slice(0, 5).forEach(function (ct, ci) {
          var ctB = countriesB[ci] || ct;
          var endVal = lerp(ct.values[ct.values.length - 1] || 0, ctB.values[ctB.values.length - 1] || 0, p.u);
          var cy_pos = MT + 24 + ci * 20;
          c.fillStyle = col(ci + 2);
          c.fillRect(rx, cy_pos - 4, 8, 8);
          text(c, ct.name.split(" ")[0] + " " + fmtv(endVal, 0) + "%", rx + 14, cy_pos, 9, FG, "left");
        });
      }
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #9 Animated Scatter — d:{categories:[類別], frames:[{label, points:[{x, y, cat, name}]}]} */
  function scatter(cv, d, opt) {
    var o = opt || {}, F = d.frames, mx = 0, my = 0;
    F.forEach(function (f) {
      var pts = f.points || f.pts || [];
      pts.forEach(function (q) { mx = Math.max(mx, q.x); my = Math.max(my, q.y); });
    });
    mx = Math.max(10, Math.ceil(mx * 1.08)); my = Math.max(1, my > 1 ? Math.ceil(my * 1.08) : 1);
    var cats = d.categories || [];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var ML = 42, MR = 14, MT = 28, MB = 32, W = s.w - ML - MR, H = s.h - MT - MB;
      function sx(v) { return ML + v / mx * W; }
      function sy(v) { return MT + H - v / my * H; }
      text(c, (o.title || "站點容量 × 滿載率") + "　" + A.label, 12, 12, 12, DIM);
      c.strokeStyle = "#1e293b"; c.lineWidth = 1;
      for (var g = 0; g <= 4; g++) {
        var gy = MT + H * g / 4, gx = ML + W * g / 4;
        c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke();
        c.beginPath(); c.moveTo(gx, MT); c.lineTo(gx, MT + H); c.stroke();
        text(c, my <= 1 ? (my * (1 - g / 4) * 100).toFixed(0) + "%" : fmtv(my * (1 - g / 4), 0), ML - 6, gy, 9, DIM, "right");
        text(c, fmtv(mx * g / 4, 0), gx, MT + H + 12, 9, DIM, "center");
      }
      text(c, o.xlab || "車柱容量 (x)", ML + W, MT + H + 22, 9, DIM, "right");
      text(c, o.ylab || "滿載率 (y)", ML + 4, MT + 6, 9, DIM, "left");

      var aPts = A.points || A.pts || [], bPts = B.points || B.pts || aPts;
      for (var i = 0; i < aPts.length; i++) {
        var a = aPts[i], b = bPts[i] || a;
        var px = lerp(a.x, b.x, p.u), py = lerp(a.y, b.y, p.u);
        var ci = cats.indexOf(a.cat);
        var pcol = ci >= 0 ? col(ci) : (a.r != null ? ramp(0.3 + 0.7 * a.r) : "#38bdf8");
        c.beginPath(); c.arc(sx(px), sy(py), s.w > 500 ? 4.5 : 3.2, 0, 6.2832);
        c.fillStyle = pcol; c.globalAlpha = 0.85; c.fill();
        c.strokeStyle = BG; c.lineWidth = 1; c.stroke();
        c.globalAlpha = 1;
      }
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #17 Parallel Coordinates — d:{dimensions:[{key,name,min,max}], items:[{name,values:[]}], frames:[{label,highlight}]} */
  function parallel(cv, d, opt) {
    var o = opt || {}, dims = d.dimensions || [], items = d.items || [], F = d.frames || [];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k];
      var ML = 38, MR = 24, MT = 34, MB = 30, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "OECD 國家多維福祉指標") + "　焦點：" + (A.highlight || A.label || ""), 12, 12, 12, DIM);
      var dx = W / Math.max(1, dims.length - 1);
      // Draw vertical dimension axes
      dims.forEach(function (dm, di) {
        var x = ML + di * dx;
        c.strokeStyle = "#334155"; c.lineWidth = 1;
        c.beginPath(); c.moveTo(x, MT); c.lineTo(x, MT + H); c.stroke();
        text(c, dm.name, x, MT - 10, 9, FG, "center");
        text(c, fmtv(dm.max, 0), x, MT + 4, 8, DIM, "center");
        text(c, fmtv(dm.min, 0), x, MT + H - 4, 8, DIM, "center");
      });
      function getY(dm, val) {
        var span = Math.max(1e-4, dm.max - dm.min);
        return MT + H - Math.max(0, Math.min(1, (val - dm.min) / span)) * H;
      }
      // Draw background items (thin)
      items.forEach(function (it) {
        var isHl = it.name === A.highlight;
        if (isHl) return;
        c.beginPath();
        dims.forEach(function (dm, di) {
          var x = ML + di * dx, y = getY(dm, it.values[di]);
          if (di === 0) c.moveTo(x, y); else c.lineTo(x, y);
        });
        c.strokeStyle = "#475569"; c.globalAlpha = 0.35; c.lineWidth = 1; c.stroke();
      });
      c.globalAlpha = 1;
      // Draw highlighted item
      items.forEach(function (it, idx) {
        var isHl = it.name === A.highlight;
        if (!isHl) return;
        c.beginPath();
        dims.forEach(function (dm, di) {
          var x = ML + di * dx, y = getY(dm, it.values[di]);
          if (di === 0) c.moveTo(x, y); else c.lineTo(x, y);
        });
        c.strokeStyle = "#38bdf8"; c.lineWidth = 2.5; c.stroke();
        // Markers and labels
        dims.forEach(function (dm, di) {
          var x = ML + di * dx, y = getY(dm, it.values[di]);
          c.beginPath(); c.arc(x, y, 4, 0, 6.2832);
          c.fillStyle = "#38bdf8"; c.fill();
          c.strokeStyle = BG; c.lineWidth = 1.5; c.stroke();
          text(c, fmtv(it.values[di], 1), x + 6, y - 6, 9, FG, "left");
        });
        text(c, "● " + it.name, ML + W - 4, MT + 12, 11, "#38bdf8", "right");
      });
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #21 Trajectory — d:{bbox:[minX,minY,maxX,maxY], frames:[{label, ships:[{id,name,x,y,sog,cog,trail:[[x,y]]}]}]} */

  g.A23Charts = {
    barRace: barRace, bubble: bubble, heatmap: heatmap, sankey: sankey, flowMap: flowMap,
    line: line, treemap: treemap, choropleth: choropleth, network: network, streamgraph: streamgraph,
    radar: radar, chord: chord, sunburst: sunburst, gauge: gauge, donut: donut, histogram: histogram,
    boxPlot: boxPlot, waterfall: waterfall, funnel: funnel, scatter: scatter, parallel: parallel,
    ramp: ramp, version: 'v4.2-2026-11-14',
    _h: { PAL: PAL, BG: BG, FG: FG, DIM: DIM, RAMP: RAMP, col: col, lerp: lerp, ease: ease, fit: fit, hex2rgb: hex2rgb, mix: mix, ramp: ramp, driver: driver, text: text, fmtv: fmtv, fr: fr, resolveD: resolveD }
  };
})(window);
