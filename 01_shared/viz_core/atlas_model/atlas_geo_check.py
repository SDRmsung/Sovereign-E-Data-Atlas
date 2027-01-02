#!/usr/bin/env python3
"""atlas_geo 驗證：維持 G1-G3 PASS，並驗證 G6（key 覆蓋率 100%）、G7（台臺正規化無重複鍵）、G8（toChoropleth 筆數＝實體數）。"""
import argparse
import json
import os
import subprocess
import sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", default=os.path.dirname(os.path.abspath(__file__)))
    args = ap.parse_args()
    d = args.dir

    # G1-G3：先跑既有 atlas_model_check.py
    base_chk = subprocess.run(
        [sys.executable, os.path.join(d, "atlas_model_check.py"), "--dir", d],
        capture_output=True, text=True, encoding="utf-8", timeout=60
    )
    print(base_chk.stdout.strip())
    if base_chk.returncode != 0:
        print("G1-G3 FAIL", base_chk.stderr[-400:])
        print("ATLAS_GEO_CHECK FAIL")
        sys.exit(1)

    geo_dir = os.path.abspath(os.path.join(d, "..", "..", "geo"))
    rings_js = os.path.join(geo_dir, "tw_towns_2021_rings.js")
    geojson_p = os.path.join(geo_dir, "tw_towns_2021.geojson")

    node_script = r"""
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const d = process.argv[1];
const ringsPath = process.argv[2];
const geojsonPath = process.argv[3];

globalThis.window = globalThis;
const AM = require(path.join(d, "atlas_model.js"));
const AG = require(path.join(d, "atlas_geo.js"));
const model = JSON.parse(fs.readFileSync(path.join(d, "sample_model.json"), "utf8"));

// 1. 載入 tw_towns_2021_rings.js（預設快速路徑）
const ringsCode = fs.readFileSync(ringsPath, "utf8");
vm.runInThisContext(ringsCode);
const vRings = AG.validate(globalThis.A23_TW_TOWNS);
const choro = AG.toChoropleth(model, globalThis.A23_TW_TOWNS, { layer: "tw_counties", metricKey: "speed_kmh" });
const spec = AG.toGeoJsonLayerSpec(model, globalThis.A23_TW_TOWNS, { layer: "tw_counties", metricKey: "speed_kmh" });

// 2. 載入 tw_towns_2021.geojson（完整 GeoJSON 路徑）
const gj = JSON.parse(fs.readFileSync(geojsonPath, "utf8"));
const vGj = AG.validate(gj);
const choroGj = AG.toChoropleth(model, gj, { layer: "tw_counties", groupBy: "county", keyProp: "COUNTYNAME", metricKey: "speed_kmh" });

// 3. 合成重複鍵測試（臺北市 + 台北市應被檢出為重複）
const dupModel = {
  metrics: model.metrics,
  entities: [
    { id: "d1", kind: "region", name: "臺北市", geoRef: { layer: "tw_counties", key: "臺北市" }, values: { speed_kmh: 50 } },
    { id: "d2", kind: "region", name: "台北市", geoRef: { layer: "tw_counties", key: "台北市" }, values: { speed_kmh: 60 } }
  ]
};
const dupJoin = AG.joinByKey(dupModel, globalThis.A23_TW_TOWNS, { layer: "tw_counties" });

console.log(JSON.stringify({
  rings_valid: vRings.valid,
  rings_count: vRings.count,
  geojson_valid: vGj.valid,
  geojson_count: vGj.count,
  entity_count: choro.meta.entityCount,
  matched_count: choro.meta.matchedCount,
  coverage: choro.meta.coverage,
  duplicates: choro.meta.duplicates,
  choro_features: choro.features.length,
  choro_frame_vals: Object.keys(choro.frames[0].values).length,
  deck_features: spec.data.features.length,
  geojson_matched: choroGj.meta.matchedCount,
  norm_eq: AG.normalizeName("臺北市") === AG.normalizeName("台北市"),
  dup_detected: dupJoin.duplicates.length === 1 && dupJoin.duplicates[0] === "台北市"
}));
"""
    out = subprocess.run(
        ["node", "-e", node_script, d, rings_js, geojson_p],
        capture_output=True, text=True, encoding="utf-8", timeout=60
    )
    if out.returncode != 0:
        print("NODE ERROR", out.stderr[-400:])
        print("ATLAS_GEO_CHECK FAIL")
        sys.exit(1)

    r = json.loads(out.stdout.strip().splitlines()[-1])
    g6 = r["rings_valid"] and r["geojson_valid"] and r["coverage"] == 1.0 and r["matched_count"] == r["entity_count"] and r["geojson_matched"] == r["entity_count"]
    g7 = len(r["duplicates"]) == 0 and r["norm_eq"] and r["dup_detected"]
    g8 = r["choro_features"] == r["entity_count"] and r["choro_frame_vals"] == r["entity_count"] and r["deck_features"] == r["entity_count"]

    print(f"G6 {'PASS' if g6 else 'FAIL'} coverage={r['coverage']} matched={r['matched_count']}/{r['entity_count']} geojson_matched={r['geojson_matched']}")
    print(f"G7 {'PASS' if g7 else 'FAIL'} duplicates={r['duplicates']} norm_eq={r['norm_eq']} dup_detected={r['dup_detected']}")
    print(f"G8 {'PASS' if g8 else 'FAIL'} choro_features={r['choro_features']} frame_vals={r['choro_frame_vals']} deck_features={r['deck_features']}")

    ok = g6 and g7 and g8
    print("ATLAS_GEO_CHECK", "PASS" if ok else "FAIL")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
