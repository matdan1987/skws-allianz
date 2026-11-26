/* Texte der Seite – Deutsch und Englisch. Inhalte hier anpassen. */
var TEXTE = {
  de: {
    navUeber: 'Über uns', navFuehrung: 'Führung', navStaerke: 'Stärke', navMitglieder: 'Mitglieder', navBeitreten: 'Beitreten',
    heroKicker: 'Last War: Survival · Allianz',
    heroText: 'Wir spielen gemeinsam, planen Events zusammen und lassen niemanden zurück. Aktiv, international und gut organisiert.',
    heroCta: 'Squad melden', heroCta2: 'Mitglieder ansehen',
    kMitglieder: 'Mitglieder', kGesamt: 'Gesamt-Kampfkraft', kSchnitt: 'Ø stärkster Squad', kGemeldet: 'Werte gemeldet',
    ueberTitel: 'Über SKWS',
    ueber: [
      ['Gemeinsam stark', 'Wüstensturm und Schluchtsturm planen wir im Voraus – mit festen Teams, klaren Aufgaben und Taktikplänen für jeden.'],
      ['Mentoren für Neue', 'Neue Spieler bekommen einen Mentor an die Seite, der bei Aufbau, Helden und Events hilft.'],
      ['Faire Rotation', 'Bei Events kommen nicht immer dieselben dran. Wer sich einbringt, spielt mit.'],
      ['International', 'Bei uns spielen Leute aus vielen Ländern. Unsere Tools gibt es in neun Sprachen.']
    ],
    fuehrungTitel: 'Führung', fuehrungSub: 'R5 und R4 – eure Ansprechpartner',
    staerkeTitel: 'Stärke der Allianz', zahlenTitel: 'Allianz in Zahlen', zHeld: 'Ø Heldenkraft', zGorilla: 'Ø Gorilla-Level', zSumme: 'Ø Kampfkraft aller Squads je Spieler', zMentoren: 'Mentoren', zFuehrung: 'R5 und R4', typen: 'Truppentypen (stärkster Squad)',
    mitgliederTitel: 'Mitglieder', suche: 'Name suchen …',
    sortT1: 'Stärkster Squad', sortSumme: 'Alle Squads', sortName: 'Name', sortRang: 'Rang',
    filterAlle: 'Alle', filterFuehrung: 'Führung', filterMentor: 'Mentoren', filterNeu: 'Neu',
    neuTitel: 'Neu bei uns', neuLeer: 'In den letzten 14 Tagen ist niemand neu dazugekommen.',
    keineWerte: 'noch keine Werte', mentor: 'Mentor', neu: 'neu', held: 'Heldenkraft', gorilla: 'Gorilla',
    beitretenTitel: 'Lust mitzuspielen?',
    beitretenText: 'Bewirb dich im Spiel bei SKWS. Danach trägst du dich in der Squad-Meldung ein – dort meldest du deine Squads und meldest dich für Events an.',
    beitretenCta: 'Zur Squad-Meldung',
    laedt: 'Lade Allianzdaten …', fehler: 'Die Allianzdaten konnten gerade nicht geladen werden. Bitte später erneut versuchen.',
    stand: 'Stand', fuss: 'Daten live aus der SKWS-Squad-Meldung, nur lesend abgerufen.',
    typ: { tank: 'Panzer', aircraft: 'Flugzeug', missile: 'Raketenwerfer', mixed: 'Gemischt' },
    typKurz: { tank: 'Panzer', aircraft: 'Flugz.', missile: 'Rakete', mixed: 'Gem.' },
    mio: 'Mio.', mrd: 'Mrd.', spieler: 'Spieler'
  },
  en: {
    navUeber: 'About', navFuehrung: 'Leaders', navStaerke: 'Strength', navMitglieder: 'Members', navBeitreten: 'Join',
    heroKicker: 'Last War: Survival · Alliance',
    heroText: 'We play together, plan events together and leave no one behind. Active, international and well organised.',
    heroCta: 'Report your squads', heroCta2: 'See members',
    kMitglieder: 'Members', kGesamt: 'Total power', kSchnitt: 'Avg. strongest squad', kGemeldet: 'Values reported',
    ueberTitel: 'About SKWS',
    ueber: [
      ['Strong together', 'We plan Desert Storm and Canyon Storm ahead – with fixed teams, clear roles and a tactic plan for everyone.'],
      ['Mentors for newcomers', 'New players get a mentor who helps with base building, heroes and events.'],
      ['Fair rotation', 'Events are not always played by the same people. If you contribute, you play.'],
      ['International', 'Our players come from many countries. Our tools are available in nine languages.']
    ],
    fuehrungTitel: 'Leaders', fuehrungSub: 'R5 and R4 – your contacts',
    staerkeTitel: 'Alliance strength', zahlenTitel: 'Alliance in numbers', zHeld: 'Avg. hero power', zGorilla: 'Avg. gorilla level', zSumme: 'Avg. total squad power per player', zMentoren: 'Mentors', zFuehrung: 'R5 and R4', typen: 'Troop types (strongest squad)',
    mitgliederTitel: 'Members', suche: 'Search name …',
    sortT1: 'Strongest squad', sortSumme: 'All squads', sortName: 'Name', sortRang: 'Rank',
    filterAlle: 'All', filterFuehrung: 'Leaders', filterMentor: 'Mentors', filterNeu: 'New',
    neuTitel: 'New with us', neuLeer: 'Nobody new has joined in the last 14 days.',
    keineWerte: 'no values yet', mentor: 'Mentor', neu: 'new', held: 'Hero power', gorilla: 'Gorilla',
    beitretenTitel: 'Want to join?',
    beitretenText: 'Apply to SKWS in game. Then sign up on the squad page – that is where you report your squads and sign up for events.',
    beitretenCta: 'Go to squad page',
    laedt: 'Loading alliance data …', fehler: 'The alliance data could not be loaded right now. Please try again later.',
    stand: 'As of', fuss: 'Live data from the SKWS squad page, read-only.',
    typ: { tank: 'Tank', aircraft: 'Aircraft', missile: 'Missile', mixed: 'Mixed' },
    typKurz: { tank: 'Tank', aircraft: 'Air', missile: 'Missile', mixed: 'Mixed' },
    mio: 'M', mrd: 'B', spieler: 'players'
  }
};
var SQUAD_SEITE = 'https://matdan1987.github.io/skws-squads/';
