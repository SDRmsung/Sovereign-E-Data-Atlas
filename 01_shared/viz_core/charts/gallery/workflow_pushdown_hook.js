// workflow_pushdown_hook.js — A23 Workflow IR 下推查詢雙棲適配器（HTTP -> /api/workflow；file:// -> offline fallback）
(function () {
  var isHttp = /^https?:$/.test(location.protocol);

  function offlineFallback(payload, reason) {
    var demo = window.A23_DEMO_S02 || {};
    var rows = Array.isArray(demo.bar) ? demo.bar.slice(0, (payload && payload.limit) || 24) : [];
    return { ok: true, source: "offline_fallback", reason: reason || "file_protocol", count: rows.length, rows: rows };
  }

  function queryWorkflow(payload) {
    var body = payload || { table: "boot_runs", workflow: [{ type: "view", dimensions: ["verdict"], measures: [{ fid: "m_pass", agg: "avg" }, { fid: "ts", agg: "count" }] }], limit: 50 };
    if (!isHttp) return Promise.resolve(offlineFallback(body, "file_protocol"));
    return fetch("/api/workflow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    }).catch(function (err) {
      return offlineFallback(body, String(err && err.message || err));
    });
  }

  window.A23_WORKFLOW = { query: queryWorkflow, isHttp: isHttp };
  if (window.A23G) window.A23G.queryWorkflow = queryWorkflow;
})();
