/* Cookie choice and analytics for the Journal page and blog posts.
   Nothing loads until the visitor taps Accept. The choice is shared with the main pages.
   Used by blog.html and every file in /blog. */
(function () {
  var KEY = 'azaad_cookie_consent';
  var loaded = false;

  function read() { try { return window.localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { window.localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-5ZG1FKLKNM';
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', 'G-5ZG1FKLKNM');

    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', 'w3h7vq743q');
  }

  function showBanner() {
    var css = document.createElement('style');
    css.textContent =
      '.cookie-banner{display:flex;position:fixed;left:1.5rem;right:1.5rem;bottom:1.5rem;z-index:300;max-width:720px;margin:0 auto;padding:1.25rem 1.5rem;background:#1A0E08;color:#FAF6EE;border:1px solid rgba(200,134,10,0.35);box-shadow:0 8px 32px rgba(0,0,0,0.35);border-radius:2px;align-items:center;gap:1.25rem;flex-wrap:wrap;box-sizing:border-box}' +
      '.cookie-text{flex:1 1 280px;margin:0;font-family:"Cormorant Garamond",Georgia,serif;font-size:16px;line-height:1.5;color:rgba(250,246,238,0.9);font-weight:400}' +
      '.cookie-text a{color:#E8A820}' +
      '.cookie-actions{display:flex;gap:0.75rem;flex-shrink:0}' +
      '.cookie-actions button{font-family:Cinzel,serif;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;padding:12px 18px;border:1px solid #C8860A;border-radius:0;cursor:pointer}' +
      '.cookie-accept{background:#C8860A;color:#1A0E08}' +
      '.cookie-decline{background:transparent;color:#FAF6EE}' +
      '@media(max-width:600px){.cookie-banner{left:0.75rem;right:0.75rem;bottom:0.75rem}.cookie-text{flex-basis:100%}.cookie-actions{width:100%}.cookie-actions button{flex:1}}';
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.className = 'cookie-banner';
    box.id = 'cookie-banner';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie consent');
    box.innerHTML =
      '<p class="cookie-text">We use cookies for analytics and advertising measurement (Google Analytics, Microsoft Clarity, Google Ads, Meta). By clicking Accept, you consent to our use of cookies as described in our <a href="/privacy.html">Privacy Policy</a>.</p>' +
      '<div class="cookie-actions"><button type="button" class="cookie-decline">Decline</button><button type="button" class="cookie-accept">Accept</button></div>';
    document.body.appendChild(box);

    box.querySelector('.cookie-accept').addEventListener('click', function () { save('accepted'); box.remove(); loadAnalytics(); });
    box.querySelector('.cookie-decline').addEventListener('click', function () { save('declined'); box.remove(); });
  }

  function start() {
    var choice = read();
    if (choice === 'accepted') loadAnalytics();
    else if (choice !== 'declined') showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
