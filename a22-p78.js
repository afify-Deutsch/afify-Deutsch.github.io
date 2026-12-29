/* A2.2 — Test 1: Kapitel 7–8. 100 Punkte, 45 Minuten, Bestehen ab 60.
   Danach: Kapitel 9 wird frei. */
window.PRUEFUNG = {
meta:{
 id:'p78', level:'A2.2', title:'Test 1', subtitle:'Kapitel 7–8',
 ar:'امتحان بعد الوحدة ٧ و٨: كلمات وقواعد وكتابة. ١٠٠ نقطة، ٤٥ دقيقة، والنجاح من ٦٠. لو نجحت، الوحدة ٩ و١٠ بيتفتحوا.',
 minutes:45, total:100, pass:60, unlock:9,
 msgPass:'Super gemacht! Du hast den Test bestanden.',
 msgPassTip:'Lies jeden Tag zehn Minuten laut und wiederhole die indirekten Fragen.',
 msgFail:'Noch nicht ganz geschafft — kein Problem, das wird noch.',
 focus:{t1:'den Wortschatz aus Kapitel 7 und 8', t2:'den indirekten Fragen und den Präpositionen', t3:'dem freien Schreiben'}
},
teile:[
{key:'t1', name:'Wortschatz', ar:'الكلمات', pts:30,
 intro:'Teil 1 · Wortschatz — 30 Punkte · Kapitel 7 und 8',
 aufgaben:[
  {n:1, type:'mix', pts:10, title:'Was passt?', de:'Wähle die richtige Antwort.', ar:'اختار الإجابة الصح.',
   items:[
    {q:'Auf dem Ring war heute Morgen ein langer ___.', options:['Stau','Reifen','Kennzeichen'], correct:0},
    {q:'An der ___ musst du halten.', options:['Ampel','Kaution','Miete'], correct:0},
    {q:'Ich habe keinen ___ gefunden, das Auto steht im Parkhaus.', options:['Parkplatz','Abflug','Kanal'], correct:0},
    {q:'Der Bus ___ hier nicht, er fährt weiter.', options:['hält','haltet','halt'], correct:0},
    {q:'Für den E-Scooter ist eine ___ nötig.', options:['Kaution','Rente','Note'], correct:0},
    {q:'Ich möchte wissen, ___ der Zug pünktlich kommt.', options:['ob','dass','weil'], correct:0},
    {q:'Ich habe Gitarre spielen gelernt, weil ich Lieder spielen ___.', options:['wollte','will','wollen'], correct:0},
    {q:'Beim Gitarrespielen braucht man viel ___.', options:['Disziplin','Nervosität','Qualität'], correct:0},
    {q:'Vor der Prüfung habe ich ___.', options:['Nervosität','Rente','Kaution'], correct:0},
    {q:'Sie arbeitet ___, sie hat jeden Tag andere Aufträge.', options:['freiberuflich','pensioniert','gehörlos'], correct:0}
   ]},
  {n:2, type:'gapbox', pts:20, title:'Ergänze die Sätze', de:'Schreib die Wörter in der richtigen Form.',
   ar:'كمل الجمل بالكلمة المناسبة من الصندوق. فيه كلمتين زيادة.',
   box:['der Stau','die Ampel','der Zeitplan','die Abschlussprüfung','der Auftrag','die Kaution','das Navi','die Sprechstunde','freiberuflich','gebraucht'],
   items:[
    {t:'Das ___ hat einen anderen Weg gefunden, und wir waren schneller.', g:['navi','das navi']},
    {t:'Die ___ ist morgen um neun, du musst noch den Stoff wiederholen.', g:['abschlussprüfung','die abschlussprüfung']},
    {t:'Ohne einen realistischen ___ lernst du zu wenig.', g:['zeitplan','der zeitplan']},
    {t:'Ich habe einen neuen ___ bekommen, ich arbeite die ganze Woche daran.', g:['auftrag','den auftrag','der auftrag']},
    {t:'Für den Roller muss man eine ___ bezahlen.', g:['kaution','die kaution']},
    {t:'Sie arbeitet ___, deshalb sind ihre Arbeitszeiten unterschiedlich.', g:['freiberuflich']},
    {t:'Ich habe ein ___ Fahrrad gekauft, es war viel billiger.', g:['gebrauchtes','gebraucht']},
    {t:'Die ___ ist am Dienstag von zehn bis zwölf Uhr.', g:['sprechstunde','die sprechstunde']},
    {t:'An der ___ musst du warten, bis es grün wird.', g:['ampel','der ampel']},
    {t:'Wegen des ___ bin ich zwanzig Minuten zu spät gekommen.', g:['staus','stau','des staus']}
   ]}
 ]},
{key:'t2', name:'Grammatik', ar:'القواعد', pts:40,
 intro:'Teil 2 · Grammatik — 40 Punkte · Kapitel 7 und 8',
 aufgaben:[
  {n:3, type:'mix', pts:20, title:'Welche Form stimmt?', de:'Wähle die richtige Form.', ar:'اختار الشكل الصح.',
   items:[
    {q:'Könnten Sie mir sagen, wo ___?', options:['das Bordbistro ist','ist das Bordbistro','das Bordbistro sein'], correct:0},
    {q:'Ich möchte wissen, ___ es noch Plätze gibt.', options:['ob','dass','weil'], correct:0},
    {q:'Geh ___ Kaufhaus vorbei.', options:['am','das','der'], correct:0},
    {q:'Wir gehen ___ den Park.', options:['durch','durch dem','durch der'], correct:0},
    {q:'Meine Wohnung ist ___ vom Park.', options:['gegenüber','vorbei','durch'], correct:0},
    {q:'Ich bin ___ Autos im Stadtzentrum.', options:['gegen','dafür','für'], correct:0},
    {q:'___ für ein Handy hast du?', options:['Was','Wie','Welches'], correct:0},
    {q:'Vor drei Jahren ___ ich in China.', options:['war','hatte','bin'], correct:0},
    {q:'Ich habe einen ___ Auftrag bekommen.', options:['neuen','neue','neuer'], correct:0},
    {q:'Ich mache den Kurs, ___ ich die Sprache brauche.', options:['weil','dass','ob'], correct:0}
   ]},
  {n:4, type:'gap', pts:20, title:'Ergänze die Lücken', de:'Schreib das fehlende Wort.',
   ar:'اكتب الكلمة الناقصة (حرف الجر أو أداة الوصل أو تصريف الفعل).',
   items:[
    {t:'Ich möchte gern wissen, ___ der Kurs am Montag beginnt.', g:['ob']},
    {t:'Könnten Sie mir sagen, ___ ich das Auto abstellen kann?', g:['wo']},
    {t:'Geh ___ Kaufhaus vorbei und dann die zweite Straße links.', g:['am']},
    {t:'Das Haus liegt ___ vom Bahnhof.', g:['gegenüber']},
    {t:'Wir laufen ___ den Park.', g:['durch']},
    {t:'Ich bin ___, dass mehr Leute Fahrrad fahren sollten.', g:['dafür']},
    {t:'Was ___ ein Buch liest du gerade?', g:['für']},
    {t:'Vor zwei Jahren ___ ich noch in Alexandria.', g:['war']},
    {t:'Ich ___ damals keine Zeit für einen Kurs.', g:['hatte']},
    {t:'Sie hat viele neue ___ gelernt. (Verb)', g:['verben']}
   ]}
 ]},
{key:'t3', name:'Schreiben', ar:'الكتابة', pts:30,
 intro:'Teil 3 · Schreiben — 30 Punkte · Kapitel 7 und 8',
 aufgaben:[
  {n:5, type:'write', pts:30, title:'Mein Weg zum Kurs', min:60, max:80,
   de:'Schreib einen Text über deinen Weg zum Deutschkurs und über das Lernen. Antworte auf die Fragen.',
   ar:'اكتب ٦-٨ جمل: بتروح الكورس إزاي (مواصلات/طريق)، بياخد وقت قد إيه، وإيه اللي بتعمله عشان تتعلم أحسن، وإيه أصعب حاجة في الكورس. استعمل سؤال غير مباشر مرة، وweil أو dass مرة، ووصفة قبل اسم مرة واحدة على الأقل.',
   hits:['weil','dass','ob','mit dem','zu Fuß','lerne','schwer'],
   model:'Ich fahre jeden Tag mit dem Bus zum Deutschkurs. Der Bus kommt um halb sechs, und die Fahrt dauert etwa vierzig Minuten. Manchmal stehe ich im Stau, und dann komme ich zu spät. Ich möchte wissen, ob es einen schnelleren Weg gibt. Ich lerne jeden Abend eine halbe Stunde Wörter, weil ich die Prüfung schaffen will. Am schwersten ist die Aussprache, aber ich höre jeden Tag deutsche Musik und spreche laut nach. Ich glaube, dass ich mit einem guten Zeitplan besser lerne.'}
 ]}
]};
