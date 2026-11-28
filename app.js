(function(){
var PAGE=document.body.getAttribute('data-page')||'chapter',C=window.CHAPTER,root=document.getElementById('app');
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function de(s){return '<span class="de">'+esc(s)+'</span>'}
function card(label,title,k){var c=el('section','card '+(k||''));c.appendChild(el('p','label',label));c.appendChild(el('h2','',title));root.appendChild(c);return c}
var th=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',th);
var xp=parseInt(localStorage.getItem('xp')||'0',10);
var bar=el('div','bar');root.appendChild(bar);
bar.appendChild(el('div','brand','<b>Deutsch</b> <span>mit Ahmed</span> 🇩🇪'));
var tb=el('button','pill th');tb.type='button';
function paintT(){tb.innerHTML=th==='dark'?'🌙 ليلي':'☀️ نهاري'}paintT();
tb.onclick=function(){th=th==='dark'?'light':'dark';localStorage.setItem('theme',th);document.documentElement.setAttribute('data-theme',th);paintT()};
bar.appendChild(tb);
var xe=el('span','pill xp');function paintX(){xe.innerHTML='⚡ XP '+xp}paintX();bar.appendChild(xe);
function addXp(n){xp+=n;localStorage.setItem('xp',xp);paintX()}
if(PAGE!=='index'){var back=el('a','pill back','← كل الفصول');back.href='index.html';bar.appendChild(back)}
// speech
var voice=null;function pick(){var v=window.speechSynthesis?speechSynthesis.getVoices():[];voice=null;for(var i=0;i<v.length;i++){if(/^de/i.test(v[i].lang)){voice=v[i];break}}}
if(window.speechSynthesis){pick();speechSynthesis.onvoiceschanged=pick}
function speak(t,r){if(!window.speechSynthesis)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,'').replace(/\+.*$/,''));u.lang='de-DE';if(voice)u.voice=voice;u.rate=r||1;speechSynthesis.speak(u)}
var EM={'Gefühl':'💭','nervös':'😬','aufgeregt':'🤩','stolz':'🦁','traurig':'😢','genervt':'😤','gestresst':'🥵','Hochzeit':'💒','Führerschein':'🚗','bestehen':'✅','gratulieren':'🎉','freuen':'😄','Glückwunschkarte':'💌','Geburt':'👶'};
function mix(q){var idx=q.options.map(function(_,i){return i});for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t}return {q:q.q,why:q.why,options:idx.map(function(i){return q.options[i]}),correct:idx.indexOf(q.correct)}}
function norm(w){if(Array.isArray(w))return {de:w[0],ar:w[1],e:w[2]};return w}
function emoji(w){if(w.e)return w.e;for(var k in EM){if(w.de.indexOf(k)>-1)return EM[k]}return '✨'}
function gcls(s){var m=/^(der|die|das)\b/i.exec(s);return m?' g-'+m[1].toLowerCase():' g-none'}
function gtag(s){var m=/^(der|die|das)\b/i.exec(s);return m?'<i class="tag t-'+m[1].toLowerCase()+'">'+m[1].toLowerCase()+'</i>':''}
function plain(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss')}
function wordRow(w,chTag){var r=el('div','wr'+gcls(w.de));r.appendChild(el('span','em',emoji(w)));
 var m=el('div','wm');m.appendChild(el('div','',gtag(w.de)+de(w.de)));m.appendChild(el('div','ar',esc(w.ar)+(chTag?' <small class="chtag">'+chTag+'</small>':'')));r.appendChild(m);
 var b1=el('button','sp','🔊');b1.type='button';b1.title='نطق';b1.onclick=function(){speak(w.de,1)};
 var b2=el('button','sp slow','🐢');b2.type='button';b2.title='بطيء';b2.onclick=function(){speak(w.de,.6)};
 r.appendChild(b1);r.appendChild(b2);return r}
function searchBox(ph){var w=el('div','search');var i=el('input');i.type='search';i.placeholder=ph;i.setAttribute('dir','auto');w.appendChild(el('span','mag','🔎'));w.appendChild(i);return {wrap:w,input:i}}
function dictList(parent,items,chips){
 var sb=searchBox('دوّر بالألماني أو بالعربي...');parent.appendChild(sb.wrap);var sel=0,listEl=el('div','wlist'),cnt=el('p','note');
 if(chips){var cr=el('div','chips fl');chips.forEach(function(c,k){var b=el('button','chip fchip'+(k===0?' on':''),c.label);b.type='button';b.onclick=function(){sel=c.n;[].forEach.call(cr.children,function(x){x.className='chip fchip'});b.className='chip fchip on';draw()};cr.appendChild(b)});parent.appendChild(cr)}
 parent.appendChild(cnt);parent.appendChild(listEl);
 function draw(){var q=plain(sb.input.value.trim());listEl.innerHTML='';var n=0;
  items.forEach(function(w){if(sel&&w.ch!==sel)return;if(q&&plain(w.de).indexOf(q)<0&&w.ar.indexOf(sb.input.value.trim())<0)return;n++;if(n<=300)listEl.appendChild(wordRow(w,chips?'فصل '+w.ch:''))});
  cnt.textContent=n+' كلمة';if(!n)listEl.appendChild(el('p','note','مفيش نتيجة. جرب كلمة تانية.'))}
 sb.input.oninput=draw;draw()}
function addHead(title,intro,chipsArr){root.appendChild(el('div','hero-box','<h1>'+esc(title)+'</h1><p>'+esc(intro)+'</p><div class="chips">'+chipsArr.map(function(x){return '<span class="chip">'+x+'</span>'}).join('')+'</div>'))}

if(PAGE==='index'){
 document.title='Deutsch mit Ahmed';
 addHead('📚 منصة تعلم الألماني','شرح بالمصري وتدريبات وألعاب وسماع وقاموس على مستوى Netzwerk neu A2.1',['كروت كلمات','قواعد','اختبارات','ألعاب','سماع','قاموس']);
 var dl=el('a','btn dictbtn','🔎 القاموس: دوّر على أي كلمة وسمع نطقها');dl.href='woerterbuch.html';root.appendChild(dl);
 var lv=card('المستوى','<span class="badge">A2.1</span> الفصول من ١ لـ ٦','c-lv');
 var cols=['#3b82f6','#ec4899','#14b8a6','#f59e0b','#8b5cf6','#22c55e'];
 CHAPTERS.forEach(function(ch,i){var a=el(ch.ready?'a':'div','chbtn'+(ch.ready?'':' soon'),'<b>'+ch.n+'</b><span>'+esc(ch.title)+'<br><span class="de sm">'+esc(ch.de)+'</span></span><em>'+(ch.ready?'←':'قريبًا')+'</em>');a.style.setProperty('--c',cols[i%6]);if(ch.ready)a.href='kapitel-'+ch.n+'.html';lv.appendChild(a)});
 return;
}
if(PAGE==='dict'){
 document.title='القاموس | Deutsch mit Ahmed';
 var items=[],chips=[{n:0,label:'الكل'}];
 Object.keys(window.ALL).sort().forEach(function(k){var ch=window.ALL[k];chips.push({n:+k,label:'فصل '+k});ch.words.forEach(function(w){w=norm(w);w.ch=+k;items.push(w)})});
 items.sort(function(a,b){return plain(a.de.replace(/^(der|die|das)\s+/i,'')).localeCompare(plain(b.de.replace(/^(der|die|das)\s+/i,'')))});
 addHead('🔎 القاموس','كل كلمات الفصول من ١ لـ ٦ مع المعنى بالعربي ونطق عادي وبطيء',['<i class="tag t-der">der</i>','<i class="tag t-die">die</i>','<i class="tag t-das">das</i>']);
 var dc=el('section','card c-words');root.appendChild(dc);dictList(dc,items,chips);return;
}
C.words=C.words.map(norm);
var hb=el('div','hero-box','<h1>'+esc(C.title)+'</h1><p>'+esc(C.intro)+'</p><div class="chips"><span class="chip">'+esc(C.level)+'</span><span class="chip">'+de(C.de)+'</span></div>');
root.appendChild(hb);
if(C.hero){var img=el('img','hero');img.src=C.hero;img.alt='رسم توضيحي';root.appendChild(img)}
document.title=C.title+' | Deutsch mit Ahmed';

function front(w){return gtag(w.de)+'<span class="em">'+emoji(w)+'</span>'+de(w.de)}

var c=card('كلمات الفصل','كروت الكلمات','c-words'),g=el('div','cards');
C.words.forEach(function(w){var b=el('button','fc'+gcls(w.de));b.type='button';b.innerHTML=front(w);var on=false;
 b.onclick=function(){on=!on;if(on)speak(w.de,1);b.className='fc'+gcls(w.de)+(on?' on':'');b.innerHTML=on?esc(w.ar):front(w)};g.appendChild(b)});
c.appendChild(g);c.appendChild(el('p','note','دوس على الكارت عشان تشوف المعنى. <i class="tag t-der">der</i> <i class="tag t-die">die</i> <i class="tag t-das">das</i> ألوان الأسماء.'));

c=card('القواعد','القواعد المهمة في الفصل','c-gram');
C.grammar.forEach(function(r){c.appendChild(el('h3','',esc(r.title)+' <small class="de">'+esc(r.sub)+'</small>'));
 c.appendChild(el('p','',esc(r.text)));
 r.examples.forEach(function(x){c.appendChild(el('div','ex','<b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span>'))})});

c=card('جمل جاهزة','قولها زي الألمان','c-phr');
C.phrases.forEach(function(x){c.appendChild(el('div','ex','<b>'+esc(x.de)+'</b><span>'+esc(x.ar)+'</span>'))});

c=card('تدريب ١','اختبار سريع: '+C.quiz.length+' أسئلة','c-quiz');
var qb=el('div');c.appendChild(qb);
function quiz(i,score){
 qb.innerHTML='';
 if(i>=C.quiz.length){var m=score>=8?'ممتاز! مستواك تمام للفصل ده. 🏆':score>=5?'كويس! راجع الكروت وجرب تاني. 👍':'لا بأس، راجع الكروت والقواعد وجرب من جديد. 💪';
  qb.appendChild(el('p','good','جبت '+score+' من '+C.quiz.length));qb.appendChild(el('p','',m));
  var r=el('button','btn','إعادة الاختبار');r.onclick=function(){quiz(0,0)};qb.appendChild(r);return}
 var q=mix(C.quiz[i]);qb.appendChild(el('p','prog','سؤال '+(i+1)+' من '+C.quiz.length));
 qb.appendChild(el('p','q','<span dir="auto">'+esc(q.q)+'</span>'));
 var box=el('div','opts'),fb=el('div'),done=false;
 q.options.forEach(function(o,k){var b=el('button','opt');b.type='button';b.setAttribute('dir','auto');b.textContent=o;
  b.onclick=function(){if(done)return;done=true;var ok=k===q.correct;if(ok){score++;addXp(10)}
   [].forEach.call(box.children,function(x,j){x.className='opt'+(j===q.correct?' ok':j===k?' no':' dim')});
   fb.appendChild(el('p',ok?'good':'bad-t',ok?'صح! ✅ +10 XP':'غلط ❌ الصح: '+esc(q.options[q.correct])));
   fb.appendChild(el('p','',esc(q.why)));
   var n=el('button','btn',i+1>=C.quiz.length?'شوف النتيجة':'السؤال اللي بعده');n.onclick=function(){quiz(i+1,score)};fb.appendChild(n)};
  box.appendChild(b)});
 qb.appendChild(box);qb.appendChild(fb)}
quiz(0,0);

c=card('تدريب ٢','لعبة التوصيل','c-match');
var mb=el('div');c.appendChild(mb);
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function match(){
 mb.innerHTML='';mb.appendChild(el('p','prog','دوس على الكلمة الألماني وبعدين على معناها بالعربي.'));
 var sel=null,got=0,P=C.match,grid=el('div','grid2'),L=el('div','col'),R=el('div','col'),lb={},rb={};
 grid.appendChild(L);grid.appendChild(R);
 shuffle(P.map(function(_,i){return i})).forEach(function(i){var b=el('button','mi');b.type='button';b.style.direction='ltr';b.textContent=P[i].de;lb[i]=b;L.appendChild(b);
  b.onclick=function(){if(b.disabled)return;if(sel!=null)lb[sel].className='mi';sel=i;b.className='mi sel'}});
 shuffle(P.map(function(_,i){return i})).forEach(function(i){var b=el('button','mi');b.type='button';b.textContent=P[i].ar;rb[i]=b;R.appendChild(b);
  b.onclick=function(){if(sel==null||b.disabled)return;
   if(sel===i){lb[i].className='mi done';b.className='mi done';lb[i].disabled=b.disabled=true;sel=null;got++;addXp(5);
    if(got===P.length){var f=el('div');f.appendChild(el('p','good','برافو! وصلت الكلمات كلها صح. 🎉'));var r=el('button','btn','العب تاني');r.onclick=match;f.appendChild(r);mb.appendChild(f)}}
   else{var a=lb[sel];a.className='mi bad';b.className='mi bad';sel=null;setTimeout(function(){if(!a.disabled)a.className='mi';if(!b.disabled)b.className='mi'},600)}}});
 mb.appendChild(grid)}
match();
if(C.listening&&C.listening.length){
 c=card('سماع','🎧 تمارين السماع','c-listen');
 c.appendChild(el('p','note','اسمع الجملة أو الحوار (▶ عادي أو 🐢 بطيء) وبعدين جاوب. النص بيظهر بعد ما تجاوب.'));
 C.listening.forEach(function(L,li){
  var box=el('div','lbox');box.appendChild(el('h3','','🎧 مقطع '+(li+1)+(L.title?' · '+esc(L.title):'')));
  var au=new Audio();au.preload='none';au.src=L.id+'.mp3';var fail=false;au.onerror=function(){fail=true};
  function sp(r){speak(L.text.replace(/^[AB]:\s*/mg,''),r)}
  function play(r){if(fail){sp(r);return}try{au.playbackRate=r;au.currentTime=0;var p=au.play();if(p&&p.catch)p.catch(function(){fail=true;sp(r)})}catch(e){fail=true;sp(r)}}
  var pr=el('div','prow');var p1=el('button','btn play','▶ اسمع');p1.type='button';p1.onclick=function(){play(1)};var p2=el('button','btn play slowb','🐢 بطيء');p2.type='button';p2.onclick=function(){play(.7)};pr.appendChild(p1);pr.appendChild(p2);box.appendChild(pr);
  var tr=el('div','tr de');tr.style.display='none';tr.textContent=L.text;var answered=0;var tt=el('button','pill','📄 اعرض النص');tt.type='button';tt.onclick=function(){tr.style.display='block';tt.style.display='none'};
  L.qs.forEach(function(q0){var q=mix(q0);var qd=el('div','lq');qd.appendChild(el('p','q','<span dir="auto">'+esc(q.q)+'</span>'));var ob=el('div','opts'),done=false;
   q.options.forEach(function(o,k){var b=el('button','opt');b.type='button';b.setAttribute('dir','auto');b.textContent=o;b.onclick=function(){if(done)return;done=true;var ok=k===q.correct;if(ok)addXp(10);
    [].forEach.call(ob.children,function(x,j){x.className='opt'+(j===q.correct?' ok':j===k?' no':' dim')});answered++;if(answered===L.qs.length){tr.style.display='block';tt.style.display='none'}};ob.appendChild(b)});
   qd.appendChild(ob);box.appendChild(qd)});
  box.appendChild(tt);box.appendChild(tr);c.appendChild(box)})}
c=card('قاموس الفصل','🔎 قاموس كلمات الفصل','c-dict');dictList(c,C.words,null);
root.appendChild(el('p','note','المحتوى من تأليفنا على نفس موضوعات ومستوى الكتاب، من غير نسخ أي صفحات أو صوتيات منه. النقاط بتتحفظ على جهازك.'));
})();
