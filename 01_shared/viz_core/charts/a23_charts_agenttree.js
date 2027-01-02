/* A23 Charts — #91 agentTreeTerm：S1×S2 代理樹終端（Antigravity /swarm 版面借鏡，模擬資料）
 * S1＝JEV/LAYA 型別化決策（file/tool/retry 機率，≥門檻自理，否則升 S2）；S2＝LLM 三泳道；Carbon 三關口驗證。
 * data 可注入 {phases,gates,s1,lanes,log,usage,thr}；seek(t) 決定性重繪（零 Math.random、零 Date.now）。
 */
(function (g) {
  "use strict";
  var A23 = g.A23Charts || {};
  var BG = "#04070a", GRN = "#4ade80", GDIM = "#166534", AMB = "#fbbf24", RED = "#f43f5e", CY = "#22d3ee",
      TXT = "#cbd5e1", DIM = "#64748b", LINE = "#1f2a37";
  var MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Microsoft JhengHei', monospace";
  var N = 60;
  var DEMO = {
    thr: 0.8,
    phases: ["plan", "fork", "delegate", "work", "merge", "review", "ship"],
    gates: [
      { k: "before a plan", d: "架構是否成立", at: 1, v: "PASS" },
      { k: "after each task", d: "重跑測試；不實宣稱退回原 worker", at: 4, v: "RETRY", at2: 5, v2: "PASS" },
      { k: "before merge", d: "diff 對得上任務", at: 6, v: "PASS" }
    ],
    s1: [
      { q: "which file", p: 0.94, m: "LAYA", r: "S1 → code" },
      { q: "which tool", p: 0.88, m: "LAYA", r: "S1 → split" },
      { q: "retry/stop", p: 0.56, m: "JEV", r: "→ S2 LLM" }
    ],
    lanes: [
      { k: "worker", d: "edits + checks", m: "LLM build" },
      { k: "explorer", d: "reads the code", m: "LLM read" },
      { k: "researcher", d: "pulls the docs", m: "LLM read" }
    ],
    tl: [
      { k: "carbon", c: AMB, s: [[0, 1], [3.6, 4.4], [4.8, 5.4], [5.6, 6.4]] },
      { k: "planner", c: CY, s: [[0, 2.2], [4.4, 5]] },
      { k: "s1 jev/laya", c: GRN, s: [[1, 1.2], [1.6, 1.7], [2.2, 2.3], [3.1, 3.2], [3.9, 4]] },
      { k: "worker", c: TXT, s: [[2.2, 4], [4.4, 4.8]] },
      { k: "explorer", c: TXT, s: [[2.2, 3.4]] },
      { k: "researcher", c: TXT, s: [[2.4, 3.6]] }
    ],
    log: [
      [0.2, "planner", "plan: 3 lanes, brief each"], [0.9, "carbon", "verifying · before a plan → PASS"],
      [1.1, "s1", "which file → explorer.md  p=0.94 LAYA"], [1.7, "s1", "which tool → split  p=0.88 LAYA"],
      [2.3, "planner", "delegate → worker/explorer/researcher"], [3.2, "s1", "retry/stop p=0.56 < thr → S2"],
      [4.1, "carbon", "after task · claim unproven → RETRY worker"], [4.7, "worker", "fix pushed, tests rerun"],
      [5.2, "carbon", "after task → PASS"], [6.2, "carbon", "before merge · diff matches → PASS"],
      [6.8, "planner", "ship · verified summary + diffs"]
    ],
    usage: [["s1 jev/laya", "1,604 calls", "≈35 ms"], ["s2 llm", "6 calls", "≈4.2 s"], ["carbon", "4 checks", "643k tok"]]
  };

  function fit(cv) {
    var d = g.devicePixelRatio || 1, r = cv.getBoundingClientRect();
    var w = +cv.dataset.w || Math.max(1, Math.round(r.width)), h = +cv.dataset.h || Math.max(1, Math.round(r.height));
    if (cv.__w !== w || cv.__h !== h || cv.__d !== d) { cv.width = w * d; cv.height = h * d; cv.__w = w; cv.__h = h; cv.__d = d; }
    var c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = BG; c.fillRect(0, 0, w, h); return { c: c, w: w, h: h };
  }
  function box(c, x, y, w, h, col, dash) {
    c.save(); c.strokeStyle = col; c.lineWidth = 1; if (dash) c.setLineDash([4, 3]);
    c.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.round(w), Math.round(h)); c.restore();
  }
  function tx(c, s, x, y, col, px, al) { c.fillStyle = col; c.font = (px || 10) + "px " + MONO; c.textAlign = al || "left"; c.fillText(s, x, y); }
  function vcol(v) { return v === "PASS" ? GRN : v === "RETRY" ? AMB : v === "ESCALATE" ? RED : DIM; }

  function agentTreeTerm(cv, data, opt) {
    var D = {}, k; for (k in DEMO) D[k] = DEMO[k];
    for (k in (data || {})) if (data[k] != null) D[k] = data[k];
    var o = opt || {}, fps = o.fps || 1.5;
    function draw(t) {
      var f = fit(cv), c = f.c, W = f.w, H = f.h, P = D.phases.length;
      var ph = t / (N - 1) * P;               /* 0..P 連續階段位置 */
      var cur = Math.min(P - 1, Math.floor(ph));
      var T = g.A23Tex && g.A23Tex.kit ? g.A23Tex.kit(g.A23Tex.theme("#4ade80")) : null;
      var s = Math.max(0.6, Math.min(W / 640, H / 560)), fs = T ? Math.max(8, Math.round(T.infoFont(W) * 1.05)) : Math.round(10 * s);
      var pad = 8 * s, y = pad + fs;
      tx(c, "S1×S2 AGENT TREE · JEV/LAYA ROUTES · LLM REASONS · CARBON VERIFIES", W / 2, y, GRN, fs + 1, "center");
      /* 階段條 */
      y += fs * 1.6; var pw = (W - 2 * pad) / P;
      D.phases.forEach(function (p, i) {
        var on = i === cur, done = i < cur;
        tx(c, (on ? "▸ " : "") + p, pad + pw * i + pw / 2, y, on ? AMB : done ? GRN : DIM, fs, "center");
      });
      y += fs * 0.6; c.fillStyle = GDIM; c.fillRect(pad, y, W - 2 * pad, 2 * s);
      c.fillStyle = GRN; c.fillRect(pad, y, (W - 2 * pad) * Math.min(1, ph / P), 2 * s);
      /* 左欄：Carbon 三關口 */
      var top = y + fs, lw = W * 0.27, ch = H * 0.47;
      box(c, pad, top, lw, ch, AMB);
      tx(c, "<> CARBON · 3 GATES", pad + 6 * s, top + fs * 1.4, AMB, fs);
      D.gates.forEach(function (gt, i) {
        var gy = top + fs * 3 + i * ch * 0.29, v = "—";
        if (ph >= gt.at) v = gt.v; if (gt.at2 != null && ph >= gt.at2) v = gt.v2;
        tx(c, "<> " + gt.k, pad + 6 * s, gy, TXT, fs);
        tx(c, gt.d, pad + 14 * s, gy + fs * 1.3, DIM, fs - 1);
        tx(c, "[" + v + "]", pad + lw - 6 * s, gy, vcol(v), fs, "right");
        var live = Math.floor(ph) === gt.at || (gt.at2 != null && Math.floor(ph) === gt.at2);
        if (T && live) T.activeHalo(c, pad + 4 * s, gy - fs, lw - 8 * s, fs * 2.4, 8);
      });
      /* 中欄：S1 分流層 */
      var cx = pad * 2 + lw, cw = W - cx - pad, sh = fs * 6.4;
      box(c, cx, top, cw, sh, GRN);
      tx(c, "S1 · JEV/LAYA fork layer    thr=" + D.thr.toFixed(2) + "  typed answers, no text", cx + 6 * s, top + fs * 1.4, GRN, fs);
      D.s1.forEach(function (r, i) {
        var ry = top + fs * (2.9 + i * 1.3), lit = ph >= 1 + i * 0.8, bx = cx + cw * 0.22, bw = cw * 0.38;
        tx(c, r.q, cx + 6 * s, ry, lit ? TXT : DIM, fs);
        c.fillStyle = LINE; c.fillRect(bx, ry - fs * 0.75, bw, fs * 0.8);
        if (lit) { c.fillStyle = r.p >= D.thr ? GRN : AMB; c.fillRect(bx, ry - fs * 0.75, bw * r.p, fs * 0.8); }
        tx(c, lit ? r.p.toFixed(2) + " " + r.m : "…", bx + bw + 6 * s, ry, lit ? (r.p >= D.thr ? GRN : AMB) : DIM, fs);
        tx(c, lit ? r.r : "", cx + cw - 6 * s, ry, r.p >= D.thr ? GRN : AMB, fs, "right");
      });
      /* S2 三泳道 */
      var ly = top + sh + fs * 1.6, lh = ch - sh - fs * 1.6, n = D.lanes.length, gap = 6 * s, lwid = (cw - gap * (n - 1)) / n;
      tx(c, "/s2 · " + n + " lanes · LLM", cx + cw / 2, ly - fs * 0.4, CY, fs, "center");
      D.lanes.forEach(function (ln, i) {
        var lx = cx + i * (lwid + gap), act = cur >= 2 && cur <= 4, retry = ln.k === "worker" && ph >= 4 && ph < 5;
        box(c, lx, ly, lwid, lh, retry ? AMB : act ? CY : DIM, true);
        tx(c, "+ " + ln.k, lx + lwid / 2, ly + fs * 1.4, act ? TXT : DIM, fs, "center");
        tx(c, ln.m, lx + lwid / 2, ly + fs * 2.7, DIM, fs - 1, "center");
        tx(c, ln.d, lx + lwid / 2, ly + fs * 3.9, DIM, fs - 1, "center");
        var st = cur < 2 ? "[…]" : retry ? "[retry]" : cur > 4 ? "[ok]" : "[run]";
        tx(c, st, lx + lwid / 2, ly + lh - fs * 0.6, retry ? AMB : cur > 4 ? GRN : CY, fs, "center");
      });
      /* S1→S2 升級封包（delegate→work） */
      if (T && ph >= 2 && ph < 4) {
        var esc = D.s1[D.s1.length - 1], ey = top + fs * (2.9 + (D.s1.length - 1) * 1.3);
        T.hotPacket(c, [[cx + cw - 6 * s, ey + fs * 0.4], [cx + cw - 6 * s, ly - fs * 1.4], [cx + lwid / 2, ly - fs * 1.4], [cx + lwid / 2, ly]], (ph - 2) / 2, esc.p >= D.thr ? GRN : AMB, 2.6 * s);
      }
      /* session timeline */
      var ty = top + ch + fs * 1.8, tl = D.tl, rh = fs * 1.15, tx0 = pad + W * 0.16, tw = W - tx0 - pad;
      tx(c, "session timeline", pad, ty, DIM, fs); ty += fs * 0.6;
      tl.forEach(function (r, i) {
        var yy = ty + i * rh; tx(c, r.k, pad, yy + rh * 0.75, r.c, fs - 1);
        r.s.forEach(function (sg) {
          var a = sg[0] / P, b = Math.min(sg[1], ph) / P; if (b <= a) return;
          c.fillStyle = r.c; c.globalAlpha = 0.75; c.fillRect(tx0 + tw * a, yy + rh * 0.25, Math.max(1, tw * (b - a)), rh * 0.5); c.globalAlpha = 1;
        });
      });
      var cxl = tx0 + tw * Math.min(1, ph / P); c.fillStyle = AMB; c.fillRect(cxl, ty, 1, tl.length * rh);
      /* tail -f session.log ＋ who uses what */
      var by = ty + tl.length * rh + fs * 1.4, lgw = W * 0.6;
      box(c, pad, by, lgw, H - by - pad, LINE); box(c, pad * 2 + lgw, by, W - lgw - pad * 3, H - by - pad, LINE);
      tx(c, "tail -f session.log", pad + 6 * s, by + fs * 1.3, DIM, fs);
      var shown = D.log.filter(function (l) { return l[0] <= ph; }), maxL = Math.max(1, Math.floor((H - by - pad - fs * 2) / (fs * 1.25)));
      shown.slice(-maxL).forEach(function (l, i) {
        var col = l[1] === "carbon" ? AMB : l[1] === "s1" ? GRN : l[1] === "planner" ? CY : TXT;
        tx(c, ("" + l[1] + "        ").slice(0, 8) + l[2], pad + 6 * s, by + fs * (2.6 + i * 1.25), col, fs - 1);
      });
      var ux = pad * 2 + lgw + 6 * s; tx(c, "who uses what", ux, by + fs * 1.3, DIM, fs);
      D.usage.forEach(function (u, i) {
        var uy = by + fs * (2.6 + i * 2.3);
        tx(c, u[0], ux, uy, i === 0 ? GRN : i === 1 ? CY : AMB, fs - 1);
        tx(c, u[1] + " · " + u[2], ux, uy + fs * 1.1, DIM, fs - 1);
      });
      return "Frame " + (Math.round(t) + 1) + "/" + N + " · " + D.phases[cur];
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
  A23.agentTreeTerm = agentTreeTerm;
  g.A23Charts = A23;
})(window);
