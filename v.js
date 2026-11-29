// Temporary visit count (48 hours, ends by itself on Dec 1). Adds 1 to this hour's count and this page's count on a
// free counter (abacus.jasoncameron.dev). No cookies, nothing about the visitor is sent. The owner's own browsers are
// skipped once they open the private page. Remove this file and its <script> tags when done.
(function () {
  var NS = 'tpv-cs7pbrx0zg', END = Date.parse('2026-12-01T19:00:00Z');
  try { if (localStorage.getItem('tp-visits-me') === '1') return; } catch (e) {}
  if (Date.now() > END || navigator.webdriver) return;
  var d = new Date(), p = location.pathname;
  var hour = 'h-' + d.toISOString().slice(0, 13).replace(/[-T]/g, '');
  var page = 'p-' + (p === '/' || p === '/index.html' ? 'home' : p.indexOf('/f2d') === 0 ? 'f2d' : p.indexOf('/learn') === 0 ? 'learn'
    : p.indexOf('/pricing') === 0 ? 'pricing' : p.indexOf('/keel') === 0 ? 'keel' : p.indexOf('/watch') === 0 ? 'watch' : 'other');
  var src = document.referrer ? new URL(document.referrer).hostname : '';
  var from = 's-' + (/(^|\.)(x|twitter)\.com$|^t\.co$/.test(src) ? 'x' : /google\./.test(src) ? 'google' : !src ? 'direct'
    : src.indexOf('tackpath.com') >= 0 ? 'internal' : 'other');
  var base = 'https://abacus.jasoncameron.dev/hit/' + NS + '/';
  [hour, page, from].forEach(function (k) { try { fetch(base + k, { mode: 'cors', keepalive: true }).catch(function () {}); } catch (e) {} });
})();
