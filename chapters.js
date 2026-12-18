window.CHAPTERS = [
 {n:1,title:'وإنت بتشتغل إيه؟',de:'Und was machst du?',ready:true},
 {n:2,title:'بعد المدرسة',de:'Nach der Schulzeit',ready:true},
 {n:3,title:'أونلاين دايمًا؟',de:'Immer online?',ready:true},
 {n:4,title:'مشاعر كبيرة وصغيرة',de:'Große und kleine Gefühle',ready:true},
 {n:5,title:'الحياة في المدينة',de:'Leben in der Stadt',ready:true},
 {n:6,title:'عوالم الشغل',de:'Arbeitswelten',ready:true}
];
window.LEVELS = [
 {tag:'A1.1', note:'Netzwerk neu A1.1 · الفصول ١–٦', chapters:[
  {n:1,title:'أهلاً! التعرّف بالنفس',de:'Guten Tag!',ready:true,href:'a1-kapitel-1.html'},
  {n:2,title:'أصحاب وزمايل وشغل',de:'Freunde, Kollegen und ich',ready:true,href:'a1-kapitel-2.html'},
  {n:3,title:'في هامبورج',de:'In Hamburg',ready:true,href:'a1-kapitel-3.html'},
  {n:4,title:'بالهنا والشفا',de:'Guten Appetit!',ready:true,href:'a1-kapitel-4.html'},
  {n:5,title:'اليوم والعيلة',de:'Alltag und Familie',ready:true,href:'a1-kapitel-5.html'},
  {n:6,title:'وقت مع الأصحاب',de:'Zeit mit Freunden',ready:true,href:'a1-kapitel-6.html'}
 ]},
 {tag:'A1.2', note:'Netzwerk neu A1.2 · الفصول ١–٦', chapters:[
  {n:1,title:'شغل كل يوم',de:'Arbeitsalltag',ready:true,href:'a12-kapitel-1.html'},
  {n:2,title:'لائق وصحّي',de:'Fit und gesund',ready:true,href:'a12-kapitel-2.html'},
  {n:3,title:'شقتي',de:'Meine Wohnung',ready:true,href:'a12-kapitel-3.html'},
  {n:4,title:'دراسة وشغل',de:'Studium und Beruf',ready:true,href:'a12-kapitel-4.html'},
  {n:5,title:'الجاكيت عاجبني',de:'Die Jacke gefällt mir!',ready:true,href:'a12-kapitel-5.html'},
  {n:6,title:'يلا إجازة',de:'Ab in den Urlaub!',ready:true,href:'a12-kapitel-6.html'}
 ]},
 {tag:'A2.1', note:'Netzwerk neu A2.1 · الفصول ١–٦', gate:true, pruefung:{href:'a2-pruefung.html',title:'Abschlusstest',de:'Kapitel 1–6 · 100 Punkte',pts:100}, chapters:window.CHAPTERS.map(function(c){
   return {n:c.n,title:c.title,de:c.de,ready:c.ready,href:'kapitel-'+c.n+'.html',gate:true}}) }
];
