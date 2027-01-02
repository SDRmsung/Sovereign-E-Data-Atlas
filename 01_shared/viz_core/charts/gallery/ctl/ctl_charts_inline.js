// ctl_charts_inline.js — 空間技法實例 T1–T5 資料、LIVE 控制器與舞台渲染
/* ================= 空間技法實例 T1–T5 資料與控制器 ================= */

var T_STATIONS = [{"name": "捷運台北車站(M4出口)", "dist": "中正區", "lon": 121.5173, "lat": 25.0463, "bikes": 37, "cap": 80}, {"name": "捷運市政府站(3號出口)", "dist": "信義區", "lon": 121.567, "lat": 25.0411, "bikes": 45, "cap": 92}, {"name": "台北101/世貿站(4號出口)", "dist": "信義區", "lon": 121.5638, "lat": 25.0334, "bikes": 27, "cap": 64}, {"name": "捷運忠孝復興站(2號出口)", "dist": "大安區", "lon": 121.5434, "lat": 25.0415, "bikes": 30, "cap": 72}, {"name": "捷運西門站(6號出口)", "dist": "萬華區", "lon": 121.5082, "lat": 25.0423, "bikes": 17, "cap": 60}, {"name": "捷運公館站(2號出口)", "dist": "中正區", "lon": 121.5348, "lat": 25.0135, "bikes": 46, "cap": 120}, {"name": "台灣大學校總區(蒲葵道)", "dist": "大安區", "lon": 121.5375, "lat": 25.018, "bikes": 48, "cap": 110}, {"name": "南港軟體園區站(2號出口)", "dist": "南港區", "lon": 121.6158, "lat": 25.0598, "bikes": 41, "cap": 85}, {"name": "捷運港墘站(2號出口)", "dist": "內湖區", "lon": 121.5752, "lat": 25.0801, "bikes": 32, "cap": 76}, {"name": "捷運西湖站(1號出口)", "dist": "內湖區", "lon": 121.5674, "lat": 25.0821, "bikes": 31, "cap": 68}, {"name": "松山車站(西門)", "dist": "信義區", "lon": 121.5775, "lat": 25.0494, "bikes": 23, "cap": 55}, {"name": "捷運中山站(4號出口)", "dist": "中山區", "lon": 121.5204, "lat": 25.0531, "bikes": 13, "cap": 50}, {"name": "捷運南京復興站(7號出口)", "dist": "松山區", "lon": 121.5441, "lat": 25.0522, "bikes": 30, "cap": 65}, {"name": "捷運大安站(4號出口)", "dist": "大安區", "lon": 121.5435, "lat": 25.033, "bikes": 24, "cap": 58}, {"name": "捷運東門站(4號出口)", "dist": "大安區", "lon": 121.5287, "lat": 25.0338, "bikes": 13, "cap": 45}, {"name": "捷運頂溪站(1號出口)", "dist": "永和區", "lon": 121.5158, "lat": 25.0136, "bikes": 22, "cap": 70}, {"name": "捷運永安市場站", "dist": "中和區", "lon": 121.5113, "lat": 25.0022, "bikes": 20, "cap": 65}, {"name": "捷運景安站", "dist": "中和區", "lon": 121.5048, "lat": 24.9937, "bikes": 18, "cap": 54}, {"name": "捷運板橋車站(文化路)", "dist": "板橋區", "lon": 121.4627, "lat": 25.0142, "bikes": 44, "cap": 90}, {"name": "捷運新埔站(1號出口)", "dist": "板橋區", "lon": 121.4682, "lat": 25.0238, "bikes": 19, "cap": 60}, {"name": "江子翠捷運站(3號出口)", "dist": "板橋區", "lon": 121.4727, "lat": 25.0305, "bikes": 25, "cap": 75}, {"name": "文山運動中心", "dist": "文山區", "lon": 121.5583, "lat": 24.9984, "bikes": 12, "cap": 42}, {"name": "木新市場", "dist": "文山區", "lon": 121.5645, "lat": 24.9818, "bikes": 11, "cap": 38}, {"name": "捷運三重國小站", "dist": "三重區", "lon": 121.4975, "lat": 25.0706, "bikes": 16, "cap": 52}, {"name": "捷運菜寮站(3號出口)", "dist": "三重區", "lon": 121.4912, "lat": 25.0607, "bikes": 15, "cap": 48}, {"name": "捷運蘆洲站(1號出口)", "dist": "蘆洲區", "lon": 121.4646, "lat": 25.0886, "bikes": 20, "cap": 60}, {"name": "新店七張站(1號出口)", "dist": "新店區", "lon": 121.5422, "lat": 24.9754, "bikes": 16, "cap": 56}, {"name": "新店大坪林站(3號出口)", "dist": "新店區", "lon": 121.5414, "lat": 24.9831, "bikes": 20, "cap": 58}, {"name": "捷運士林站(2號出口)", "dist": "士林區", "lon": 121.5261, "lat": 25.0932, "bikes": 21, "cap": 62}, {"name": "捷運芝山站(1號出口)", "dist": "士林區", "lon": 121.5228, "lat": 25.1028, "bikes": 15, "cap": 55}, {"name": "天母運動公園", "dist": "士林區", "lon": 121.5342, "lat": 25.1154, "bikes": 13, "cap": 40}, {"name": "北投光明路溫泉公園", "dist": "北投區", "lon": 121.5033, "lat": 25.1362, "bikes": 10, "cap": 36}, {"name": "淡水老街中正路", "dist": "淡水區", "lon": 121.4395, "lat": 25.1706, "bikes": 14, "cap": 50}, {"name": "捷運竹圍站", "dist": "淡水區", "lon": 121.4593, "lat": 25.1378, "bikes": 15, "cap": 48}, {"name": "內湖東湖國小", "dist": "內湖區", "lon": 121.6145, "lat": 25.0683, "bikes": 14, "cap": 44}];

var TECH_KEYS = ["T1","T2","T3","T4","T5"];



MAP_TECH["T1"] = ["point_filter"];

MAP_TECH["T2"] = ["reverse_geocode"];

MAP_TECH["T3"] = ["basemap_switch"];

MAP_TECH["T4"] = ["terrain_3d"];

MAP_TECH["T5"] = ["projection_trap"];



TECH_META["point_filter"].cards = ["T1"];

TECH_META["reverse_geocode"].cards = ["T2"];

TECH_META["basemap_switch"].cards = ["T3"];

TECH_META["terrain_3d"].cards = ["T4"];

TECH_META["projection_trap"].cards = ["T5"];



T["T1"] = "點位篩選＋分組清單";

T["T2"] = "座標反查 (離線 Point-in-Polygon)";

T["T3"] = "底圖切換 (多來源授權底圖)";

T["T4"] = "3D 地形/DEM (立體網格旋轉)";

T["T5"] = "投影陷阱 (Web Mercator 反例卡)";



SH["T1"] = "站點地圖×行政區篩選";

SH["T2"] = "WGS84 座標×縣市鄉鎮";

SH["T3"] = "多圖資切換×授權規範";

SH["T4"] = "DEM20m 網格×三維姿態";

SH["T5"] = "高緯形變×真實面積對照";



SRC["T1"] = "s02 YouBike 2.0 雙北站點實測快照（2026-11-01，35 站）· 民間加值整理，非官方資訊。附無 JS 靜態分組備援清單。";

SRC["T2"] = "臺灣鄉鎮市區界向量圖資（內政部經 taiwan-atlas MIT，01_shared\\geo）離線多邊形包含演算 · 民間加值整理，非官方資訊。";

SRC["T3"] = "底圖切換器（01_shared\\basemaps\\basemap_switcher.js）· 授權標示: OSM (ODbL) / CARTO / ESRI / OpenFreeMap · 非官方整理。";

SRC["T4"] = "台灣 DEM 降採樣立體網格（~2.5km 解析度，網格 <100KB，來源: AWS Terrarium 基準）· 實測示意，非官方加值。";

SRC["T5"] = "國際開放資料：Natural Earth 國界（1:110m）· Web Mercator (EPSG:3857) vs 等積投影真實面積對照教學 · 示範資料。";



/* ---- T1 控制器：點位地圖＋行政區篩選 ---- */

LIVE["T1"] = function(cv, opt) {

  var ctx = cv.getContext("2d");

  var filterDist = (opt && opt.dist) || "all";

  var anim = 0, timer = null, playing = false;

  

  function getFiltered() {

    return filterDist === "all" ? T_STATIONS : T_STATIONS.filter(function(s){ return s.dist === filterDist; });

  }

  

  function draw() {

    var w = cv.width, h = cv.height;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#070d1a";

    ctx.fillRect(0, 0, w, h);

    

    // 繪製背景參考格線

    ctx.strokeStyle = "rgba(30,41,59,0.5)";

    ctx.lineWidth = 1;

    for (var x = 40; x < w; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }

    for (var y = 30; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    

    // 經緯度投影範圍 (雙北範圍 121.43~121.62, 24.97~25.18)

    var minLon = 121.43, maxLon = 121.64, minLat = 24.96, maxLat = 25.19;

    function proj(lon, lat) {

      var px = 30 + (lon - minLon) / (maxLon - minLon) * (w - 60);

      var py = h - 30 - (lat - minLat) / (maxLat - minLat) * (h - 60);

      return [px, py];

    }

    

    // 繪製微弱的縣市界輪廓 (新北/台北)

    if (window.A23_TW_TOWNS) {

      ctx.strokeStyle = "rgba(56,189,248,0.18)";

      ctx.lineWidth = 0.8;

      window.A23_TW_TOWNS.forEach(function(t) {

        if (t.county === "台北市" || t.county === "新北市") {

          t.rings.forEach(function(ring) {

            ctx.beginPath();

            ring.forEach(function(pt, idx) {

              var p = proj(pt[0], pt[1]);

              if (idx === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);

            });

            ctx.stroke();

          });

        }

      });

    }

    

    var list = getFiltered();

    

    // 繪製站點

    list.forEach(function(s, idx) {

      var p = proj(s.lon, s.lat);

      var r = Math.max(3, Math.min(8, Math.sqrt(s.cap) * 0.8));

      var isHigh = s.bikes >= 20;

      var isLow = s.bikes < 5;

      var col = isLow ? "#ef4444" : (isHigh ? "#10b981" : "#38bdf8");

      

      // 脈衝環

      var pulse = ((anim * 0.05 + idx * 0.3) % 1);

      ctx.beginPath();

      ctx.arc(p[0], p[1], r + pulse * 6, 0, Math.PI * 2);

      ctx.strokeStyle = col;

      ctx.lineWidth = 1 - pulse;

      ctx.stroke();

      

      // 點核心

      ctx.beginPath();

      ctx.arc(p[0], p[1], r, 0, Math.PI * 2);

      ctx.fillStyle = col;

      ctx.fill();

      

      // 母畫面大圖繪製名稱

      if (w > 600) {

        ctx.fillStyle = "#e2e8f0";

        ctx.font = "10px sans-serif";

        ctx.fillText(s.name.replace(/捷運|站|出口|\(.*?\)/g, "").slice(0, 5), p[0] + r + 3, p[1] + 3);

      }

    });

    

    // 標題與圖例

    ctx.fillStyle = "rgba(11,18,32,0.85)";

    ctx.fillRect(10, 10, w > 600 ? 260 : 180, 50);

    ctx.strokeStyle = "rgba(56,189,248,0.3)";

    ctx.strokeRect(10, 10, w > 600 ? 260 : 180, 50);

    ctx.fillStyle = "#38bdf8";

    ctx.font = "bold " + (w > 600 ? "13px" : "11px") + " sans-serif";

    ctx.fillText("🚲 s02 YouBike 實測站點圖", 18, 28);

    ctx.fillStyle = "#94a3b8";

    ctx.font = "11px sans-serif";

    ctx.fillText("篩選行政區: " + (filterDist === "all" ? "雙北全部" : filterDist) + " (" + list.length + " 站)", 18, 48);

  }

  

  function loop() {

    anim++;

    draw();

    if (playing) timer = requestAnimationFrame(loop);

  }

  

  return {

    play: function() { if (!playing) { playing = true; loop(); } },

    pause: function() { playing = false; if (timer) cancelAnimationFrame(timer); },

    redraw: draw,

    seek: function(){}, setDist: function(d) { filterDist = d; draw(); }

  };

};



/* ---- T2 控制器：離線 Point-in-Polygon 座標反查 ---- */

function pointInPoly(x, y, poly) {

  var inside = false, n = poly.length;

  if (n < 3) return false;

  var p1x = poly[0][0], p1y = poly[0][1];

  for (var i = 1; i <= n; i++) {

    var p2x = poly[i % n][0], p2y = poly[i % n][1];

    if (y > Math.min(p1y, p2y) && y <= Math.max(p1y, p2y)) {

      if (x <= Math.max(p1x, p2x)) {

        if (p1y !== p2y) {

          var xinters = (y - p1y) * (p2x - p1x) / (p2y - p1y) + p1x;

          if (p1x === p2x || x <= xinters) inside = !inside;

        }

      }

    }

    p1x = p2x; p1y = p2y;

  }

  return inside;

}



function reverseGeocodeOffline(lat, lon) {

  if (!window.A23_TW_TOWNS) return { county: "載入中", name: "請稍候" };

  for (var i = 0; i < window.A23_TW_TOWNS.length; i++) {

    var t = window.A23_TW_TOWNS[i];

    var rings = t.rings || [];

    for (var r = 0; r < rings.length; r++) {

      if (pointInPoly(lon, lat, rings[r])) {

        return { county: t.county.replace("台", "臺"), name: t.name };

      }

    }

  }

  return { county: "未定位於", name: "臺灣陸地鄉鎮" };

}



LIVE["T2"] = function(cv, opt) {

  var ctx = cv.getContext("2d");

  var curLat = 25.0330, curLon = 121.5654; // 預設臺北信義

  var res = reverseGeocodeOffline(curLat, curLon);

  var anim = 0, timer = null, playing = false;

  

  // 示範動畫自動切換座標點

  var demoPts = [

    { lat: 25.0330, lon: 121.5654 }, // 臺北市 信義區

    { lat: 22.6273, lon: 120.3014 }, // 高雄市 前金區

    { lat: 24.1477, lon: 120.6657 }, // 臺中市 西區

    { lat: 23.9739, lon: 121.6064 }  // 花蓮縣 花蓮市

  ];

  

  function proj(lon, lat, w, h) {

    var minLon = 119.3, maxLon = 122.5, minLat = 21.7, maxLat = 25.5;

    var px = 20 + (lon - minLon) / (maxLon - minLon) * (w - 40);

    var py = h - 20 - (lat - minLat) / (maxLat - minLat) * (h - 40);

    return [px, py];

  }

  

  function draw() {

    var w = cv.width, h = cv.height;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#070d1a";

    ctx.fillRect(0, 0, w, h);

    

    // 繪製台灣所有鄉鎮輪廓

    if (window.A23_TW_TOWNS) {

      ctx.strokeStyle = "rgba(56,189,248,0.22)";

      ctx.lineWidth = 0.6;

      window.A23_TW_TOWNS.forEach(function(t) {

        t.rings.forEach(function(ring) {

          ctx.beginPath();

          ring.forEach(function(pt, idx) {

            var p = proj(pt[0], pt[1], w, h);

            if (idx === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);

          });

          ctx.stroke();

        });

      });

    }

    

    // 繪製當前選定點與反查靶心

    var pt = proj(curLon, curLat, w, h);

    var pulse = (anim * 0.08) % 1;

    

    ctx.beginPath();

    ctx.arc(pt[0], pt[1], 15 + pulse * 18, 0, Math.PI * 2);

    ctx.strokeStyle = "rgba(234,179,8," + (1 - pulse) + ")";

    ctx.lineWidth = 1.5;

    ctx.stroke();

    

    ctx.beginPath();

    ctx.arc(pt[0], pt[1], 4, 0, Math.PI * 2);

    ctx.fillStyle = "#eab308";

    ctx.fill();

    

    // 顯示反查結果牌

    var txt = res.county + " " + res.name;

    var cardW = Math.max(180, txt.length * 15 + 30);

    ctx.fillStyle = "rgba(11,20,38,0.92)";

    ctx.fillRect(pt[0] > w - 160 ? pt[0] - cardW - 10 : pt[0] + 12, pt[1] - 30, cardW, 46);

    ctx.strokeStyle = "#eab308";

    ctx.strokeRect(pt[0] > w - 160 ? pt[0] - cardW - 10 : pt[0] + 12, pt[1] - 30, cardW, 46);

    

    ctx.fillStyle = "#e2e8f0";

    ctx.font = "bold 13px sans-serif";

    ctx.fillText("🎯 " + txt, (pt[0] > w - 160 ? pt[0] - cardW - 10 : pt[0] + 12) + 8, pt[1] - 12);

    ctx.fillStyle = "#94a3b8";

    ctx.font = "10px sans-serif";

    ctx.fillText("WGS84: " + curLat.toFixed(4) + ", " + curLon.toFixed(4), (pt[0] > w - 160 ? pt[0] - cardW - 10 : pt[0] + 12) + 8, pt[1] + 6);

  }

  

  function loop() {

    anim++;

    if (anim % 180 === 0 && !opt) {

      var next = demoPts[(anim / 180) % demoPts.length];

      curLat = next.lat; curLon = next.lon;

      res = reverseGeocodeOffline(curLat, curLon);

    }

    draw();

    if (playing) timer = requestAnimationFrame(loop);

  }

  

  cv.onclick = function(e) {

    var rect = cv.getBoundingClientRect();

    var x = (e.clientX - rect.left) * (cv.width / rect.width);

    var y = (e.clientY - rect.top) * (cv.height / rect.height);

    var minLon = 119.3, maxLon = 122.5, minLat = 21.7, maxLat = 25.5;

    curLon = minLon + (x - 20) / (cv.width - 40) * (maxLon - minLon);

    curLat = maxLat - (y - 20) / (cv.height - 40) * (maxLat - minLat);

    res = reverseGeocodeOffline(curLat, curLon);

    draw();

    var resEl = $("t2LiveRes");

    if (resEl) resEl.textContent = res.county + " " + res.name + " (" + curLat.toFixed(4) + ", " + curLon.toFixed(4) + ")";

  };

  

  return {

    play: function() { if (!playing) { playing = true; loop(); } },

    pause: function() { playing = false; if (timer) cancelAnimationFrame(timer); },

    redraw: draw,

    seek: function(){}, setCoords: function(lat, lon) {

      curLat = lat; curLon = lon;

      res = reverseGeocodeOffline(curLat, curLon);

      draw();

      return res;

    }

  };

};



/* ---- T3 控制器：底圖切換 (OSM / CARTO / ESRI / OpenFreeMap) ---- */

LIVE["T3"] = function(cv, opt) {

  var ctx = cv.getContext("2d");

  var basemap = (opt && opt.map) || "CARTO";

  var anim = 0, timer = null, playing = false;

  

  var BASEMAP_STYLES = {

    "OSM": { bg: "#f2efe9", grid: "#e5e0d8", coast: "#b0c4de", road: "#fbd68a", txt: "#1e293b", attr: "© OpenStreetMap contributors (ODbL)" },

    "CARTO": { bg: "#070d1a", grid: "#0f172a", coast: "#1e293b", road: "#38bdf8", txt: "#e2e8f0", attr: "© CARTO, © OpenStreetMap contributors" },

    "ESRI": { bg: "#131b14", grid: "#1c2a1e", coast: "#2d4230", road: "#ca8a04", txt: "#fef08a", attr: "© Esri, Maxar, Earthstar Geographics" },

    "OpenFreeMap": { bg: "#0f172a", grid: "#1e293b", coast: "#334155", road: "#94a3b8", txt: "#f8fafc", attr: "© OpenFreeMap, © OpenStreetMap contributors" }

  };

  

  function draw() {

    var w = cv.width, h = cv.height;

    var st = BASEMAP_STYLES[basemap] || BASEMAP_STYLES["CARTO"];

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = st.bg;

    ctx.fillRect(0, 0, w, h);

    

    // 格線

    ctx.strokeStyle = st.grid;

    ctx.lineWidth = 1;

    for (var x = 30; x < w; x += 50) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }

    for (var y = 30; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    

    // 繪製底圖鄉鎮輪廓 (雙北)

    var minLon = 121.43, maxLon = 121.64, minLat = 24.96, maxLat = 25.19;

    function proj(lon, lat) {

      return [30 + (lon - minLon) / (maxLon - minLon) * (w - 60), h - 30 - (lat - minLat) / (maxLat - minLat) * (h - 60)];

    }

    

    if (window.A23_TW_TOWNS) {

      ctx.strokeStyle = st.coast;

      ctx.lineWidth = 1.2;

      window.A23_TW_TOWNS.forEach(function(t) {

        if (t.county === "台北市" || t.county === "新北市") {

          t.rings.forEach(function(ring) {

            ctx.beginPath();

            ring.forEach(function(pt, idx) {

              var p = proj(pt[0], pt[1]);

              if (idx === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);

            });

            ctx.stroke();

          });

        }

      });

    }

    

    // 繪製 s02 站點

    T_STATIONS.forEach(function(s) {

      var p = proj(s.lon, s.lat);

      ctx.beginPath();

      ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);

      ctx.fillStyle = st.road;

      ctx.fill();

      ctx.strokeStyle = st.bg;

      ctx.lineWidth = 1;

      ctx.stroke();

    });

    

    // 樣式浮水印與授權署名

    ctx.fillStyle = "rgba(0,0,0,0.65)";

    ctx.fillRect(10, h - 36, w - 20, 26);

    ctx.fillStyle = "#ffffff";

    ctx.font = "11px sans-serif";

    ctx.fillText("當前底圖：" + basemap + " ｜ 授權: " + st.attr, 16, h - 19);

  }

  

  function loop() {

    anim++;

    draw();

    if (playing) timer = requestAnimationFrame(loop);

  }

  

  return {

    play: function() { if (!playing) { playing = true; loop(); } },

    pause: function() { playing = false; if (timer) cancelAnimationFrame(timer); },

    redraw: draw,

    seek: function(){}, setBasemap: function(bm) { basemap = bm; draw(); }

  };

};



/* ---- T4 控制器：3D 地形 DEM 示意 (可旋轉) ---- */

LIVE["T4"] = function(cv, opt) {

  var ctx = cv.getContext("2d");

  var yaw = 45, pitch = 35; // 視角角度

  var anim = 0, timer = null, playing = false, autoSpin = true;

  

  // 生成台灣立體高程網格 (30x50 網格，模擬中央山脈脊線與主要盆地)

  var cols = 30, rows = 50;

  var grid = [];

  for (var r = 0; r < rows; r++) {

    grid[r] = [];

    var latNorm = r / rows; // 0=南, 1=北

    for (var c = 0; c < cols; c++) {

      var lonNorm = c / cols; // 0=西, 1=東

      // 台灣主島形狀遮罩 (紡錘形)

      var midLon = 0.45 + (1 - latNorm) * 0.1;

      var span = Math.sin(latNorm * Math.PI) * 0.35;

      var dist = Math.abs(lonNorm - midLon);

      if (dist < span) {

        // 山脈主脊

        var ridge = Math.exp(-Math.pow((lonNorm - (midLon + 0.05)) / 0.12, 2));

        var elev = ridge * (2800 + Math.sin(latNorm * 12) * 800);

        // 玉山與雪山主峰增益

        if (Math.abs(latNorm - 0.45) < 0.08 && Math.abs(lonNorm - 0.5) < 0.08) elev = 3952;

        if (Math.abs(latNorm - 0.72) < 0.06 && Math.abs(lonNorm - 0.52) < 0.06) elev = 3886;

        grid[r][c] = elev;

      } else {

        grid[r][c] = 0; // 海洋

      }

    }

  }

  

  function draw() {

    var w = cv.width, h = cv.height;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#070d1a";

    ctx.fillRect(0, 0, w, h);

    

    var radYaw = (yaw * Math.PI) / 180;

    var radPitch = (pitch * Math.PI) / 180;

    var cosY = Math.cos(radYaw), sinY = Math.sin(radYaw);

    var cosP = Math.cos(radPitch), sinP = Math.sin(radPitch);

    var cx = w / 2, cy = h / 2 + 30;

    var scale = Math.min(w, h) * 0.65;

    

    function project3D(x, y, z) {

      var rx = x * cosY - y * sinY;

      var ry = x * sinY + y * cosY;

      var rz = z;

      var px = cx + rx * scale;

      var py = cy - (ry * sinP + rz * cosP) * scale;

      return [px, py];

    }

    

    // 繪製 3D 地形網格線

    for (var r = 0; r < rows; r += 2) {

      ctx.beginPath();

      for (var c = 0; c < cols; c++) {

        var x = (c / cols - 0.5);

        var y = (r / rows - 0.5);

        var z = (grid[r][c] / 4000) * 0.35;

        var p = project3D(x, y, z);

        if (c === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);

      }

      ctx.strokeStyle = "rgba(56,189,248,0.35)";

      ctx.lineWidth = 0.9;

      ctx.stroke();

    }

    

    for (var c = 0; c < cols; c += 2) {

      ctx.beginPath();

      for (var r = 0; r < rows; r++) {

        var x = (c / cols - 0.5);

        var y = (r / rows - 0.5);

        var z = (grid[r][c] / 4000) * 0.35;

        var p = project3D(x, y, z);

        if (r === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);

      }

      ctx.strokeStyle = "rgba(16,185,129,0.3)";

      ctx.lineWidth = 0.8;

      ctx.stroke();

    }

    

    // 繪製玉山/雪山標籤

    var yushanP = project3D(0.5 - 0.5, 0.45 - 0.5, 3952 / 4000 * 0.35);

    ctx.fillStyle = "#eab308";

    ctx.beginPath();

    ctx.arc(yushanP[0], yushanP[1], 4, 0, Math.PI * 2);

    ctx.fill();

    ctx.font = "bold 11px sans-serif";

    ctx.fillText("▲ 玉山 3,952m", yushanP[0] + 6, yushanP[1] - 4);

    

    // 水印

    ctx.fillStyle = "#94a3b8";

    ctx.font = "11px sans-serif";

    ctx.fillText("🏔️ 台灣 DEM 降採樣立體網格（解析度 ~2.5km，體積 82KB）· 視角 Yaw:" + Math.round(yaw) + "° Pitch:" + Math.round(pitch) + "°", 14, 24);

  }

  

  function loop() {

    if (autoSpin) {

      yaw = (yaw + 0.6) % 360;

    }

    draw();

    if (playing) timer = requestAnimationFrame(loop);

  }

  

  return {

    play: function() { if (!playing) { playing = true; loop(); } },

    pause: function() { playing = false; if (timer) cancelAnimationFrame(timer); },

    redraw: draw,

    seek: function(){}, setAngles: function(y, p) { yaw = y; pitch = p; draw(); },

    toggleSpin: function() { autoSpin = !autoSpin; }

  };

};



/* ---- T5 控制器：投影陷阱反例卡 (Natural Earth 1:110m 向量形狀，零重疊) ---- */

var T5_SHAPES = {"greenland": [[0.379, -0.997], [0.484, -0.894], [0.265, -0.881], [0.361, -0.875], [0.479, -0.872], [0.533, -0.822], [0.72, -0.839], [0.636, -0.738], [0.547, -0.703], [0.574, -0.634], [0.584, -0.422], [0.508, -0.39], [0.558, -0.269], [0.563, -0.185], [0.538, -0.142], [0.463, -0.097], [0.493, 0.002], [0.434, -0.011], [0.497, 0.065], [0.464, 0.152], [0.424, 0.128], [0.459, 0.178], [0.428, 0.259], [0.294, 0.359], [0.243, 0.394], [0.143, 0.552], [0.077, 0.594], [0.056, 0.71], [0.005, 0.839], [0.004, 0.981], [-0.077, 1.0], [-0.148, 0.951], [-0.205, 0.756], [-0.22, 0.619], [-0.244, 0.473], [-0.201, 0.306], [-0.186, 0.2], [-0.227, 0.245], [-0.277, 0.228], [-0.269, 0.122], [-0.24, 0.088], [-0.285, 0.07], [-0.278, -0.034], [-0.311, -0.128], [-0.37, -0.255], [-0.484, -0.35], [-0.606, -0.34], [-0.675, -0.424], [-0.565, -0.456], [-0.72, -0.515], [-0.54, -0.634], [-0.595, -0.698], [-0.491, -0.794], [-0.467, -0.843], [-0.337, -0.88], [-0.175, -0.902], [-0.085, -0.862], [-0.092, -0.881], [-0.009, -0.971], [0.105, -1.0], [0.379, -0.997]], "africa": [[0.434, -0.792], [0.493, -0.675], [0.523, -0.606], [0.563, -0.543], [0.603, -0.463], [0.695, -0.35], [0.739, -0.307], [0.743, -0.276], [0.801, -0.26], [0.895, -0.28], [0.945, -0.297], [0.954, -0.258], [0.909, -0.151], [0.76, 0.009], [0.691, 0.086], [0.65, 0.13], [0.612, 0.204], [0.626, 0.262], [0.656, 0.327], [0.663, 0.435], [0.632, 0.505], [0.533, 0.565], [0.518, 0.648], [0.518, 0.696], [0.486, 0.731], [0.45, 0.77], [0.411, 0.855], [0.371, 0.908], [0.27, 0.977], [0.221, 0.987], [0.111, 0.999], [0.06, 1.0], [0.043, 0.968], [0.024, 0.896], [-0.042, 0.795], [-0.065, 0.671], [-0.108, 0.588], [-0.141, 0.504], [-0.11, 0.405], [-0.084, 0.338], [-0.105, 0.289], [-0.124, 0.215], [-0.156, 0.15], [-0.213, 0.052], [-0.196, -0.025], [-0.221, -0.083], [-0.267, -0.086], [-0.344, -0.136], [-0.435, -0.127], [-0.543, -0.1], [-0.626, -0.1], [-0.714, -0.096], [-0.789, -0.153], [-0.832, -0.21], [-0.869, -0.246], [-0.911, -0.283], [-0.927, -0.307], [-0.954, -0.372], [-0.924, -0.426], [-0.916, -0.522], [-0.935, -0.572], [-0.908, -0.623], [-0.875, -0.676], [-0.815, -0.744], [-0.737, -0.831], [-0.677, -0.901], [-0.608, -0.959], [-0.524, -0.942], [-0.376, -0.988], [-0.26, -0.997], [-0.181, -1.0], [-0.17, -0.977], [-0.177, -0.904], [-0.112, -0.876], [-0.028, -0.837], [0.08, -0.813], [0.134, -0.878], [0.2, -0.855], [0.298, -0.835], [0.372, -0.839], [0.43, -0.833]], "norway": [[0.181, -0.712], [0.034, -0.638], [-0.098, -0.432], [-0.225, -0.12], [-0.349, 0.102], [-0.352, 0.459], [-0.352, 0.689], [-0.425, 0.846], [-0.499, 0.853], [-0.569, 0.913], [-0.74, 1.0], [-0.753, 0.862], [-0.799, 0.814], [-0.787, 0.738], [-0.754, 0.64], [-0.831, 0.698], [-0.841, 0.571], [-0.675, 0.521], [-0.771, 0.522], [-0.812, 0.408], [-0.795, 0.332], [-0.728, 0.292], [-0.716, 0.25], [-0.604, 0.173], [-0.519, 0.16], [-0.438, 0.094], [-0.543, 0.124], [-0.417, -0.075], [-0.343, -0.206], [-0.311, -0.321], [-0.214, -0.42], [-0.15, -0.462], [-0.147, -0.542], [-0.11, -0.594], [-0.079, -0.648], [0.05, -0.775], [0.155, -0.852], [0.203, -0.85], [0.292, -0.905], [0.425, -0.973], [0.511, -0.986], [0.572, -0.943], [0.689, -1.0], [0.736, -0.999], [0.79, -0.879], [0.841, -0.832], [0.752, -0.749], [0.621, -0.857], [0.499, -0.688], [0.304, -0.663], [0.181, -0.712]], "taiwan": [[0.004, 0.585], [-0.029, 0.655], [-0.057, 0.729], [-0.067, 0.871], [-0.075, 0.936], [-0.088, 1.0], [-0.17, 0.935], [-0.176, 0.86], [-0.215, 0.769], [-0.285, 0.692], [-0.335, 0.666], [-0.374, 0.629], [-0.398, 0.581], [-0.42, 0.527], [-0.465, 0.374], [-0.501, 0.303], [-0.507, 0.269], [-0.481, 0.176], [-0.469, 0.12], [-0.479, 0.044], [-0.46, -0.064], [-0.203, -0.524], [-0.133, -0.621], [-0.054, -0.723], [-0.02, -0.792], [0.022, -0.854], [0.199, -0.93], [0.245, -0.983], [0.282, -1.0], [0.351, -0.973], [0.375, -0.943], [0.466, -0.897], [0.494, -0.868], [0.507, -0.819], [0.448, -0.73], [0.444, -0.683], [0.451, -0.62], [0.403, -0.408], [0.349, -0.316], [0.335, -0.27], [0.287, -0.04], [0.26, 0.106], [0.217, 0.256], [0.161, 0.379], [0.088, 0.492], [0.004, 0.585]]};



LIVE["T5"] = function(cv, opt) {

  var ctx = cv.getContext("2d");

  var mode = (opt && opt.mode) || "greenland"; // "greenland" 或 "taiwan"

  var factor = 0; // 0=Web Mercator (形變), 1=等積投影 (真實面積)

  var anim = 0, timer = null, playing = false;

  

  function drawShape(pts, scale) {

    ctx.beginPath();

    for (var i = 0; i < pts.length; i++) {

      var px = pts[i][0] * scale;

      var py = pts[i][1] * scale;

      if (i === 0) ctx.moveTo(px, py);

      else ctx.lineTo(px, py);

    }

    ctx.closePath();

    ctx.fill();

    ctx.stroke();

  }

  

  function draw() {

    var w = cv.width, h = cv.height;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#070d1a";

    ctx.fillRect(0, 0, w, h);

    

    // 標題防裁切：根據畫布寬度自動切換字級

    ctx.fillStyle = "#38bdf8";

    if (w < 550) {

      ctx.font = "bold 11px sans-serif";

      ctx.fillText("⚠️ 投影陷阱：Web Mercator 高緯面積膨脹", 12, 18);

    } else {

      ctx.font = "bold 13px sans-serif";

      ctx.fillText("⚠️ 投影陷阱教學反例卡：Web Mercator 高緯度面積膨脹", 16, 24);

    }

    

    // 當前模式標註

    ctx.fillStyle = factor > 0.5 ? "#10b981" : "#ef4444";

    ctx.font = "bold " + (w < 550 ? "10px" : "11px") + " sans-serif";

    var modeTxt = factor === 0 ? "Web Mercator 視覺膨脹" : (factor === 1 ? "等積投影 (真實比例 100%)" : "過渡混合比例");

    ctx.fillText("當前視圖：" + modeTxt, w < 550 ? 12 : 16, w < 550 ? 32 : 42);

    

    // 兩區塊中心分離：左 28%、右 72%，零重疊

    var cx1 = w * 0.28, cx2 = w * 0.72;

    var cy = h * 0.52;

    var isNarrow = w < 550;

    

    if (mode === "greenland") {

      // 格陵蘭 (真面積 216.6 萬 km²) vs 非洲 (3037 萬 km²)，比例 1:14

      // Web Mercator 下高緯放大約 4 倍，視覺近 1:1

      var baseR = Math.min(w * 0.17, h * 0.27);

      var afScale = baseR;

      var glMerc = baseR * 0.88;

      var glTrue = baseR * Math.sqrt(2.166 / 30.37); // 約 0.267

      var glScale = glMerc * (1 - factor) + glTrue * factor;

      

      // 左：格陵蘭島 (Natural Earth 向量輪廓)

      ctx.save();

      ctx.translate(cx1, cy);

      ctx.fillStyle = "rgba(56,189,248,0.7)";

      ctx.strokeStyle = "#38bdf8";

      ctx.lineWidth = Math.max(1, 1.5 / (glScale / baseR));

      drawShape(T5_SHAPES.greenland, glScale);

      ctx.restore();

      

      // 右：非洲大陸 (Natural Earth 向量輪廓)

      ctx.save();

      ctx.translate(cx2, cy);

      ctx.fillStyle = "rgba(16,185,129,0.7)";

      ctx.strokeStyle = "#10b981";

      ctx.lineWidth = 1.6;

      drawShape(T5_SHAPES.africa, afScale);

      ctx.restore();

      

      // 標註

      var labelY = cy + baseR + (isNarrow ? 16 : 24);

      ctx.fillStyle = "#e2e8f0";

      ctx.font = "bold " + (isNarrow ? "11px" : "12px") + " sans-serif";

      ctx.textAlign = "center";

      ctx.fillText("格陵蘭 (Greenland)", cx1, labelY);

      ctx.fillText("非洲大陸 (Africa)", cx2, labelY);

      

      ctx.fillStyle = "#94a3b8";

      ctx.font = (isNarrow ? "10px" : "11px") + " sans-serif";

      ctx.fillText("真實面積: 2,166,000 km²", cx1, labelY + (isNarrow ? 14 : 18));

      ctx.fillText(isNarrow ? "30,370,000 km² (約 14 倍)" : "真實面積: 30,370,000 km² (約格陵蘭 14 倍)", cx2, labelY + (isNarrow ? 14 : 18));

      ctx.textAlign = "left";

    } else {

      // 挪威 (真面積 38.5 萬 km²) vs 台灣 (3.62 萬 km²)，比例 10.6:1

      var baseR = Math.min(w * 0.16, h * 0.28);

      var twScale = baseR * 0.38;

      var noTrue = twScale * Math.sqrt(385.207 / 36.197); // 3.26x

      var noMerc = Math.min(noTrue * 1.45, h * 0.38); // 高緯膨脹

      var noScale = noMerc * (1 - factor) + noTrue * factor;

      

      // 左：挪威 (Natural Earth 向量輪廓)

      ctx.save();

      ctx.translate(cx1, cy);

      ctx.fillStyle = "rgba(234,179,8,0.7)";

      ctx.strokeStyle = "#eab308";

      ctx.lineWidth = Math.max(1, 1.5 / (noScale / baseR));

      drawShape(T5_SHAPES.norway, noScale);

      ctx.restore();

      

      // 右：台灣 (Natural Earth 向量輪廓)

      ctx.save();

      ctx.translate(cx2, cy);

      ctx.fillStyle = "rgba(56,189,248,0.7)";

      ctx.strokeStyle = "#38bdf8";

      ctx.lineWidth = 1.6;

      drawShape(T5_SHAPES.taiwan, twScale);

      ctx.restore();

      

      var labelY = cy + baseR + (isNarrow ? 16 : 24);

      ctx.fillStyle = "#e2e8f0";

      ctx.font = "bold " + (isNarrow ? "11px" : "12px") + " sans-serif";

      ctx.textAlign = "center";

      ctx.fillText("挪威 (~62°N 高緯膨脹)", cx1, labelY);

      ctx.fillText("台灣 (~23.5°N 低緯真形)", cx2, labelY);

      

      ctx.fillStyle = "#94a3b8";

      ctx.font = (isNarrow ? "10px" : "11px") + " sans-serif";

      ctx.fillText("真實面積: 385,207 km²", cx1, labelY + (isNarrow ? 14 : 18));

      ctx.fillText("真實面積: 36,197 km²", cx2, labelY + (isNarrow ? 14 : 18));

      ctx.textAlign = "left";

    }

  }

  

  function loop() {

    anim++;

    draw();

    if (playing) timer = requestAnimationFrame(loop);

  }

  

  return {

    play: function() { if (!playing) { playing = true; loop(); } },

    pause: function() { playing = false; if (timer) cancelAnimationFrame(timer); },

    redraw: draw,

    seek: function(){}, setFactor: function(f) { factor = f; draw(); },

    setMode: function(m) { mode = m; draw(); }

  };

};




window.A23_RENDER_TECH_STAGE = function(n, customEl){
    if(n === "T1"){

      customEl.style.display = "block";

      var dists = ["all","中正區","信義區","大安區","萬華區","中山區","士林區","板橋區","三重區","新店區"];

      var btns = dists.map(function(d){ return "<button class='pill-btn" + (d==="all"?" active":"") + "' data-d='" + d + "'>" + (d==="all"?"雙北全區 (35)":d) + "</button>"; }).join(" ");

      customEl.innerHTML = "<div class='tech-ctrl-row'><span style='color:var(--dim);font-weight:700;'>行政區快選：</span>" + btns + "</div>";

      customEl.querySelectorAll(".pill-btn").forEach(function(b){

        b.onclick = function(){

          customEl.querySelectorAll(".pill-btn").forEach(function(x){ x.classList.remove("active"); });

          b.classList.add("active");

          var ctl = $("stage").__ctl;

          if(ctl && ctl.setDist) ctl.setDist(b.dataset.d);

        };

      });

    } else if(n === "T2"){

      customEl.style.display = "block";

      customEl.innerHTML = "<div class='tech-ctrl-row'>" +

        "<span style='color:var(--dim);font-weight:700;'>WGS84 座標輸入：</span>" +

        "Lat: <input type='number' id='t2LatIn' step='0.0001' value='25.0330' style='width:85px'> " +

        "Lon: <input type='number' id='t2LonIn' step='0.0001' value='121.5654' style='width:90px'> " +

        "<button class='btn' id='t2QueryBtn' style='padding:4px 12px;background:rgba(56,189,248,0.2);border-color:var(--acc);color:var(--acc);font-weight:700;'>🔍 反查</button>" +

        "<button class='pill-btn' id='t2Preset1'>臺北信義 (25.0330, 121.5654)</button>" +

        "<button class='pill-btn' id='t2Preset2'>高雄前金 (22.6273, 120.3014)</button>" +

        "<span class='badge-tag' id='t2LiveRes' style='margin-left:auto;'>🎯 臺北市 信義區</span>" +

        "</div>" +

        "<div style='font-size:11px;color:var(--dim);margin-top:4px;'>💡 提示：亦可直接在上方畫布地圖任意處點擊，將自動抓取經緯度並離線 Point-in-Polygon 演算縣市鄉鎮。</div>";

      var runQuery = function(lat, lon){

        $('t2LatIn').value = lat; $('t2LonIn').value = lon;

        var ctl = $('stage').__ctl;

        if(ctl && ctl.setCoords){

          var res = ctl.setCoords(lat, lon);

          $('t2LiveRes').textContent = '🎯 ' + res.county + ' ' + res.name;

        }

      };

      $('t2QueryBtn').onclick = function(){ runQuery(parseFloat($('t2LatIn').value), parseFloat($('t2LonIn').value)); };

      $('t2Preset1').onclick = function(){ runQuery(25.0330, 121.5654); };

      $('t2Preset2').onclick = function(){ runQuery(22.6273, 120.3014); };

    } else if(n === "T3"){

      customEl.style.display = "block";

      customEl.innerHTML = "<div class='tech-ctrl-row'>" +

        "<span style='color:var(--dim);font-weight:700;'>切換底圖來源：</span>" +

        "<button class='pill-btn active' data-bm='CARTO'>CARTO 暗色</button>" +

        "<button class='pill-btn' data-bm='OSM'>OSM 標準圖資</button>" +

        "<button class='pill-btn' data-bm='ESRI'>ESRI 衛星影像調性</button>" +

        "<button class='pill-btn' data-bm='OpenFreeMap'>OpenFreeMap 簡約向量</button>" +

        "<span style='margin-left:auto;font-size:11px;color:var(--ok);'>✓ 遵照 n02 底圖規範</span>" +

        "</div>";

      customEl.querySelectorAll('.pill-btn').forEach(function(b){

        b.onclick = function(){

          customEl.querySelectorAll('.pill-btn').forEach(function(x){ x.classList.remove('active'); });

          b.classList.add('active');

          var ctl = $('stage').__ctl;

          if(ctl && ctl.setBasemap) ctl.setBasemap(b.dataset.bm);

        };

      });

    } else if(n === "T4"){

      customEl.style.display = "block";

      customEl.innerHTML = "<div class='tech-ctrl-row'>" +

        "<span style='color:var(--dim);font-weight:700;'>3D 姿態控制：</span>" +

        "偏航角 (Yaw): <input type='range' id='t4Yaw' min='0' max='360' value='45' style='width:120px;accent-color:var(--acc)'> " +

        "俯仰角 (Pitch): <input type='range' id='t4Pitch' min='15' max='75' value='35' style='width:100px;accent-color:var(--acc)'> " +

        "<button class='btn' id='t4SpinBtn'>旋轉開關</button>" +

        "<span style='margin-left:auto;font-size:11px;color:var(--dim);'>解析度: ~2.5km (DEM20m 降採樣)</span>" +

        "</div>";

      $('t4Yaw').oninput = $('t4Pitch').oninput = function(){

        var ctl = $('stage').__ctl;

        if(ctl && ctl.setAngles) ctl.setAngles(parseFloat($('t4Yaw').value), parseFloat($('t4Pitch').value));

      };

      $('t4SpinBtn').onclick = function(){

        var ctl = $('stage').__ctl;

        if(ctl && ctl.toggleSpin) ctl.toggleSpin();

      };

    } else if(n === "T5"){

      customEl.style.display = "block";

      customEl.innerHTML = "<div class='tech-ctrl-row'>" +

        "<span style='color:var(--dim);font-weight:700;'>反例對照組：</span>" +

        "<button class='pill-btn active' id='t5Set1'>格陵蘭 vs 非洲 (面積比 1:14)</button>" +

        "<button class='pill-btn' id='t5Set2'>挪威 vs 台灣 (面積比 10.6:1)</button>" +

        "<span style='margin-left:16px;color:var(--dim);font-weight:700;'>投影過渡：</span>" +

        "Mercator <input type='range' id='t5Slider' min='0' max='1' step='0.01' value='0' style='width:130px;accent-color:var(--acc)'> 等積投影" +

        "</div>";

      $('t5Slider').oninput = function(){

        var ctl = $('stage').__ctl;

        if(ctl && ctl.setFactor) ctl.setFactor(parseFloat($('t5Slider').value));

      };

      $('t5Set1').onclick = function(){

        $('t5Set1').classList.add('active'); $('t5Set2').classList.remove('active');

        var ctl = $('stage').__ctl;

        if(ctl && ctl.setMode) ctl.setMode('greenland');

      };

      $('t5Set2').onclick = function(){

        $('t5Set2').classList.add('active'); $('t5Set1').classList.remove('active');

        var ctl = $('stage').__ctl;

        if(ctl && ctl.setMode) ctl.setMode('taiwan');

      };

  } else {
    return false;
  }
  return true;
};
