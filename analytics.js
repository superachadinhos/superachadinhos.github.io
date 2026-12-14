// Medição Super Achadinhos (14/12/2026) — contadores agregados, sem cookies
// e sem dados pessoais. Lê-se em:
// https://countapi.mileshilliard.com/api/v1/get/superachadinhos-pv-total
// Chaves: pv-total, pv-<data>, pv-<pagina>, click-oferta, click-grupo, click-pagina
(function () {
  var base = 'https://countapi.mileshilliard.com/api/v1/hit/superachadinhos-';
  function hit(key) {
    try { fetch(base + key, { mode: 'no-cors', keepalive: true }).catch(function () {}); } catch (e) {}
  }
  var hoje = new Date().toISOString().slice(0, 10);
  var pagina = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  hit('pv-total');
  hit('pv-' + hoje);
  hit('pv-' + pagina.replace(/[^a-z0-9-]/gi, '-').toLowerCase());
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/facebook\.com\/groups\/2271736643747248/.test(href)) hit('click-grupo');
    else if (/facebook\.com\/profile\.php\?id=61597532155500/.test(href)) hit('click-pagina');
    else if (/^https?:\/\//.test(href) && href.indexOf(location.hostname) === -1) hit('click-oferta');
  }, true);
})();
