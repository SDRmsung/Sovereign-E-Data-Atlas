#!/usr/bin/env python3
"""
catalog_gate.py — A23 型錄資料與容量閘門
1. 驗證 agent_components_data.js (138) 與 threeui_components_data.js (69；2026-11-29 方案2 封存 7 筆；2026-12-02 S4 WebGL 自製 +7 含 LRL)：
   - 數量必須為 138 / 67
   - id 唯一
   - 必填欄位 (id, cat, name, zh, desc, url) 皆存在且非空
   - 中文名 (zh) 非空
2. 容量閘門：掃描 charts 樹內正式 .js/.html（排除 _archive、_backup、demo/raw_batch5）
   - > 150 KB (153,600 bytes) 警告 (WARN)
   - > 250 KB (256,000 bytes) 失敗 (FAIL)
3. 分類覆蓋（2026-12-21，#99 漏分類致整頁啟動中斷）：chart_registry.js 的 LIVE 每個編號
   必須恰好出現在 ctl/ctl_core.js 的 GROUPS 一次；漏列、重複、讀不到＝FAIL；
   GROUPS 有而 LIVE 無＝未上線，僅 WARN
"""
import json
import os
import subprocess
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

GALLERY_DIR = os.path.dirname(os.path.abspath(__file__))
CHARTS_DIR = os.path.dirname(GALLERY_DIR)

WARN_BYTES = 150 * 1024
FAIL_BYTES = 250 * 1024

EXPECTED = [
    ("agent_components_data.js", "A23_AGENT_DATA", 138),
    ("threeui_components_data.js", "A23_THREEUI_DATA", 70),
]


def load_js_global(js_path: str, global_name: str) -> dict:
    node_code = (
        "const fs=require('fs'), vm=require('vm');"
        "const ctx={window:{},console:{log:()=>{},warn:()=>{},error:()=>{}}};"
        "ctx.globalThis=ctx.window;"
        "vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'), ctx);"
        "process.stdout.write(JSON.stringify(ctx.window[process.argv[2]]||null));"
    )
    res = subprocess.run(
        ["node", "-e", node_code, js_path, global_name],
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    if res.returncode != 0:
        raise RuntimeError(f"node failed for {js_path}: {res.stderr}")
    data = json.loads(res.stdout)
    if not data or "ITEMS" not in data:
        raise RuntimeError(f"{global_name} missing ITEMS in {js_path}")
    return data


def validate_catalog(filename: str, global_name: str, expected_count: int) -> list[str]:
    errors = []
    path = os.path.join(GALLERY_DIR, filename)
    if not os.path.exists(path):
        return [f"[{filename}] file not found"]
    data = load_js_global(path, global_name)
    items = data.get("ITEMS", [])
    if len(items) != expected_count:
        errors.append(f"[{filename}] count={len(items)}, expected={expected_count}")

    seen_ids = set()
    required_str = ("id", "name", "zh", "desc", "url")
    for i, it in enumerate(items):
        iid = it.get("id")
        if not iid or not isinstance(iid, str):
            errors.append(f"[{filename}] item[{i}] missing/invalid id")
            continue
        if iid in seen_ids:
            errors.append(f"[{filename}] duplicate id: {iid}")
        seen_ids.add(iid)
        if it.get("cat") is None or not isinstance(it.get("cat"), int):
            errors.append(f"[{filename}] {iid}: missing/invalid cat")
        for fld in required_str:
            val = it.get(fld)
            if not isinstance(val, str) or not val.strip():
                errors.append(f"[{filename}] {iid}: empty/missing {fld}")
    return errors


# chart_registry.js 執行時需要的資料檔（與 chart_grid.html 的載入順序一致；圖表函式為延遲呼叫，不需載入）
REGISTRY_DEPS = [
    "../demo/data_s02.js", "../demo/data_batch4.js", "../demo/data_batch5.js",
    "../demo/data_batch5b.js", "../demo/data_inv.js", "../demo/data_inv_b.js",
    "../../../geo/tw_towns_2021_rings.js", "chart_registry.js",
]

GROUPS_NODE = r"""
const fs=require('fs'), vm=require('vm');
const [core, ...deps]=process.argv.slice(1);
const ctx={console:{log(){},warn(){},error(){}}, A23Charts:{}};
ctx.window=ctx; ctx.globalThis=ctx; vm.createContext(ctx);
for(const f of deps) vm.runInContext(fs.readFileSync(f,'utf8'), ctx, {filename:f});
const m=fs.readFileSync(core,'utf8').match(/^var GROUPS\s*=\s*(\[[\s\S]*?^\]);/m);
if(!m) throw new Error('GROUPS not found in '+core);
const groups=vm.runInNewContext('('+m[1]+')');
process.stdout.write(JSON.stringify({
  live:Object.keys(ctx.A23_REGISTRY.LIVE).map(Number),
  groups:groups.map(g=>[g[0], g[2]])
}));
"""


def check_groups(core_path: str = "") -> tuple[list[str], list[int], int]:
    """回傳 (errors, 未上線編號, LIVE 數)。"""
    core = core_path or os.path.join(GALLERY_DIR, "ctl", "ctl_core.js")
    deps = [os.path.normpath(os.path.join(GALLERY_DIR, d)) for d in REGISTRY_DEPS]
    res = subprocess.run(
        ["node", "-e", GROUPS_NODE, core, *deps],
        capture_output=True, text=True, encoding="utf-8",
    )
    if res.returncode != 0:
        lines = [ln for ln in res.stderr.splitlines() if "Error:" in ln] or [res.stderr.strip()[-300:]]
        return [f"[groups] cannot load registry/GROUPS: {lines[0]}"], [], 0
    data = json.loads(res.stdout)
    live = set(data["live"])
    if not live or not data["groups"]:
        return ["[groups] LIVE or GROUPS is empty"], [], len(live)
    where: dict[int, list[str]] = {}
    for name, ids in data["groups"]:
        for n in ids:
            where.setdefault(n, []).append(name)
    errors = [f"[groups] chart #{n} is LIVE but missing from GROUPS (ctl/ctl_core.js)" for n in sorted(live - set(where))]
    errors += [f"[groups] chart #{n} listed more than once: {', '.join(g)}" for n, g in sorted(where.items()) if len(g) > 1]
    return errors, sorted(set(where) - live), len(live)


def check_sizes() -> tuple[list[tuple[str, int]], list[tuple[str, int]]]:
    warns = []
    fails = []
    for dirpath, _, filenames in os.walk(CHARTS_DIR):
        rel_dir = os.path.relpath(dirpath, CHARTS_DIR)
        parts = rel_dir.split(os.sep) if rel_dir != "." else []
        if any(p in ("_archive", "_backup", "vendor") for p in parts):
            continue
        if len(parts) >= 2 and parts[0] == "demo" and parts[1] == "raw_batch5":
            continue
        for fn in filenames:
            if not fn.endswith((".js", ".html")):
                continue
            if ".bak" in fn.lower():
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, CHARTS_DIR)
            sz = os.path.getsize(full)
            if sz > FAIL_BYTES:
                fails.append((rel, sz))
            elif sz > WARN_BYTES:
                warns.append((rel, sz))
    return sorted(warns), sorted(fails)


def main() -> int:
    all_errors = []
    for filename, gname, exp_cnt in EXPECTED:
        errs = validate_catalog(filename, gname, exp_cnt)
        if errs:
            all_errors.extend(errs)
            print(f"FAIL {filename}: {len(errs)} error(s)")
        else:
            print(f"PASS {filename}: count={exp_cnt}, unique ids, required fields & zh non-empty")

    g_errs, not_live, n_live = check_groups()
    if g_errs:
        all_errors.extend(g_errs)
        print(f"FAIL groups coverage: {len(g_errs)} error(s)")
    else:
        print(f"PASS groups coverage: {n_live} live charts, each in exactly one group")
    if not_live:
        print(f"WARN groups: listed but not live: {not_live}")

    warns, fails = check_sizes()
    for rel, sz in warns:
        print(f"WARN size >150KB: {rel} ({sz / 1024:.1f} KB)")
    for rel, sz in fails:
        print(f"FAIL size >250KB: {rel} ({sz / 1024:.1f} KB)")
        all_errors.append(f"size >250KB: {rel} ({sz} bytes)")

    if not warns and not fails:
        print("PASS size gate: all formal .js/.html <= 150KB")
    elif not fails:
        print(f"PASS size gate: 0 fails, {len(warns)} warning(s)")

    if all_errors:
        print(f"\n[catalog_gate] FAIL ({len(all_errors)} errors)")
        for e in all_errors[:20]:
            print("  -", e)
        return 1

    print("\n[catalog_gate] PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
