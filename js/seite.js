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

  /* ---------- Texte & feste Inhalte ---------- */
  function wert(pfad) { return pfad.split('.').reduce(function (o, k) { return o && o[k]; }, T); }
  function leeren(id) { var e = $(id); e.innerHTML = ''; return e; }

  function texteSetzen() {
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-t]').forEach(function (e) { var v = wert(e.getAttribute('data-t')); if (typeof v === 'string') e.textContent = v; });
    document.querySelectorAll('.squadlink').forEach(function (a) { a.href = SQUAD_SEITE; a.target = '_blank'; a.rel = 'noopener'; });
    document.querySelectorAll('.discordlink').forEach(function (a) {
      if (DISCORD) { a.href = DISCORD; a.target = '_blank'; a.rel = 'noopener'; a.textContent = T.discordCta; a.classList.remove('aus'); }
      else { a.removeAttribute('href'); a.textContent = T.discordBald; a.classList.add('aus'); }
    });
    $('suche').placeholder = T.suche;
    $('sprache').textContent = LANG === 'de' ? 'EN' : 'DE';

    var b = leeren('badges'); T.badges.forEach(function (x) { b.appendChild(el('span', null, x)); });
    var u = leeren('ueberText'); T.ueberText.forEach(function (x) { u.appendChild(el('p', null, x)); });
    var f = leeren('fakten'); T.fakten.forEach(function (x) { var d = el('div'); d.appendChild(el('b', null, x[0])); d.appendChild(el('span', null, x[1])); f.appendChild(d); });

    var ev = leeren('eventKarten');
    T.events.forEach(function (x) { var k = el('div', 'karte event'); k.appendChild(el('div', 'icon', x.icon)); k.appendChild(el('h3', null, x.titel)); k.appendChild(el('p', null, x.text)); ev.appendChild(k); });
    var ab = leeren('ablauf');
    T.plan.forEach(function (x) { var li = el('li'); li.appendChild(el('b', null, x[0])); li.appendChild(el('span', null, x[1])); ab.appendChild(li); });

    var ro = leeren('rollen');
    T.rollen.forEach(function (x, i) {
      var k = el('div', 'rolle r' + i); var kopf = el('div', 'kopf');
      kopf.appendChild(el('b', null, x[0])); kopf.appendChild(el('span', 'anzahl', '')); k.appendChild(kopf);
      k.appendChild(el('div', 'was', x[1])); k.appendChild(el('p', null, x[2])); ro.appendChild(k);
    });

    var vo = leeren('vorteilKarten');
    T.vorteile.forEach(function (x) { var k = el('div', 'karte'); k.appendChild(el('div', 'icon', x[0])); k.appendChild(el('b', null, x[1])); k.appendChild(el('p', null, x[2])); vo.appendChild(k); });

    var gu = leeren('guideListe');
    T.guides.forEach(function (x, i) {
      var d = el('details', 'guide'); if (i === 0) d.open = true;
      d.appendChild(el('summary', null, x[0]));
      var ul = el('ul'); x[1].forEach(function (t) { ul.appendChild(el('li', null, t)); }); d.appendChild(ul); gu.appendChild(d);
    });

    var sp = leeren('spassKarten');
    T.spass.forEach(function (x) { var k = el('div', 'karte'); k.appendChild(el('div', 'icon', x[0])); k.appendChild(el('b', null, x[1])); k.appendChild(el('p', null, x[2])); sp.appendChild(k); });
    schlachtruf();

    var fq = leeren('faqListe');
    T.faq.forEach(function (x) { var d = el('details'); d.appendChild(el('summary', null, x[0])); d.appendChild(el('p', null, x[1])); fq.appendChild(d); });

    var sc = leeren('schritte'); T.schritte.forEach(function (x) { sc.appendChild(el('li', null, x)); });
  }

  function schlachtruf() {
    var alt = $('ruftext').textContent, neu;
    do { neu = T.rufe[Math.floor(Math.random() * T.rufe.length)]; } while (T.rufe.length > 1 && alt.indexOf(neu) !== -1);
    $('ruftext').textContent = LANG === 'de' ? '„' + neu + '“' : '“' + neu + '”';
  }

  function rollenZaehlen(sp) {
    var n = [sp.filter(function (s) { return s.rang === 'R5'; }).length, sp.filter(function (s) { return s.rang === 'R4'; }).length,
      sp.filter(function (s) { return s.mentor; }).length, sp.length];
    document.querySelectorAll('#rollen .anzahl').forEach(function (e, i) { e.textContent = n[i] != null ? zahl(n[i]) : ''; });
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
    kennzahlen(sp, su); fuehrung(sp); zahlenKarte(sp, su); typen(sp, su); liste(); rollenZaehlen(sp);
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
  $('rufKnopf').addEventListener('click', schlachtruf);
  $('suche').addEventListener('input', function () { if (DATEN) { liste(); avatareEinsetzen(); } });
  $('sort').addEventListener('change', function () { if (DATEN) { liste(); avatareEinsetzen(); } });
  $('filter').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    FILTER = b.getAttribute('data-f');
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('an', x === b); });
    if (DATEN) { liste(); avatareEinsetzen(); }
  });

  /* ---------- Start ---------- */
  texteSetzen(); $('status').textContent = T.laedt;
  Daten.laden().then(function (d) {
    DATEN = d; IMPORT = importDatum(d.spieler);
    $('status').textContent = ''; allesZeichnen();
    var mitBild = d.spieler.filter(function (s) { return s.avatar; }).map(function (s) { return s.name; });
    return Daten.avatare(mitBild).then(function (a) { AV = a; avatareEinsetzen(); });
  }).catch(function () {
    var s = $('status'); s.textContent = T.fehler; s.classList.add('fehler');
  });
})();
