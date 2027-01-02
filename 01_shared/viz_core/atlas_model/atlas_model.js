/**
 * atlas_model.js — A23 資料模型中介層（schema → 2D 圖 / 地圖 / 3D 場景）
 * 不修改 deckgl_harness.js / factory3d；只做轉接。瀏覽器掛 window.AtlasModel，Node 以 module.exports。
 */
(function (global) {
  "use strict";

  // 與 A23DeckHarness.PALETTE 同色（emerald / amber / rose）
  var STATUS_HEX = { ok: 0x10b981, warn: 0xf59e0b, alert: 0xf43f5e, none: 0x94a3b8 };

  function metricDef(model, key) {
    var m = model.metrics || [];
    for (var i = 0; i < m.length; i++) if (m[i].key === key) return m[i];
    return null;
  }

  // 宣告式門檻 → 狀態（取代公式）；無門檻回 none；多指標取最差。
  function entityStatus(model, e) {
    var rank = { none: 0, ok: 1, warn: 2, alert: 3 }, worst = "none";
    Object.keys(e.values || {}).forEach(function (k) {
      var d = metricDef(model, k), v = e.values[k], s = "none";
      if (!d || (d.warn === undefined && d.alert === undefined)) return;
      var hw = d.higher_is_worse !== false;
      var isAlert = d.alert !== undefined && (hw ? v >= d.alert : v <= d.alert);
      var isWarn = d.warn !== undefined && (hw ? v >= d.warn : v <= d.warn);
      s = isAlert ? "alert" : isWarn ? "warn" : "ok";
      if (rank[s] > rank[worst]) worst = s;
    });
    return worst;
  }

  // ---- 2D 圖：回傳 {key, unit, labels[], values[]}，只含有該指標的實體
  function toChartSeries(model, key) {
    var d = metricDef(model, key) || { unit: "" };
    var list = (model.entities || []).filter(function (e) { return e.values && typeof e.values[key] === "number"; });
    return {
      key: key, unit: d.unit, label: d.label || key,
      labels: list.map(function (e) { return e.name; }),
      values: list.map(function (e) { return e.values[key]; }),
      ids: list.map(function (e) { return e.id; })
    };
  }

  // ---- 地圖：實體 → deckgl_harness 的 stations 形狀（有 geo 才進）
  function toStations(model) {
    return (model.entities || []).filter(function (e) { return e.geo; }).map(function (e) {
      var v = e.values || {};
      var spd = typeof v.speed_kmh === "number" ? v.speed_kmh : undefined;
      return {
        id: e.id, name: e.name, lon: e.geo.lon, lat: e.geo.lat,
        road: (e.attrs && e.attrs.road) || "",
        speed_kmh: spd, volume_tpm: v.volume_tpm,
        congested: entityStatus(model, e) === "alert"
      };
    });
  }
  function toDeckLayers(model) {
    var spec = global.CityAtlasDeckSpec;
    if (!spec || !spec.createCityAtlasDeckLayers) return [];
    return spec.createCityAtlasDeckLayers({ stations: toStations(model) });
  }

  // ---- 3D：有 partId 才進；回傳 factory3d 可直接上色／彈窗用的綁定
  function toSceneBindings(model) {
    return (model.entities || []).filter(function (e) { return e.partId; }).map(function (e) {
      var st = entityStatus(model, e);
      return { partId: e.partId, entityId: e.id, name: e.name, status: st, color: STATUS_HEX[st], values: e.values };
    });
  }

  // 每個實體依欄位推導它應進哪些輸出（供驗證 G2 用）
  function expectedTargets(model) {
    var t = { chart: 0, map: 0, scene: 0 };
    (model.entities || []).forEach(function (e) {
      if (e.values && Object.keys(e.values).length) t.chart += 1;
      if (e.geo) t.map += 1;
      if (e.partId) t.scene += 1;
    });
    return t;
  }

  var api = {
    entityStatus: entityStatus, toChartSeries: toChartSeries, toStations: toStations,
    toDeckLayers: toDeckLayers, toSceneBindings: toSceneBindings, expectedTargets: expectedTargets, STATUS_HEX: STATUS_HEX
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.AtlasModel = api;
})(typeof window !== "undefined" ? window : globalThis);
