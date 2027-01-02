/* A23 Charts Part 2: trajectory..codexGlobe, ycGraph, ycWikiTree */
(function (g) {
  'use strict';
  var A = g.A23Charts, H = A._h;
  var PAL = H.PAL, BG = H.BG, FG = H.FG, DIM = H.DIM, RAMP = H.RAMP;
  var col = H.col, lerp = H.lerp, ease = H.ease, fit = H.fit, hex2rgb = H.hex2rgb, mix = H.mix, ramp = H.ramp, driver = H.driver, text = H.text, fmtv = H.fmtv, fr = H.fr, resolveD = H.resolveD;
  var YC_ACC = "#f97316", SEM_RED = "#f43f5e", SEM_AMB = "#f59e0b";

  function trajectory(cv, d, opt) {
    var o = opt || {}, F = d.frames, bb = d.bbox || [-75, 40, -65, 45];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var ML = 24, MR = 14, MT = 28, MB = 24, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "NOAA AIS 船舶港區航跡") + "　" + A.label, 12, 12, 12, DIM);
      function sx(lon) { return ML + (lon - bb[0]) / Math.max(1e-4, bb[2] - bb[0]) * W; }
      function sy(lat) { return MT + H - (lat - bb[1]) / Math.max(1e-4, bb[3] - bb[1]) * H; }
      // Nautical grid lines
      c.strokeStyle = "#162032"; c.lineWidth = 1;
      for (var gi = 0; gi <= 4; gi++) {
        var gy = MT + H * gi / 4, gx = ML + W * gi / 4;
        c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke();
        c.beginPath(); c.moveTo(gx, MT); c.lineTo(gx, MT + H); c.stroke();
      }
      var shipsA = A.ships || [], shipsB = B.ships || shipsA;
      shipsA.forEach(function (sh, si) {
        var shB = shipsB[si] || sh;
        var cx = lerp(sh.x, shB.x, p.u), cy = lerp(sh.y, shB.y, p.u);
        var px = sx(cx), py = sy(cy);
        var scol = col(si);
        // Draw trailing path
        if (sh.trail && sh.trail.length > 1) {
          c.beginPath();
          sh.trail.forEach(function (tp, ti) {
            var tx = sx(tp[0]), ty = sy(tp[1]);
            if (ti === 0) c.moveTo(tx, ty); else c.lineTo(tx, ty);
          });
          c.lineTo(px, py);
          c.strokeStyle = scol; c.globalAlpha = 0.45; c.lineWidth = 1.5; c.stroke();
          c.globalAlpha = 1;
        }
        // Draw vessel triangle pointing cog
        var rad = (sh.cog || 0) * Math.PI / 180;
        c.save(); c.translate(px, py); c.rotate(rad);
        c.beginPath(); c.moveTo(0, -6); c.lineTo(4, 5); c.lineTo(-4, 5); c.closePath();
        c.fillStyle = scol; c.fill();
        c.strokeStyle = "#ffffff"; c.lineWidth = 1; c.stroke();
        c.restore();
        if (s.w > 420 && si % 3 === 0) {
          text(c, sh.name.slice(0, 10), px + 7, py - 4, 8, DIM, "left");
        }
      });
      text(c, "⚓ 活動船舶: " + shipsA.length + " 艘", ML + 8, MT + H - 8, 9, "#38bdf8", "left");
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #22 3D Globe Arcs — d:{routes:[{from,to,fromName,toName,fromCoord:[lon,lat],toCoord:[lon,lat],vol}], frames:[{label,angle}]} */
  function globeArcs(cv, d, opt) {
    var o = opt || {}, routes = d.routes || [], F = d.frames || [{ label: "00:00", angle: 0 }];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var baseAng = lerp(A.angle != null ? A.angle : p.k * 15, B.angle != null ? B.angle : p.k2 * 15, p.u);
      var rot = (baseAng + t * 4) * Math.PI / 180;
      var R = Math.min(s.w, s.h) * 0.38;
      var cx = s.w / 2, cy = s.h / 2 + 6;
      text(c, (o.title || "全球前 20 大樞紐航線客運量") + "　" + A.label, 12, 12, 12, DIM);

      // Globe sphere ocean background
      var grad = c.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
      grad.addColorStop(0, "#1e3a8a"); grad.addColorStop(0.7, "#0f172a"); grad.addColorStop(1, "#020617");
      c.beginPath(); c.arc(cx, cy, R, 0, 6.2832); c.fillStyle = grad; c.fill();
      c.strokeStyle = "#38bdf8"; c.lineWidth = 1.2; c.stroke();

      // 3D Orthographic projection helper
      function project(lon, lat, alt) {
        var radLat = lat * Math.PI / 180, radLon = lon * Math.PI / 180 + rot;
        var rEff = R * (1 + (alt || 0));
        var x3 = Math.cos(radLat) * Math.sin(radLon);
        var y3 = -Math.sin(radLat);
        var z3 = Math.cos(radLat) * Math.cos(radLon);
        return { x: cx + x3 * rEff, y: cy + y3 * rEff, z: z3, vis: z3 > -0.05 };
      }

      // Graticule parallels & meridians
      c.strokeStyle = "#1e293b"; c.lineWidth = 0.8;
      for (var latG = -60; latG <= 60; latG += 30) {
        c.beginPath();
        for (var lonG = 0; lonG <= 360; lonG += 10) {
          var pt = project(lonG, latG, 0);
          if (pt.vis) {
            if (lonG === 0) c.moveTo(pt.x, pt.y); else c.lineTo(pt.x, pt.y);
          } else c.moveTo(pt.x, pt.y);
        }
        c.stroke();
      }

      // Draw Great Circle Arcs
      routes.forEach(function (rt, ri) {
        var p1 = project(rt.fromCoord[0], rt.fromCoord[1], 0);
        var p2 = project(rt.toCoord[0], rt.toCoord[1], 0);
        var rcol = col(ri);
        c.beginPath();
        var steps = 24, allVis = false;
        for (var st = 0; st <= steps; st++) {
          var frac = st / steps;
          // Interpolate lon lat
          var curLon = lerp(rt.fromCoord[0], rt.toCoord[0], frac);
          var curLat = lerp(rt.fromCoord[1], rt.toCoord[1], frac);
          // Parabolic altitude
          var alt = Math.sin(frac * Math.PI) * 0.22;
          var pt = project(curLon, curLat, alt);
          if (pt.vis) allVis = true;
          if (st === 0) c.moveTo(pt.x, pt.y); else c.lineTo(pt.x, pt.y);
        }
        if (allVis) {
          c.strokeStyle = rcol; c.globalAlpha = 0.65; c.lineWidth = 1.6; c.stroke();
          // Animated traveling flight dot
          var fpos = (t * 0.25 + ri * 0.15) % 1.0;
          var dLon = lerp(rt.fromCoord[0], rt.toCoord[0], fpos);
          var dLat = lerp(rt.fromCoord[1], rt.toCoord[1], fpos);
          var dPt = project(dLon, dLat, Math.sin(fpos * Math.PI) * 0.22);
          if (dPt.vis) {
            c.beginPath(); c.arc(dPt.x, dPt.y, 3, 0, 6.2832);
            c.fillStyle = "#ffffff"; c.globalAlpha = 0.95; c.fill();
          }
        }
        c.globalAlpha = 1;
        // Draw airport dots if visible
        if (p1.vis) {
          c.beginPath(); c.arc(p1.x, p1.y, 3, 0, 6.2832);
          c.fillStyle = "#10b981"; c.fill();
        }
        if (p2.vis) {
          c.beginPath(); c.arc(p2.x, p2.y, 3, 0, 6.2832);
          c.fillStyle = "#f43f5e"; c.fill();
        }
      });
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #23 Dot Density — d:{frames:[{label, events:[{lon,lat,mag,depth,place}]}]}；地震點事件波紋淡出 */
  function dotDensity(cv, d, opt) {
    var o = opt || {}, F = d.frames;
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var ML = 20, MR = 14, MT = 28, MB = 20, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "USGS 全球規模 4.0+ 地震分佈") + "　" + A.label, 12, 12, 12, DIM);
      function sx(lon) { return ML + (lon + 180) / 360 * W; }
      function sy(lat) { return MT + (90 - lat) / 180 * H; }
      // World grid
      c.strokeStyle = "#162032"; c.lineWidth = 0.8;
      for (var latG = -60; latG <= 60; latG += 30) {
        var gy = sy(latG); c.beginPath(); c.moveTo(ML, gy); c.lineTo(ML + W, gy); c.stroke();
      }
      for (var lonG = -120; lonG <= 120; lonG += 60) {
        var gx = sx(lonG); c.beginPath(); c.moveTo(gx, MT); c.lineTo(gx, MT + H); c.stroke();
      }
      // Draw previous frames dots faded
      var k0 = Math.max(0, p.k - 3);
      for (var kx = k0; kx < p.k; kx++) {
        var histEv = F[kx].events || [];
        var alpha = 0.15 * (1 - (p.k - kx) / 4);
        histEv.forEach(function (ev) {
          c.beginPath(); c.arc(sx(ev.lon), sy(ev.lat), Math.max(1.5, ev.mag * 0.7), 0, 6.2832);
          c.fillStyle = "#64748b"; c.globalAlpha = alpha; c.fill();
        });
      }
      c.globalAlpha = 1;
      // Current frame events
      var curEv = A.events || [];
      curEv.forEach(function (ev, ei) {
        var px = sx(ev.lon), py = sy(ev.lat);
        var r = Math.max(2.5, (ev.mag - 3.5) * 3);
        var ecol = ramp(Math.min(1, Math.max(0, (ev.mag - 4.0) / 3.0)));
        // Pulsing shockwave ring
        var pulse = (p.u * 3 + ei * 0.4) % 1.0;
        c.beginPath(); c.arc(px, py, r * (1 + pulse * 1.8), 0, 6.2832);
        c.strokeStyle = ecol; c.globalAlpha = (1 - pulse) * 0.7; c.lineWidth = 1; c.stroke();
        // Center dot
        c.beginPath(); c.arc(px, py, r, 0, 6.2832);
        c.fillStyle = ecol; c.globalAlpha = 0.9; c.fill();
        c.globalAlpha = 1;
      });
      text(c, "● 本日震度 ≥4.0: " + curEv.length + " 起", ML + 8, MT + H - 6, 9, "#f59e0b", "left");
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #25 Word Cloud — d:{frames:[{label, words:[{text,count}]}]}；政策關鍵詞雲 */
  function wordCloud(cv, d, opt) {
    var o = opt || {}, F = d.frames;
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      text(c, (o.title || "美國聯邦公報政策關鍵詞雲") + "　" + A.label, 12, 12, 12, DIM);
      var wList = (A.words || []).slice().sort(function (a, b) { return b.count - a.count; }), maxC = 1;
      wList.forEach(function (w) { maxC = Math.max(maxC, w.count); });
      var cx = s.w / 2, cy = (s.h + 22) / 2;
      var golden = 2.39996, placed = [];
      wList.forEach(function (w, wi) {
        var sz = Math.max(9, Math.round(11 + (w.count / maxC) * (s.w > 500 ? 22 : 13)));
        c.font = sz + "px sans-serif";
        var tw = c.measureText(w.text).width, th = sz * 1.15;
        var wx = cx, wy = cy, found = false;
        var aspect = (s.w / Math.max(1, s.h)) * 0.75;
        for (var step = 0; step < 180; step++) {
          var dist = step * 3.8;
          var ang = wi * golden + step * 0.35;
          var tx = cx + Math.cos(ang) * dist * aspect;
          var ty = cy + Math.sin(ang) * dist;
          var x0 = tx - tw * 0.5 - 3, x1 = tx + tw * 0.5 + 3;
          var y0 = ty - th * 0.5 - 2, y1 = ty + th * 0.5 + 2;
          if (x0 < 8 || x1 > s.w - 8 || y0 < 28 || y1 > s.h - 10) continue;
          var hit = placed.some(function (q) { return !(x1 < q[0] || x0 > q[2] || y1 < q[1] || y0 > q[3]); });
          if (!hit) { wx = tx; wy = ty; placed.push([x0, y0, x1, y1]); found = true; break; }
        }
        if (!found) return;
        text(c, w.text, wx, wy, sz, col(wi), "center");
      });
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #26 Timeline — d:{events:[{date,title,cat}], frames:[{label,count,active:[]}]}；專案里程碑軸 */
  function timeline(cv, d, opt) {
    var o = opt || {}, F = d.frames, allEv = d.events || [];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k];
      var ML = 24, MR = 24, MT = 32, MB = 24, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "A23 專案里程碑演進時間軸") + "　" + A.label, 12, 12, 12, DIM);
      var curN = Math.min(allEv.length, A.count || Math.floor(t) + 1);
      var cy = MT + H * 0.52;
      // Central timeline spine
      c.strokeStyle = "#334155"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(ML, cy); c.lineTo(ML + W, cy); c.stroke();
      var dx = W / Math.max(1, allEv.length);
      for (var i = 0; i < allEv.length; i++) {
        var ev = allEv[i];
        var ex = ML + (i + 0.5) * dx;
        var isAct = i < curN;
        c.beginPath(); c.arc(ex, cy, isAct ? 5 : 3, 0, 6.2832);
        c.fillStyle = isAct ? "#38bdf8" : "#475569"; c.fill();
        if (isAct) {
          c.strokeStyle = "#ffffff"; c.lineWidth = 1.5; c.stroke();
          // Alternate stems up and down
          var up = i % 2 === 0;
          var ty = up ? cy - (s.h > 400 ? 55 : 36) : cy + (s.h > 400 ? 55 : 36);
          c.strokeStyle = "#38bdf8"; c.lineWidth = 1; c.setLineDash([2, 2]);
          c.beginPath(); c.moveTo(ex, cy + (up ? -5 : 5)); c.lineTo(ex, ty); c.stroke();
          c.setLineDash([]);
          // Card text
          var tagCol = ev.cat === "視覺" ? "#38bdf8" : (ev.cat === "架構" ? "#a78bfa" : "#10b981");
          text(c, ev.date.split(" ")[0], ex, up ? ty - 12 : ty + 12, 8, DIM, "center");
          text(c, ev.title.slice(0, s.w > 500 ? 14 : 9), ex, ty, 9, tagCol, "center");
        }
      }
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #27 Gantt — d:{tasks:[{id,name,cat,start,end,prog}], dates:[d...], frames:[{label,cursor}]} */
  function gantt(cv, d, opt) {
    var o = opt || {}, F = d.frames, tasks = d.tasks || [], dates = d.dates || [];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var ML = s.w > 480 ? 110 : 80, MR = 16, MT = 30, MB = 26, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "A23 場景開發甘特圖排程") + "　" + A.label, 12, 12, 12, DIM);
      var th = H / tasks.length;
      var curFrac = lerp(A.cursor != null ? A.cursor : p.k / (F.length - 1), B.cursor != null ? B.cursor : p.k2 / (F.length - 1), p.u);
      // Date grid columns
      var colW = W / (dates.length - 1);
      dates.forEach(function (dt, di) {
        var gx = ML + di * colW;
        c.strokeStyle = "#1e293b"; c.lineWidth = 1;
        c.beginPath(); c.moveTo(gx, MT); c.lineTo(gx, MT + H); c.stroke();
        text(c, dt, gx, MT + H + 12, 9, DIM, "center");
      });
      function dateFrac(dstr) {
        var idx = dates.indexOf(dstr);
        if (idx >= 0) return idx / (dates.length - 1);
        return 0;
      }
      // Task bars
      tasks.forEach(function (tk, ti) {
        var ty = MT + ti * th + th * 0.18, tbh = th * 0.64;
        text(c, tk.name, ML - 8, ty + tbh / 2, 9, FG, "right");
        var x0 = ML + dateFrac(tk.start) * W;
        var x1 = ML + Math.max(dateFrac(tk.start) + 0.15, dateFrac(tk.end)) * W;
        var barW = x1 - x0;
        // Background track
        c.fillStyle = "#1e293b"; c.fillRect(x0, ty, barW, tbh);
        // Active progress
        var pWidth = barW * (tk.prog || 0);
        c.fillStyle = tk.prog >= 1.0 ? "#10b981" : col(ti);
        c.fillRect(x0, ty, pWidth, tbh);
        c.strokeStyle = BG; c.lineWidth = 1; c.strokeRect(x0, ty, barW, tbh);
      });
      // Time cursor line
      var sweepX = ML + curFrac * W;
      c.strokeStyle = "#f43f5e"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(sweepX, MT); c.lineTo(sweepX, MT + H); c.stroke();
      text(c, "▼ 當前進度", sweepX, MT - 6, 8, "#f43f5e", "center");
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #28 Correlation Matrix — d:{vars:[變數], frames:[{label, matrix:[[r]]}]}；皮爾森相關矩陣 */
  function corrMatrix(cv, d, opt) {
    var o = opt || {}, F = d.frames, vars = d.vars || [];
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k], B = F[p.k2];
      var ML = s.w > 450 ? 56 : 42, MR = 14, MT = 32, MB = 20, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "氣象要素皮爾森相關矩陣") + "　" + A.label, 12, 12, 12, DIM);
      var nv = vars.length, side = Math.min(W, H) / nv;
      var ox = ML + (W - nv * side) / 2, oy = MT + (H - nv * side) / 2;
      // Headers
      vars.forEach(function (vName, vi) {
        text(c, vName, ox + vi * side + side / 2, oy - 8, 9, FG, "center");
        text(c, vName, ox - 6, oy + vi * side + side / 2, 9, FG, "right");
      });
      var matA = A.matrix || [], matB = B.matrix || matA;
      for (var r = 0; r < nv; r++) {
        for (var col_i = 0; col_i < nv; col_i++) {
          var rA = matA[r] ? matA[r][col_i] : 0, rB = matB[r] ? matB[r][col_i] : rA;
          var rVal = lerp(rA, rB, p.u);
          var cellColor = rVal >= 0 ? "#10b981" : "#f43f5e";
          var cellAlpha = Math.min(1, Math.abs(rVal) * 0.85 + 0.1);
          var cx = ox + col_i * side, cy = oy + r * side;
          c.fillStyle = cellColor; c.globalAlpha = cellAlpha;
          c.fillRect(cx + 1, cy + 1, side - 2, side - 2);
          c.globalAlpha = 1;
          c.strokeStyle = BG; c.lineWidth = 1; c.strokeRect(cx, cy, side, side);
          // Label inside cell
          if (side > 28) {
            text(c, (rVal > 0 ? "+" : "") + fmtv(rVal, 2), cx + side / 2, cy + side / 2, 8, "#ffffff", "center");
          }
        }
      }
      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #29 3D Surface / Contour — d:{tenors:[期限], frames:[{label, values:[殖利率]}]}；2.5D 曲面 */
  function surface(cv, d, opt) {
    var o = opt || {}, F = d.frames, tenors = d.tenors || ["1M","3M","6M","1Y","2Y","5Y","10Y","30Y"];
    var minZ = 1e18, maxZ = -1e18;
    F.forEach(function (f) {
      (f.values || []).forEach(function (v) { minZ = Math.min(minZ, v); maxZ = Math.max(maxZ, v); });
    });
    minZ = Math.floor(minZ); maxZ = Math.ceil(maxZ);
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c, p = fr(F, t), A = F[p.k];
      var ML = 28, MR = 28, MT = 32, MB = 28, W = s.w - ML - MR, H = s.h - MT - MB;
      text(c, (o.title || "美國公債殖利率曲線 2.5D 網格") + "　" + A.label, 12, 12, 12, DIM);

      // Oblique 2.5D projection:
      // Depth axis (recent 10 frames), Width axis (tenors), Height axis (Yield)
      var depthCount = Math.min(10, F.length);
      var startK = Math.max(0, p.k - depthCount + 1);
      function iso(ti, di, zVal) {
        var fracT = ti / (tenors.length - 1);
        var fracD = di / Math.max(1, depthCount - 1);
        var fracZ = (zVal - minZ) / Math.max(1, maxZ - minZ);
        var ix = ML + W * 0.15 + fracT * (W * 0.7) + fracD * (W * 0.18);
        var iy = MT + H * 0.78 - fracD * (H * 0.42) - fracZ * (H * 0.38);
        return { x: ix, y: iy };
      }

      // Draw surface ribbons back-to-front
      for (var di = 0; di < depthCount - 1; di++) {
        var k1 = startK + di, k2 = startK + di + 1;
        if (k2 > p.k) break;
        var f1 = F[k1], f2 = F[k2];
        for (var ti = 0; ti < tenors.length - 1; ti++) {
          var z11 = f1.values[ti], z12 = f1.values[ti + 1];
          var z21 = f2.values[ti], z22 = f2.values[ti + 1];
          var pt11 = iso(ti, di, z11), pt12 = iso(ti + 1, di, z12);
          var pt21 = iso(ti, di + 1, z21), pt22 = iso(ti + 1, di + 1, z22);
          var avgZ = (z11 + z12 + z21 + z22) / 4;
          var zCol = ramp((avgZ - minZ) / Math.max(1, maxZ - minZ));
          c.beginPath();
          c.moveTo(pt11.x, pt11.y); c.lineTo(pt12.x, pt12.y);
          c.lineTo(pt22.x, pt22.y); c.lineTo(pt21.x, pt21.y);
          c.closePath();
          c.fillStyle = zCol; c.globalAlpha = 0.82; c.fill();
          c.strokeStyle = BG; c.lineWidth = 1; c.stroke();
          c.globalAlpha = 1;
        }
      }

      // Highlight current front curve
      var curF = A;
      c.beginPath();
      tenors.forEach(function (tn, ti) {
        var pt = iso(ti, 0, curF.values[ti]);
        if (ti === 0) c.moveTo(pt.x, pt.y); else c.lineTo(pt.x, pt.y);
      });
      c.strokeStyle = "#f8fafc"; c.lineWidth = 2.2; c.stroke();

      // Front tenor ticks
      tenors.forEach(function (tn, ti) {
        var pt = iso(ti, 0, curF.values[ti]);
        c.beginPath(); c.arc(pt.x, pt.y, 3, 0, 6.2832);
        c.fillStyle = "#38bdf8"; c.fill();
        text(c, tn, pt.x, pt.y + 14, 8, DIM, "center");
        text(c, fmtv(curF.values[ti], 1) + "%", pt.x, pt.y - 8, 8, FG, "center");
      });

      if (o.note) text(c, o.note, s.w - 12, 12, 9, DIM, "right");
    }, o);
  }

  /* #30 CODEX // PLUGINS 3D 測地線星系球 — d:{clusters:[{id,label,lat,lon,color,count,kind}], arcs:[{from,to}], particles:[{lat,lon,color,r}], frames:[{label}]} */
  function codexGlobe(cv, d, opt) {
    var o = opt || {}, clusters = d.clusters || [], arcs = d.arcs || [];
    var F = d.frames || [];
    if (!F.length) { for (var fi = 0; fi < 120; fi++) F.push({ label: "T+" + fi }); }
    var N_FIB = o.meshPoints || 96;
    var fibPts = [], fibEdges = [];
    var golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < N_FIB; i++) {
      var y = 1 - (i / (N_FIB - 1)) * 2;
      var rad = Math.sqrt(Math.max(0, 1 - y * y));
      var th = golden * i;
      fibPts.push([Math.cos(th) * rad, y, Math.sin(th) * rad]);
    }
    for (var a = 0; a < N_FIB; a++) {
      var dists = [];
      for (var b = a + 1; b < N_FIB; b++) {
        var dx = fibPts[a][0] - fibPts[b][0], dy = fibPts[a][1] - fibPts[b][1], dz = fibPts[a][2] - fibPts[b][2];
        var d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 0.34) fibEdges.push([a, b]);
      }
    }
    var particles = d.particles || [];
    if (!particles.length && clusters.length) {
      clusters.forEach(function (cl, ci) {
        var cnt = Math.min(28, Math.max(8, cl.count || 14));
        for (var pi = 0; pi < cnt; pi++) {
          var ang = (pi / cnt) * 6.2832 + ci * 0.7;
          var spr = 6 + ((pi * 17) % 15);
          particles.push({
            lat: cl.lat + Math.sin(ang) * spr,
            lon: cl.lon + Math.cos(ang) * spr * 1.2,
            color: cl.color || col(ci),
            r: 1.2 + ((pi * 7) % 10) * 0.14
          });
        }
      });
    }
    var clMap = {};
    clusters.forEach(function (cl) { clMap[cl.id] = cl; });
    var state = { yaw: o.yaw || 0, pitch: o.pitch != null ? o.pitch : 0.28, drag: false, lx: 0, ly: 0 };
    if (o.interactive !== false && !cv.__codexBound) {
      cv.__codexBound = true;
      cv.style.cursor = "grab";
      cv.addEventListener("pointerdown", function (e) {
        state.drag = true; state.lx = e.clientX; state.ly = e.clientY;
        cv.style.cursor = "grabbing";
      });
      window.addEventListener("pointermove", function (e) {
        if (!state.drag) return;
        state.yaw += (e.clientX - state.lx) * 0.008;
        state.pitch = Math.max(-1.1, Math.min(1.1, state.pitch + (e.clientY - state.ly) * 0.006));
        state.lx = e.clientX; state.ly = e.clientY;
      });
      window.addEventListener("pointerup", function () {
        if (state.drag) { state.drag = false; cv.style.cursor = "grab"; }
      });
    }
    function rotVec(vx, vy, vz, yaw, pitch) {
      var cy = Math.cos(yaw), sy = Math.sin(yaw);
      var x1 = vx * cy + vz * sy, z1 = -vx * sy + vz * cy;
      var cp = Math.cos(pitch), sp = Math.sin(pitch);
      var y2 = vy * cp - z1 * sp, z2 = vy * sp + z1 * cp;
      return [x1, y2, z2];
    }
    function ll2v(lon, lat) {
      var la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
      return [Math.cos(la) * Math.sin(lo), -Math.sin(la), Math.cos(la) * Math.cos(lo)];
    }
    return driver(F.length, function (t) {
      var s = fit(cv), c = s.c;
      var yaw = state.yaw + (state.drag ? 0 : t * (o.spinSpeed != null ? o.spinSpeed : 0.045));
      var pitch = state.pitch;
      var cx = s.w * 0.5, cy = s.h * 0.52;
      var R = Math.min(s.w, s.h) * (o.radiusScale || 0.37);

      var halo = c.createRadialGradient(cx, cy, R * 0.25, cx, cy, R * 1.32);
      halo.addColorStop(0, "rgba(56,189,248,0.12)");
      halo.addColorStop(0.65, "rgba(15,23,42,0.28)");
      halo.addColorStop(1, "rgba(5,9,18,0)");
      c.fillStyle = halo; c.beginPath(); c.arc(cx, cy, R * 1.32, 0, 6.2832); c.fill();

      var orb = c.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.08, cx, cy, R);
      orb.addColorStop(0, "#10203d"); orb.addColorStop(0.7, "#091122"); orb.addColorStop(1, "#040812");
      c.beginPath(); c.arc(cx, cy, R, 0, 6.2832); c.fillStyle = orb; c.fill();
      c.strokeStyle = "rgba(56,189,248,0.35)"; c.lineWidth = 1.2; c.stroke();

      var projFib = fibPts.map(function (v) {
        var r = rotVec(v[0], v[1], v[2], yaw, pitch);
        return { x: cx + r[0] * R, y: cy + r[1] * R, z: r[2] };
      });
      c.lineWidth = 0.7;
      fibEdges.forEach(function (e) {
        var p1 = projFib[e[0]], p2 = projFib[e[1]];
        var zAvg = (p1.z + p2.z) * 0.5;
        if (zAvg < -0.1) return;
        c.strokeStyle = "rgba(56,189,248," + (0.06 + Math.max(0, zAvg) * 0.16).toFixed(3) + ")";
        c.beginPath(); c.moveTo(p1.x, p1.y); c.lineTo(p2.x, p2.y); c.stroke();
      });

      particles.forEach(function (pt) {
        var v = ll2v(pt.lon, pt.lat), r = rotVec(v[0], v[1], v[2], yaw, pitch);
        if (r[2] < -0.08) return;
        var a = 0.25 + Math.max(0, r[2]) * 0.75;
        c.globalAlpha = a;
        c.fillStyle = pt.color || "#38bdf8";
        c.beginPath(); c.arc(cx + r[0] * R, cy + r[1] * R, pt.r || 1.6, 0, 6.2832); c.fill();
      });
      c.globalAlpha = 1;

      arcs.forEach(function (arc, ai) {
        var c1 = clMap[arc.from], c2 = clMap[arc.to];
        if (!c1 || !c2) return;
        var v1 = ll2v(c1.lon, c1.lat), v2 = ll2v(c2.lon, c2.lat);
        c.beginPath();
        var started = false, steps = 20;
        for (var si = 0; si <= steps; si++) {
          var u = si / steps;
          var mx = lerp(v1[0], v2[0], u), my = lerp(v1[1], v2[1], u), mz = lerp(v1[2], v2[2], u);
          var len = Math.sqrt(mx * mx + my * my + mz * mz) || 1;
          var alt = 1 + Math.sin(u * Math.PI) * 0.16;
          var r = rotVec(mx / len * alt, my / len * alt, mz / len * alt, yaw, pitch);
          if (r[2] > -0.1) {
            var px = cx + r[0] * R, py = cy + r[1] * R;
            if (!started) { c.moveTo(px, py); started = true; } else c.lineTo(px, py);
          } else started = false;
        }
        c.strokeStyle = c1.color || col(ai); c.globalAlpha = 0.52; c.lineWidth = 1.25; c.stroke();
        var pu = (t * 0.08 + ai * 0.23) % 1;
        var pmx = lerp(v1[0], v2[0], pu), pmy = lerp(v1[1], v2[1], pu), pmz = lerp(v1[2], v2[2], pu);
        var plen = Math.sqrt(pmx * pmx + pmy * pmy + pmz * pmz) || 1;
        var palt = 1 + Math.sin(pu * Math.PI) * 0.16;
        var pr = rotVec(pmx / plen * palt, pmy / plen * palt, pmz / plen * palt, yaw, pitch);
        if (pr[2] > 0) {
          c.globalAlpha = 0.95; c.fillStyle = "#f8fafc";
          c.beginPath(); c.arc(cx + pr[0] * R, cy + pr[1] * R, 2.2, 0, 6.2832); c.fill();
        }
      });
      c.globalAlpha = 1;

      var visLabels = [];
      clusters.forEach(function (cl, ci) {
        var v = ll2v(cl.lon, cl.lat), r = rotVec(v[0], v[1], v[2], yaw, pitch);
        var px = cx + r[0] * R, py = cy + r[1] * R;
        var cCol = cl.color || col(ci);
        if (r[2] > -0.05) {
          c.fillStyle = cCol; c.globalAlpha = 0.35 + Math.max(0, r[2]) * 0.65;
          c.beginPath(); c.arc(px, py, 4.5, 0, 6.2832); c.fill();
          c.strokeStyle = "#f8fafc"; c.lineWidth = 1; c.stroke();
          c.globalAlpha = 1;
          if (r[2] > 0.12) visLabels.push({ cl: cl, px: px, py: py, z: r[2], col: cCol, lx: px + (r[0] >= 0 ? 16 : -16), ly: py - 10 });
        }
      });
      visLabels.sort(function (a, b) { return b.z - a.z; });
      var placed = [];
      c.font = "10px sans-serif";
      visLabels.forEach(function (lb) {
        var txt = lb.cl.label + " (" + (lb.cl.count || 0) + ")";
        var tw = c.measureText(txt).width + 16, th = 18;
        var bx = Math.max(8, Math.min(s.w - tw - 8, lb.lx >= cx ? lb.lx : lb.lx - tw));
        var by = Math.max(8, Math.min(s.h - th - 8, lb.ly - th * 0.5));
        for (var tries = 0; tries < 6; tries++) {
          var hit = placed.some(function (p) { return !(bx + tw + 4 < p.x || bx > p.x + p.w + 4 || by + th + 4 < p.y || by > p.y + p.h + 4); });
          if (!hit) break;
          by = Math.max(8, Math.min(s.h - th - 8, by + (tries % 2 === 0 ? 1 : -1) * (th + 4)));
        }
        placed.push({ x: bx, y: by, w: tw, h: th });
        c.strokeStyle = lb.col; c.lineWidth = 0.9; c.globalAlpha = 0.7;
        c.beginPath(); c.moveTo(lb.px, lb.py); c.lineTo(bx + (bx >= cx ? 0 : tw), by + th * 0.5); c.stroke();
        c.globalAlpha = 0.92; c.fillStyle = "#070d1a";
        c.beginPath(); c.roundRect ? c.roundRect(bx, by, tw, th, 9) : c.rect(bx, by, tw, th); c.fill();
        c.strokeStyle = lb.col; c.lineWidth = 1; c.stroke();
        c.globalAlpha = 1;
        text(c, txt, bx + tw * 0.5, by + th * 0.5, 10, "#e2e8f0", "center");
      });
      if (o.note) text(c, o.note, s.w - 12, s.h - 12, 9, DIM, "right");
    }, o);
  }


  function ycGraph(cv, d, opt) {
    var TX = g.A23Tex;
    if (!TX) return ycGraphLegacy(cv, d, opt);
    var o = opt || {};
    var K = TX.kit(TX.theme(YC_ACC)), V = K.V, tx = K.tx, hh = K.hh;
    var defCats = [
      { id: "Claude Code", count: 142 }, { id: "codex", count: 118 }, { id: "telegram voice", count: 108 },
      { id: "people", count: 102 }, { id: "companies", count: 96 }, { id: "meetings", count: 112 }, { id: "sources", count: 82 }
    ];
    var defCallouts = [
      { title: "SaaS rev growth at 51m", sub: "source · call notes · 11/10", cat: 2 },
      { title: "churn FAST to 2.1%", sub: "source · dashboard · 11/04", cat: 0 },
      { title: "Joe prefers async", sub: "source · team notes · 11/09", cat: 3 },
      { title: "pricing: $69 / seat", sub: "source · pricing.pdf p.3", cat: 6 },
      { title: "Acme raised Series A", sub: "source · email · 11/12", cat: 4 }
    ];
    var M = 26, GA = 2.39996, BETA = 0.85;
    /* 控制多邊形 → 二次樣條取樣折線（描線與 hotPacket 共用同一組點） */
    function smooth(P) {
      var out = [P[0]], L = P.length;
      for (var i = 1; i < L - 1; i++) {
        var a = i === 1 ? P[0] : [(P[i - 1][0] + P[i][0]) / 2, (P[i - 1][1] + P[i][1]) / 2];
        var b = i === L - 2 ? P[L - 1] : [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2];
        for (var s = 1; s <= 6; s++) { var u = s / 6, v = 1 - u; out.push([v * v * a[0] + 2 * v * u * P[i][0] + u * u * b[0], v * v * a[1] + 2 * v * u * P[i][1] + u * u * b[1]]); }
      }
      return out;
    }
    function poly(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
    function hit(r, list, skip) {
      for (var i = 0; i < list.length; i++) { if (i === skip) continue; var q = list[i]; if (r.x < q.x + q.w && r.x + r.w > q.x && r.y < q.y + q.h && r.y + r.h > q.y) return true; }
      return false;
    }
    return driver(150, function (t) {
      var dd = resolveD(d), cats = dd.cats || defCats, callouts = dd.callouts || defCallouts, n = cats.length;
      var s = fit(cv), c = s.c, w = s.w, h = s.h, compact = w < 420, ph = t / 150;
      var f = K.infoFont(w), sc = K.clamp(w / 640, 0.55, 1.3), rowH = f + Math.max(5, Math.round(f * 0.8));
      c.fillStyle = V.bg; c.fillRect(0, 0, w, h);
      var hy = compact ? 8 : 12;
      tx(c, dd.title || "01 GRAPH · the YC CEO's second brain", 7, hy, compact ? 7.5 : 11, V.acc2, "left", "600");
      tx(c, dd.subtitle || "760 NODES · 2,400 LINKS", w - 7, hy, compact ? 6 : 9, V.dim, "right");

      /* 作用星團：浮窗所屬類別（或依 t 輪替） */
      var ciIdx = callouts.length ? ((typeof dd.activeCallout === "number") ? dd.activeCallout % callouts.length : Math.floor(t / 30) % callouts.length) : -1;
      var co = ciIdx >= 0 ? callouts[ciIdx] : null;
      var act = co && co.cat != null ? co.cat % n : Math.floor(t / 30) % n;

      /* 跨星團邊（決定性）：相鄰星團加權，依星團對成束 */
      var ie = [], bc = {}, maxB = 1;
      for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) {
        var k = 1 + Math.floor(hh(a * 13 + b, 5) * 4) + ((b - a === 1 || b - a === n - 1) ? 3 : 0);
        bc[a + "_" + b] = k; if (k > maxB) maxB = k;
        for (var e = 0; e < k; e++) ie.push({ a: a, b: b, k: k, ia: Math.floor(hh(a * 31 + b * 7 + e, 1) * M), ib: Math.floor(hh(a * 17 + b * 29 + e, 2) * M) });
      }

      /* 左欄子窗 */
      var top = compact ? 16 : 22, sx = 6, sw = compact ? Math.round(w * 0.3) : Math.round(K.clamp(w * 0.24, 130, 190));
      var specH = Math.min((h - top - 6) * 0.62, 13 + rowH * n + 4);
      var pb1 = K.pane(c, { x: sx, y: top, w: sw, h: specH }, "CLUSTER SPEC", n + " × " + M);
      K.specEdge(c, sx + 3, top + 1, sw - 6);
      K.kvBlock(c, pb1, cats.map(function (ct, i) { return [ct.id, ct.count != null ? ct.count : "", i === act]; }), f, sx + sw - 0.5);
      cats.forEach(function (ct, i) {
        if (!ct.alert) return;
        var ry = Math.round(pb1.y + rowH * (i + 0.6)); if (ry > pb1.y + pb1.h) return;
        c.fillStyle = SEM_RED; c.fillRect(pb1.x, ry - f * 0.5, 2, f);
      });
      var my = top + specH + 6;
      if (!compact && co) {
        var chH = 13 + rowH * 2 + 4, sevC = co.sev === "crit" ? SEM_RED : (co.sev === "warn" ? SEM_AMB : null);
        var pc = K.pane(c, { x: sx, y: my, w: sw, h: chH }, "SOURCE", co.sev ? String(co.sev).toUpperCase() : "LIVE");
        tx(c, K.fitM(c, co.title, pc.w - 10, f, "600"), pc.x + 5, Math.round(pc.y + rowH * 0.6), f, V.ink, "left", "600");
        tx(c, K.fitM(c, co.sub, pc.w - 10, f - 1, "400"), pc.x + 5, Math.round(pc.y + rowH * 1.6), f - 1, sevC || V.dim, "left");
        c.fillStyle = sevC || V.acc; c.fillRect(sx + 1, my + 12, 2, chH - 15);
        K.kvPort(c, sx + sw - 0.5, my + chH * 0.5, true);
        my += chH + 6;
      }
      var mh = h - my - 6;
      if (mh > 40) {
        var pb2 = K.pane(c, { x: sx, y: my, w: sw, h: mh }, "BUNDLE MATRIX", "β " + BETA);
        var cs = Math.max(2, Math.floor(Math.min((pb2.w - 6) / n, (pb2.h - 4) / n)));
        var mx0 = pb2.x + Math.round((pb2.w - cs * n) / 2), my0 = pb2.y + Math.round((pb2.h - cs * n) / 2);
        K.develop(c, pb2, (t % 75) / 60, function (cc, col) {
          for (var r = 0; r < n; r++) for (var q = 0; q < n; q++) {
            var cnt = r === q ? 0 : bc[Math.min(r, q) + "_" + Math.max(r, q)];
            cc.fillStyle = K.mix(V.pane, col, r === q ? 0.1 : 0.3 + 0.7 * Math.sqrt(cnt / maxB));
            cc.fillRect(mx0 + q * cs, my0 + r * cs, cs - 1, cs - 1);
          }
        });
        c.strokeStyle = V.acc2; c.lineWidth = 1;
        c.strokeRect(mx0 - 0.5, my0 + act * cs - 0.5, cs * n, cs); c.strokeRect(mx0 + act * cs - 0.5, my0 - 0.5, cs, cs * n);
      }

      /* 圖譜子窗：星團環佈局 */
      var G = { x: sx + sw + 6, y: top, w: w - sx - sw - 12, h: h - top - 6 };
      var gp = K.pane(c, G, "KNOWLEDGE LATTICE", compact ? "" : "edge-bundled · α=1-(1-A)^(1/n)");
      K.dotGrid(c, gp.x, gp.y, gp.w, gp.h, compact ? 10 : 14, V.dot2);
      var maxC = 1; cats.forEach(function (ct) { if ((ct.count || 1) > maxC) maxC = ct.count || 1; });
      var cx0 = gp.x + gp.w / 2, cy0 = gp.y + gp.h / 2 + 2, RX = gp.w * 0.33, RY = gp.h * 0.32, base = Math.min(gp.w, gp.h) * 0.11;
      var C = cats.map(function (ct, i) {
        var an = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx0 + Math.cos(an) * RX, y = cy0 + Math.sin(an) * RY;
        var r = Math.max(8, base * Math.sqrt((ct.count || maxC) / maxC)), nd = [];
        for (var k = 0; k < M; k++) {
          var rr = r * Math.sqrt((k + 0.5) / M) + Math.sin(ph * 6.2832 + k * 0.7 + i) * 0.6 * sc, th = k * GA + i;
          nd.push([x + Math.cos(th) * rr, y + Math.sin(th) * rr * 0.92]);
        }
        return { x: x, y: y, r: r, an: an, nd: nd, tone: ct.alert ? SEM_RED : K.mix(V.deep, V.acc3, 0.15 + 0.85 * (n > 1 ? i / (n - 1) : 0.5)) };
      });

      /* 星團內邊：phyllotaxis 鄰接 k-5 / k-8，淡線 */
      c.lineWidth = 0.5;
      C.forEach(function (q, i) {
        c.strokeStyle = q.tone; c.globalAlpha = i === act ? 0.4 : 0.2;
        c.beginPath();
        for (var k = 5; k < M; k++) { c.moveTo(q.nd[k][0], q.nd[k][1]); c.lineTo(q.nd[k - 5][0], q.nd[k - 5][1]); if (k >= 8) { c.moveTo(q.nd[k][0], q.nd[k][1]); c.lineTo(q.nd[k - 8][0], q.nd[k - 8][1]); } }
        c.stroke();
      });

      /* 跨星團邊：階層式捆綁（節點→星團核→內環→樞紐側中點→…）＋Holten 拉直 β；同束 n 條合成不透明度恆為 A */
      function bundlePath(e2) {
        var A = C[e2.a], B = C[e2.b], p = A.nd[e2.ia], q = B.nd[e2.ib];
        var a1 = [K.lerp(A.x, cx0, 0.42), K.lerp(A.y, cy0, 0.42)], b1 = [K.lerp(B.x, cx0, 0.42), K.lerp(B.y, cy0, 0.42)];
        var mid = [K.lerp((a1[0] + b1[0]) / 2, cx0, 0.55), K.lerp((a1[1] + b1[1]) / 2, cy0, 0.55)];
        var P = [p, [A.x, A.y], a1, mid, b1, [B.x, B.y], q], N = P.length - 1;
        for (var i = 1; i < N; i++) { var u = i / N; P[i] = [BETA * P[i][0] + (1 - BETA) * (p[0] + (q[0] - p[0]) * u), BETA * P[i][1] + (1 - BETA) * (p[1] + (q[1] - p[1]) * u)]; }
        return smooth(P);
      }
      c.lineWidth = Math.max(0.6, 0.8 * sc);
      var hot = null;
      [false, true].forEach(function (pass) {
        ie.forEach(function (e2) {
          var on = e2.a === act || e2.b === act; if (on !== pass) return;
          e2.pts = bundlePath(e2);
          c.globalAlpha = 1 - Math.pow(1 - (on ? 0.85 : 0.45), 1 / e2.k);
          c.strokeStyle = on ? V.acc2 : K.mix(C[e2.a].tone, C[e2.b].tone, 0.5);
          poly(c, e2.pts);
          if (on && (!hot || e2.k > hot.k)) hot = e2;
        });
      });
      c.globalAlpha = 1;

      /* 節點 */
      C.forEach(function (q, i) {
        var on = i === act;
        c.globalAlpha = on ? 1 : 0.72;
        q.nd.forEach(function (p, k) {
          var big = k % 7 === 0;
          c.fillStyle = on ? (big ? V.acc3 : V.acc2) : q.tone;
          c.beginPath(); c.arc(p[0], p[1], (big ? 2.2 : 1.3) * sc, 0, 6.2832); c.fill();
        });
      });
      c.globalAlpha = 1;

      /* 樞紐 */
      var hr = 6 + 3 * sc;
      c.fillStyle = V.pane; c.strokeStyle = V.acc; c.lineWidth = 1.2;
      c.beginPath(); c.arc(cx0, cy0, hr, 0, 6.2832); c.fill(); c.stroke();
      tx(c, dd.hubLabel || "G", cx0, cy0 + 0.5, f, V.acc2, "center", "700");

      /* 熱封包：作用星團最粗束 */
      if (hot) K.hotPacket(c, hot.pts, (ph * 5) % 1, V.acc2, 2.2 * sc);

      /* 標籤：徑向外推＋碰撞避讓（避其他標籤、其他星團外框、樞紐） */
      var obs = C.map(function (q) { return { x: q.x - q.r, y: q.y - q.r, w: q.r * 2, h: q.r * 2 }; });
      var hubBox = { x: cx0 - hr - 2, y: cy0 - hr - 2, w: hr * 2 + 4, h: hr * 2 + 4 }, placed = [];
      C.forEach(function (q, i) {
        var ct = cats[i], lbl = String(ct.id);
        c.font = "600 " + f + "px " + K.MONO;
        var tw = c.measureText(lbl).width + 10, bh = f + 6, ux = Math.cos(q.an), uy = Math.sin(q.an), dist = q.r + 5, box = null;
        for (var it = 0; it < 28; it++) {
          var ax = q.x + ux * dist, ay = q.y + uy * dist;
          var bx = Math.abs(ux) < 0.35 ? ax - tw / 2 : (ux > 0 ? ax : ax - tw);
          var by = Math.abs(uy) < 0.35 ? ay - bh / 2 : (uy > 0 ? ay : ay - bh);
          box = { x: K.clamp(bx, gp.x + 2, gp.x + gp.w - tw - 2), y: K.clamp(by, gp.y + 2, gp.y + gp.h - bh - 2), w: tw, h: bh };
          if (!hit(box, placed, -1) && !hit(box, obs, i) && !hit(box, [hubBox], -1)) break;
          dist += 4;
        }
        placed.push(box);
        var on = i === act, px = K.clamp(q.x, box.x, box.x + box.w), py = K.clamp(q.y, box.y, box.y + box.h);
        var dl = Math.hypot(px - q.x, py - q.y) || 1;
        c.setLineDash([1, 2]); c.strokeStyle = on ? V.acc2 : V.lead; c.lineWidth = 1;
        K.ln(c, q.x + (px - q.x) / dl * q.r, q.y + (py - q.y) / dl * q.r, px, py); c.setLineDash([]);
        if (on) K.activeHalo(c, box.x, box.y, box.w, box.h, 10);
        c.fillStyle = V.pane; K.roundRect(c, box.x, box.y, box.w, box.h, 2); c.fill();
        c.strokeStyle = ct.alert ? SEM_RED : (on ? V.acc2 : V.line2); c.lineWidth = 1; K.roundRect(c, box.x + 0.5, box.y + 0.5, box.w - 1, box.h - 1, 2); c.stroke();
        tx(c, lbl, box.x + 5, box.y + bh / 2 + 0.5, f, ct.alert ? SEM_RED : (on ? V.ink : V.txt), "left", "600");
        K.kvPort(c, px, py, on);
      });
    }, { fps: o.fps || 24 });
  }

  /* #31 YC Second Brain Graph (01 GRAPH) — 760 NODES · 2,400 LINKS 多色星團知識圖譜＋動態浮窗（支援動態 state 注入） */
  function ycGraphLegacy(cv, d, opt) {
    var o = opt || {};
    var defCats = [
      { id: "Claude Code", col: "#f97316", count: 142, cx: 0.28, cy: 0.45 },
      { id: "codex", col: "#38bdf8", count: 118, cx: 0.68, cy: 0.28 },
      { id: "telegram voice", col: "#14b8a6", count: 108, cx: 0.56, cy: 0.55 },
      { id: "people", col: "#facc15", count: 102, cx: 0.65, cy: 0.46 },
      { id: "companies", col: "#a78bfa", count: 96, cx: 0.45, cy: 0.78 },
      { id: "meetings", col: "#f43f5e", count: 112, cx: 0.60, cy: 0.22 },
      { id: "sources", col: "#10b981", count: 82, cx: 0.78, cy: 0.56 }
    ];
    var defCallouts = [
      { title: "SaaS rev growth at 51m", sub: "source · call notes · 11/10", cat: 2, nx: 0.49, ny: 0.40 },
      { title: "churn FAST to 2.1%", sub: "source · dashboard · 11/04", cat: 0, nx: 0.34, ny: 0.42 },
      { title: "Joe prefers async", sub: "source · team notes · 11/09", cat: 3, nx: 0.64, ny: 0.44 },
      { title: "pricing: $69 / seat", sub: "source · pricing.pdf p.3", cat: 6, nx: 0.74, ny: 0.52 },
      { title: "Acme raised Series A", sub: "source · email · 11/12", cat: 4, nx: 0.46, ny: 0.72 }
    ];
    var baseCats = resolveD(d).cats || defCats;
    var nodes = [], edges = [];
    baseCats.forEach(function (ct, ci) {
      for (var i = 0; i < 26; i++) {
        var ang = (i / 26) * 6.2832 + ci * 1.1;
        var rad = 0.03 + ((i * 19 + ci * 7) % 100) / 100 * 0.16;
        nodes.push({
          ci: ci,
          col: ct.col,
          x: ct.cx + Math.cos(ang) * rad * 1.25,
          y: ct.cy + Math.sin(ang) * rad * 0.85,
          r: (i % 7 === 0) ? 3.5 : (1.5 + (i % 3) * 0.6),
          ph: (i * 0.37) + ci
        });
      }
    });
    for (var i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        var dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        var dist2 = dx * dx + dy * dy;
        if ((nodes[i].ci === nodes[j].ci && dist2 < 0.012) || (dist2 < 0.0055 && (i + j) % 3 === 0)) {
          edges.push([i, j]);
        }
      }
    }
    return driver(150, function (t) {
      var dd = resolveD(d);
      var cats = dd.cats || defCats;
      var callouts = dd.callouts || defCallouts;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ph = t / 150;
      text(c, dd.title || "01 GRAPH · the YC CEO's second brain", 10, 12, compact ? 9 : 11, dd.titleCol || "#f97316", "left");
      text(c, dd.subtitle || "760 NODES · 2,400 LINKS", w - 10, 12, compact ? 8 : 10, dd.subCol || "#f97316", "right");

      var gx = compact ? 0 : 108, gw = w - gx;
      var cxG = gx + gw * 0.52, cyG = h * 0.54;

      edges.forEach(function (e, ei) {
        var a = nodes[e[0]], b = nodes[e[1]];
        var ctA = cats[a.ci] || a;
        var ax = gx + a.x * gw, ay = a.y * h, bx = gx + b.x * gw, by = b.y * h;
        c.strokeStyle = ctA.col;
        c.globalAlpha = ctA.alert ? 0.28 : 0.14;
        c.lineWidth = 0.7;
        c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
        if (ei % 14 === Math.floor(t) % 14) {
          var u = (ph * 6 + ei * 0.13) % 1;
          c.globalAlpha = 0.85;
          c.fillStyle = ctA.alert ? "#f43f5e" : "#f8fafc";
          c.beginPath(); c.arc(lerp(ax, bx, u), lerp(ay, by, u), 1.4, 0, 6.2832); c.fill();
        }
      });

      nodes.forEach(function (n, ni) {
        var ctN = cats[n.ci] || n;
        var nx = gx + n.x * gw + Math.sin(ph * 6.2832 + n.ph) * 1.8;
        var ny = n.y * h + Math.cos(ph * 6.2832 + n.ph) * 1.8;
        if (ni % 15 === 0) {
          c.strokeStyle = ctN.alert ? "rgba(244,63,94,0.38)" : "rgba(249,115,22,0.18)";
          c.lineWidth = 0.6;
          c.beginPath(); c.moveTo(cxG, cyG); c.lineTo(nx, ny); c.stroke();
        }
        c.globalAlpha = 0.88;
        c.fillStyle = ctN.col;
        c.beginPath(); c.arc(nx, ny, n.r * (compact ? 0.75 : 1), 0, 6.2832); c.fill();
      });
      c.globalAlpha = 1;

      cats.forEach(function (ct) {
        var lx = gx + ct.cx * gw, ly = ct.cy * h - (compact ? 10 : 16);
        var tw = Math.max(48, ct.id.length * (compact ? 5.2 : 6.4) + 14), th = compact ? 13 : 16;
        c.fillStyle = ct.alert ? "rgba(244,63,94,0.22)" : "rgba(7,13,26,0.88)";
        c.strokeStyle = ct.alert ? "#f43f5e" : ct.col; c.lineWidth = ct.alert ? 1.6 : 1;
        c.beginPath(); c.rect(lx - tw / 2, ly - th / 2, tw, th); c.fill(); c.stroke();
        text(c, ct.id, lx, ly, compact ? 7.5 : 9.5, ct.alert ? "#fecdd3" : ct.col, "center");
      });

      c.fillStyle = dd.hubCol || "#f97316";
      c.beginPath(); c.arc(cxG, cyG, compact ? 8 : 12, 0, 6.2832); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 1.5; c.stroke();
      text(c, dd.hubLabel || "G", cxG, cyG, compact ? 7.5 : 10, "#050912", "center");

      if (!compact) {
        c.fillStyle = "rgba(7,13,26,0.9)";
        c.strokeStyle = "#1e293b";
        c.lineWidth = 1;
        c.fillRect(8, 24, 106, 148);
        c.strokeRect(8, 24, 106, 148);
        cats.forEach(function (ct, i) {
          var ry = 36 + i * 18;
          c.fillStyle = ct.alert ? "#f43f5e" : ct.col;
          c.beginPath(); c.arc(16, ry, 3, 0, 6.2832); c.fill();
          text(c, ct.id, 24, ry, 8.5, ct.alert ? "#fecdd3" : FG, "left");
          text(c, String(ct.count), 108, ry, 8.5, ct.alert ? "#f43f5e" : ct.col, "right");
        });
      }

      if (callouts.length) {
        var ciIdx = (typeof dd.activeCallout === "number") ? (dd.activeCallout % callouts.length) : (Math.floor(t / 30) % callouts.length);
        var co = callouts[ciIdx];
        var boxW = compact ? 148 : 225, boxH = compact ? 30 : 40;
        var bx = gx + co.nx * gw - boxW * 0.5, by = co.ny * h - boxH - 12;
        bx = Math.max(gx + 6, Math.min(w - boxW - 6, bx));
        by = Math.max(22, Math.min(h - boxH - 8, by));
        var coCol = co.sev === "crit" ? "#f43f5e" : (co.sev === "warn" ? "#f59e0b" : "#14b8a6");
        c.strokeStyle = coCol; c.lineWidth = co.sev === "crit" ? 1.6 : 1.2;
        c.beginPath(); c.moveTo(cxG, cyG); c.lineTo(bx + boxW * 0.5, by + boxH); c.stroke();
        c.fillStyle = "rgba(5,9,18,0.94)";
        c.fillRect(bx, by, boxW, boxH);
        c.strokeRect(bx, by, boxW, boxH);
        text(c, co.title, bx + 8, by + (compact ? 10 : 13), compact ? 8.5 : 10, "#f8fafc", "left");
        text(c, co.sub, bx + 8, by + (compact ? 21 : 28), compact ? 7.5 : 8.5, coCol, "left");
      }
    }, { fps: o.fps || 24 });
  }

  /* #32 YC LLM-WIKI (02 LLM-WIKI) — 核心 G 節點放射貝茲曲線樹＋軌道光點粒子＋膠囊節點 */
  function ycWikiTree(cv, d, opt) {
    var defRepos = [
      { name: "gh-org", col: "#f97316" },
      { name: "ai-memory", col: "#38bdf8" },
      { name: "agent-second-brain", col: "#14b8a6" },
      { name: "CEO-second-brain", col: "#a78bfa" },
      { name: "oper-second-brain", col: "#f43f5e" },
      { name: "claude-second-brain", col: "#10b981" },
      { name: "vaults", col: "#eab308" }
    ];
    var defRules = [
      "01 schema · ~/.second-brain",
      "02 raw sources stay as-is",
      "03 the LLM writes the wiki",
      "04 every page links back",
      "05 ops: ingest · query · lint",
      "06 markdown native git",
      "07 2,400+ cross-linked pages"
    ];
    return driver(120, function (t) {
      var dd = resolveD(d);
      var repos = dd.repos || defRepos;
      var rules = dd.rules || defRules;
      var s = fit(cv), c = s.c, w = s.w, h = s.h;
      var compact = w < 420;
      var ph = t / 120;
      var actIdx = (typeof dd.activeIdx === "number") ? (dd.activeIdx % repos.length) : (Math.floor(t / 17) % repos.length);
      text(c, dd.title || "02 LLM-WIKI · the code/file behind all of it", 10, 12, compact ? 9 : 11, dd.titleCol || "#eab308", "left");
      text(c, dd.rightTag || "originally · post", w - 10, 12, compact ? 8 : 9.5, dd.titleCol || "#eab308", "right");

      var treeLeft = compact ? 16 : w * 0.36;
      if (!compact) {
        var lw = w * 0.32, lh = h - 34;
        c.fillStyle = "rgba(7,13,26,0.9)";
        c.strokeStyle = "#1e293b"; c.lineWidth = 1;
        c.fillRect(10, 24, lw, lh); c.strokeRect(10, 24, lw, lh);
        text(c, dd.leftTitle || "architecture", 18, 36, 9.5, "#94a3b8", "left");
        rules.forEach(function (rl, ri) {
          var ry = 54 + ri * ((lh - 38) / Math.max(1, rules.length));
          if (ri === actIdx) {
            c.fillStyle = "rgba(234,179,8,0.16)";
            c.fillRect(14, ry - 8, lw - 8, 16);
          }
          text(c, rl, 18, ry, 8.5, ri === actIdx ? "#facc15" : "#cbd5e1", "left");
        });
      }

      var gx = treeLeft + (compact ? 18 : 28), gy = h * 0.54;
      var rx = w - (compact ? 110 : 162);
      var topY = 32, botY = h - 18;

      repos.forEach(function (rp, i) {
        var ry = lerp(topY, botY, repos.length > 1 ? i / (repos.length - 1) : 0.5);
        var cx1 = lerp(gx, rx, 0.45), cy1 = gy;
        var cx2 = lerp(gx, rx, 0.55), cy2 = ry;
        c.strokeStyle = rp.blocked ? "#f43f5e" : rp.col;
        c.globalAlpha = (i === actIdx || rp.blocked) ? 0.95 : 0.42;
        c.lineWidth = (i === actIdx || rp.blocked) ? 1.8 : 1.1;
        if (rp.blocked && c.setLineDash) c.setLineDash([4, 4]);
        c.beginPath(); c.moveTo(gx, gy); c.bezierCurveTo(cx1, cy1, cx2, cy2, rx, ry); c.stroke();
        if (c.setLineDash) c.setLineDash([]);

        var u = rp.blocked ? 0.52 : ((ph * (rp.speed || 3) + i * 0.14) % 1), iu = 1 - u;
        var px = iu*iu*iu*gx + 3*iu*iu*u*cx1 + 3*iu*u*u*cx2 + u*u*u*rx;
        var py = iu*iu*iu*gy + 3*iu*iu*u*cy1 + 3*iu*u*u*cy2 + u*u*u*ry;
        c.globalAlpha = 0.95;
        c.fillStyle = rp.blocked ? "#f43f5e" : "#fff";
        c.beginPath(); c.arc(px, py, compact ? 1.8 : (rp.blocked ? 3.2 : 2.4), 0, 6.2832); c.fill();

        var pw = compact ? 98 : 148, phBox = compact ? 15 : 20;
        c.fillStyle = rp.blocked ? "rgba(244,63,94,0.2)" : ((i === actIdx) ? "rgba(234,179,8,0.15)" : "rgba(7,13,26,0.9)");
        c.strokeStyle = rp.blocked ? "#f43f5e" : rp.col;
        c.lineWidth = (i === actIdx || rp.blocked) ? 1.6 : 1;
        c.beginPath();
        if (c.roundRect) c.roundRect(rx, ry - phBox / 2, pw, phBox, 9);
        else c.rect(rx, ry - phBox / 2, pw, phBox);
        c.fill(); c.stroke();
        text(c, rp.name, rx + pw / 2, ry, compact ? 8 : 9, rp.blocked ? "#fecdd3" : "#e2e8f0", "center");
      });
      c.globalAlpha = 1;

      c.fillStyle = dd.hubCol || "#eab308";
      c.beginPath(); c.arc(gx, gy, compact ? 7 : 11, 0, 6.2832); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 1.5; c.stroke();
      text(c, dd.hubLabel || "G", gx, gy, compact ? 7 : 9, "#050912", "center");
    }, { fps: 24 });
  }

  /* #33 §6.7 版（A23Tex 主題化：YC 橘單色 6 階）：Agent 子窗＋虛點鍵值列＋同步匯流排熱封包；4 槽記憶庫＝插畫預覽（md 片段顯影掃描）＋鍵值列。A23Tex 缺席時退回 legacy */

  Object.assign(A, {
    trajectory: trajectory, globeArcs: globeArcs, dotDensity: dotDensity, wordCloud: wordCloud,
    timeline: timeline, gantt: gantt, corrMatrix: corrMatrix, surface: surface, codexGlobe: codexGlobe,
    ycGraph: ycGraph, ycWikiTree: ycWikiTree
  });
})(window);
