/* A1 renderer: Kapitel → Teil 1 / Teil 2 → (Wortschatz / Grammatik / Hören / Test) */
(function(){
var root=document.getElementById('app'),C=window.CHAPTER;
if(!C||!C.teile){root.innerHTML='<p class="note">محتوى الفصل مش محمّل.</p>';return}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function de(s){return '<span class="de">'+esc(s).replace(/-/g,'-\u2060')+'</span>'}
var th=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',th);
var XP=(function(){
 var total=parseInt(localStorage.getItem('xp')||'0',10),done;
 try{done=JSON.parse(localStorage.getItem('xpDone')||'{}')}catch(e){done={}}
 function save(){localStorage.setItem('xp',String(total));localStorage.setItem('xpDone',JSON.stringify(done))}
 return{get:function(){return total},
  keys:function(){return Object.keys(done)},
  tag:function(key){return done[key]||0},
  setTag:function(key,v){if(v)done[key]=v;else delete done[key];save()},
  once:function(key,n){if(done[key])return false;done[key]=Date.now();total+=n;save();return true}};
})();
var bar=el('div','bar');root.appendChild(bar);
var br=el('a','brand','<b>Deutsch</b> <span>mit Ahmed</span> 🇩🇪');br.href='index.html';br.title='الصفحة الرئيسية';bar.appendChild(br);
var tb=el('button','pill th');tb.type='button';
function paintT(){tb.innerHTML=th==='dark'?'🌙 ليلي':'☀️ نهاري'}paintT();
tb.onclick=function(){th=th==='dark'?'light':'dark';localStorage.setItem('theme',th);document.documentElement.setAttribute('data-theme',th);paintT()};
bar.appendChild(tb);
var xe=el('span','pill xp');function paintX(){xe.innerHTML='⚡ XP '+XP.get()}paintX();bar.appendChild(xe);
function xp(n,key){if(XP.once(key,n)){paintX();if(window.LB)LB.sync(XP.get(),XP.keys());return true}return false}
if(window.LB)LB.sync(XP.get(),XP.keys());
var lbA=el('a','pill lb','\ud83c\udfc6');lbA.href='leaderboard.html';lbA.title='\u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u062a\u0635\u062f\u0631\u064a\u0646';bar.appendChild(lbA);
var back=el('a','pill back','← كل الفصول');back.href='platform.html';bar.appendChild(back);
var voice=null;function pick(){var v=window.speechSynthesis?speechSynthesis.getVoices():[];voice=null;for(var i=0;i<v.length;i++){if(/^de/i.test(v[i].lang)){voice=v[i];break}}}
if(window.speechSynthesis){pick();speechSynthesis.onvoiceschanged=pick}
function speak(t,r){if(!window.speechSynthesis)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,'').replace(/\+.*$/,''));u.lang='de-DE';if(voice)u.voice=voice;u.rate=r||1;speechSynthesis.speak(u)}
function mix(q){var idx=q.options.map(function(_,i){return i});for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t}return {q:q.q,why:q.why,hint:q.hint,options:idx.map(function(i){return q.options[i]}),correct:idx.indexOf(q.correct)}}
function wtKey(ch,d){return 'wt~'+ch+'|'+d}
function wtGet(ch,d){return XP.tag(wtKey(ch,d))}
function wtSet(ch,d,v){XP.setTag(wtKey(ch,d),v);if(window.LB)LB.sync(XP.get(),XP.keys());return v}
function exBlock(w){if(!w.ex)return null;var b=el('div','wex');
 b.appendChild(el('div','wd',esc(w.ex[0])));
 if(w.ex[1])b.appendChild(el('div','wa',esc(w.ex[1])));
 return b}
function spBtn(txt,title,fn,cls){var b=el('button','sp'+(cls||''),txt);b.type='button';b.title=title;
 b.onclick=function(ev){if(ev)ev.stopPropagation();fn()};return b}
function trackBar(w,ch,redraw,parent){var bar=parent||el('div','wtrk'),kn,rv;
 function paint(){var v=wtGet(ch,w.de);kn.className='tk kn'+(v===1?' on':'');rv.className='tk rv'+(v===2?' on':'');}
 kn=el('button','tk kn','✅ عرفتها');kn.type='button';
 kn.onclick=function(ev){if(ev)ev.stopPropagation();wtSet(ch,w.de,wtGet(ch,w.de)===1?0:1);paint();if(redraw)redraw()};
 rv=el('button','tk rv','🟡 محتاجة مراجعة');rv.type='button';
 rv.onclick=function(ev){if(ev)ev.stopPropagation();wtSet(ch,w.de,wtGet(ch,w.de)===2?0:2);paint();if(redraw)redraw()};
 bar.appendChild(kn);bar.appendChild(rv);paint();return bar}
function emoji(w){if(w.e)return w.e;return '✨'}
function gcls(s){var m=/^(der|die|das)\b/i.exec(s);return m?' g-'+m[1].toLowerCase():' g-none'}
function gtag(s){var m=/^(der|die|das)\b/i.exec(s);return m?'<i class="tag t-'+m[1].toLowerCase()+'">'+m[1].toLowerCase()+'</i>':''}
function plain(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss')}
function wordRow(w,ch,track){
 var r=el('div','wcard'+gcls(w.de));
 var top=el('div','wtop');
 top.appendChild(el('span','em',emoji(w)));
 var m=el('div','wm');
 m.appendChild(el('div','wline',gtag(w.de)+de(w.de)));
 m.appendChild(el('div','ar',esc(w.ar)));
 top.appendChild(m);
 r.appendChild(top);
 var ex=exBlock(w);if(ex)r.appendChild(ex);
 var ctl=el('div','wctl');
 ctl.appendChild(spBtn('🔊','نطق عادي',function(){speak(w.de,1)}));
 ctl.appendChild(spBtn('🐢','نطق بطيء',function(){speak(w.de,.6)},' slow'));
 ctl.appendChild(spBtn('🔁','إعادة',function(){speak(w.ex?w.ex[0]:w.de,w.ex?0.85:1)},' rep'));
 r.appendChild(ctl);
 if(track)r.appendChild(trackBar(w,ch));
 return r}
function gtTable(t){var w=el('div','gtwrap');
 if(t.title)w.appendChild(el('p','gttitle',esc(t.title)));
 var tb=el('table','gt'),hr=el('tr');
 (t.head||[]).forEach(function(h){hr.appendChild(el('th','',esc(h)))});tb.appendChild(hr);
 (t.rows||[]).forEach(function(r){var tr=el('tr');
  r.forEach(function(cell,k){var td=el('td',k===0?'gfirst':'','');
   td.innerHTML='<span dir="auto">'+esc(cell).replace(/\*([^*]+)\*/g,'<b>$1</b>')+'</span>';tr.appendChild(td)});
  tb.appendChild(tr)});
 w.appendChild(tb);return w}
function normW(w){return Array.isArray(w)?{de:w[0],ar:w[1],e:w[2],ex:w[3]||null}:w}
function tidOf(t){return C.id*10+t.n}
function knum(){return C.num||Math.floor(C.id/10)}
function wordsDone(t,tid){var n=0;t.words.forEach(function(w0){var w=normW(w0);if(wtGet(tid,w.de)===1)n++});return n}
function quizDone(t,tid){var n=0;for(var i=0;i<t.quiz.length;i++){if(XP.tag('q'+tid+':'+i))n++}return n}

var content=el('div');root.appendChild(content);
function clear(){content.innerHTML='';window.scrollTo(0,0)}

/* ---------- sections ---------- */
var SECS=[['w','Wortschatz','📇'],['g','Grammatik','📐'],['l','Hören','🎧'],['q','Test','①']];
function secName(k){for(var i=0;i<SECS.length;i++)if(SECS[i][0]===k)return SECS[i][1];return ''}
function secIcon(k){for(var i=0;i<SECS.length;i++)if(SECS[i][0]===k)return SECS[i][2];return ''}
function secCount(t,k){return k==='w'?t.words.length+' Wörter':k==='g'?t.grammar.length+' Regeln':k==='l'?t.listening.length+' Übungen':t.quiz.length+' Fragen'}
function secDesc(k){
 if(k==='w')return 'كل كلمة ومعاها جملة ألماني وترجمتها، ونطق عادي وبطيء وإعادة.';
 if(k==='g')return 'القواعد المهمة في الجزء ده بالشرح والجداول.';
 if(k==='l')return 'اسمع الحوار وبعدين جاوب. نص الحوار بيظهر بعد الإجابة.';
 return 'اختبار سريع على الجزء ده. كل إجابة صح بتاخد 10 XP.';
}
function nextSec(k){for(var i=0;i<SECS.length-1;i++)if(SECS[i][0]===k)return SECS[i+1];return null}

var content=el('div');root.appendChild(content);
function clear(){content.innerHTML='';window.scrollTo(0,0)}

/* ---------- chapter home: pick a Teil ---------- */
function drawHome(){
 clear();
 document.title=C.title+' | Deutsch mit Ahmed';
 var totalWords=0;C.teile.forEach(function(t){totalWords+=t.words.length});
 content.appendChild(el('div','hero-box','<h1>'+esc(C.title)+'</h1>'+(C.de?'<p class="hde">Kapitel '+knum()+' · '+esc(C.de)+'</p>':'')+'<p>'+esc(C.intro)+'</p><div class="chips"><span class="chip">'+esc(C.level)+'</span><span class="chip">'+totalWords+' Wörter</span><span class="chip">'+C.teile.length+' Teil</span></div>'));
 var g=el('div','teilgrid');
 C.teile.forEach(function(t){
  var tid=tidOf(t);
  var a=el('a','tcard');a.href='#t'+t.n;
  a.appendChild(el('p','tnum','TEIL '+t.n));
  a.appendChild(el('h3','',esc(t.title)));
  a.appendChild(el('p','tde',esc(t.de)));
  a.appendChild(el('p','tseiten',esc(t.seiten)));
  var pr=el('div','tprog');
  pr.appendChild(el('span','','📇 '+wordsDone(t,tid)+'/'+t.words.length+' Wörter'));
  pr.appendChild(el('span','','✅ '+quizDone(t,tid)+'/'+t.quiz.length+' Test'));
  a.appendChild(pr);
  var secs=el('div','tsecs');
  SECS.forEach(function(s){
   var b=el('span','tsec','<b>'+s[2]+'</b><span>'+s[1]+'<small>'+secCount(t,s[0])+'</small></span>');
   b.onclick=function(ev){ev.preventDefault();ev.stopPropagation();location.hash='#t'+t.n+'/'+s[0]};
   secs.appendChild(b)});
  a.appendChild(secs);
  g.appendChild(a)});
 content.appendChild(g);
 content.appendChild(el('p','note','كل Teil فيه أربع صفحات منفصلة: Wortschatz، Grammatik، Hören، Test. المحتوى من تأليفنا على نفس موضوعات ومستوى الكتاب، من غير نسخ أي صفحة أو صوتية منه.'));
}

/* ---------- Teil overview ---------- */
function drawTeil(t){
 clear();
 var tid=tidOf(t);
 document.title='Teil '+t.n+' · Kapitel '+knum()+' | Deutsch mit Ahmed';
 var cr=el('a','crumb','← Kapitel '+knum());cr.href='#home';content.appendChild(cr);
 content.appendChild(el('div','hero-box','<h1>'+esc(t.title)+'</h1><p class="hde">TEIL '+t.n+' · '+esc(t.de)+'</p><p>'+esc(t.seiten)+'</p><div class="chips">'+(t.topics||[]).map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join('')+'</div>'));
 var nav=el('div','tsecs');
 SECS.forEach(function(s){
  var b=el('span','tsec','<b>'+s[2]+'</b><span>'+s[1]+'<small>'+secCount(t,s[0])+'</small></span>');
  b.onclick=function(){location.hash='#t'+t.n+'/'+s[0]};
  nav.appendChild(b)});
 content.appendChild(nav);
 var pr=el('div','tprog');
 pr.appendChild(el('span','','📇 '+wordsDone(t,tid)+'/'+t.words.length+' Wörter'));
 pr.appendChild(el('span','','✅ '+quizDone(t,tid)+'/'+t.quiz.length+' Test'));
 content.appendChild(pr);
 content.appendChild(el('p','note','اختار صفحة من الأربعة فوق. كل صفحة لوحدها، وفي آخر كل صفحة زر للصفحة اللي بعدها.'));
}

/* ---------- one section = one page ---------- */
function drawSection(t,k){
 clear();
 var tid=tidOf(t);
 document.title=secName(k)+' · Kapitel '+knum()+' Teil '+t.n+' | Deutsch mit Ahmed';
 var cr=el('a','crumb','← Teil '+t.n);cr.href='#t'+t.n;content.appendChild(cr);
 content.appendChild(el('div','hero-box','<h1>'+esc(secName(k))+'</h1><p class="hde">TEIL '+t.n+' · '+esc(t.de)+'</p><p>'+esc(secDesc(k))+'</p><div class="chips"><span class="chip">'+secCount(t,k)+'</span></div>'));
 var nav=el('div','tsecs');
 SECS.forEach(function(s){
  var b=el('span','tsec'+(s[0]===k?' on':''),'<b>'+s[2]+'</b><span>'+s[1]+'<small>'+secCount(t,s[0])+'</small></span>');
  b.onclick=function(){location.hash='#t'+t.n+'/'+s[0]};
  nav.appendChild(b)});
 content.appendChild(nav);
 var c=el('section','card');content.appendChild(c);
 if(k==='w')drawWords(c,t,tid);
 else if(k==='g')drawGrammar(c,t,tid);
 else if(k==='l')drawListening(c,t,tid);
 else drawQuiz(c,t,tid);
 var box=el('div','nextbox');
 var nx=nextSec(k);
 if(nx){var a=el('a','btn nextbtn','Weiter: '+nx[1]+' →');a.href='#t'+t.n+'/'+nx[0];box.appendChild(a)}
 else{var b2=el('a','btn nextbtn','Zurück zu Teil '+t.n+' →');b2.href='#t'+t.n;box.appendChild(b2)}
 var back=el('a','btn backbtn','← Teil '+t.n+' · Übersicht');back.href='#t'+t.n;box.appendChild(back);
 content.appendChild(box);
 content.appendChild(el('p','note','المحتوى من تأليفنا على نفس موضوعات ومستوى الكتاب، من غير نسخ أي صفحات أو صوتيات منه. النقاط بتتحفظ على جهازك.'));
 var f=el('a','btn fbbtn','💡 عندك اقتراح أو مشكلة في الصفحة؟ قولنا هنا');f.href='feedback.html';content.appendChild(f);
}

/* ---------- 1) Wortschatz ---------- */
function drawWords(c,t,tid){
 var ws=t.words.map(normW);
 var wmode='list',wbody=el('div'),wstats=el('p','note'),mtog=el('div','chips fl');
 [['list','📋 كلمة وجملة'],['cards','🎴 كروت للحفظ']].forEach(function(mm,i){
  var b=el('button','chip fchip'+(i===0?' on':''),mm[1]);b.type='button';
  b.onclick=function(){wmode=mm[0];[].forEach.call(mtog.children,function(x){x.className='chip fchip'});b.className='chip fchip on';draw()};
  mtog.appendChild(b)});
 c.appendChild(mtog);
 var sb=el('div','search');var inp=el('input');inp.type='search';inp.placeholder='دوّر بالألماني أو بالعربي...';inp.setAttribute('dir','auto');
 sb.appendChild(el('span','mag','🔎'));sb.appendChild(inp);c.appendChild(sb);
 c.appendChild(wstats);c.appendChild(wbody);
 var rv=el('a','btn revbtn','🔁 مراجعة الكلمات اللي محتاجة مراجعة');rv.href='review.html';c.appendChild(rv);
 function count(v){var n=0;ws.forEach(function(w){if(wtGet(tid,w.de)===v)n++});return n}
 function draw(){
  wbody.innerHTML='';
  var q=plain(inp.value.trim()),shown=0;
  wstats.innerHTML='علّمت على <b>'+count(1)+'</b> كلمة إنك عرفتها، و<b>'+count(2)+'</b> محتاجة مراجعة من '+ws.length+'.';
  if(wmode==='cards'){
   var g=el('div','cards');
   ws.forEach(function(w){
    if(q&&plain(w.de).indexOf(q)<0&&w.ar.indexOf(inp.value.trim())<0)return;
    shown++;
    var b2=el('button','fc'+gcls(w.de));b2.type='button';
    var frontHtml=gtag(w.de)+'<span class="em">'+emoji(w)+'</span>'+de(w.de);
    b2.innerHTML=frontHtml;var on=false;
    b2.onclick=function(){on=!on;if(on)speak(w.de,1);b2.className='fc'+gcls(w.de)+(on?' on':'');
     b2.innerHTML=on?('<span class="fcar">'+esc(w.ar)+'</span>'+(w.ex?'<span class="fcex">'+esc(w.ex[0])+'</span><span class="fcar2">'+esc(w.ex[1])+'</span>':'')):frontHtml};
    g.appendChild(b2)});
   if(!shown)g.appendChild(el('p','note','مفيش نتيجة. جرب كلمة تانية.'));
   wbody.appendChild(g);
  }else{
   ws.forEach(function(w){
    if(q&&plain(w.de).indexOf(q)<0&&w.ar.indexOf(inp.value.trim())<0)return;
    shown++;wbody.appendChild(wordRow(w,tid,draw))});
   if(!shown)wbody.appendChild(el('p','note','مفيش نتيجة. جرب كلمة تانية.'));
  }
 }
 inp.oninput=draw;draw();
 c.appendChild(el('p','note','دوس ✅ عرفتها أو 🟡 محتاجة مراجعة تحت كل كلمة، واللي بتعلّم عليه محتاج مراجعة بيتجمع في <a href="review.html">صفحة المراجعة</a>. <i class="tag t-der">der</i> <i class="tag t-die">die</i> <i class="tag t-das">das</i> ألوان الأسماء.'));
}

/* ---------- 2) Grammatik ---------- */
function audioBtn(url,txt){
 var au=new Audio();au.preload='none';au.src=url;var fail=false;au.onerror=function(){fail=true};
 var clean=String(txt).replace(/\s*\u2014\s*/g,', ');
 function play(){
  if(fail){speak(clean,1);return}
  try{au.currentTime=0;var p=au.play();if(p&&p.catch)p.catch(function(){fail=true;speak(clean,1)})}catch(e){fail=true;speak(clean,1)}
 }
 return spBtn('\ud83d\udd0a','\u0627\u0633\u0645\u0639 \u0627\u0644\u062c\u0645\u0644\u0629',play);
}
function drawGrammar(c,t,tid){
 t.grammar.forEach(function(r,ri){
  c.appendChild(el('h3','sec-h',esc(r.title)+(r.sub?' <small class="de">'+esc(r.sub)+'</small>':'')));
  c.appendChild(el('p','',esc(r.text)));
  if(r.tables)r.tables.forEach(function(tb){c.appendChild(gtTable(tb))});
  (r.examples||[]).forEach(function(x,si){
   var d=el('div','ex gex');
   d.appendChild(el('b','',esc(x[0])));
   d.appendChild(el('span','',esc(x[1])));
   var row=el('div','prow');
   row.appendChild(audioBtn((C.audioPrefix||'a1t')+t.n+'-g'+(ri+1)+'-s'+(si+1)+'.mp3?v=1',x[0]));
   d.appendChild(row);
   c.appendChild(d)});
 });
}

/* ---------- 3) Hören ---------- */
function drawListening(c,t,tid){
 c.appendChild(el('p','note','اسمع الحوار (▶ عادي أو 🐢 بالراحة) وبعدين جاوب. نص الحوار بيظهر بعد ما تجاوب.'));
 t.listening.forEach(function(L,li){
  var box=el('div','lbox');box.dir='ltr';
  box.appendChild(el('h3','','🎧 Übung '+(li+1)+(L.title?' · '+esc(L.title):'')));
  var au=new Audio();au.preload='none';au.src=L.id+'.mp3?v=2';var fail=false;au.onerror=function(){fail=true};
  function sp(r){speak(L.text.replace(/^[AB]:\s*/mg,''),r)}
  function play(r){if(fail){sp(r);return}try{au.playbackRate=r;au.currentTime=0;var p=au.play();if(p&&p.catch)p.catch(function(){fail=true;sp(r)})}catch(e){fail=true;sp(r)}}
  var pr=el('div','prow');
  var p1=el('button','btn play','▶ Hören');p1.type='button';p1.onclick=function(){play(1)};
  var p2=el('button','btn play slowb','🐢 Langsam');p2.type='button';p2.onclick=function(){play(.7)};
  pr.appendChild(p1);pr.appendChild(p2);box.appendChild(pr);
  var tr=el('div','tr de');tr.style.display='none';tr.style.whiteSpace='pre-line';tr.textContent=L.text;
  var answered=0;
  L.qs.forEach(function(q0,qi){
   var q=mix(q0);var qd=el('div','lq');
   qd.appendChild(el('p','q','<span dir="auto">'+esc(q.q)+'</span>'));
   var ob=el('div','opts'),done=false;
   q.options.forEach(function(o,k){var b=el('button','opt');b.type='button';b.setAttribute('dir','auto');b.textContent=o;
    b.onclick=function(){if(done)return;done=true;var ok=k===q.correct;if(ok)xp(10,'l'+L.id+':'+qi);
     [].forEach.call(ob.children,function(x,j){x.className='opt'+(j===q.correct?' ok':j===k?' no':' dim')});
     answered++;if(answered===L.qs.length)tr.style.display='block'};
    ob.appendChild(b)});
   qd.appendChild(ob);box.appendChild(qd)});
  box.appendChild(tr);
  c.appendChild(box)});
}

/* ---------- 4) Test ---------- */
function drawQuiz(c,t,tid){
 var qb=el('div');c.appendChild(qb);
 function run(i,score){
  qb.innerHTML='';
  if(i>=t.quiz.length){
   var msg=score>=Math.ceil(t.quiz.length*0.8)?'ممتاز! مستواك تمام في الجزء ده. 🏆':score>=Math.ceil(t.quiz.length*0.5)?'كويس! راجع الكروت وجرب تاني. 👍':'لا بأس، راجع الكروت والقواعد وجرب من جديد. 💪';
   qb.appendChild(el('p','good','جبت '+score+' من '+t.quiz.length));
   qb.appendChild(el('p','',msg));
   var r=el('button','btn','إعادة الاختبار');r.onclick=function(){run(0,0)};qb.appendChild(r);return}
  var q=mix(t.quiz[i]),qi=i;
  qb.appendChild(el('p','prog','سؤال '+(i+1)+' من '+t.quiz.length));
  qb.appendChild(el('p','q','<span dir="auto">'+esc(q.q)+'</span>'));
  if(q.hint){var hr=el('div','hintrow');var hb=el('button','hintbtn','👁');hb.type='button';hb.title='تلميح';
   var hs=el('span','hintw',esc(q.hint));hs.style.display='none';
   hb.onclick=function(){hs.style.display=hs.style.display==='none'?'inline':'none'};
   hr.appendChild(hb);hr.appendChild(hs);qb.appendChild(hr)}
  var box=el('div','opts'),fb=el('div'),done=false;
  q.options.forEach(function(o,k){var b=el('button','opt');b.type='button';b.setAttribute('dir','auto');b.textContent=o;
   b.onclick=function(){if(done)return;done=true;var ok=k===q.correct,got=false;
    if(ok){score++;got=xp(10,'q'+tid+':'+qi)}
    [].forEach.call(box.children,function(x,j){x.className='opt'+(j===q.correct?' ok':j===k?' no':' dim')});
    fb.appendChild(el('p',ok?'good':'bad-t',ok?(got?'صح! ✅ +10 XP':'صح! ✅ (نقاطها اتحسبت قبل كده)'):'غلط ❌ الصح: '+esc(q.options[q.correct])));
    fb.appendChild(el('p','',esc(q.why||'')));
    var n=el('button','btn',i+1>=t.quiz.length?'شوف النتيجة':'السؤال اللي بعده');n.onclick=function(){run(i+1,score)};fb.appendChild(n)};
   box.appendChild(b)});
  qb.appendChild(box);qb.appendChild(fb);
 }
 run(0,0);
}

/* ---------- router ---------- */
function route(){
 var h=(location.hash||'').replace(/^#/,'');
 if(!h||h==='home'){drawHome();return}
 var m=/^t(\d)(?:\/([wglq]))?$/.exec(h);
 if(!m){drawHome();return}
 var t=null;C.teile.forEach(function(x){if(x.n===+m[1])t=x});
 if(!t){drawHome();return}
 if(m[2])drawSection(t,m[2]);else drawTeil(t);
}
addEventListener('hashchange',route);
route();
})();
