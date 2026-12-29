/* A2.2 — Test 2: Kapitel 9–10. 100 Punkte, 45 Minuten, Bestehen ab 60.
   Danach: Kapitel 11 wird frei. */
window.PRUEFUNG = {
meta:{
 id:'p910', level:'A2.2', title:'Test 2', subtitle:'Kapitel 9–10',
 ar:'امتحان بعد الوحدة ٩ و١٠: كلمات وقواعد وكتابة. ١٠٠ نقطة، ٤٥ دقيقة، والنجاح من ٦٠. لو نجحت، الوحدة ١١ و١٢ بيتفتحوا.',
 minutes:45, total:100, pass:60, unlock:11,
 msgPass:'Sehr gut! Du hast den Test bestanden — weiter so!',
 msgPassTip:'Wiederhole jeden Tag ein paar Wörter und schreib kurze Sätze mit den Wechselpräpositionen.',
 msgFail:'Fast geschafft! Beim nächsten Versuch klappt es bestimmt.',
 focus:{t1:'den Wortschatz aus Kapitel 9 und 10', t2:'den Wechselpräpositionen und den Vergleichsformen', t3:'dem Schreiben über dein Zuhause'}
},
teile:[
{key:'t1', name:'Wortschatz', ar:'الكلمات', pts:30,
 intro:'Teil 1 · Wortschatz — 30 Punkte · Kapitel 9 und 10',
 aufgaben:[
  {n:1, type:'mix', pts:10, title:'Was passt?', de:'Wähle die richtige Antwort.', ar:'اختار الإجابة الصح.',
   items:[
    {q:'Unsere ___ hat das Spiel gewonnen.', options:['Mannschaft','Matte','Miete'], correct:0},
    {q:'Ich habe nicht genug ___, ich kann nicht eine Stunde joggen.', options:['Kondition','Kaution','Kreuzung'], correct:0},
    {q:'Das Spiel war eine ___, wir haben 0:5 verloren.', options:['Katastrophe','Hoffnung','Dekoration'], correct:0},
    {q:'Im Winter gehe ich ___ .', options:['langlaufen','tauchen','basteln'], correct:0},
    {q:'Der Lärm von der Straße ist schlimm, das ist echter ___.', options:['Lärm','Luxus','Lampion'], correct:0},
    {q:'Die Wohnung ist klein, aber sie hat eine schöne ___.', options:['Aussicht','Aufgabe','Absage'], correct:0},
    {q:'Die ___ sind im Preis nicht drin.', options:['Nebenkosten','Mieter','Kerzen'], correct:0},
    {q:'Ich habe mich im Zentrum ___.', options:['verirrt','verloren','verschlafen'], correct:0},
    {q:'Mein ___ kocht sehr gut, wir essen oft zusammen.', options:['Mitbewohner','Mieter','Nachbar'], correct:0},
    {q:'Ein Hund, der die ganze Nacht bellt — das ist wirklich ___.', options:['nervig','gemütlich','sympathisch'], correct:0}
   ]},
  {n:2, type:'gapbox', pts:20, title:'Ergänze die Sätze', de:'Schreib die Wörter in der richtigen Form.',
   ar:'كمل الجمل بالكلمة المناسبة من الصندوق. فيه كلمتين زيادة.',
   box:['die Mannschaft','der Wettbewerb','die Enttäuschung','die Kondition','der Mieter','die Nebenkosten','der Aushang','das Haustier','der Lärm','die Zulassung'],
   items:[
    {t:'Nach dem verlorenen Spiel war die ___ bei den Fans groß.', g:['enttäuschung','die enttäuschung']},
    {t:'Der ___ zahlt jeden Monat die Miete.', g:['mieter','der mieter']},
    {t:'Am Eingang hängt ein ___ für das Sommerfest.', g:['aushang','der aushang']},
    {t:'Wir haben ein ___ , eine kleine Katze.', g:['haustier','das haustier']},
    {t:'Sie nimmt an einem ___ teil und trainiert jeden Tag.', g:['wettbewerb','an einem wettbewerb']},
    {t:'Die ___ hat heute sehr gut gespielt.', g:['mannschaft','die mannschaft']},
    {t:'Ohne gute ___ schaffst du den Marathon nicht.', g:['kondition','die kondition']},
    {t:'Die ___ für das Studium ist endlich gekommen.', g:['zulassung','die zulassung']},
    {t:'Die ___ sind extra, sie stehen nicht im Mietpreis.', g:['nebenkosten','die nebenkosten']},
    {t:'Der ___ von der Straße ist am Abend besonders schlimm.', g:['lärm','der lärm']}
   ]}
 ]},
{key:'t2', name:'Grammatik', ar:'القواعد', pts:40,
 intro:'Teil 2 · Grammatik — 40 Punkte · Kapitel 9 und 10',
 aufgaben:[
  {n:3, type:'mix', pts:20, title:'Welche Form stimmt?', de:'Wähle die richtige Form.', ar:'اختار الشكل الصح.',
   items:[
    {q:'Ich schwimme ___ als mein Bruder.', options:['schneller','schnell','am schnellsten'], correct:0},
    {q:'Am ___ spiele ich Doppel mit meiner Partnerin.', options:['liebsten','lieber','gern'], correct:0},
    {q:'Es regnet stark, ___ gehe ich joggen.', options:['trotzdem','deshalb','außer'], correct:0},
    {q:'Ich habe viel trainiert, ___ habe ich gewonnen.', options:['deshalb','trotzdem','außer'], correct:0},
    {q:'___ Fußball spiele ich nichts.', options:['Außer','Unter','Über'], correct:0},
    {q:'Die Kerzen stehen ___ Tisch.', options:['auf dem','auf den','auf der'], correct:0},
    {q:'Wir stellen die Kerzen ___ Tisch.', options:['auf den','auf dem','auf der'], correct:0},
    {q:'Das Poster ___ am Gartenhaus.', options:['hängt','legt','stellt'], correct:0},
    {q:'___ ich vierzehn war, sind wir umgezogen.', options:['Als','Wenn','Wann'], correct:0},
    {q:'Ihr Problem ist, ___ ein Zeugnis gefehlt hat.', options:['dass','weil','ob'], correct:0}
   ]},
  {n:4, type:'gap', pts:20, title:'Ergänze die Lücken', de:'Schreib das fehlende Wort.',
   ar:'اكتب الكلمة الناقصة (حرف الجر، أداة الوصل، أو تصريف الفعل/الأداة).',
   items:[
    {t:'Sport ist ___ als Fernsehen. (gut)', g:['besser']},
    {t:'Sie ist so fit ___ ihr Trainer.', g:['wie']},
    {t:'___ wenn es regnet, ist der Keller nass.', g:['immer']},
    {t:'Ich lege das Kissen ___ das Sofa.', g:['auf']},
    {t:'Das Kissen liegt ___ dem Sofa.', g:['auf']},
    {t:'Wir wohnen ___ in der Stadt. (mitten …)', g:['mitten']},
    {t:'Das Dorf liegt ___ von der Stadt.', g:['außerhalb']},
    {t:'Ich wohne ___ Stadtrand, das ist ruhiger.', g:['am']},
    {t:'Der Hund bellt, ___ kann ich nicht schlafen. (النتيجة)', g:['deshalb']},
    {t:'Ich habe keine Zeit, ___ gehe ich trotzdem ins Training.', g:['aber','trotzdem']}
   ]}
 ]},
{key:'t3', name:'Schreiben', ar:'الكتابة', pts:30,
 intro:'Teil 3 · Schreiben — 30 Punkte · Kapitel 9 und 10',
 aufgaben:[
  {n:5, type:'write', pts:30, title:'Mein Zuhause und mein Sport', min:60, max:80,
   de:'Schreib einen Text über dein Zuhause und über Sport in deinem Leben.',
   ar:'اكتب ٦-٨ جمل: بتسكن فين ومع مين، إيه اللي بتحبه في المكان، وبعدين الرياضة اللي بتعملها وإمتى. قارن بين حاجتين (besser als / lieber als)، واستعمل حرف جر مكان مرة (auf dem / in der …)، وdeshalb أو trotzdem مرة.',
   hits:['wohne','als','deshalb','trotzdem','Sport','Zimmer'],
   model:'Ich wohne mit meiner Familie in einer Wohnung am Stadtrand. Die Wohnung ist nicht groß, aber ich habe mein eigenes Zimmer, und das ist mir wichtig. Am liebsten mag ich den Balkon, weil man dort im Sommer sitzen kann. Manchmal ist es zu weit weg von der Uni, deshalb fahre ich mit dem Bus. Ich mache dreimal pro Woche Sport: Am Montag und am Mittwoch spiele ich Fußball, und am Freitag gehe ich schwimmen. Fußball ist besser als Schwimmen, weil ich mit Freunden zusammen bin. Trotzdem gehe ich auch schwimmen, denn es ist gut für den Rücken.'}
 ]}
]};
