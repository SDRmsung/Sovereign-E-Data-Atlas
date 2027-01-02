// instrument_theme.js — 共用「儀器風」主題切換（OmniQuant 借鏡）
// 用法：<script src="../instrument_theme.js"></script>（放在 </body> 前）
// 只覆寫 CSS 變數＋取消圓角陰影；不改各頁元件邏輯。偏好存 localStorage。
(function(){
  var KEY = 'a23_instrument_theme';
  var BG = '#000', SURF = '#050505', LINE = '#2a2a2a', INK = '#e5e5e5', DIM = '#7a7a7a', RED = '#e11d2a';
  var map = {
    '--bg': BG, '--surface': SURF, '--surface-elev': SURF, '--card': SURF, '--panel': SURF,
    '--border': LINE, '--border-strong': '#3a3a3a', '--line': LINE, '--line-hi': '#3a3a3a',
    '--ink': INK, '--ink-soft': '#bdbdbd', '--ink-dim': DIM, '--dim': DIM, '--muted': DIM,
    '--acc': RED, '--accent': RED, '--accent-cyan': RED, '--accent-sky': RED, '--accent-violet': RED,
    '--accent-focus': RED, '--accent-exec': RED, '--accent-judge': RED,
    '--cyan': RED, '--cy': RED, '--sky': RED, '--violet': RED, '--gold': RED, '--amber': RED, '--yellow': RED,
    '--radius': '0', '--radius-sm': '0'
  };
  var css = 'body.instrument{' + Object.keys(map).map(function(k){ return k + ':' + map[k]; }).join(';') + '}' +
    'body.instrument *{border-radius:0!important;box-shadow:none!important;text-shadow:none!important}' +
    '.a23-inst-btn{position:fixed;right:16px;bottom:16px;z-index:9999;font:12px ui-monospace,Consolas,monospace;' +
    'background:#000;color:#e5e5e5;border:1px solid #e11d2a;padding:4px 8px;cursor:pointer}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var btn = document.createElement('button');
  btn.className = 'a23-inst-btn'; btn.type = 'button';
  function label(){ btn.textContent = document.body.classList.contains('instrument') ? '切換預設風' : '切換儀器風'; }
  function set(on){
    document.body.classList.toggle('instrument', on); label();
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch(e) {}
    window.dispatchEvent(new Event('resize'));
  }
  btn.onclick = function(){ set(!document.body.classList.contains('instrument')); };
  var saved = '0'; try { saved = localStorage.getItem(KEY) || '0'; } catch(e) {}
  document.body.appendChild(btn); set(saved === '1');
})();
