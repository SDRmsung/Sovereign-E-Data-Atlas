// three_turntable_acl.js — ACL: single shared WebGLRenderer -> visible & dirty 2D canvas
(function(){
  function gaugeFactory(T){
    var g = new T.Group(), mMetal = new T.MeshStandardMaterial({color:0x334155,metalness:0.75,roughness:0.28});
    var mDark = new T.MeshStandardMaterial({color:0x0b1220,metalness:0.2,roughness:0.7});
    var mCyan = new T.MeshStandardMaterial({color:0x38bdf8,emissive:0x0ea5e9,emissiveIntensity:0.55,roughness:0.3});
    var mAmber = new T.MeshStandardMaterial({color:0xf59e0b,emissive:0xd97706,emissiveIntensity:0.45,roughness:0.35});
    var bezel = new T.Mesh(new T.TorusGeometry(0.92,0.11,16,48), mMetal);
    var dial = new T.Mesh(new T.CylinderGeometry(0.88,0.88,0.12,40), mDark); dial.rotation.x = Math.PI/2; dial.position.z = -0.05;
    var arc = new T.Mesh(new T.TorusGeometry(0.7,0.035,10,36,Math.PI*1.35), mCyan); arc.rotation.z = Math.PI*0.825; arc.position.z = 0.03;
    g.add(bezel, dial, arc);
    for(var i=0;i<=8;i++){
      var a = Math.PI*0.825 - i*(Math.PI*1.35/8), tk = new T.Mesh(new T.BoxGeometry(0.03,0.1,0.04), mCyan);
      tk.position.set(Math.cos(a)*0.68, Math.sin(a)*0.68, 0.04); tk.rotation.z = a - Math.PI/2; g.add(tk);
    }
    var needle = new T.Group(); needle.position.z = 0.07; needle.rotation.z = -0.55;
    var hand = new T.Mesh(new T.BoxGeometry(0.045,0.58,0.035), mAmber); hand.position.y = 0.22; needle.add(hand);
    var hub = new T.Mesh(new T.CylinderGeometry(0.11,0.11,0.08,24), mMetal); hub.rotation.x = Math.PI/2; hub.position.z = 0.08;
    g.add(needle, hub);
    return g;
  }
  async function mountTurntables(cards, factories, loadThree){
    var T = await loadThree(); if(!T) throw new Error("THREE unavailable");
    var gl = new T.WebGLRenderer({alpha:true,antialias:true});
    gl.setPixelRatio(Math.min(window.devicePixelRatio||1, 2)); gl.setSize(320, 240, false);
    var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var raf = 0, last = 0, dead = false, states = [];
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ var s = e.target.__tuState; if(s){ s.vis = e.isIntersecting; if(s.vis) wake(); } });
    }, {rootMargin:"60px"});
    function drawCard(s){
      gl.render(s.scene, s.cam);
      s.ctx.clearRect(0, 0, s.w, s.h);
      s.ctx.fillStyle = "#0b1220"; s.ctx.fillRect(0, 0, s.w, s.h);
      s.ctx.drawImage(gl.domElement, 0, 0, s.w, s.h);
    }
    function tick(ts){
      if(dead){ raf = 0; return; }
      var dt = last ? Math.min(0.05, (ts - last)/1000) : 0.016; last = ts;
      var anyDirty = false;
      for(var i=0;i<states.length;i++){
        var s = states[i]; if(!s.vis) continue;
        if(s.hover && !reduce) s.spin += 0.58 * dt;
        s.tgt = s.base + s.px + (s.hover && !reduce ? s.spin : 0);
        var d = Math.atan2(Math.sin(s.tgt - s.yaw), Math.cos(s.tgt - s.yaw));
        s.yaw += d * (1 - Math.exp(-10 * dt));
        s.pivot.rotation.y = s.yaw;
        if(Math.abs(d) > 1e-3 || (s.hover && !reduce) || s.force){ s.force = false; drawCard(s); }
        if(Math.abs(d) > 1e-3 || (s.hover && !reduce)) anyDirty = true;
      }
      raf = anyDirty ? requestAnimationFrame(tick) : 0;
      if(!raf) last = 0;
    }
    function wake(){ if(!dead && !raf) raf = requestAnimationFrame(tick); }
    cards.forEach(function(c){
      var fac = (factories && factories[c.kind]) || gaugeFactory;
      var cv = c.canvas2d, w = cv.width || +cv.dataset.w || 320, h = cv.height || +cv.dataset.h || 240;
      var scene = new T.Scene(), cam = new T.PerspectiveCamera(36, w/h, 0.1, 50);
      cam.position.set(0, 0.25, 3.4); cam.lookAt(0, 0, 0);
      scene.add(new T.AmbientLight(0xffffff, 0.75));
      var k = new T.DirectionalLight(0xffffff, 1.15); k.position.set(2.5, 3, 4); scene.add(k);
      var r = new T.DirectionalLight(0x38bdf8, 0.7); r.position.set(-3, -1, 2); scene.add(r);
      var pivot = new T.Group(); pivot.add(fac(T)); scene.add(pivot);
      var s = {el:c.el, ctx:cv.getContext("2d"), w:w, h:h, scene:scene, cam:cam, pivot:pivot, base:0.28, yaw:0.28, tgt:0.28, px:0, spin:0, hover:false, vis:true, force:true, offs:[]};
      pivot.rotation.y = s.yaw;
      if(c.onMount) c.onMount();
      if(reduce){
        var btn = document.createElement("button"); btn.type = "button"; btn.textContent = "轉動";
        btn.style.cssText = "position:absolute;right:8px;bottom:34px;z-index:5;padding:2px 8px;font-size:11px;border-radius:4px;border:1px solid #38bdf8;background:#0f172a;color:#e2e8f0;cursor:pointer";
        var onBtn = function(e){ e.stopPropagation(); s.base += 0.75; s.yaw = s.base; s.pivot.rotation.y = s.yaw; drawCard(s); };
        btn.addEventListener("click", onBtn); c.el.appendChild(btn); s.btn = btn;
        s.offs.push(function(){ btn.removeEventListener("click", onBtn); btn.remove(); });
      } else {
        var onEnter = function(){ s.hover = true; wake(); };
        var onMove = function(e){ var rect = cv.getBoundingClientRect(); if(rect.width) s.px = ((e.clientX - rect.left)/rect.width - 0.5) * 2 * 0.7; wake(); };
        var onLeave = function(){ s.hover = false; s.px = 0; s.spin = 0; wake(); };
        c.el.addEventListener("pointerenter", onEnter); c.el.addEventListener("pointermove", onMove);
        c.el.addEventListener("pointerleave", onLeave); c.el.addEventListener("pointercancel", onLeave);
        s.offs.push(function(){
          c.el.removeEventListener("pointerenter", onEnter); c.el.removeEventListener("pointermove", onMove);
          c.el.removeEventListener("pointerleave", onLeave); c.el.removeEventListener("pointercancel", onLeave);
        });
      }
      c.el.__tuState = s; io.observe(c.el); states.push(s); drawCard(s);
    });
    wake();
    return function unmount(){
      dead = true; if(raf) cancelAnimationFrame(raf); io.disconnect();
      states.forEach(function(s){
        s.offs.forEach(function(fn){ fn(); }); delete s.el.__tuState;
        s.scene.traverse(function(o){ if(o.geometry) o.geometry.dispose(); if(o.material) (Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){ m.dispose(); }); });
      });
      gl.dispose();
    };
  }
  window.A23_THREE_ACL = { mountTurntables: mountTurntables, gaugeFactory: gaugeFactory };
})();
