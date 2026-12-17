(function () {
  'use strict';
  if (window.__ff_assist) return;
  window.__ff_assist = true;

  // ====== FEN ======
  function getFen() {
    try {
      var b = document.querySelector('wc-chess-board');
      if (b && b.getAttribute('data-fen')) return b.getAttribute('data-fen');
      var c = document.querySelector('chess-board');
      if (c && c.getAttribute('data-fen')) return c.getAttribute('data-fen');
      var board = document.querySelector('.board');
      if (board) {
        var el = board.closest('[data-fen]');
        if (el) return el.getAttribute('data-fen');
      }
    } catch (e) {}
    return null;
  }

  function sideToMove(fen) {
    var p = fen.split(' ');
    return p[1] === 'w' ? 'w' : 'b';
  }

  // ====== TÍTULO + FAVICON ======
  function setTitle(txt) {
    try {
      var base = document.title.replace(/ · [^\s]+$/, '');
      document.title = txt ? base + ' · ' + txt : base;
    } catch (e) {}
  }

  function setFavicon(label) {
    try {
      var svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
        '<rect width="64" height="64" rx="12" fill="#312e2b"/>' +
        '<text x="32" y="42" text-anchor="middle" font-size="22" font-family="Arial" fill="#fff">' +
        label +
        '</text></svg>';
      var link = document.querySelector('link[rel*="icon"]') || document.createElement('link');
      link.rel = 'icon';
      link.href = 'data:image/svg+xml;base64,' + btoa(svg);
      document.head.appendChild(link);
    } catch (e) {}
  }

  // ====== LOOP ======
  var lastFen = null;
  function tick() {
    try {
      var fen = getFen();
      if (!fen || fen === lastFen) return;
      lastFen = fen;
      var side = sideToMove(fen);
      setTitle(side);
      setFavicon(side);
    } catch (e) {}
  }

  setInterval(tick, 500);
  tick();
})();
