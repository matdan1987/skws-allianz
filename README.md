# SKWS – Skywalkers · Allianz-Webseite

Öffentliche Webseite der Last-War-Allianz SKWS – Skywalkers (Server #1858): Über uns, Wüstensturm & Schluchtsturm mit unserem Planungsablauf, Struktur und Führung, Vorteile, Allianz-Stärke (live, nur Summen), Tipps & Guides, Bienchen/Teufelchen & Schlachtruf-Generator, FAQ, Mitgliederliste und Beitreten – auf Deutsch und Englisch.

- Seite: https://matdan1987.github.io/skws-allianz/
- Squad-Meldung (Datenquelle): https://matdan1987.github.io/skws-squads/

## Daten – nur lesen

Die Seite holt ihre Daten live aus dem Supabase-Projekt der Squad-Meldung (`matdan1987/skws-squads`). Sie **schreibt nie** dorthin:

- `js/daten.js` erlaubt nur die Lese-Funktionen `get_init`, `profile_stats` und `get_avatars`. Jeder andere Aufruf wird abgelehnt.
- Kampfkraft, Heldenkraft und Gorilla-Level erscheinen nur als Allianz-Summen und -Durchschnitte – nie pro Spieler, damit Gegner keine Taktik daraus ableiten können.
- Pro Spieler werden nur Name, Rang (R5/R4), Mentor-Status und „neu“ gezeigt. Profilbilder nur für R5 und R4.
- E-Mail-Infos, Sprache und Bonus/Malus-Werte werden nicht angezeigt.

## Aufbau

- `index.html` – Seitengerüst
- `css/stil.css` – Gestaltung (gleiche Farben wie die Squad-Meldung)
- `js/texte.js` – alle Texte auf Deutsch und Englisch, dazu Server-Nummer und **Discord-Link** (`DISCORD = '…'`) ganz oben
- `js/daten.js` – Lesezugriff auf die Squad-Meldung
- `js/seite.js` – Darstellung, Suche, Filter, Sortierung
- `img/` – Emblem und Logo

Kein Build-Schritt nötig: GitHub Pages liefert die Dateien direkt aus (Branch `main`, Ordner `/`).
