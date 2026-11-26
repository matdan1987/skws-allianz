/* SKWS Allianz-Seite – Darstellung */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var LANG = (function () { try { return localStorage.getItem('skws_sprache') || ''; } catch (e) { return ''; } })()
    || ((navigator.language || 'de').slice(0, 2) === 'de' ? 'de' : 'en');
  var T = TEXTE[LANG];
  var DATEN = null, AV = {}, FILTER = 'alle';
  var RANG_ORDNUNG = { R5: 0, R4: 1 };
  var FARBE = { tank: 'var(--tank)', aircraft: 'var(--aircraft)', missile: 'var(--missile)', mixed: 'var(--mixed)' };

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function zahl(n, st) { return n.toLocaleString(LANG === 'de' ? 'de-DE' : 'en-GB', { minimumFractionDigits: st || 0, maximumFractionDigits: st || 0 }); }
  function mio(n) { return n >= 1000 ? zahl(n / 1000, 2) + ' ' + T.mrd : zahl(n, n >= 100 ? 0 : 1) + ' ' + T.mio; }

  /* ---------- Texte ---------- */
  function texteSetzen() {
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-t]').forEach(function (e) { var v = T[e.getAttribute('data-t')]; if (typeof v === 'string') e.textContent = v; });
    document.querySelectorAll('.squadlink').forEach(function (a) { a.href = SQUAD_SEITE; });
    $('suche').placeholder = T.suche;
    $('sprache').textContent = LANG === 'de' ? 'EN' : 'DE';
    var u = $('ueberKarten'); u.innerHTML = '';
    T.ueber.forEach(function (p) { var k = el('div', 'karte'); k.appendChild(el('b', null, p[0])); k.appendChild(el('p', null, p[1])); u.appendChild(k); });
  }

  /* ---------- Hilfen ---------- */
  function avatar(s, cls) {
    var d = el('div', 'av' + (cls ? ' ' + cls : ''));
    if (s.fuehrung) d.setAttribute('data-av', s.name);
    if (s.fuehrung && AV[s.name]) { var i = el('img'); i.src = AV[s.name]; i.alt = ''; d.appendChild(i); }
    else d.textContent = (Array.from(s.name.replace(/[^\p{L}\p{N}]/gu, ''))[0] || '?').toUpperCase();
    return d;
  }
  function rangEtikett(s) { return s.fuehrung ? el('span', 'rang ' + s.rang, s.rang) : null; }

  /* Beim ersten Import bekamen viele dasselbe Beitrittsdatum – das zählt nicht als „neu“ */
  var IMPORT = null;
  function importDatum(sp) {
    var z = {}; sp.forEach(function (s) { if (s.dabeiSeit) z[s.dabeiSeit] = (z[s.dabeiSeit] || 0) + 1; });
    var best = null; Object.keys(z).forEach(function (k) { if (z[k] > 5 && (!best || z[k] > z[best])) best = k; });
    return best;
  }
  function istNeu(s) { return s.dabeiSeit && s.dabeiSeit !== IMPORT && (Date.now() - new Date(s.dabeiSeit)) < 14 * 864e5; }

  /* ---------- Abschnitte ---------- */
  function kennzahlen(sp, su) {
    $('kM').textContent = zahl(sp.length);
    $('kG').textContent = mio(su.kraft);
    $('kS').textContent = su.gemeldet ? mio(su.t1 / su.gemeldet) : '–';
    $('kR').textContent = '+' + zahl(sp.filter(istNeu).length);
  }

  function fuehrung(sp) {
    var f = sp.filter(function (s) { return s.fuehrung; })
      .sort(function (a, b) { return RANG_ORDNUNG[a.rang] - RANG_ORDNUNG[b.rang] || a.name.localeCompare(b.name); });
    var box = $('fuehrungListe'); box.innerHTML = '';
    f.forEach(function (s) {
      var c = el('div', 'leiter' + (s.rang === 'R5' ? ' r5' : ''));
      c.appendChild(avatar(s));
      var k = el('div', 'k'); k.appendChild(el('div', 'n', s.name)); k.appendChild(rangEtikett(s));
      c.appendChild(k); box.appendChild(c);
    });
  }

  function zahlenKarte(sp, su) {
    var box = $('zahlen'); box.innerHTML = '';
    function feld(wert, text, breit) { var d = el('div', breit ? 'breit' : null); d.appendChild(el('b', null, wert)); d.appendChild(el('span', null, text)); box.appendChild(d); }
    feld(su.gemeldet ? mio(su.kraft / su.gemeldet) : '–', T.zSumme, true);
    feld(su.mitHeld ? mio(su.held / su.mitHeld) : '–', T.zHeld);
    feld(su.mitGorilla ? zahl(su.gorilla / su.mitGorilla, 1) : '–', T.zGorilla);
    feld(zahl(sp.filter(function (s) { return s.fuehrung; }).length), T.zFuehrung);
    feld(zahl(sp.filter(function (s) { return s.mentor; }).length), T.zMentoren);
  }

  function typen(sp, su) {
    var z = su.typen, n = su.gemeldet;
    var box = $('typen'); box.innerHTML = '';
    Object.keys(z).sort(function (a, b) { return z[b] - z[a]; }).forEach(function (k) {
      var r = el('div', 'typ'); r.appendChild(el('span', null, T.typ[k] || k));
      var sp2 = el('div', 'spur'), i = el('i'); i.style.width = (n ? z[k] / n * 100 : 0) + '%'; i.style.background = FARBE[k];
      sp2.appendChild(i); r.appendChild(sp2); r.appendChild(el('b', null, (n ? Math.round(z[k] / n * 100) : 0) + ' %')); box.appendChild(r);
    });
    var neu = sp.filter(istNeu), nb = $('neu'); nb.innerHTML = '';
    if (!neu.length) { nb.appendChild(el('div', 'leer', T.neuLeer)); return; }
    var l = el('div', 'neuliste'); neu.forEach(function (s) { l.appendChild(el('span', null, s.name)); }); nb.appendChild(l);
  }

  function liste() {
    var q = $('suche').value.trim().toLowerCase(), sort = $('sort').value;
    var sp = DATEN.spieler.filter(function (s) {
      if (q && s.name.toLowerCase().indexOf(q) === -1) return false;
      if (FILTER === 'fuehrung') return s.fuehrung;
      if (FILTER === 'mentor') return s.mentor;
      if (FILTER === 'neu') return istNeu(s);
      return true;
    });
    sp.sort(function (a, b) {
      if (sort === 'name') return a.name.localeCompare(b.name);
      var ra = a.fuehrung ? RANG_ORDNUNG[a.rang] : (a.mentor ? 2 : 3), rb = b.fuehrung ? RANG_ORDNUNG[b.rang] : (b.mentor ? 2 : 3);
      return ra - rb || a.name.localeCompare(b.name);
    });
    var box = $('liste'); box.innerHTML = '';
    sp.forEach(function (s) {
      var c = el('div', 'mitglied'), kopf = el('div', 'kopf');
      kopf.appendChild(avatar(s));
      var k = el('div', 'k'); k.appendChild(el('div', 'n', s.name));
      var z = el('div'); var r = rangEtikett(s); if (r) z.appendChild(r);
      if (s.mentor) z.appendChild(el('span', 'etikett', T.mentor));
      if (istNeu(s)) z.appendChild(el('span', 'etikett neu', T.neu));
      k.appendChild(z); kopf.appendChild(k);
      c.appendChild(kopf); box.appendChild(c);
    });
  }

  function allesZeichnen() {
    if (!DATEN) return;
    var sp = DATEN.spieler;
    var su = DATEN.summe;
    kennzahlen(sp, su); fuehrung(sp); zahlenKarte(sp, su); typen(sp, su); liste();
    $('stand').textContent = '· ' + T.stand + ' ' + DATEN.geladen.toLocaleString(LANG === 'de' ? 'de-DE' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' });
  }

  function avatareEinsetzen() {
    document.querySelectorAll('[data-av]').forEach(function (d) {
      var n = d.getAttribute('data-av'); if (!AV[n] || d.querySelector('img')) return;
      d.textContent = ''; var i = el('img'); i.src = AV[n]; i.alt = ''; d.appendChild(i);
    });
  }

  /* ---------- Bedienung ---------- */
  $('sprache').addEventListener('click', function () {
    LANG = LANG === 'de' ? 'en' : 'de'; T = TEXTE[LANG];
    try { localStorage.setItem('skws_sprache', LANG); } catch (e) {}
    texteSetzen(); if (DATEN) allesZeichnen(); else $('status').textContent = T.laedt; avatareEinsetzen();
  });
  $('suche').addEventListener('input', function () { if (DATEN) { liste(); avatareEinsetzen(); } });
  $('sort').addEventListener('change', function () { if (DATEN) { liste(); avatareEinsetzen(); } });
  $('filter').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    FILTER = b.getAttribute('data-f');
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('an', x === b); });
    if (DATEN) { liste(); avatareEinsetzen(); }
  });

  /* ---------- Start ---------- */
  texteSetzen();
  Daten.laden().then(function (d) {
    DATEN = d; IMPORT = importDatum(d.spieler);
    $('status').textContent = ''; allesZeichnen();
    var mitBild = d.spieler.filter(function (s) { return s.avatar; }).map(function (s) { return s.name; });
    return Daten.avatare(mitBild).then(function (a) { AV = a; avatareEinsetzen(); });
  }).catch(function () {
    var s = $('status'); s.textContent = T.fehler; s.classList.add('fehler');
  });
})();
