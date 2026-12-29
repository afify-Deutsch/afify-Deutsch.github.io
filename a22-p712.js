/* A2.2 — Abschlusstest: Kapitel 7–12. 100 Punkte, 90 Minuten, Bestehen ab 60.
   Bestehen = A2.2 abgeschlossen. */
window.PRUEFUNG = {
meta:{
 id:'p712', level:'A2.2', title:'Abschlusstest', subtitle:'Kapitel 7–12',
 ar:'الامتحان الشامل على الوحدات ٧–١٢: كلمات وقواعد وكتابة. ١٠٠ نقطة، ٩٠ دقيقة، والنجاح من ٦٠. لو نجحت، يبقى خلصت A2.2 والمستوى اللي بعده بيتفتح.',
 minutes:90, total:100, pass:60, unlock:null,
 msgPass:'Gratulation! Du hast A2.2 abgeschlossen. Das ist ein großes Ziel!',
 msgPassTip:'Bleib dran: Lies jeden Tag ein bisschen, hör deutsche Musik und sprich laut. Der nächste Schritt wartet schon.',
 msgFail:'Du bist fast am Ziel. Wiederhole die Kapitel, die dir schwerfallen, und versuch es noch einmal.',
 focus:{t1:'dem Wortschatz aus allen sechs Kapiteln', t2:'den Grammatikthemen aus Kapitel 7 bis 12', t3:'dem freien Schreiben'}
},
teile:[
{key:'t1', name:'Wortschatz', ar:'الكلمات', pts:30,
 intro:'Teil 1 · Wortschatz — 30 Punkte · Kapitel 7 bis 12',
 aufgaben:[
  {n:1, type:'mix', pts:15, title:'Was passt?', de:'Wähle die richtige Antwort.', ar:'اختار الإجابة الصح.',
   items:[
    {q:'Auf dem Ring war ein langer ___.', options:['Stau','Stipendium','Stau? Nein: Stipendium'], correct:0},
    {q:'Ich möchte wissen, ob eine ___ für den Roller nötig ist.', options:['Kaution','Kondition','Kutsche'], correct:0},
    {q:'Vor der Prüfung habe ich ___.', options:['Nervosität','Rente','Reparatur'], correct:0},
    {q:'Unsere ___ hat das Spiel verloren.', options:['Mannschaft','Miete','Meldung'], correct:0},
    {q:'Ohne gute ___ schaffst du keine Stunde Joggen.', options:['Kondition','Kaution','Kulisse'], correct:0},
    {q:'Die ___ sind im Mietpreis nicht drin.', options:['Nebenkosten','Nebenkosten? Nein: Nebensätze','Notfälle'], correct:0},
    {q:'Am Eingang hängt ein ___ für das Sommerfest.', options:['Aushang','Audioguide','Auftrag'], correct:0},
    {q:'Ich würde gern mehr Zeit mit meiner Familie ___.', options:['verbringen','vergehen','verreisen'], correct:0},
    {q:'Der letzte Schritt beim Online-Kauf ist die ___.', options:['Bezahlung','Bestellung? Nein: Bezahlung','Bewerbung'], correct:0},
    {q:'Im ___ des Bildes sieht man Berge.', options:['Hintergrund','Vordergrund','Hausboot'], correct:0},
    {q:'Er arbeitet ___, er hat jeden Tag andere Aufträge.', options:['freiberuflich','pensioniert','gehörlos'], correct:0},
    {q:'Im Winter gehe ich ___ .', options:['langlaufen','tauchen','putzen'], correct:0},
    {q:'Die ___ für das Studium ist endlich gekommen.', options:['Zulassung','Zahlungsart','Zeitplan'], correct:0},
    {q:'Der ___ von der Straße ist am Abend schlimm.', options:['Lärm','Luxus','Lampion'], correct:0},
    {q:'Die Tickets ___ Sie per Mail.', options:['erhalten','erklären','erzählen'], correct:0}
   ]},
  {n:2, type:'gapbox', pts:15, title:'Ergänze die Sätze', de:'Schreib die Wörter in der richtigen Form.',
   ar:'كمل الجمل بالكلمة المناسبة من الصندوق. فيه كلمتين زيادة.',
   box:['die Ampel','der Stau','die Abschlussprüfung','der Zeitplan','die Mannschaft','die Enttäuschung','der Mieter','der Aushang','die Frist','die Versandkosten'],
   items:[
    {t:'An der ___ musst du halten.', g:['ampel','der ampel']},
    {t:'Wegen des ___ bin ich zu spät gekommen.', g:['staus','stau']},
    {t:'Die ___ ist morgen um neun, ich muss noch lernen.', g:['abschlussprüfung','die abschlussprüfung']},
    {t:'Ohne einen realistischen ___ lernst du zu wenig.', g:['zeitplan','der zeitplan']},
    {t:'Nach dem Spiel war die ___ bei den Fans groß.', g:['enttäuschung','die enttäuschung']},
    {t:'Der ___ zahlt jeden Monat die Miete.', g:['mieter','der mieter']},
    {t:'Am Eingang hängt ein ___ für das Fest.', g:['aushang','der aushang']},
    {t:'Die ___ für die Anmeldung endet am Freitag.', g:['frist','die frist']},
    {t:'Die ___ betragen vier Euro.', g:['versandkosten','die versandkosten']},
    {t:'Die ___ hat heute sehr gut gespielt.', g:['mannschaft','die mannschaft']}
   ]}
 ]},
{key:'t2', name:'Grammatik', ar:'القواعد', pts:40,
 intro:'Teil 2 · Grammatik — 40 Punkte · Kapitel 7 bis 12',
 aufgaben:[
  {n:3, type:'mix', pts:20, title:'Welche Form stimmt?', de:'Wähle die richtige Form.', ar:'اختار الشكل الصح.',
   items:[
    {q:'Könnten Sie mir sagen, wo ___?', options:['das Bordbistro ist','ist das Bordbistro','das Bordbistro sein'], correct:0},
    {q:'Ich möchte wissen, ___ es noch Plätze gibt.', options:['ob','dass','weil'], correct:0},
    {q:'Geh ___ Kaufhaus vorbei.', options:['am','das','der'], correct:0},
    {q:'Was ___ ein Buch liest du gerade?', options:['für','wie','welches'], correct:0},
    {q:'Vor drei Jahren ___ ich in China.', options:['war','hatte','bin'], correct:0},
    {q:'Ich habe einen ___ Auftrag bekommen.', options:['neuen','neue','neuer'], correct:0},
    {q:'Ich schwimme ___ als mein Bruder.', options:['schneller','schnell','am schnellsten'], correct:0},
    {q:'Es regnet stark, ___ gehe ich joggen.', options:['trotzdem','deshalb','außer'], correct:0},
    {q:'Wir stellen die Kerzen ___ Tisch.', options:['auf den','auf dem','auf der'], correct:0},
    {q:'___ ich vierzehn war, sind wir umgezogen.', options:['Als','Wenn','Wann'], correct:0},
    {q:'Ich ___ gern mehr Zeit für meine Hobbys.', options:['würde haben','werde haben','hatte'], correct:0},
    {q:'Das ist der Film, ___ gestern im Kino lief.', options:['der','den','dem'], correct:0},
    {q:'Der Roman, ___ ich lese, ist sehr lang.', options:['den','der','dem'], correct:0},
    {q:'Das Buch, ___ alle reden, ist ein Bestseller.', options:['über das','über den','über dem'], correct:0},
    {q:'An ___ Stelle würde ich mit ihm reden.', options:['deiner','deine','dein'], correct:0},
    {q:'Die Prüfung ist mündlich, ___ bin ich nervös.', options:['deshalb','trotzdem','außer'], correct:0},
    {q:'Meine Wohnung ist ___ vom Park.', options:['gegenüber','vorbei','durch'], correct:0},
    {q:'Ich bin ___ Autos im Stadtzentrum.', options:['gegen','dafür','für'], correct:0},
    {q:'Ihr Problem ist, ___ ein Zeugnis gefehlt hat.', options:['dass','weil','ob'], correct:0},
    {q:'Am ___ spiele ich Doppel mit meiner Partnerin.', options:['liebsten','lieber','gern'], correct:0}
   ]},
  {n:4, type:'gap', pts:20, title:'Ergänze die Lücken', de:'Schreib das fehlende Wort.',
   ar:'اكتب الكلمة الناقصة (حرف جر، أداة وصل، أو تصريف).',
   items:[
    {t:'Könnten Sie mir sagen, ___ der Zug abfährt?', g:['wann']},
    {t:'Ich möchte wissen, ___ das Zimmer noch frei ist.', g:['ob']},
    {t:'Sport ist ___ als Fernsehen. (gut)', g:['besser']},
    {t:'Sie ist so fit ___ ihr Trainer.', g:['wie']},
    {t:'Ich lege das Kissen ___ das Sofa.', g:['auf']},
    {t:'Das Kissen liegt ___ dem Sofa.', g:['auf']},
    {t:'Wir wohnen ___ in der Stadt.', g:['mitten']},
    {t:'Ich träume ___ einer Reise nach Berlin.', g:['von']},
    {t:'Sie interessiert sich ___ Geschichte.', g:['für']},
    {t:'Der Fotograf, ___ dem ich gesprochen habe, ist berühmt.', g:['mit']}
   ]}
 ]},
{key:'t3', name:'Schreiben', ar:'الكتابة', pts:30,
 intro:'Teil 3 · Schreiben — 30 Punkte · Kapitel 7 bis 12',
 aufgaben:[
  {n:5, type:'write', pts:30, title:'Mein Jahr in Deutschland', min:70, max:90,
   de:'Schreib einen Text: Was hast du in diesem Jahr gelernt, und was möchtest du im nächsten Jahr machen?',
   ar:'اكتب ٧-٩ جمل: إيه اللي اتعلمته السنة دي (ألماني/كورس/شغل)، حاجة حصلت وانت صغير أو زمان، وإيه اللي نفسك تعمله السنة الجاية. استعمل الماضي، وwenn أو als مرة، وwürde مرة، وجملة وصل (der/die/das) مرة واحدة على الأقل.',
   hits:['gelernt','als','wenn','würde','weil','dass'],
   model:'In diesem Jahr habe ich viel gelernt. Ich habe einen Deutschkurs gemacht, und ich habe jeden Tag Vokabeln wiederholt. Am Anfang war die Aussprache schwer, aber jetzt verstehe ich fast alles. Als ich klein war, habe ich nie gedacht, dass ich einmal Deutsch lerne. Ich würde gern im nächsten Jahr die Prüfung B1 machen. Der Kurs, den ich im Sommer besuche, dauert drei Monate. Ich hoffe, dass ich danach in Deutschland studieren kann. Wenn ich mehr Zeit habe, möchte ich auch mehr lesen. Ich glaube, dass ich mit einem guten Plan alles schaffen kann.'}
 ]}
]};
