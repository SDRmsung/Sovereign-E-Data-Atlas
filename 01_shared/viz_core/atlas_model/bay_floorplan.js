/**
 * bay_floorplan.js — SLP 廠房平面圖同構轉接引擎（企業本體論 × SimReady BBox × AtlasGeo）
 * 以 modular_warehouse_h10m_center_a01 (Q181623, 10m×10m 柱網) 雙跨 20m×12m Bay 為單一空間帳本，
 * 不修改 a23_charts.js，於 Canvas Choropleth 上疊加精準對齊之 SVG CAD 圖層（柱網、物流動線、設備 BBox、FOV 視錐、LOTO 斜線管制圈）。
 */
(function (global) {
  "use strict";

  var BAY_W = 20.0, BAY_D = 12.0, SCALE_REF = 12.0;
  var NS = "http://www.w3.org/2000/svg";
  var GLYPH_SHORT = { ok: "●", warn: "▲", alert: "■", none: "○" };
  var ST_STROKE = { ok: "#34d399", warn: "#fbbf24", alert: "#fb7185", none: "#94a3b8" };

  // 公尺矩形 [x0, z0, x1, z1] → AtlasGeo 等比例 rings (1m X = 1m Z 等距正交投影)
  function rectToRings(r) {
    var u0 = r[0] / SCALE_REF, u1 = r[2] / SCALE_REF;
    var v0 = (BAY_D - r[3]) / SCALE_REF, v1 = (BAY_D - r[1]) / SCALE_REF;
    return [[[u0, v0], [u1, v0], [u1, v1], [u0, v1], [u0, v0]]];
  }

  // 與 a23_charts.js choropleth 完全同構之像素投影器 (邏輯畫布 360×270)
  function createProjector(zones, w, h) {
    var W = w || 360, H = h || 270, pad = 26;
    var b = [1e9, -1e9, 1e9, -1e9];
    zones.forEach(function (z) {
      (z.rings || []).forEach(function (r) {
        r.forEach(function (p) {
          b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]);
          b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]);
        });
      });
    });
    var k0 = Math.cos(((b[2] + b[3]) / 2) * Math.PI / 180);
    var dx = (b[1] - b[0]) * k0, dy = b[3] - b[2];
    var sc = Math.min((W - 2 * pad - 60) / dx, (H - 2 * pad) / dy);
    var ox = (W - 60 - dx * sc) / 2, oy = (H - dy * sc) / 2;
    return function (xm, zm) {
      var u = xm / SCALE_REF, v = (BAY_D - zm) / SCALE_REF;
      return [ox + (u - b[0]) * k0 * sc, H - oy - (v - b[2]) * sc];
    };
  }

  function mk(parent, tag, attrs, text) {
    var el = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    if (text != null) el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  /**
   * 繪製 SLP 廠房平面圖（Canvas Choropleth + SVG CAD Overlay）
   * cfg: { canvas, svg, model, zones, risks, frameLabel, isa95, equipments, flows, loto, fov, onZoneClick, activeZoneKey }
   */
  function render(cfg) {
    var G = global.AtlasGeo, C = global.A23Charts, M = global.AtlasModel;
    if (!G || !C || !M || !cfg.canvas || !cfg.svg) return null;

    cfg.canvas.dataset.w = "360";
    cfg.canvas.dataset.h = "270";

    var zones = cfg.zones.map(function (z) {
      return {
        key: z.key, name: z.name, short: z.short || z.name, cat: z.cat,
        qcode: z.qcode || "", rect_m: z.rect_m, cam: z.cam || "",
        rings: z.rings || rectToRings(z.rect_m)
      };
    });

    var zModel = {
      metrics: cfg.model.metrics,
      entities: zones.map(function (z, i) {
        return {
          id: z.key, kind: "region", name: z.name, short: z.short, qcode: z.qcode, cat: z.cat, cam: z.cam,
          geoRef: { layer: "slp_bay", key: z.key },
          values: { risk_idx: cfg.risks[i] }
        };
      })
    };

    var choro = G.toChoropleth(zModel, zones, { layer: "slp_bay", metricKey: "risk_idx", frameLabel: cfg.frameLabel || "SLP 廠房風險與負荷" });
    C.choropleth(cfg.canvas, choro, { fitData: true, min: 0, max: 100, title: "", stroke: "#0b1220", lineWidth: 2, labels: false, dec: 0 });

    var svg = cfg.svg;
    svg.textContent = "";
    var P = createProjector(zones, 360, 270);

    // Defs: LOTO 45° 斜線封鎖紋 + 物流方向箭頭
    var defs = mk(svg, "defs", {});
    var pat = mk(defs, "pattern", { id: "lotoHatch_" + cfg.canvas.id, width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    mk(pat, "line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "#fb7185", "stroke-width": 2.2, "stroke-opacity": "0.68" });

    var mrk = mk(defs, "marker", { id: "flowArr_" + cfg.canvas.id, viewBox: "0 0 10 10", refX: 7, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto-start-reverse" });
    mk(mrk, "path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: "#38bdf8" });

    // 頂部企業骨架標頭：ISA-95 路徑 + 5m 比例尺 + 指北針（左右分離零重疊）
    var nw = P(0, 0), se = P(BAY_W, BAY_D);
    mk(svg, "text", { x: nw[0], y: 33, fill: "#cbd5e1", "font-size": 9.2, "font-weight": 700 },
      (cfg.isa95 || "AREA-WH02 / BAY-CONV-A") + " · 20m×12m (Q181623)");
    var s5 = P(5, 0)[0] - P(0, 0)[0];
    mk(svg, "line", { x1: se[0] - s5, y1: 46, x2: se[0], y2: 46, stroke: "#94a3b8", "stroke-width": 1.5 });
    mk(svg, "line", { x1: se[0] - s5, y1: 43, x2: se[0] - s5, y2: 49, stroke: "#94a3b8", "stroke-width": 1.5 });
    mk(svg, "line", { x1: se[0], y1: 43, x2: se[0], y2: 49, stroke: "#94a3b8", "stroke-width": 1.5 });
    mk(svg, "text", { x: se[0] - s5 / 2, y: 42, fill: "#94a3b8", "font-size": 8.0, "text-anchor": "middle" }, "5m (半柱跨)");
    mk(svg, "text", { x: nw[0], y: 46, fill: "#94a3b8", "font-size": 8.2 }, "N↑ 北牆廠務帶｜西進料 → 東出貨");

    // L0: 廠房外牆框、收發貨月台門開口、10m×6m 柱網十字基準 ┼
    mk(svg, "rect", { x: nw[0], y: nw[1], width: se[0] - nw[0], height: se[1] - nw[1], fill: "none", stroke: "#94a3b8", "stroke-width": 1.8 });
    var dIn0 = P(0, 3.8), dIn1 = P(0, 8.0), dOut0 = P(BAY_W, 3.8), dOut1 = P(BAY_W, 8.0);
    mk(svg, "line", { x1: dIn0[0], y1: dIn0[1], x2: dIn1[0], y2: dIn1[1], stroke: "#38bdf8", "stroke-width": 3.5 });
    mk(svg, "line", { x1: dOut0[0], y1: dOut0[1], x2: dOut1[0], y2: dOut1[1], stroke: "#34d399", "stroke-width": 3.5 });

    // AGV 主通道黃黑安全分界線 (z = 8.4m)
    var agvL = P(0.3, 8.4), agvR = P(BAY_W - 0.3, 8.4);
    mk(svg, "line", { x1: agvL[0], y1: agvL[1], x2: agvR[0], y2: agvR[1], stroke: "#fbbf24", "stroke-width": 1.3, "stroke-dasharray": "5 3", "stroke-opacity": "0.85" });

    [0, 10, 20].forEach(function (gx) {
      [0, 6, 12].forEach(function (gz) {
        var cp = P(gx, gz);
        mk(svg, "line", { x1: cp[0] - 3.5, y1: cp[1], x2: cp[0] + 3.5, y2: cp[1], stroke: "#e2e8f0", "stroke-width": 1.2, "stroke-opacity": "0.75" });
        mk(svg, "line", { x1: cp[0], y1: cp[1] - 3.5, x2: cp[0], y2: cp[1] + 3.5, stroke: "#e2e8f0", "stroke-width": 1.2, "stroke-opacity": "0.75" });
      });
    });

    // L2a: 實抽 SimReady 設備真實 BBox 俯視輪廓（含頂掛風道虛線投影 Overhead Projection）
    (cfg.equipments || []).forEach(function (eq) {
      var p0 = P(eq.rect_m[0], eq.rect_m[1]), p1 = P(eq.rect_m[2], eq.rect_m[3]);
      var attrs = {
        x: p0[0], y: p0[1], width: Math.max(3, p1[0] - p0[0]), height: Math.max(3, p1[1] - p0[1]),
        fill: eq.fill || "rgba(15, 23, 42, 0.36)",
        stroke: eq.stroke || "#e2e8f0",
        "stroke-width": eq.overhead ? 1.3 : 1.5,
        rx: 1.5
      };
      if (eq.overhead) attrs["stroke-dasharray"] = "4 2";
      mk(svg, "rect", attrs);
    });

    // L2b: SLP 物流向量動線箭頭
    (cfg.flows || []).forEach(function (fl) {
      var a = P(fl[0], fl[1]), b2 = P(fl[2], fl[3]);
      mk(svg, "line", {
        x1: a[0], y1: a[1], x2: b2[0], y2: b2[1],
        stroke: "#38bdf8", "stroke-width": 1.6, "stroke-opacity": "0.88",
        "marker-end": "url(#flowArr_" + cfg.canvas.id + ")"
      });
    });

    // L2c: Cosmos / VSS 攝影機視錐 (Camera FOV Frustum)
    if (cfg.fov && cfg.fov.cam && cfg.fov.p1 && cfg.fov.p2) {
      var c0 = P(cfg.fov.cam[0], cfg.fov.cam[1]), f1 = P(cfg.fov.p1[0], cfg.fov.p1[1]), f2 = P(cfg.fov.p2[0], cfg.fov.p2[1]);
      mk(svg, "polygon", {
        points: [c0.join(","), f1.join(","), f2.join(",")].join(" "),
        fill: "#38bdf8", "fill-opacity": "0.18", stroke: "#38bdf8", "stroke-width": 1.3, "stroke-dasharray": "3 2"
      });
      mk(svg, "circle", { cx: c0[0], cy: c0[1], r: 3.8, fill: "#38bdf8", stroke: "#0b1220", "stroke-width": 1.2 });
      mk(svg, "text", { x: c0[0] + 5, y: c0[1] - 3, fill: "#7dd3fc", "font-size": 8.5, "font-weight": 700 }, cfg.fov.label || "CAM");
    }

    // L2d: 工安 LOTO / EHS 條件觸發動態包絡線（平時 18% 細虛線；異常/掛鎖時 100% 45° 斜線封鎖＋能量切斷連線）
    if (cfg.loto && cfg.loto.rect_m) {
      var lp0 = P(cfg.loto.rect_m[0], cfg.loto.rect_m[1]), lp1 = P(cfg.loto.rect_m[2], cfg.loto.rect_m[3]);
      var active = !!cfg.loto.active;
      mk(svg, "rect", {
        x: lp0[0], y: lp0[1], width: lp1[0] - lp0[0], height: lp1[1] - lp0[1], rx: 2,
        fill: active ? ("url(#lotoHatch_" + cfg.canvas.id + ")") : "none",
        stroke: active ? "#fb7185" : "#94a3b8",
        "stroke-width": active ? 2.0 : 0.9,
        "stroke-dasharray": active ? "4 2" : "2 4",
        "stroke-opacity": active ? "0.98" : "0.35"
      });
      if (active && cfg.loto.lock_from && cfg.loto.lock_to) {
        var lf = P(cfg.loto.lock_from[0], cfg.loto.lock_from[1]), lt = P(cfg.loto.lock_to[0], cfg.loto.lock_to[1]);
        mk(svg, "line", { x1: lf[0], y1: lf[1], x2: lt[0], y2: lt[1], stroke: "#fb7185", "stroke-width": 2.0, "stroke-dasharray": "3 3" });
        mk(svg, "circle", { cx: lf[0], cy: lf[1], r: 3.8, fill: "#fb7185", stroke: "#ffffff", "stroke-width": 1 });
        var ltxt = cfg.loto.label || "LOTO Q11019";
        var lw = ltxt.length * 5.6 + 8;
        mk(svg, "rect", { x: lp1[0] - lw - 2, y: lp0[1] + 2, width: lw, height: 12, rx: 2, fill: "#0b1220", "fill-opacity": "0.9", stroke: "#fb7185", "stroke-width": 1 });
        mk(svg, "text", { x: lp1[0] - lw / 2 - 2, y: lp0[1] + 10.5, fill: "#fecdd3", "font-size": 7.8, "font-weight": 700, "text-anchor": "middle" }, ltxt);
      }
    }

    // L2e: 分區高對比三重編碼標籤 (●/▲/■ + 分區短名 + 分數；窄區自動上下錯位避讓) 與滑鼠點擊熱區
    zones.forEach(function (z, idx) {
      var ent = zModel.entities[idx], st = M.entityStatus(zModel, ent);
      var r = z.rect_m, cp = P((r[0] + r[2]) / 2, (r[1] + r[3]) / 2);
      var p0 = P(r[0], r[1]), p1 = P(r[2], r[3]), zw = p1[0] - p0[0], zh = p1[1] - p0[1];
      if (zw < 56 && zh > 42) {
        cp[1] += (r[0] < 1.0 ? -13 : (r[2] > 19.0 ? -13 : 13));
      }
      var isSel = cfg.activeZoneKey && cfg.activeZoneKey === z.key;
      if (isSel) {
        mk(svg, "rect", { x: p0[0] + 1, y: p0[1] + 1, width: zw - 2, height: zh - 2, fill: "none", stroke: "#2dd4bf", "stroke-width": 2.2 });
      }
      var txt = GLYPH_SHORT[st] + " " + z.short + " " + ent.values.risk_idx;
      var bw = Math.max(38, txt.length * 5.8 + 6);
      var px = Math.max(nw[0] + 1, Math.min(se[0] - bw - 1, cp[0] - bw / 2));
      mk(svg, "rect", {
        x: px, y: cp[1] - 7, width: bw, height: 14, rx: 3,
        fill: "#0b1220", "fill-opacity": "0.88", stroke: ST_STROKE[st], "stroke-width": st === "ok" ? 0.9 : 1.4
      });
      mk(svg, "text", {
        x: px + bw / 2, y: cp[1] + 2.8, fill: "#f8fafc", "font-size": 8.2, "font-weight": 700, "text-anchor": "middle"
      }, txt);

      if (typeof cfg.onZoneClick === "function") {
        var hit = mk(svg, "rect", {
          x: p0[0], y: p0[1], width: p1[0] - p0[0], height: p1[1] - p0[1],
          fill: "transparent", style: "cursor:pointer;pointer-events:all"
        });
        hit.addEventListener("click", function () { cfg.onZoneClick(z, ent, st); });
      }
    });

    // 底部圖例列：三階層架構標示
    var lotoNote = (cfg.loto && cfg.loto.active) ? "｜■ LOTO 斷電隔離已啟動 (Q11019)" : "｜虛線＝頂掛風道／EHS 待命邊界";
    mk(svg, "text", { x: nw[0], y: se[1] + 17, fill: "#94a3b8", "font-size": 8.5 },
      "圖層：┼ 10m柱網 · ➔ 物流動線" + lotoNote);

    return zModel;
  }

  var api = { BAY_W: BAY_W, BAY_D: BAY_D, rectToRings: rectToRings, createProjector: createProjector, render: render };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.BayFloorplan = api;
})(typeof window !== "undefined" ? window : globalThis);
