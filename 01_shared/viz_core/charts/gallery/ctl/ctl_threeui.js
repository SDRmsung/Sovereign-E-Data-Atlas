// ctl_threeui.js — ThreeUI 專屬模組（首次切到 ThreeUI 分頁載入）
TU_DATA = window.A23_THREEUI_DATA || { CATS: [], ITEMS: [], BY_ID: {} };
if(TU_DATA.ITEMS.length && $('threeuiCount')) $('threeuiCount').textContent = '(' + TU_DATA.ITEMS.length + ')';

(function(){
  var mounted = false, mounting = false, unmountFn = null;
  function loadScriptOnce(src, checkGlobal){
    return new Promise(function(resolve, reject){
      if(checkGlobal && window[checkGlobal]){ resolve(window[checkGlobal]); return; }
      var s = document.createElement("script");
      s.src = src;
      s.onload = function(){
        var val = checkGlobal ? window[checkGlobal] : true;
        if(val) resolve(val); else reject(new Error("Missing global: " + checkGlobal));
      };
      s.onerror = function(){ reject(new Error("Failed to load: " + src)); };
      document.body.appendChild(s);
    });
  }
  window.A23_THREEUI_ON_CAT2 = function(cfg){
    if(mounted || mounting || !cfg || !cfg.data || !cfg.data.ITEMS) return;
    var cards = [];
    cfg.data.ITEMS.forEach(function(it){
      if(it.cat !== 2 || !it.three3d) return;
      var el = cfg.cells && cfg.cells[it.id];
      var cv = el && el.querySelector("canvas");
      if(!el || !cv) return;
      cards.push({
        el: el, canvas2d: cv, kind: it.three3d,
        onMount: function(){
          if(el.__ctl){ el.__ctl.pause(); el.__ctl.user = false; }
          if(typeof io !== "undefined" && io.unobserve) io.unobserve(el);
        }
      });
    });
    if(!cards.length) return;
    mounting = true;
    loadScriptOnce("three_turntable_acl.js", "A23_THREE_ACL").then(function(acl){
      return acl.mountTurntables(cards, { gauge: acl.gaugeFactory }, function(){
        return loadScriptOnce("vendor/three.min.js", "THREE");
      });
    }).then(function(unmount){
      mounted = true; mounting = false; unmountFn = unmount;
    }).catch(function(err){
      mounting = false;
      if(window.console && console.warn) console.warn("[ThreeUI ACL fallback to 2D]", err && err.message ? err.message : err);
    });
  };
  window.addEventListener("beforeunload", function(){ if(unmountFn) unmountFn(); });
})();
