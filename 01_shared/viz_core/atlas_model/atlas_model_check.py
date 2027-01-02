#!/usr/bin/env python3
"""atlas_model 驗證：G1 schema、G2 三轉接器筆數、G3 既有 harness 未改且輸出等價。
用法：python atlas_model_check.py [--dir <atlas_model 資料夾>]  輸出最後一行 ATLAS_CHECK PASS/FAIL。"""
import json, subprocess, sys, hashlib, os, argparse

ap = argparse.ArgumentParser()
ap.add_argument("--dir", default=os.path.dirname(os.path.abspath(__file__)))
ap.add_argument("--sha-before", default="", help="deckgl_harness.js 改前 sha256（G3）")
a = ap.parse_args()
d = a.dir
res = {}

def load(p):
    with open(os.path.join(d, p), "rb") as f:
        return json.loads(f.read().decode("utf-8"))

schema, model = load("atlas_model.schema.json"), load("sample_model.json")

# G1：手寫最小驗證（必填、型別、enum、指標鍵存在）；有 jsonschema 套件時再做完整驗證
errs = []
for k in schema["required"]:
    if k not in model: errs.append("缺頂層欄位 " + k)
if model.get("schema") != "atlas_model/1": errs.append("schema 版本不符")
keys = {m["key"] for m in model.get("metrics", [])}
ids = set()
for e in model.get("entities", []):
    for k in ("id", "kind", "name", "values"):
        if k not in e: errs.append(f"{e.get('id','?')} 缺 {k}")
    if e.get("kind") not in ("station", "part", "region"): errs.append(f"{e.get('id')} kind 非法")
    if e.get("id") in ids: errs.append("id 重複 " + str(e.get("id")))
    ids.add(e.get("id"))
    for vk, vv in e.get("values", {}).items():
        if vk not in keys: errs.append(f"{e['id']} 指標 {vk} 未在 metrics 定義")
        if not isinstance(vv, (int, float)): errs.append(f"{e['id']}.{vk} 非數字")
    if "geo" in e and not {"lon", "lat"} <= set(e["geo"]): errs.append(e["id"] + " geo 不完整")
try:
    import jsonschema
    jsonschema.validate(model, schema); res["jsonschema"] = "ok"
except ImportError:
    res["jsonschema"] = "未安裝，僅手寫驗證"
except Exception as ex:
    errs.append("jsonschema: " + str(ex)[:120])
g1 = not errs
print("G1", "PASS" if g1 else "FAIL", errs[:5], res["jsonschema"])

# G2 + G3（JS 側）
out = subprocess.run(["node", os.path.join(d, "atlas_model_check.js"), d], capture_output=True, text=True, timeout=60)
if out.returncode != 0:
    print("NODE ERROR", out.stderr[-400:]); print("ATLAS_CHECK FAIL"); sys.exit(1)
r = json.loads(out.stdout.strip().splitlines()[-1])
g2 = (r["expected"]["map"] == r["got"]["map"] and r["expected"]["scene"] == r["got"]["scene"]
      and sum(r["chart_by_key"].values()) == sum(len(e["values"]) for e in model["entities"]) and r["layers_no_deck"] == 0 and r["layers_fake_deck"] == 3)
print("G2", "PASS" if g2 else "FAIL", "expected", r["expected"], "got", r["got"], "layers", r["layers_no_deck"], r["layers_fake_deck"])
h = os.path.join(d, "..", "deckgl_harness.js")
sha = hashlib.sha256(open(h, "rb").read()).hexdigest()
g3 = r["seg_equal"] and r["seg_count"] == 3 and (not a.sha_before or sha.startswith(a.sha_before))
print("G3", "PASS" if g3 else "FAIL", "seg_equal", r["seg_equal"], "segments", r["seg_count"], "sha", sha[:12])
print("status", r["status"])
ok = g1 and g2 and g3
print("ATLAS_CHECK", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
