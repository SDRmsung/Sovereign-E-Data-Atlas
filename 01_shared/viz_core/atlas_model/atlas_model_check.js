// 由 atlas_model_check.py 呼叫：輸出 JSON 結果（G2/G3 的 JS 側）
globalThis.window = globalThis;
const path = require("path");
const dir = process.argv[2];
const model = require(path.join(dir, "sample_model.json"));
const AM = require(path.join(dir, "atlas_model.js"));
require(path.join(dir, "..", "deckgl_harness.js"));
const chartKeys = model.metrics.map((m) => m.key);
const chart = {}; chartKeys.forEach((k) => { chart[k] = AM.toChartSeries(model, k).values.length; });
const stations = AM.toStations(model);
const scene = AM.toSceneBindings(model);
// G3 對照：手寫等價 stations（含 geo 的 4 個實體），經原 harness 的 buildCorridorSegments 應與轉接結果逐欄相同
const manual = [
  { id: "vd-a", lon: 120.60, lat: 24.10, road: "國道1號", speed_kmh: 88, volume_tpm: 70 },
  { id: "vd-b", lon: 120.65, lat: 24.15, road: "國道1號", speed_kmh: 52, volume_tpm: 96 },
  { id: "vd-c", lon: 120.70, lat: 24.20, road: "國道1號", speed_kmh: 38, volume_tpm: 110 },
  { id: "plant-belt", lon: 120.68, lat: 24.11, road: "", speed_kmh: undefined, volume_tpm: undefined }
];
const spec = global.CityAtlasDeckSpec;
const segA = JSON.stringify(spec.buildCorridorSegments(stations));
const segB = JSON.stringify(spec.buildCorridorSegments(manual));
// deck 圖層：未載入 deck.gl 時應回傳空陣列（不丟例外）
const layersNoDeck = AM.toDeckLayers(model).length;
// deck 圖層：以假 deck 驗證會產生 3 層
global.deck = { PathLayer: function (o) { this.o = o; }, ScatterplotLayer: function (o) { this.o = o; } };
const layersFake = AM.toDeckLayers(model).length;
console.log(JSON.stringify({
  expected: AM.expectedTargets(model),
  got: { chart_any: Math.max(...Object.values(chart)), map: stations.length, scene: scene.length },
  chart_by_key: chart,
  seg_equal: segA === segB, seg_count: JSON.parse(segA).length,
  layers_no_deck: layersNoDeck, layers_fake_deck: layersFake,
  status: scene.map((s) => s.partId + ":" + s.status)
}));
