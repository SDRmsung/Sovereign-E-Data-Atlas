/**
 * atlas_geo.js — A23 GeoJSON 載入、驗證、對值與輸出轉接器
 * 輸出給 A23Charts.choropleth（toChoropleth）與 deck.gl GeoJsonLayer（toGeoJsonLayerSpec）。
 * 不修改既有 geo/、deckgl_harness.js、a23_charts.js。
 */
(function (global) {
  "use strict";

  var STATUS_RGBA = {
    ok: [16, 185, 129, 180],
    warn: [245, 158, 11, 195],
    alert: [244, 63, 94, 210],
    none: [148, 163, 184, 160]
  };

  /**
   * 行政區名稱正規化（統一「臺」→「台」，去除前後空白）。
   */
  function normalizeName(str) {
    if (str == null) return "";
    return String(str).trim().replace(/臺/g, "台");
  }

  /**
   * 驗證 GeoJSON FeatureCollection 或 A23 rings 陣列格式。
   */
  function validate(geo) {
    var errors = [];
    if (!geo) {
      return { valid: false, format: "unknown", count: 0, errors: ["資料為空"] };
    }
    if (Array.isArray(geo)) {
      for (var i = 0; i < geo.length; i++) {
        var item = geo[i];
        if (!item || typeof item !== "object") {
          errors.push("rings[" + i + "] 非物件");
          break;
        }
        if (!Array.isArray(item.rings) || item.rings.length === 0) {
          errors.push("rings[" + i + "] 缺 rings 陣列");
          break;
        }
        if (!item.key && !item.name && !item.county) {
          errors.push("rings[" + i + "] 缺識別鍵 (key/name/county)");
          break;
        }
      }
      return { valid: errors.length === 0, format: "rings", count: geo.length, errors: errors };
    }
    if (geo.type === "FeatureCollection" && Array.isArray(geo.features)) {
      for (var j = 0; j < geo.features.length; j++) {
        var f = geo.features[j];
        if (!f || f.type !== "Feature") {
          errors.push("features[" + j + "] type 非 Feature");
          break;
        }
        if (!f.geometry || !f.geometry.type || !Array.isArray(f.geometry.coordinates)) {
          errors.push("features[" + j + "] geometry 不完整");
          break;
        }
      }
      return { valid: errors.length === 0, format: "geojson", count: geo.features.length, errors: errors };
    }
    return { valid: false, format: "unknown", count: 0, errors: ["不支援的格式（需 FeatureCollection 或 rings 陣列）"] };
  }

  /**
   * 載入 GeoJSON 或 rings JSON（支援物件、Node 本機路徑或瀏覽器 URL）。
   */
  function loadGeoJSON(source, options) {
    var opt = options || {};
    function finish(data) {
      var v = validate(data);
      if (!v.valid && opt.strict !== false) {
        throw new Error("GeoJSON 驗證失敗: " + v.errors.join("; "));
      }
      return { format: v.format, data: data, validation: v };
    }
    if (source && typeof source !== "string") {
      return Promise.resolve(finish(source));
    }
    if (typeof source === "string" && typeof global.fetch === "function" && (/^(https?:|\.|\/)/.test(source) || typeof window !== "undefined")) {
      return global.fetch(source).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status + " 載入失敗: " + source);
        return r.json();
      }).then(finish);
    }
    if (typeof source === "string" && typeof require === "function") {
      var fs = require("fs");
      var raw = JSON.parse(fs.readFileSync(source, "utf8"));
      return Promise.resolve(finish(raw));
    }
    return Promise.reject(new Error("無法載入 GeoJSON 來源: " + source));
  }

  /**
   * 將鄉鎮 rings 陣列依縣市彙總為縣市層級（使用 normalizeName 統一台/臺）。
   */
  function groupRingsByCounty(ringsArr) {
    var map = {};
    var order = [];
    (ringsArr || []).forEach(function (t) {
      var c = normalizeName(t.county || t.name);
      if (!c) return;
      if (!map[c]) {
        map[c] = { key: c, name: c, county: c, rings: [] };
        order.push(map[c]);
      }
      (t.rings || []).forEach(function (r) {
        map[c].rings.push(r);
      });
    });
    return order;
  }

  function geometryToRings(geom) {
    if (!geom || !geom.coordinates) return [];
    if (geom.type === "Polygon") {
      return geom.coordinates.length ? [geom.coordinates[0]] : [];
    }
    if (geom.type === "MultiPolygon") {
      return geom.coordinates.map(function (poly) { return poly[0]; }).filter(Boolean);
    }
    return [];
  }

  function ringsToGeometry(rings) {
    if (!rings || !rings.length) return { type: "MultiPolygon", coordinates: [] };
    if (rings.length === 1) return { type: "Polygon", coordinates: [rings[0]] };
    return { type: "MultiPolygon", coordinates: rings.map(function (r) { return [r]; }) };
  }

  function extractFeatureKeys(f, format, keyProp) {
    var candidates = [];
    if (format === "rings") {
      if (f.key) candidates.push(f.key);
      if (f.code) candidates.push(f.code);
      if (f.name) candidates.push(f.name);
      if (f.county) candidates.push(f.county);
    } else if (f.properties) {
      var p = f.properties;
      if (keyProp && p[keyProp] != null) candidates.push(p[keyProp]);
      ["TOWNCODE", "COUNTYCODE", "COUNTYNAME", "TOWNNAME", "name", "key"].forEach(function (k) {
        if (p[k] != null) candidates.push(p[k]);
      });
    }
    return candidates;
  }

  function computeStatus(model, entity) {
    if (global.AtlasModel && typeof global.AtlasModel.entityStatus === "function") {
      return global.AtlasModel.entityStatus(model, entity);
    }
    return "none";
  }

  /**
   * 將 model.entities（含 geoRef）與圖資進行對值。
   */
  function joinByKey(model, geoInput, options) {
    var opt = options || {};
    var v = validate(geoInput);
    if (!v.valid) throw new Error("joinByKey 圖資無效: " + v.errors.join("; "));

    var sourceItems = v.format === "rings" ? geoInput : geoInput.features;
    var format = v.format;

    // 若圖層為縣市級且輸入為鄉鎮 rings，自動依 county 彙總
    if (format === "rings" && opt.groupBy === "county") {
      sourceItems = groupRingsByCounty(sourceItems);
    } else if (format === "rings" && opt.layer === "tw_counties" && sourceItems.length && sourceItems[0].county && sourceItems[0].name !== sourceItems[0].county) {
      sourceItems = groupRingsByCounty(sourceItems);
    }

    var index = {};
    sourceItems.forEach(function (f) {
      extractFeatureKeys(f, format, opt.keyProp).forEach(function (rawKey) {
        var nk = opt.normalize === false ? String(rawKey) : normalizeName(rawKey);
        if (nk && !index[nk]) {
          index[nk] = f;
        } else if (nk && index[nk] !== f && format === "geojson" && opt.groupBy === "county") {
          // GeoJSON 縣市彙總：收集多筆鄉鎮多邊形
          if (!index[nk]._mergedRings) {
            index[nk] = { _mergedRings: geometryToRings(index[nk].geometry), properties: index[nk].properties, _base: index[nk] };
          }
          geometryToRings(f.geometry).forEach(function (r) { index[nk]._mergedRings.push(r); });
        }
      });
    });

    var entities = (model && model.entities ? model.entities : []).filter(function (e) {
      if (!e.geoRef || !e.geoRef.key) return false;
      if (opt.layer && e.geoRef.layer !== opt.layer) return false;
      return true;
    });

    var metricKey = opt.metricKey || "speed_kmh";
    var seenKeys = {};
    var duplicates = [];
    var joined = [];
    var unmatched = [];

    entities.forEach(function (e) {
      var rawKey = e.geoRef.key;
      var nk = opt.normalize === false ? String(rawKey) : normalizeName(rawKey);
      if (seenKeys[nk]) {
        duplicates.push(nk);
      }
      seenKeys[nk] = true;

      var feat = index[nk];
      if (!feat) {
        unmatched.push({ entityId: e.id, key: rawKey, normalizedKey: nk });
        return;
      }
      var rings = feat._mergedRings ? feat._mergedRings : (format === "rings" ? feat.rings : geometryToRings(feat.geometry));
      var val = e.values && typeof e.values[metricKey] === "number" ? e.values[metricKey] : null;
      joined.push({
        entity: e,
        feature: feat._base || feat,
        key: rawKey,
        normalizedKey: nk,
        rings: rings,
        value: val,
        status: computeStatus(model, e)
      });
    });

    return {
      joined: joined,
      unmatched: unmatched,
      duplicates: duplicates,
      entityCount: entities.length,
      coverage: entities.length ? joined.length / entities.length : 1
    };
  }

  /**
   * 輸出給 A23Charts.choropleth(cv, d, opt) 的資料結構。
   */
  function toChoropleth(model, geoInput, options) {
    var opt = options || {};
    var res = joinByKey(model, geoInput, opt);
    var metricKey = opt.metricKey || "speed_kmh";
    var metricDef = (model.metrics || []).filter(function (m) { return m.key === metricKey; })[0];
    var values = {};
    var features = res.joined.map(function (item) {
      if (item.value != null) {
        values[item.normalizedKey] = item.value;
      }
      return {
        key: item.normalizedKey,
        name: item.entity.name,
        rings: item.rings
      };
    });
    var label = opt.frameLabel || (metricDef ? (metricDef.label || metricKey) + (metricDef.unit ? "（" + metricDef.unit + "）" : "") : metricKey);
    return {
      features: features,
      frames: [{ label: label, values: values }],
      meta: {
        metricKey: metricKey,
        entityCount: res.entityCount,
        matchedCount: res.joined.length,
        coverage: res.coverage,
        unmatched: res.unmatched,
        duplicates: res.duplicates
      }
    };
  }

  /**
   * 輸出給 deck.gl GeoJsonLayer 的規格物件（無 deck.gl 時仍可純資料驗證）。
   */
  function toGeoJsonLayerSpec(model, geoInput, options) {
    var opt = options || {};
    var res = joinByKey(model, geoInput, opt);
    var fc = {
      type: "FeatureCollection",
      features: res.joined.map(function (item) {
        return {
          type: "Feature",
          geometry: ringsToGeometry(item.rings),
          properties: {
            entityId: item.entity.id,
            name: item.entity.name,
            key: item.normalizedKey,
            status: item.status,
            value: item.value,
            values: item.entity.values || {},
            fillColor: STATUS_RGBA[item.status] || STATUS_RGBA.none
          }
        };
      })
    };
    return {
      id: opt.id || "atlas-geo-counties",
      type: "GeoJsonLayer",
      data: fc,
      pickable: true,
      stroked: true,
      filled: true,
      lineWidthMinPixels: 1.5,
      getFillColor: function (f) { return (f.properties && f.properties.fillColor) || STATUS_RGBA.none; },
      getLineColor: opt.lineColor || [27, 36, 48, 180],
      meta: {
        entityCount: res.entityCount,
        matchedCount: res.joined.length,
        coverage: res.coverage
      }
    };
  }

  var api = {
    normalizeName: normalizeName,
    validate: validate,
    loadGeoJSON: loadGeoJSON,
    groupRingsByCounty: groupRingsByCounty,
    joinByKey: joinByKey,
    toChoropleth: toChoropleth,
    toGeoJsonLayerSpec: toGeoJsonLayerSpec,
    STATUS_RGBA: STATUS_RGBA
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.AtlasGeo = api;
})(typeof window !== "undefined" ? window : globalThis);
