// ctl_catalog.js — Agent / ThreeUI 共用型錄模組與按需延遲載入器
function mkCatalogRunner(item, dataObj, cv, opts){
  var ctx = cv.getContext("2d"), w = +cv.dataset.w || 320, h = +cv.dataset.h || 240;
  cv.width = w; cv.height = h;
  var n = 60, cur = 0, raf = 0, playing = false, lastTs = 0;
  function draw(frame, notify){
    cur = ((frame % n) + n) % n;
    if(dataObj && dataObj.render) dataObj.render(ctx, w, h, item, cur / n);
    if(notify && opts && opts.onTick) opts.onTick(cur);
  }
  function step(ts){
    if(!playing) return;
    if(!lastTs) lastTs = ts;
    if(ts - lastTs >= 50){
      lastTs = ts;
      draw(cur + 1, true);
    }
    raf = requestAnimationFrame(step);
  }
  draw(0, false);
  return {
    n: n,
    play: function(){ if(playing) return; playing = true; lastTs = 0; raf = requestAnimationFrame(step); },
    pause: function(){ playing = false; if(raf) cancelAnimationFrame(raf); raf = 0; },
    seek: function(t){ draw(Math.round(t), false); },
    redraw: function(){ draw(cur, false); }
  };
}
function isAgentId(n){ return typeof n === "string" && n.indexOf("ag:") === 0; }
function isThreeUIId(n){ return typeof n === "string" && n.indexOf("tu:") === 0; }
function isCatalogId(n){ return isAgentId(n) || isThreeUIId(n); }
function resolveCatalogItem(n){
  if(isAgentId(n) && window.A23_AGENT_DATA) return { item: window.A23_AGENT_DATA.BY_ID[n.slice(3)], data: window.A23_AGENT_DATA, prefix: "ag:", extLabel: "affectUI 原頁", freeBadge: "MIT" };
  if(isThreeUIId(n) && window.A23_THREEUI_DATA) return { item: window.A23_THREEUI_DATA.BY_ID[n.slice(3)], data: window.A23_THREEUI_DATA, prefix: "tu:", extLabel: "ThreeUI 原頁", freeBadge: "Free" };
  return null;
}

if($("baseCount")) $("baseCount").textContent = "(" + TAB_BASE_IDS.length + ")";
if($("kitCount")) $("kitCount").textContent = "(" + TAB_KIT_IDS.length + ")";
var AG_DATA = window.A23_AGENT_DATA || { CATS: [], ITEMS: [], BY_ID: {} };
if(AG_DATA.ITEMS.length && $("agentCount")) $("agentCount").textContent = "(" + AG_DATA.ITEMS.length + ")";
var TU_DATA = window.A23_THREEUI_DATA || { CATS: [], ITEMS: [], BY_ID: {} };
if(TU_DATA.ITEMS.length && $("threeuiCount")) $("threeuiCount").textContent = "(" + TU_DATA.ITEMS.length + ")";
if(window.A23_UPDATE_HDR_TOTAL) window.A23_UPDATE_HDR_TOTAL();
var CUR_TAB = "base";
var SEL = { form: new Set(), purpose: new Set(), kit: new Set() };
var AG_CAT = -1, AG_QUERY = "", AG_OPEN_CATS = new Set([0]);
var agCells = {}, agBuilt = false;
var agCatCells = {}, agCatBuilt = false;
var TU_CAT = -1, TU_QUERY = "", TU_TECH = "", TU_OPEN_CATS = new Set([0]);
// 2026-11-29 方案2：tech 標籤篩選（ThreeUI 專用；Agent 分頁 getTech 恆為 ""）
function catalogHay(it){ return (it.name + " " + it.id + " " + it.zh + " " + it.desc + " " + (it.tech || []).join(" ")).toLowerCase(); }
function techHit(cfg, it){ var t = cfg.getTech ? cfg.getTech() : ""; return !t || (it.tech || []).indexOf(t) >= 0; }
var tuCells = {}, tuBuilt = false;
var tuCatCells = {}, tuCatBuilt = false;

function isCatalogTab(tab){ return tab === "agent" || tab === "threeui"; }
function getCatalogCfg(tab){
  var t = tab || CUR_TAB;
  if(t === "threeui"){
    return {
      tab: "threeui", data: TU_DATA, prefix: "tu:", icon: "🧊", title: "ThreeUI 組件",
      extLabel: "ThreeUI 原頁", freeBadge: "Free", hashKey: "tu",
      cells: tuCells, catCells: tuCatCells,
      getCat: function(){ return TU_CAT; }, setCat: function(v){ TU_CAT = v; },
      getQuery: function(){ return TU_QUERY; }, setQuery: function(v){ TU_QUERY = v; },
      getTech: function(){ return TU_TECH; }, setTech: function(v){ TU_TECH = v; },
      openCats: TU_OPEN_CATS,
      isBuilt: function(){ return tuBuilt; }, setBuilt: function(){ tuBuilt = true; },
      isCatBuilt: function(){ return tuCatBuilt; }, setCatBuilt: function(){ tuCatBuilt = true; }
    };
  }
  return {
    tab: "agent", data: AG_DATA, prefix: "ag:", icon: "🧩", title: "Agent 組件",
    extLabel: "affectUI 原頁", freeBadge: "MIT", hashKey: "ac",
    cells: agCells, catCells: agCatCells,
    getCat: function(){ return AG_CAT; }, setCat: function(v){ AG_CAT = v; },
    getQuery: function(){ return AG_QUERY; }, setQuery: function(v){ AG_QUERY = v; },
    openCats: AG_OPEN_CATS,
    isBuilt: function(){ return agBuilt; }, setBuilt: function(){ agBuilt = true; },
    isCatBuilt: function(){ return tuCatBuilt ? agCatBuilt : agCatBuilt; }, setCatBuilt: function(){ agCatBuilt = true; }
  };
}

function ensureCatalogCatCells(cfg){
  if(cfg.isCatBuilt() || !cfg.data.CATS.length) return;
  cfg.setCatBuilt();
  cfg.data.CATS.forEach(function(cat){
    var cnt = cfg.data.ITEMS.filter(function(it){ return it.cat === cat.idx; }).length;
    var repId = cat.repChartId;
    var d = document.createElement("div");
    d.className = "cell ag-cat-cell";
    d.dataset.agCat = cat.idx;
    d.style.display = "none";
    d.innerHTML = "<div class='t'><i>" + cat.icon + " " + cat.num + ".</i>" + cat.title + "</div>" +
      "<button class='pin' title='釘到子畫面'>📌</button>" +
      "<canvas data-w='320' data-h='240'></canvas>" +
      "<div class='cell-tags'><span class='ctag' style='pointer-events:none'>代表 #" + repId + " · " + (NAME_ZH[repId] || T[repId] || "") + "</span></div>" +
      "<span class='st'>" + cnt + " 個 →</span>";
    var cv = d.querySelector("canvas");
    if(LIVE[repId]){
      var c = mk(repId, cv);
      watch(d, c);
    }
    d.addEventListener("click", function(e){
      if(e.target.closest(".pin")){ if(LIVE[repId]) pin(repId); return; }
      cfg.setCat(cat.idx);
      cfg.openCats.add(cat.idx);
      if(LIVE[repId]) load(repId);
      applyFilter();
      scrollStageIfNeeded();
    });
    grid.appendChild(d);
    cfg.catCells[cat.idx] = d;
  });
}

function ensureCatalogCells(cfg){
  if(cfg.isBuilt() || !cfg.data.ITEMS.length) return;
  cfg.setBuilt();
  cfg.data.ITEMS.forEach(function(it){
    var d = document.createElement("div");
    d.className = "cell ag-cell";
    d.dataset.agId = it.id;
    d.dataset.agCat = it.cat;
    d.style.display = "none";
    var badge = it.pro ? "<span class='ag-badge pro' style='margin-right:4px'>Pro</span>" : "<span class='ag-badge oss' style='margin-right:4px'>" + (it.origin === "自製" ? "自製" : cfg.freeBadge) + "</span>";
    d.innerHTML = "<div class='t'><i>#" + String(it.idx).padStart(3,"0") + "</i>" + it.name + "</div>" +
      "<button class='pin' title='釘到子畫面'>📌</button>" +
      "<canvas data-w='320' data-h='240'></canvas>" +
      "<div class='cell-tags'>" + badge + "<span class='ctag' style='pointer-events:none'>" + cfg.data.CATS[it.cat].shortTitle + "</span></div>" +
      "<a class='ag-ext' href='" + it.url + "' target='_blank' rel='noopener' title='開啟" + (it.origin === "自製" ? "自製示範頁" : cfg.extLabel) + "'>↗</a>";
    var cv = d.querySelector("canvas");
    var c = mk(cfg.prefix + it.id, cv);
    watch(d, c);
    d.addEventListener("click", function(e){
      if(e.target.closest(".ag-ext")) return;
      if(e.target.closest(".pin")){ pin(cfg.prefix + it.id); return; }
      load(cfg.prefix + it.id);
      scrollStageIfNeeded();
    });
    grid.appendChild(d);
    cfg.cells[it.id] = d;
  });
}

function matchesCatalog(cfg, it){
  var curCat = cfg.getCat();
  var q = cfg.getQuery();
  if(curCat >= 0 && it.cat !== curCat) return false;
  if(!techHit(cfg, it)) return false;
  if(q){
    var ql = q.toLowerCase();
    var hay = catalogHay(it);
    if(hay.indexOf(ql) < 0) return false;
  }
  return true;
}

function renderCatalogCatsHtml(cfg){
  var q = cfg.getQuery().toLowerCase();
  var curCat = cfg.getCat();
  var h = "<button type='button' class='ag-all-btn" + (curCat === -1 ? " on" : "") + "' data-ag-all='1'><span>" + cfg.icon + " 全部 " + cfg.title + "</span><small>" + cfg.data.ITEMS.length + "</small></button>";
  if(cfg.data.TECH_TAGS && cfg.getTech){
    var curT = cfg.getTech();
    h += "<div class='tu-tech-row' style='display:flex;flex-wrap:wrap;gap:4px;margin:8px 0'>";
    cfg.data.TECH_TAGS.forEach(function(tg){
      var n = cfg.data.ITEMS.filter(function(it){ return (it.tech || []).indexOf(tg.id) >= 0; }).length;
      if(!n) return;
      var on = curT === tg.id;
      h += "<button type='button' class='ctag tu-tech" + (on ? " on" : "") + "' data-tech='" + tg.id + "' title='" + tg.desc + "' style='cursor:pointer;" + (on ? "border-color:var(--acc);color:var(--acc)" : "") + "'>⚙️ " + tg.id + " " + n + "</button>";
    });
    h += "<button type='button' class='ctag tu-tech' data-tech-info='1' title='Three.js 核心概念（原第 8 類總覽）' style='cursor:pointer'>ⓘ 技術總覽</button></div>";
  }
  cfg.data.CATS.forEach(function(cat){
    var catItems = cfg.data.ITEMS.filter(function(it){
      if(it.cat !== cat.idx) return false;
      if(!techHit(cfg, it)) return false;
      if(!q) return true;
      return catalogHay(it).indexOf(q) >= 0;
    });
    var isOpen = q ? catItems.length > 0 : cfg.openCats.has(cat.idx);
    var isOn = (curCat === cat.idx) ? " on" : "";
    h += "<details class='ag-cat" + isOn + "' data-cat='" + cat.idx + "'" + (isOpen ? " open" : "") + ">";
    h += "<summary title='" + cat.num + ". " + cat.title + " (" + catItems.length + ")'><span class='ag-chev'>▸</span><span class='ag-title'>" + cat.icon + " " + cat.num + ". " + cat.title + "</span><span class='ag-cnt'>(" + catItems.length + ")</span></summary>";
    h += "<ul>";
    catItems.forEach(function(it){
      var cur = (CUR === (cfg.prefix + it.id)) ? " cur" : "";
      var badge = it.pro ? "<span class='ag-badge pro'>Pro</span>" : "<span class='ag-badge oss'>" + (it.origin === "自製" ? "自製" : cfg.freeBadge) + "</span>";
      h += "<li class='live" + cur + "' data-n='" + cfg.prefix + it.id + "' title='" + it.name + " — " + it.zh + "'><i>#" + String(it.idx).padStart(3,"0") + "</i><span class='nz'>" + it.name + "</span>" + badge + "</li>";
    });
    h += "</ul></details>";
  });
  return h;
}


function hideCatalogCells(cfg){
  for(var ak in cfg.cells){ cfg.cells[ak].style.display = "none"; }
  for(var ck in cfg.catCells){ cfg.catCells[ck].style.display = "none"; }
}

window.__A23_TAB_LOADED = {
  agent: !!(window.A23_AGENT_DATA && window.A23_RENDER_AGENT_STAGE),
  threeui: !!window.A23_THREEUI_DATA
};
var __A23_TAB_QUEUE = {};
function loadScriptsSeq(urls, done){
  var i = 0;
  function next(){
    if(i >= urls.length){ done(); return; }
    var s = document.createElement("script");
    s.src = urls[i++];
    s.onload = next;
    s.onerror = next;
    document.body.appendChild(s);
  }
  next();
}
function ensureCatalogTabLoaded(tab, cb){
  if(!isCatalogTab(tab) || window.__A23_TAB_LOADED[tab]){ cb(); return; }
  if(__A23_TAB_QUEUE[tab]){ __A23_TAB_QUEUE[tab].push(cb); return; }
  __A23_TAB_QUEUE[tab] = [cb];
  var scripts = (tab === "agent")
    ? ["agent_components_data.js", "ctl/ctl_agent_demos_1.js", "ctl/ctl_agent_demos_2.js", "ctl/ctl_agent_demos_3.js", "ctl/ctl_agent.js"]
    : ["threeui_components_data.js", "ctl/ctl_threeui.js"];
  loadScriptsSeq(scripts, function(){
    window.__A23_TAB_LOADED[tab] = true;
    if(tab === "agent" && window.A23_AGENT_DATA && $("agentCount")) $("agentCount").textContent = "(" + window.A23_AGENT_DATA.ITEMS.length + ")";
    if(tab === "threeui" && window.A23_THREEUI_DATA && $("threeuiCount")) $("threeuiCount").textContent = "(" + window.A23_THREEUI_DATA.ITEMS.length + ")";
    if(window.A23_UPDATE_HDR_TOTAL) window.A23_UPDATE_HDR_TOTAL();
    var q = __A23_TAB_QUEUE[tab] || [];
    delete __A23_TAB_QUEUE[tab];
    q.forEach(function(fn){ fn(); });
  });
}

if(window.A23_BOOT) window.A23_BOOT();
