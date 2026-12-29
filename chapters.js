window.CHAPTERS = [
 {n:1,title:'وإنت بتشتغل إيه؟',de:'Und was machst du?',ready:true},
 {n:2,title:'بعد المدرسة',de:'Nach der Schulzeit',ready:true},
 {n:3,title:'أونلاين دايمًا؟',de:'Immer online?',ready:true},
 {n:4,title:'مشاعر كبيرة وصغيرة',de:'Große und kleine Gefühle',ready:true},
 {n:5,title:'الحياة في المدينة',de:'Leben in der Stadt',ready:true},
 {n:6,title:'عوالم الشغل',de:'Arbeitswelten',ready:true}
];
window.LEVELS = [
 {tag:'A1.1', note:'Netzwerk neu A1.1 · الفصول ١–٦', pruefungen:[{href:'a11-pruefung-12.html',title:'Test 1',de:'Kapitel 1–2 · 100 Punkte',pts:100,after:2,ar:'امتحان الوحدتين ١+٢'},{href:'a11-pruefung-34.html',title:'Test 2',de:'Kapitel 3–4 · 100 Punkte',pts:100,after:4,ar:'امتحان الوحدتين ٣+٤'},{href:'a11-pruefung-16.html',title:'Abschlusstest',de:'Kapitel 1–6 · 100 Punkte',pts:100,after:6,ar:'امتحان المستوى الشامل'}],
  chapters:[
  {n:1,title:'أهلاً! التعرّف بالنفس',de:'Guten Tag!',ready:true,href:'a1-kapitel-1.html'},
  {n:2,title:'أصحاب وزمايل وشغل',de:'Freunde, Kollegen und ich',ready:true,href:'a1-kapitel-2.html'},
  {n:3,title:'في هامبورج',de:'In Hamburg',ready:true,href:'a1-kapitel-3.html',needs:'a11-p12'},
  {n:4,title:'بالهنا والشفا',de:'Guten Appetit!',ready:true,href:'a1-kapitel-4.html',needs:'a11-p12'},
  {n:5,title:'اليوم والعيلة',de:'Alltag und Familie',ready:true,href:'a1-kapitel-5.html',needs:'a11-p34'},
  {n:6,title:'وقت مع الأصحاب',de:'Zeit mit Freunden',ready:true,href:'a1-kapitel-6.html',needs:'a11-p34'}
 ]},
 {tag:'A1.2', note:'Netzwerk neu A1.2 · الفصول ١–٦', pruefungen:[{href:'a12-pruefung-12.html',title:'Test 1',de:'Kapitel 1–2 · 100 Punkte',pts:100,after:2,ar:'امتحان الوحدتين ١+٢'},{href:'a12-pruefung-34.html',title:'Test 2',de:'Kapitel 3–4 · 100 Punkte',pts:100,after:4,ar:'امتحان الوحدتين ٣+٤'},{href:'a12-pruefung-16.html',title:'Abschlusstest',de:'Kapitel 1–6 · 100 Punkte',pts:100,after:6,ar:'امتحان المستوى الشامل'}],
  chapters:[
  {n:1,title:'شغل كل يوم',de:'Arbeitsalltag',ready:true,href:'a12-kapitel-1.html'},
  {n:2,title:'لائق وصحّي',de:'Fit und gesund',ready:true,href:'a12-kapitel-2.html'},
  {n:3,title:'شقتي',de:'Meine Wohnung',ready:true,href:'a12-kapitel-3.html',needs:'a12-p12'},
  {n:4,title:'دراسة وشغل',de:'Studium und Beruf',ready:true,href:'a12-kapitel-4.html',needs:'a12-p12'},
  {n:5,title:'الجاكيت عاجبني',de:'Die Jacke gefällt mir!',ready:true,href:'a12-kapitel-5.html',needs:'a12-p34'},
  {n:6,title:'يلا إجازة',de:'Ab in den Urlaub!',ready:true,href:'a12-kapitel-6.html',needs:'a12-p34'}
 ]},
 {tag:'A2.1', note:'Netzwerk neu A2.1 · الفصول ١–٦', gate:true,
  pruefungen:[{href:'a21-pruefung-12.html',title:'Test 1',de:'Kapitel 1–2 · 100 Punkte',pts:100,after:2,ar:'امتحان الوحدتين ١+٢'},{href:'a21-pruefung-34.html',title:'Test 2',de:'Kapitel 3–4 · 100 Punkte',pts:100,after:4,ar:'امتحان الوحدتين ٣+٤'},{href:'a21-pruefung-16.html',title:'Abschlusstest',de:'Kapitel 1–6 · 100 Punkte',pts:100,after:6,ar:'امتحان المستوى الشامل'}],
  chapters:[1,2,3,4,5,6].map(function(n){var c=window.CHAPTERS[n-1];
   return {n:n,title:c.title,de:c.de,ready:c.ready,href:'kapitel-'+n+'.html',gate:true,needs:n>=5?'a21-p34':(n>=3?'a21-p12':null)}}) },
 {tag:'A2.2', note:'Netzwerk neu A2.2 · الفصول ٧–١٢', gate:true,
  pruefungen:[{href:'a22-pruefung-78.html',title:'Test 1',de:'Kapitel 7–8 · 100 Punkte',pts:100,after:8,ar:'امتحان الوحدتين ٧+٨'},
              {href:'a22-pruefung-910.html',title:'Test 2',de:'Kapitel 9–10 · 100 Punkte',pts:100,after:10,ar:'امتحان الوحدتين ٩+١٠'},
              {href:'a22-pruefung-712.html',title:'Abschlusstest',de:'Kapitel 7–12 · 100 Punkte',pts:100,after:12,ar:'امتحان المستوى الشامل'}],
  chapters:[
   {n:7,title:'مشاوير ومواصلات',de:'Ganz schön mobil',ready:true,href:'kapitel-7.html',gate:true},
   {n:8,title:'اتعلمت إزاي؟',de:'Gelernt ist gelernt!',ready:true,href:'kapitel-8.html',gate:true},
   {n:9,title:'رياضة ورياضة',de:'Sportlich, sportlich',ready:true,href:'kapitel-9.html',gate:true,needs:'p78'},
   {n:10,title:'نعيش مع بعض',de:'Zusammen leben',ready:true,href:'kapitel-10.html',gate:true,needs:'p78'},
   {n:11,title:'الوقت بيعدّي',de:'Wie die Zeit vergeht!',ready:true,href:'kapitel-11.html',gate:true,needs:'p910'},
   {n:12,title:'تسلية حلوة',de:'Gute Unterhaltung!',ready:true,href:'kapitel-12.html',gate:true,needs:'p910'}
  ]}
];
