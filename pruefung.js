/* A2.1 — Abschlusstest: Kapitel 1–6. Inhalt nach dem Prüfungsbogen (100 Punkte, 90 Minuten). */
window.PRUEFUNG = {
meta:{level:'A2.1', title:'Abschlusstest: Kapitel 1–6', ar:'الامتحان الشامل على الفصول الستة', minutes:90, total:100, pass:60},
teile:[

/* ================= TEIL 1 — WORTSCHATZ (30) ================= */
{key:'t1', n:1, name:'Wortschatz', ar:'الكلمات', pts:30,
 intro:'Teil 1 · Wortschatz — 30 Punkte · Kapitel 1–6',
 aufgaben:[

 {n:1, type:'gapbox', pts:12, title:'Ergänze die Sätze',
  de:'Schreib die Wörter in der richtigen Form.',
  ar:'كمل الجملة بالكلمة المناسبة من الصندوق. فيه كلمتين زيادة مش هتستعملهم.',
  box:['die Bewerbung','der Stundenplan','peinlich','das Zeugnis','sich freuen','die Haltestelle','einsam','das Gehalt','beantragen','die Überstunden','herunterladen','die Erfahrung','die Verspätung','absagen'],
  items:[
   {t:'In der Schule hatte ich jeden Tag sechs Stunden; mein ___ hing in der Klasse.', g:[['der stundenplan','stundenplan']]},
   {t:'Am Ende des Schuljahres bekommen alle Schüler ein ___ mit ihren Noten.', g:[['das zeugnis','zeugnis']]},
   {t:'Letzten Monat habe ich viele ___ gemacht, weil mein Chef krank war.', g:[['die überstunden','überstunden']]},
   {t:'Er musste den Termin beim Arzt leider ___, weil er bis acht arbeiten musste.', g:[['absagen']]},
   {t:'Das Foto von der Party war mir sehr ___ — alle haben es gesehen.', g:[['peinlich']]},
   {t:'Du kannst die Datei direkt auf der Webseite ___.', g:[['herunterladen']]},
   {t:'Seit er allein in der neuen Stadt wohnt, fühlt er sich oft ___.', g:[['einsam']]},
   {t:'Ich ___ mich riesig auf den Urlaub im Sommer.', g:[['freue','mich freue','freue mich']]},
   {t:'Für einen neuen Pass musst du einen Termin im Bürgeramt ___.', g:[['beantragen']]},
   {t:'Die ___ ist direkt vor dem Rathaus; du kannst mit der Linie 4 fahren.', g:[['die haltestelle','haltestelle']]},
   {t:'Der Zug nach Berlin hat heute zwanzig Minuten ___.', g:[['die verspätung','verspätung']]},
   {t:'Für diese Stelle braucht man viel ___ : mindestens drei Jahre im Beruf.', g:[['die erfahrung','erfahrung']]}
  ]},

 {n:2, type:'match', pts:10, title:'Welche Definition passt?',
  de:'Schreib den Buchstaben (a–l).',
  ar:'اكتب حرف التعريف الصح جنب الكلمة. فيه تعريفين زيادة.',
  defs:[
   {k:'a', t:'Ein Gespräch, in dem man um eine Stelle bittet.'},
   {k:'b', t:'Geld in kleinen Münzen.'},
   {k:'c', t:'Ein Text mit Fragen, den viele Leute beantworten.'},
   {k:'d', t:'Der Moment, in dem die Arbeit am Abend endet.'},
   {k:'e', t:'Ein Dokument, mit dem man offiziell um etwas bittet.'},
   {k:'f', t:'Eine Fahrt mit der Klasse, meistens für einige Tage.'},
   {k:'g', t:'Eine Gruppe für Sport oder Musik.'},
   {k:'h', t:'Eine Information über Lautsprecher im Bahnhof oder Zug.'},
   {k:'i', t:'Die Arbeitszeit am Morgen, am Nachmittag oder in der Nacht.'},
   {k:'j', t:'Ein Bild im Kopf von etwas, das früher passiert ist.'},
   {k:'k', t:'Die Prüfung am Ende der Schule.'},
   {k:'l', t:'Etwas, das man im Herzen spürt, z. B. Freude oder Angst.'}
  ],
  items:[
   {w:'das Abitur', a:'k'},
   {w:'die Klassenfahrt', a:'f'},
   {w:'der Verein', a:'g'},
   {w:'die Umfrage', a:'c'},
   {w:'das Gefühl', a:'l'},
   {w:'der Antrag', a:'e'},
   {w:'das Vorstellungsgespräch', a:'a'},
   {w:'der Feierabend', a:'d'},
   {w:'die Durchsage', a:'h'},
   {w:'die Schicht', a:'i'}
  ]},

 {n:3, type:'mix', pts:8, title:'Gegenteile und Wörter',
  de:'a) Schreib das Gegenteil. b) Was passt nicht?',
  ar:'في a اكتب عكس الكلمة، وفي b اشطب الكلمة اللي مش من نفس المجموعة.',
  parts:[
   {kind:'gap', label:'a) Das Gegenteil', items:[
    {t:'sauber ≠ ___', g:[['schmutzig']]},
    {t:'zustimmen ≠ ___', g:[['ablehnen']]},
    {t:'die Abfahrt ≠ ___', g:[['die ankunft','ankunft']]},
    {t:'der Norden ≠ ___', g:[['der süden','süden']]}
   ]},
   {kind:'choice', label:'b) Was passt nicht?', items:[
    {words:['der Laptop','das Tablet','das Smartphone','der Stundenplan'], a:'der Stundenplan'},
    {words:['die Straßenbahn','die U-Bahn','der Bus','das Zeugnis'], a:'das Zeugnis'},
    {words:['nervös','aufgeregt','gestresst','pünktlich'], a:'pünktlich'},
    {words:['der Antrag','das Formular','die Unterschrift','die Hochzeit'], a:'die Hochzeit'}
   ]}
  ]}
]},

/* ================= TEIL 2 — GRAMMATIK (40) ================= */
{key:'t2', n:2, name:'Grammatik', ar:'القواعد', pts:40,
 intro:'Teil 2 · Grammatik — 40 Punkte · Kapitel 1–6',
 aufgaben:[

 {n:4, type:'gap', pts:10, title:'Perfekt oder Präteritum?',
  de:'Setz das Verb in der richtigen Zeitform ein.',
  ar:'حط الفعل في المكان الصح. فيه أفعال بتاخد sein وفيه أفعال بتاخد haben.',
  items:[
   {t:'Letztes Jahr ___ ich in Hamburg ___. (arbeiten)', g:[['habe'],['gearbeitet']]},
   {t:'Wir ___ im Sommer nach Alexandria ___. (fahren)', g:[['sind'],['gefahren']]},
   {t:'Früher ___ ich oft ___. (reiten)', g:[['bin'],['geritten']]},
   {t:'Meine Eltern ___ 1998 ___. (heiraten)', g:[['haben'],['geheiratet']]},
   {t:'Ich ___ die Grundschule in Qalyubia ___. (besuchen)', g:[['habe'],['besucht']]},
   {t:'Er ___ die Prüfung leider nicht ___. (bestehen)', g:[['hat'],['bestanden']]},
   {t:'Wir ___ gestern den ganzen Tag zu Hause ___. (bleiben)', g:[['sind'],['geblieben']]},
   {t:'Damals ___ ich überhaupt keine Zeit. (haben)', g:[['hatte']]},
   {t:'2019 ___ wir zum ersten Mal in Wien. (sein)', g:[['waren']]},
   {t:'Sie ___ den Zug um acht ___. (verpassen)', g:[['hat'],['verpasst']]}
  ]},

 {n:5, type:'free', pts:10, title:'Verbinde die Sätze',
  de:'Schreib die ganzen Sätze.',
  ar:'وصل الجملتين بأداة الربط اللي بين القوسين، واكتب الجملة كلها. افتكر مكان الفعل في آخر الجملة.',
  items:[
   {t:'Ich komme nicht zur Party. Ich habe keine Zeit. (weil)', a:['ich komme nicht zur party weil ich keine zeit habe']},
   {t:'Er geht morgen zum Bürgeramt. Er muss seinen Pass verlängern. (weil)', a:['er geht morgen zum bürgeramt weil er seinen pass verlängern muss']},
   {t:'Sie ruft später zurück. Sie ist gerade außer Haus. (weil)', a:['sie ruft später zurück weil sie gerade außer haus ist']},
   {t:'Ich war total überrascht. Er hat die Prüfung bestanden. (dass)', a:['ich war total überrascht dass er die prüfung bestanden hat']},
   {t:'Meine Meinung ist klar. Handys machen das Leben leichter. (dass)', a:['meine meinung ist klar dass handys das leben leichter machen','meine meinung ist dass handys das leben leichter machen']},
   {t:'Ich bin immer nervös. Ich habe einen Termin beim Arzt. (wenn)', a:['ich bin immer nervös wenn ich einen termin beim arzt habe']},
   {t:'Er wird wütend. Sein Bruder nimmt seine Sachen ohne Frage. (wenn)', a:['er wird wütend wenn sein bruder seine sachen ohne frage nimmt']},
   {t:'Ich bin zufrieden. Ich habe endlich Feierabend. (wenn)', a:['ich bin zufrieden wenn ich endlich feierabend habe']},
   {t:'Sie ärgert sich. Ihr Freund postet private Fotos. (weil)', a:['sie ärgert sich weil ihr freund private fotos postet']},
   {t:'Ich habe die Einladung abgesagt. Ich muss am Samstag Überstunden machen. (weil)', a:['ich habe die einladung abgesagt weil ich am samstag überstunden machen muss']}
  ]},

 {n:6, type:'gap', pts:10, title:'Adjektive vor dem Nomen',
  de:'Schreib die Adjektivendung.',
  ar:'كمل النهاية الصح للصفة. لو بين القوسين أداة، اكتب الأداة والصفة مع بعض.',
  items:[
   {t:'Der ___ Mann am Schalter hat mir sofort geholfen. (freundlich)', g:[['freundliche']]},
   {t:'Ich habe mit ___ Unterlagen einen Termin bekommen. (die · wichtig)', g:[['den wichtigen']]},
   {t:'In der ___ Stadt gibt es viele Museen. (alt)', g:[['alten']]},
   {t:'Ich habe eine ___ Fahrkarte gekauft. (einfach)', g:[['einfache']]},
   {t:'Er arbeitet in einem ___ Büro. (groß)', g:[['großen']]},
   {t:'Mit ___ Gepäck bin ich zum Gleis gegangen. (mein · schwer)', g:[['meinem schweren']]},
   {t:'Sie hat für ___ Kollegen einen Kuchen gebacken. (ihr · neu)', g:[['ihren neuen']]},
   {t:'Wir wohnen in einer ___ Wohnung. (klein)', g:[['kleinen']]},
   {t:'Der Zug fährt von ___ Gleis. (das · dritte)', g:[['dem dritten']]},
   {t:'Ich brauche noch eine ___ Bescheinigung. (neu)', g:[['neue']]}
  ]},

 {n:7, type:'gap', pts:10, title:'Alles gemischt',
  de:'Ergänze die Lücken.',
  ar:'كمل الفراغ: مقارنة، ملكية، فعل انعكاسي، أو طلب مؤدب.',
  items:[
   {t:'Das Tablet ist ___ als der Laptop. (leicht)', g:[['leichter']]},
   {t:'Ich lese ___ am Abend. (gern)', g:[['am liebsten']]},
   {t:'Die U-Bahn ist ___ als der Bus. (schnell)', g:[['schneller']]},
   {t:'Das ist das Fahrrad ___. (mein Bruder)', g:[['meines bruders']]},
   {t:'Wie heißt die Freundin ___? (dein Kollege)', g:[['deines kollegen']]},
   {t:'Ich freue ___ schon auf das Wochenende.', g:[['mich']]},
   {t:'Sie ärgert ___ über den Lärm in der Straße.', g:[['sich']]},
   {t:'Am Sonntag entspanne ich ___ im Park.', g:[['mich']]},
   {t:'___ Sie mir bitte helfen? (können)', g:[['könnten']]},
   {t:'Ich ___ gern einen Termin für Montag. (haben)', g:[['hätte']]}
  ]}
]},

/* ================= TEIL 3 — HÖREN (15) ================= */
{key:'t3', n:3, name:'Hören', ar:'الاستماع', pts:15,
 intro:'Teil 3 · Hören — 15 Punkte · drei Texte',
 aufgaben:[

 {n:8, type:'listen', pts:5, title:'Hören 1 — Ein Termin im Bürgeramt',
  de:'Hör zu und wähl die richtige Antwort.',
  ar:'حوار في مكتب خدمة المواطنين. اسمع التسجيل مرة وبعدين حل.',
  audio:'a2p-h1.mp3',
  qs:[
   {q:'Warum ist der Mann im Bürgeramt?', o:['Er möchte einen neuen Pass beantragen.','Er muss seinen Personalausweis verlängern.','Er braucht ein Formular für die Bank.'], c:1},
   {q:'Wann ist sein Termin?', o:['Donnerstag um zehn Uhr','Freitag um zehn Uhr','Montag um halb neun'], c:2},
   {q:'Warum kann er am Donnerstag nicht kommen?', o:['Er muss arbeiten.','Er ist krank.','Er ist im Urlaub.'], c:0},
   {q:'Wie viel muss er bezahlen?', o:['18 Euro','28 Euro','38 Euro'], c:1},
   {q:'Wie lange dauert es, bis er den neuen Ausweis hat?', o:['höchstens drei Tage','höchstens drei Wochen','etwa drei Monate'], c:1}
  ],
  tr:'A: Guten Tag, ich hätte gern einen Termin.\nB: Gern. Wofür brauchen Sie den Termin?\nA: Ich muss meinen Personalausweis verlängern. Er ist nur noch bis Ende März gültig.\nB: Haben Sie alle Unterlagen dabei? Ein Foto und das alte Dokument?\nA: Das Foto habe ich, aber das Formular muss ich noch ausfüllen.\nB: Kein Problem, das können Sie hier machen. Passt Ihnen Donnerstag um zehn Uhr?\nA: Donnerstag kann ich leider nicht, weil ich arbeiten muss. Geht es auch am Freitag?\nB: Am Freitag ist leider alles voll. Ich könnte Ihnen Montag um halb neun anbieten.\nA: Montag um halb neun ist gut. Und was kostet das?\nB: Achtundzwanzig Euro. Sie können am Automaten mit Karte bezahlen.\nA: Wie lange dauert es, bis ich den neuen Ausweis habe?\nB: Höchstens drei Wochen. Sie bekommen dann eine Nachricht von uns.\nA: Danke schön. Bis Montag.'},

 {n:9, type:'listen', pts:5, title:'Hören 2 — Mein Neuanfang',
  de:'Hör zu und wähl die richtige Antwort.',
  ar:'واحدة بتحكي عن تغيير شغلها. اسمع التسجيل مرة وبعدين حل.',
  audio:'a2p-h2.mp3',
  qs:[
   {q:'Wo hat die Frau früher gearbeitet?', o:['in einem Sportgeschäft','in einem Pflegeheim','in einer Bank'], c:0},
   {q:'Warum war sie nicht zufrieden?', o:['Die Kollegen waren unfreundlich.','Sie hatte wenig Gehalt und kaum Zeit für die Familie.','Der Weg zur Arbeit war zu weit.'], c:1},
   {q:'Was hat sie gemacht?', o:['eine Ausbildung als Altenpflegerin','ein Studium in Medizin','einen Kurs in Informatik'], c:0},
   {q:'Wer hat ihr geholfen?', o:['ihr Chef','ihre Schwester','ihre Nachbarin'], c:1},
   {q:'Was sagt sie am Ende?', o:['Man soll sofort kündigen.','Man soll nicht zu lange warten, wenn man unzufrieden ist.','Man soll immer studieren.'], c:1}
  ],
  tr:'Vor drei Jahren habe ich als Verkäuferin in einem Sportgeschäft gearbeitet. Die Arbeit war okay, aber ich war nicht zufrieden. Jeden Tag dieselben Aufgaben, wenig Gehalt, und ich hatte kaum Zeit für meine Familie. Dann habe ich eine Ausbildung als Altenpflegerin gemacht. Das war nicht leicht. Ich habe tagsüber gearbeitet und abends die Berufsschule besucht. Manchmal war ich sehr müde und wollte aufhören. Meine Schwester hat mir immer gesagt: Du schaffst das. Letztes Jahr habe ich die Prüfung bestanden. Jetzt arbeite ich in einem Pflegeheim, verdiene besser und habe mehr Verantwortung. Ich bereue den Berufswechsel nicht. Mein Tipp ist: Wenn du unzufrieden bist, warte nicht zu lange.'},

 {n:10, type:'listen', pts:5, title:'Hören 3 — Ein Anruf in der Firma',
  de:'Hör zu und wähl die richtige Antwort.',
  ar:'مكالمة تليفون في شركة. اسمع التسجيل مرة وبعدين حل.',
  audio:'a2p-h3.mp3',
  qs:[
   {q:'Wer ruft an?', o:['Frau Neumann von der Firma Weber','Sandra Klein von der Firma Weber','Herr Berger von der Firma Weber'], c:1},
   {q:'Warum ist Herr Berger nicht am Telefon?', o:['Er hat einen Termin bei einem Kunden.','Er ist krank.','Er ist im Urlaub.'], c:0},
   {q:'Warum muss der Termin verschoben werden?', o:['Frau Dr. Neumann ist auf einer Geschäftsreise.','Herr Berger hat keine Zeit.','Das Büro ist geschlossen.'], c:0},
   {q:'Wann ist der neue Termin?', o:['Donnerstag um elf Uhr','Montag um elf Uhr','Montag um vier Uhr'], c:1},
   {q:'Wie schickt Frau Klein die Unterlagen?', o:['per Post','per E-Mail','per Fax'], c:1}
  ],
  tr:'A: Guten Tag, hier ist die Firma Weber, mein Name ist Sandra Klein. Kann ich bitte mit Herrn Berger sprechen?\nB: Herr Berger ist leider außer Haus. Er hat heute einen Termin bei einem Kunden.\nA: Wissen Sie, wann er zurückkommt?\nB: Wahrscheinlich gegen vier. Kann ich ihm etwas ausrichten?\nA: Ja, gern. Es geht um den Termin am Donnerstag um elf Uhr. Frau Doktor Neumann muss ihn leider verschieben, weil sie auf einer Geschäftsreise ist. Geht es auch am Montag?\nB: Moment, ich schaue in den Kalender. Montag um elf ist noch frei.\nA: Sehr gut. Und die Unterlagen für das Projekt schicke ich ihm per E-Mail.\nB: Danke. Soll ich Ihnen die Durchwahl von Herrn Berger geben?\nA: Das ist nett, aber ich habe die Nummer. Ich rufe später noch einmal an.\nB: In Ordnung. Auf Wiederhören.\nA: Auf Wiederhören.'}
]},

/* ================= TEIL 4 — SCHREIBEN (15) ================= */
{key:'t4', n:4, name:'Schreiben', ar:'الكتابة', pts:15,
 intro:'Teil 4 · Schreiben — 15 Punkte',
 aufgaben:[

 {n:11, type:'write', pts:8, title:'Aufgabe 8 — E-Mail an das Bürgeramt',
  de:'Sie haben am Montag um 9:30 Uhr einen Termin beim Bürgeramt, aber Sie können nicht kommen. Schreiben Sie eine formelle E-Mail (60–80 Wörter): Entschuldigen Sie sich, erklären Sie den Grund, schlagen Sie einen neuen Termin vor und bitten Sie um eine Bestätigung. Schreiben Sie Anrede und Gruß.',
  ar:'اكتب إيميل رسمي: اعتذر، اشرح السبب، اقترح ميعاد تاني، واطلب تأكيد. متنساش التحية والختام.',
  min:60, max:80,
  model:'Betreff: Termin am Montag\n\nSehr geehrte Damen und Herren,\n\nleider muss ich meinen Termin am Montag um 9:30 Uhr absagen. Ich muss an diesem Tag arbeiten, weil mein Kollege krank ist. Das tut mir sehr leid.\n\nKönnten Sie mir bitte einen neuen Termin geben? Am Dienstag oder Mittwoch am Nachmittag habe ich Zeit. Bitte bestätigen Sie mir den Termin per E-Mail.\n\nVielen Dank und freundliche Grüße\nAli Hassan'},

 {n:12, type:'write', pts:7, title:'Aufgabe 9 — Mein letztes Jahr',
  de:'Schreiben Sie einen Text (70–90 Wörter) über Ihr letztes Jahr: Was haben Sie gemacht? Was ist passiert? Wie haben Sie sich gefühlt? Benutzen Sie mindestens einmal das Perfekt oder Präteritum, mindestens einmal „weil" oder „wenn" und mindestens ein Adjektiv vor dem Nomen.',
  ar:'اكتب تكست عن السنة اللي فاتت: عملت إيه، حصل إيه، وإزاي حسيت. استعمل الماضي و weil أو wenn، وصفة واحدة على الأقل قبل الاسم.',
  min:70, max:90,
  model:'Letztes Jahr war ein wichtiges Jahr für mich. Ich habe die Schule beendet und mit dem Studium angefangen. Im Sommer bin ich mit meiner Familie nach Alexandria gefahren. Das Wetter war sehr heiß, aber das Meer war wunderschön. Dort habe ich einen alten Freund getroffen, und wir haben den ganzen Tag zusammen verbracht. Ich war sehr glücklich, weil wir uns lange nicht gesehen haben. Wenn ich heute an diesen Tag denke, fühle ich mich immer noch fröhlich.'}
]}
]};
