/* SKWS Allianz-Seite – Datenzugriff (NUR LESEN)
 *
 * Diese Seite liest die Daten der Squad-Meldung (matdan1987/skws-squads).
 * Sie schreibt NIEMALS dorthin. Erlaubt sind ausschließlich die drei
 * Lese-Funktionen unten; jeder andere Aufruf wird hier abgelehnt.
 */
var Daten = (function () {
  var URL = 'https://ulwuoxfglmlcdppdegml.supabase.co/rest/v1/rpc/';
  var KEY = 'sb_publishable_f9uikP8ZEHD7leJtckyKbg_E-jLm_Nn';
  var NUR_LESEN = ['get_init', 'profile_stats', 'get_avatars'];

  function lies(fn, body) {
    if (NUR_LESEN.indexOf(fn) === -1) return Promise.reject(new Error('Nicht erlaubt: ' + fn));
    return fetch(URL + fn, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  /* Öffentlich gezeigt werden nur Allianz-Summen. Pro Spieler bleiben nur Name, Rang,
   * Mentor-Status und Beitrittsdatum – keine Squad-Werte, keine Heldenkraft, kein Gorilla.
   * Profilbilder nur für R5/R4. */
  function aufbereiten(init, stats) {
    var rk = init.rk || {}, en = init.entries || {}, st = stats || {}, av = init.av || {};
    var summe = { kraft: 0, t1: 0, held: 0, gorilla: 0, gemeldet: 0, mitHeld: 0, mitGorilla: 0,
      typen: { tank: 0, aircraft: 0, missile: 0, mixed: 0 } };
    var spieler = (init.members || []).map(function (name) {
      var e = en[name], s = st[name] || {}, rang = rk[name] || '';
      var squads = e && Array.isArray(e.squads) ? e.squads.filter(function (q) { return q && q.power; }) : [];
      if (squads.length) {
        summe.gemeldet++;
        summe.t1 += Number(squads[0].power) || 0;
        squads.forEach(function (q) { summe.kraft += Number(q.power) || 0; });
        var t = squads[0].type || 'mixed'; summe.typen[t] = (summe.typen[t] || 0) + 1;
      }
      if (e && e.hero) { summe.held += Number(e.hero); summe.mitHeld++; }
      if (e && e.gorilla) { summe.gorilla += Number(e.gorilla); summe.mitGorilla++; }
      var fuehrung = rang === 'R5' || rang === 'R4';
      return { name: name, rang: rang, fuehrung: fuehrung, mentor: s.role === 'mentor',
        dabeiSeit: s.jd || null, avatar: fuehrung && !!av[name] };
    });
    return { spieler: spieler, summe: summe, geladen: new Date() };
  }

  function laden() {
    return Promise.all([lies('get_init'), lies('profile_stats').catch(function () { return {}; })])
      .then(function (r) { return aufbereiten(r[0] || {}, r[1]); });
  }

  function avatare(namen) {
    var stuecke = [];
    for (var i = 0; i < namen.length; i += 15) stuecke.push(namen.slice(i, i + 15));
    var out = {};
    return Promise.all(stuecke.map(function (c) {
      return lies('get_avatars', { p_names: c }).then(function (r) {
        Object.keys(r || {}).forEach(function (n) { if (r[n] && r[n].d) out[n] = r[n].d; });
      }).catch(function () {});
    })).then(function () { return out; });
  }

  return { laden: laden, avatare: avatare };
})();
