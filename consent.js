(function () {
  var ID = 'G-SY8YYZBTVG', KEY = 'consent-analytics';
  function load() {
    if (window.__gaLoaded) return; window.__gaLoaded = true;
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var css = '#cb{position:fixed;left:16px;right:16px;bottom:16px;z-index:100;max-width:560px;margin:0 auto;background:#1B1E22;border:1px solid #25282D;border-radius:18px;padding:18px 20px;box-shadow:0 20px 50px rgba(0,0,0,.6);font:15px/1.5 Geist,system-ui,sans-serif;color:#F2F3F5}#cb p{margin:0 0 14px;color:#C9CDD4}#cb a{color:#34C759}#cb .r{display:flex;gap:10px;flex-wrap:wrap}#cb button{min-height:44px;padding:0 20px;border-radius:12px;font:600 15px Geist,system-ui,sans-serif;cursor:pointer;border:1px solid #25282D;background:#111214;color:#F2F3F5}#cb button.y{background:#34C759;color:#0B2A14;border-color:#34C759}#cb button:focus-visible{outline:2px solid #34C759;outline-offset:3px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function close() { var b = document.getElementById('cb'); if (b) b.remove(); }
  function show() {
    close();
    var b = document.createElement('div'); b.id = 'cb'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookies');
    b.innerHTML = '<p>Can we use Google Analytics to count visits to this website? It sets cookies and sends anonymous usage data to Google. The app itself is not affected. <a href="privacy.html#analytics">Read more</a></p><div class="r"><button class="y" type="button" id="cby">Accept</button><button type="button" id="cbn">Decline</button></div>';
    document.body.appendChild(b);
    document.getElementById('cby').onclick = function () { set('yes'); close(); load(); };
    document.getElementById('cbn').onclick = function () { set('no'); close(); };
  }
  var v = get();
  if (v === 'yes') load(); else if (v !== 'no') show();
  var f = document.querySelector('footer .wrap span:last-child');
  if (f) {
    var a = document.createElement('a'); a.href = '#'; a.textContent = 'Cookie settings';
    a.onclick = function (e) { e.preventDefault(); show(); };
    f.appendChild(document.createTextNode('  ·  ')); f.appendChild(a);
  }
})();
