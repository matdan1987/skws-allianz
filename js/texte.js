/* ============================================================
 * SKWS Allianz-Seite – alle Texte (Deutsch / Englisch)
 * Hier kannst du Inhalte anpassen, ohne den Code anzufassen.
 * ============================================================ */

/* Einladungslink zum Discord – leer lassen, solange es keinen gibt */
var DISCORD = '';
var SQUAD_SEITE = 'https://matdan1987.github.io/skws-squads/';
var SERVER = '1858';

var TEXTE = {
  de: {
    nav: { ueber: 'Über uns', events: 'Events', struktur: 'Struktur', vorteile: 'Vorteile', guides: 'Guides', faq: 'FAQ', mitglieder: 'Mitglieder', beitreten: 'Beitreten' },

    heroKicker: 'Last War: Survival · Server #' + SERVER,
    heroText: 'Die zweitstärkste Allianz auf Server ' + SERVER + '. Überwiegend deutschsprachig, international aufgestellt – und bei Wüstensturm und Schluchtsturm mit voller Mannschaft dabei.',
    badges: ['🌍 Server #' + SERVER, '🥈 Platz 2 auf dem Server', '🇩🇪 Deutsch + international', '💬 Eigener Discord'],
    heroCta: 'Jetzt beitreten', discordCta: 'Zum Discord', discordBald: 'Discord-Link folgt',
    kMitglieder: 'Mitglieder', kGesamt: 'Gesamt-Kampfkraft', kSchnitt: 'Ø stärkster Squad', kNeu: 'Neu in 14 Tagen',

    ueberTitel: 'Über uns',
    ueberText: [
      'Wir sind SKWS – Skywalkers, auf Server ' + SERVER + ' die Nummer zwei. Bei uns treffen sich Spieler, die gerne gemeinsam etwas erreichen: Events gewinnen, stärker werden und dabei Spaß haben.',
      'Unsere Allianz-Sprache ist Deutsch. Trotzdem spielen bei uns viele aus anderen Ländern mit – im Chat wird auch Englisch gesprochen, und unsere Tools gibt es in neun Sprachen. Wer mitmacht und sich an Absprachen hält, ist bei uns richtig.'
    ],
    fakten: [
      ['#' + SERVER, 'unser Server'],
      ['Platz 2', 'stärkste Allianzen auf dem Server'],
      ['9 Sprachen', 'in Squad-Meldung und App'],
      ['2 Teams', 'pro Wüstensturm und Schluchtsturm']
    ],

    eventsTitel: 'Wüstensturm & Schluchtsturm',
    eventsSub: 'Die großen Allianz-Events sind unser Herzstück. Wir sind regelmäßig mit zwei Teams dabei.',
    events: [
      { icon: '🏜️', titel: 'Wüstensturm', text: 'Allianz gegen Allianz um Ölraffinerien, Feldlazarette, Tech-Zentrum, Infozentrum, Waffenlager und das Atomsilo. Jeder Stammspieler bekommt eine feste Aufgabe – für den Start, ab Minute 10 und ab Minute 13.' },
      { icon: '🧪', titel: 'Schluchtsturm', text: 'Kampf um Viruslabor, Energieturm, Rechenzentren, Serumfabriken, Abwehrsysteme und Probenlager. Unser Plan teilt das Event in drei Phasen: Start, ab Minute 7 und ab Minute 14 – inklusive gemeinsamem Sammelangriff.' }
    ],
    planTitel: 'So planen wir ein Event',
    plan: [
      ['Anmeldung', 'Du meldest dich in der Squad-Meldung an: als Stammspieler oder Ersatz, für Team A, Team B oder beide Zeiten.'],
      ['Einteilung', 'R4/R5 stellen die Teams zusammen. Mit Rotation, damit nicht immer dieselben spielen – starke Spieler und R4 sind fest gesetzt.'],
      ['Dein Taktikplan', 'Jeder bekommt seinen persönlichen Plan: welches Gebäude, in welcher Phase, mit welcher Aufgabe – auf Wunsch als Bild.'],
      ['Erinnerung', 'Die App erinnert dich vor Anmeldeschluss und etwa 30 Minuten vor deinem Einsatz.'],
      ['Einsatz', 'Alle halten sich an den Plan. Ersatzspieler stehen bereit und rücken nach, sobald ein Platz frei wird.']
    ],

    strukturTitel: 'Struktur', strukturSub: 'Klare Rollen, kurze Wege.',
    rollen: [
      ['R5', 'Allianzleitung', 'Führt die Allianz, vertritt uns auf dem Server und hat das letzte Wort.'],
      ['R4', 'Offiziere', 'Planen Events, teilen die Teams ein, kümmern sich um Neue und leiten Gruppen.'],
      ['Mentoren', 'Ansprechpartner', 'Betreuen eine kleine Gruppe – vor allem neue Spieler – bei Aufbau, Helden und Events.'],
      ['Mitglieder', 'Das Rückgrat', 'Jeder gehört zu einer Mentorengruppe und hat damit immer jemanden zum Fragen.']
    ],
    fuehrungTitel: 'Unsere Führung', fuehrungSub: 'R5 und R4 – eure Ansprechpartner im Spiel',

    vorteileTitel: 'Warum SKWS?',
    vorteile: [
      ['🧭', 'Mentor an deiner Seite', 'Neue bekommen einen festen Ansprechpartner statt im Chat unterzugehen.'],
      ['🔄', 'Faire Event-Plätze', 'Durch Rotation kommen nicht immer dieselben dran. Wer sich einbringt, spielt mit.'],
      ['🗺️', 'Persönlicher Taktikplan', 'Kein Chaos im Event: Du weißt vorher genau, was du wann tun sollst.'],
      ['📱', 'Eigene Tools & App', 'Squad-Meldung, Event-Anmeldung und Erinnerungen – im Browser oder als Android-App, in 9 Sprachen.'],
      ['📻', 'Allianz-Funk', 'Shoutboxen für alle, für Mentoren und für R4/R5 – plus Nachrichten mit Lesebestätigung.'],
      ['🏖️', 'Abwesenheit ohne Stress', 'Urlaub oder krank? Einfach eintragen – fürs Fehlen in der Zeit gibt es keinen Malus.'],
      ['🏆', 'Ruhmeshalle', 'Spieler des Monats, Erfolge und Sticker – Einsatz wird bei uns gesehen.'],
      ['💬', 'Discord-Community', 'Absprachen, Fragen und Quatschen auch außerhalb des Spiels.']
    ],

    staerkeTitel: 'Stärke der Allianz', staerkeSub: 'Live aus unserer Squad-Meldung – nur Allianz-Summen, keine Einzelwerte.',
    zahlenTitel: 'Allianz in Zahlen', zHeld: 'Ø Heldenkraft', zGorilla: 'Ø Gorilla-Level', zSumme: 'Ø Kampfkraft aller Squads je Spieler', zMentoren: 'Mentoren', zFuehrung: 'R5 und R4',
    typen: 'Truppentypen (stärkster Squad)', neuTitel: 'Neu bei uns', neuLeer: 'In den letzten 14 Tagen ist niemand neu dazugekommen.',

    guidesTitel: 'Tipps & Guides', guidesSub: 'Das Wichtigste für Neue und alle, die es auffrischen wollen.',
    guides: [
      ['⚔️ Squads richtig aufbauen', [
        'Stell Helden desselben Truppentyps zusammen – gleiche Typen im Squad bringen einen Formationsbonus.',
        'Konzentrier deine Ressourcen zuerst auf T1, deinen stärksten Squad. Ein starker Squad bringt im Event mehr als vier mittelmäßige.',
        'Trag deine Squad-Werte regelmäßig in der Squad-Meldung ein. Nur so kann die Führung dich passend einplanen.'
      ]],
      ['🏜️ Wüstensturm – deine Aufgabe', [
        'Lies vor dem Event deinen persönlichen Plan: Gebäude und Aufgabe für Start, ab Minute 10 und ab Minute 13.',
        'Bleib an deinem Gebäude. Wer eigenmächtig losläuft, reißt Lücken in die Verteidigung.',
        'Als Ersatz: online und bereit sein. Wird ein Platz frei, übernimmst du genau die Aufgabe des Ausgefallenen.'
      ]],
      ['🧪 Schluchtsturm – deine Aufgabe', [
        'Drei Phasen: Start (0–7 Min.), ab Minute 7 und ab Minute 14. Neue Gebäude öffnen im Lauf des Events – erobere sie laut Plan, sobald sie aufgehen.',
        'Beim Sammelangriff gilt: rechtzeitig am Treffpunkt sein und gemeinsam angreifen, nicht einzeln.',
        'Wer die Basis verteidigt, sammelt nebenbei Punkte-Kisten und Energie ein.'
      ]],
      ['📅 Anmelden, abmelden, abwesend', [
        'Melde dich für jedes Event an – auch ein „kann nicht“ hilft bei der Planung.',
        'Trag Urlaub oder Krankheit als Abwesenheit ein. Dann gibt es fürs Fehlen keinen Malus.',
        'Wer zugesagt hat und unentschuldigt fehlt, bekommt ein Teufelchen – fair ist, wer Bescheid sagt.'
      ]],
      ['🤝 Gemeinsam stärker', [
        'Halte dich an die Absprachen zur VS-Woche und zur Sparwoche – die Führung sagt rechtzeitig, was gilt.',
        'Spende Zugtickets, wenn du kannst. Davon profitiert die ganze Allianz.',
        'Frag deinen Mentor, bevor du große Ressourcen ausgibst. Zwei Minuten Rat sparen oft Wochen.'
      ]],
      ['📱 Squad-Meldung & App', [
        'In der Squad-Meldung trägst du deine Werte ein, meldest dich für Events an und siehst deinen Einsatz.',
        'Mit der Android-App bekommst du Erinnerungen aufs Handy – vor Anmeldeschluss und vor deinem Einsatz.',
        'Im Funk erreichst du alle, deine Mentorengruppe oder die Führung.'
      ]]
    ],

    spassTitel: 'Bienchen, Teufelchen & Co.', spassSub: 'Ein bisschen Spaß muss sein.',
    spass: [
      ['🐝', 'Bienchen', 'Wer sich besonders einbringt, bekommt Bienchen. Von der „Larve“ geht es über das „Fleißige Bienchen“ bis zum „Legendären Schwarm“.'],
      ['😈', 'Teufelchen', 'Unentschuldigt gefehlt? Dann gibt es ein Teufelchen. Wer es übertreibt, steigt vom „Kleinen Teufel“ zum „Höllenfürsten“ auf – lieber nicht.'],
      ['🎖️', 'Erfolge', '„Wüstenfuchs“, „Schluchtenläufer“, „Gorilla-Flüsterer“ oder „Weiße Weste“ – im Profil sammelst du Erfolge und Sticker.'],
      ['🎁', 'Geschenke im Funk', 'Bei uns verschickt man sich virtuell eine Runde Bier, Pizza, einen Glücksklee – oder gleich einen Drachen.']
    ],
    rufTitel: 'Schlachtruf-Generator', rufKnopf: 'Neuer Schlachtruf',
    rufe: ['Möge die Macht mit den Skywalkers sein!', 'Kein Silo bleibt unbesetzt!', 'Raffinerie halten – bis Minute 13!', 'Team A, Team B – ein Team!', 'Wer zu spät kommt, den holt der Gorilla!', 'Erst der Plan, dann der Ruhm!', 'Bienchen sammeln, Teufelchen meiden!', 'Um 13:30 sammeln, um 14:00 zuschlagen!', 'Panzer vor, Skywalkers voran!', 'Ein Squad, ein Ziel, ein Sieg!', 'Wir halten, was wir erobern!', 'Kaffee holen, Atomsilo nehmen!'],

    faqTitel: 'FAQ',
    faq: [
      ['Wie trete ich SKWS bei?', 'Bewirb dich im Spiel bei SKWS auf Server ' + SERVER + '. Nach der Aufnahme trägst du dich in der Squad-Meldung ein. Unten auf der Seite findest du die Schritte.'],
      ['Muss ich Deutsch sprechen?', 'Unsere Allianz-Sprache ist Deutsch, wir sind aber international. Mit Englisch kommst du gut zurecht, und unsere Tools gibt es in neun Sprachen.'],
      ['Gibt es eine Mindest-Kampfkraft?', 'Sprich die Führung im Spiel an. Aktivität und Teamgeist zählen bei uns genauso wie Zahlen.'],
      ['Muss ich bei jedem Event mitspielen?', 'Nein. Du meldest dich an, wenn du kannst. Durch die Rotation kommen alle mal dran – und wer abwesend ist, trägt das einfach ein.'],
      ['Was ist die Squad-Meldung?', 'Unser eigenes Tool: Dort trägst du deine Squad-Werte ein, meldest dich für Events an und siehst deinen persönlichen Taktikplan.'],
      ['Was macht ein Mentor?', 'Ein Mentor betreut eine kleine Gruppe und ist dein erster Ansprechpartner – bei Fragen zum Aufbau, zu Helden oder zu Events.'],
      ['Was sind Bienchen und Teufelchen?', 'Bienchen gibt es für besonderen Einsatz, Teufelchen fürs unentschuldigte Fehlen. Sie wirken sich zeitweise auf die Event-Einteilung aus.'],
      ['Wer sieht meine Squad-Werte?', 'Nur die Allianz-Führung zur Planung. Auf dieser öffentlichen Seite zeigen wir bewusst keine Einzelwerte – nur Summen für die ganze Allianz.'],
      ['Haben wir einen Discord?', 'Ja. Den Einladungslink bekommst du von der Führung oder über den Knopf auf dieser Seite.']
    ],

    mitgliederTitel: 'Mitglieder', suche: 'Name suchen …', sortRang: 'Rang', sortName: 'Name',
    filterAlle: 'Alle', filterFuehrung: 'Führung', filterMentor: 'Mentoren', filterNeu: 'Neu',
    mentor: 'Mentor', neu: 'neu',

    beitretenTitel: 'Lust mitzuspielen?', beitretenText: 'So wirst du ein Skywalker:',
    schritte: [
      'Bewirb dich im Spiel bei SKWS auf Server ' + SERVER + '.',
      'Komm in unseren Discord und sag Hallo.',
      'Trag dich in der Squad-Meldung ein und meld deine Squads.',
      'Dein Mentor meldet sich – willkommen bei den Skywalkers!'
    ],
    squadCta: 'Zur Squad-Meldung',

    laedt: 'Lade Allianzdaten …', fehler: 'Die Live-Daten konnten gerade nicht geladen werden. Bitte später erneut versuchen.',
    stand: 'Stand', fuss: 'Live-Zahlen aus der SKWS-Squad-Meldung, nur lesend abgerufen.',
    typ: { tank: 'Panzer', aircraft: 'Flugzeug', missile: 'Raketenwerfer', mixed: 'Gemischt' },
    mio: 'Mio.', mrd: 'Mrd.'
  },

  en: {
    nav: { ueber: 'About', events: 'Events', struktur: 'Structure', vorteile: 'Benefits', guides: 'Guides', faq: 'FAQ', mitglieder: 'Members', beitreten: 'Join' },

    heroKicker: 'Last War: Survival · Server #' + SERVER,
    heroText: 'The second strongest alliance on server ' + SERVER + '. Mostly German-speaking, international at heart – and out in full force for Desert Storm and Canyon Storm.',
    badges: ['🌍 Server #' + SERVER, '🥈 #2 on the server', '🇩🇪 German + international', '💬 Our own Discord'],
    heroCta: 'Join us', discordCta: 'Join our Discord', discordBald: 'Discord link coming soon',
    kMitglieder: 'Members', kGesamt: 'Total power', kSchnitt: 'Avg. strongest squad', kNeu: 'New in 14 days',

    ueberTitel: 'About us',
    ueberText: [
      'We are SKWS – Skywalkers, number two on server ' + SERVER + '. We are players who like to achieve things together: win events, grow stronger and have fun along the way.',
      'Our alliance language is German, but many of us come from other countries – English is spoken in chat too, and our tools are available in nine languages. If you take part and stick to what we agree on, you will fit right in.'
    ],
    fakten: [
      ['#' + SERVER, 'our server'],
      ['#2', 'strongest alliances on the server'],
      ['9 languages', 'in our squad page and app'],
      ['2 teams', 'per Desert Storm and Canyon Storm']
    ],

    eventsTitel: 'Desert Storm & Canyon Storm',
    eventsSub: 'The big alliance events are at the heart of what we do. We regularly field two teams.',
    events: [
      { icon: '🏜️', titel: 'Desert Storm', text: 'Alliance vs. alliance for oil refineries, field hospitals, tech center, info center, arsenal and the nuclear silo. Every starter gets a fixed task – for the start, from minute 10 and from minute 13.' },
      { icon: '🧪', titel: 'Canyon Storm', text: 'The fight for the virus lab, power tower, data centers, serum factories, defense systems and sample warehouses. Our plan splits the event into three phases – start, from minute 7 and from minute 14 – including a joint rally.' }
    ],
    planTitel: 'How we plan an event',
    plan: [
      ['Sign-up', 'You sign up on our squad page: as starter or substitute, for Team A, Team B or both times.'],
      ['Line-up', 'R4/R5 build the teams – with rotation so it is not always the same people. Very strong players and R4 are fixed.'],
      ['Your tactic plan', 'Everyone gets a personal plan: which building, which phase, which task – as an image if you like.'],
      ['Reminder', 'The app reminds you before the sign-up deadline and about 30 minutes before your assignment.'],
      ['Battle', 'Everyone sticks to the plan. Substitutes stand by and step in as soon as a spot opens up.']
    ],

    strukturTitel: 'Structure', strukturSub: 'Clear roles, short paths.',
    rollen: [
      ['R5', 'Alliance lead', 'Leads the alliance, represents us on the server and has the final say.'],
      ['R4', 'Officers', 'Plan events, set the line-ups, look after newcomers and lead groups.'],
      ['Mentors', 'Go-to people', 'Look after a small group – especially new players – with base building, heroes and events.'],
      ['Members', 'The backbone', 'Everyone belongs to a mentor group and always has someone to ask.']
    ],
    fuehrungTitel: 'Our leadership', fuehrungSub: 'R5 and R4 – your contacts in game',

    vorteileTitel: 'Why SKWS?',
    vorteile: [
      ['🧭', 'A mentor by your side', 'Newcomers get a fixed contact instead of getting lost in chat.'],
      ['🔄', 'Fair event spots', 'Thanks to rotation it is not always the same people. If you contribute, you play.'],
      ['🗺️', 'Personal tactic plan', 'No chaos in events: you know in advance exactly what to do and when.'],
      ['📱', 'Our own tools & app', 'Squad reports, event sign-ups and reminders – in the browser or as an Android app, in 9 languages.'],
      ['📻', 'Alliance radio', 'Shoutboxes for everyone, for mentors and for R4/R5 – plus messages with read receipts.'],
      ['🏖️', 'Away without stress', 'On holiday or ill? Just mark it – there is no penalty for missing events during that time.'],
      ['🏆', 'Hall of Fame', 'Player of the month, achievements and stickers – effort gets noticed here.'],
      ['💬', 'Discord community', 'Planning, questions and chatting outside the game too.']
    ],

    staerkeTitel: 'Alliance strength', staerkeSub: 'Live from our squad page – alliance totals only, no individual values.',
    zahlenTitel: 'Alliance in numbers', zHeld: 'Avg. hero power', zGorilla: 'Avg. gorilla level', zSumme: 'Avg. total squad power per player', zMentoren: 'Mentors', zFuehrung: 'R5 and R4',
    typen: 'Troop types (strongest squad)', neuTitel: 'New with us', neuLeer: 'Nobody new has joined in the last 14 days.',

    guidesTitel: 'Tips & guides', guidesSub: 'The essentials for newcomers and anyone who wants a refresher.',
    guides: [
      ['⚔️ Building your squads', [
        'Put heroes of the same troop type together – matching types in a squad give a formation bonus.',
        'Focus your resources on T1, your strongest squad, first. One strong squad does more in events than four average ones.',
        'Report your squad values regularly on the squad page. That is how leadership can plan you in properly.'
      ]],
      ['🏜️ Desert Storm – your job', [
        'Read your personal plan before the event: building and task for the start, from minute 10 and from minute 13.',
        'Stay at your building. Running off on your own leaves gaps in the defense.',
        'As a substitute: be online and ready. If a spot opens, you take over exactly that player’s task.'
      ]],
      ['🧪 Canyon Storm – your job', [
        'Three phases: start (min 0–7), from minute 7 and from minute 14. New buildings open during the event – capture them as planned as soon as they open.',
        'For the rally: be at the meeting point on time and attack together, not one by one.',
        'Base defenders collect point boxes and energy on the side.'
      ]],
      ['📅 Sign up, cancel, away', [
        'Answer every event sign-up – even a “can’t make it” helps planning.',
        'Mark holidays or illness as away. Then missing an event brings no penalty.',
        'If you commit and do not show up without notice, you get a devil – fair play means letting us know.'
      ]],
      ['🤝 Stronger together', [
        'Follow what we agree on for VS week and saving week – leadership tells you in time what applies.',
        'Donate train tickets when you can. The whole alliance benefits.',
        'Ask your mentor before spending big resources. Two minutes of advice often save weeks.'
      ]],
      ['📱 Squad page & app', [
        'On the squad page you report your values, sign up for events and see your assignment.',
        'The Android app sends reminders to your phone – before deadlines and before your assignment.',
        'Use the radio to reach everyone, your mentor group or leadership.'
      ]]
    ],

    spassTitel: 'Bees, devils & more', spassSub: 'A bit of fun is part of it.',
    spass: [
      ['🐝', 'Bees', 'Go the extra mile and you earn bees. From “Larva” via “Busy Bee” all the way up to “Legendary Swarm”.'],
      ['😈', 'Devils', 'Missed an event without notice? That is a devil. Overdo it and you rise from “Little Devil” to “Lord of Hell” – better not.'],
      ['🎖️', 'Achievements', '“Desert Fox”, “Canyon Runner”, “Gorilla Whisperer” or “Clean Slate” – collect achievements and stickers in your profile.'],
      ['🎁', 'Gifts on the radio', 'We send each other virtual rounds of beer, pizza, a lucky clover – or even a dragon.']
    ],
    rufTitel: 'Battle cry generator', rufKnopf: 'New battle cry',
    rufe: ['May the force be with the Skywalkers!', 'No silo left unclaimed!', 'Hold the refinery – until minute 13!', 'Team A, Team B – one team!', 'Late again? The gorilla is coming for you!', 'First the plan, then the glory!', 'Collect bees, avoid devils!', 'Rally at 13:30, strike at 14:00!', 'Tanks forward, Skywalkers onward!', 'One squad, one goal, one win!', 'We hold what we capture!', 'Grab a coffee, take the silo!'],

    faqTitel: 'FAQ',
    faq: [
      ['How do I join SKWS?', 'Apply to SKWS in game on server ' + SERVER + '. Once accepted, sign up on our squad page. The steps are at the bottom of this page.'],
      ['Do I need to speak German?', 'Our alliance language is German, but we are international. English works fine, and our tools are available in nine languages.'],
      ['Is there a minimum power?', 'Talk to leadership in game. Activity and team spirit count just as much as numbers.'],
      ['Do I have to play every event?', 'No. Sign up when you can. Rotation gives everyone a turn – and if you are away, just mark it.'],
      ['What is the squad page?', 'Our own tool: report your squad values, sign up for events and see your personal tactic plan.'],
      ['What does a mentor do?', 'A mentor looks after a small group and is your first contact – for base building, heroes or events.'],
      ['What are bees and devils?', 'Bees reward special effort, devils are for missing events without notice. Both affect event line-ups for a while.'],
      ['Who can see my squad values?', 'Only alliance leadership, for planning. On this public page we deliberately show no individual values – only alliance totals.'],
      ['Do we have a Discord?', 'Yes. You get the invite link from leadership or via the button on this page.']
    ],

    mitgliederTitel: 'Members', suche: 'Search name …', sortRang: 'Rank', sortName: 'Name',
    filterAlle: 'All', filterFuehrung: 'Leaders', filterMentor: 'Mentors', filterNeu: 'New',
    mentor: 'Mentor', neu: 'new',

    beitretenTitel: 'Want to join?', beitretenText: 'How to become a Skywalker:',
    schritte: [
      'Apply to SKWS in game on server ' + SERVER + '.',
      'Join our Discord and say hi.',
      'Sign up on the squad page and report your squads.',
      'Your mentor gets in touch – welcome to the Skywalkers!'
    ],
    squadCta: 'Go to squad page',

    laedt: 'Loading alliance data …', fehler: 'The live data could not be loaded right now. Please try again later.',
    stand: 'As of', fuss: 'Live numbers from the SKWS squad page, read-only.',
    typ: { tank: 'Tank', aircraft: 'Aircraft', missile: 'Missile', mixed: 'Mixed' },
    mio: 'M', mrd: 'B'
  }
};
