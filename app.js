(function(){
var C=window.CHAPTER,root=document.getElementById('app');
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function de(s){return '<span class="de">'+esc(s)+'</span>'}
function card(label,title,k){var c=el('section','card '+(k||''));c.appendChild(el('p','label',label));c.appendChild(el('h2','',title));root.appendChild(c);return c}
// theme + xp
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
var back=el('a','pill back','← كل الفصول');back.href='index.html';bar.appendChild(back);
var hb=el('div','hero-box','<h1>'+esc(C.title)+'</h1><p>'+esc(C.intro)+'</p><div class="chips"><span class="chip">'+esc(C.level)+'</span><span class="chip">'+de(C.de)+'</span></div>');
root.appendChild(hb);
var img=el('img','hero');img.src=C.hero;img.alt='رسم توضيحي';root.appendChild(img);
document.title=C.title+' | Deutsch mit Ahmed';

var EM={'Gefühl':'💭','nervös':'😬','aufgeregt':'🤩','stolz':'🦁','traurig':'😢','genervt':'😤','gestresst':'🥵','Hochzeit':'💒','Führerschein':'🚗','bestehen':'✅','gratulieren':'🎉','freuen':'😄','Glückwunschkarte':'💌','Geburt':'👶'};
function emoji(s){for(var k in EM){if(s.indexOf(k)>-1)return EM[k]}return '✨'}
function gcls(s){var m=/^(der|die|das)\b/i.exec(s);return m?' g-'+m[1].toLowerCase():' g-none'}
function gtag(s){var m=/^(der|die|das)\b/i.exec(s);return m?'<i class="tag t-'+m[1].toLowerCase()+'">'+m[1].toLowerCase()+'</i>':''}
function front(w){return gtag(w.de)+'<span class="em">'+emoji(w.de)+'</span>'+de(w.de)}

var c=card('كلمات الفصل','كروت الكلمات','c-words'),g=el('div','cards');
C.words.forEach(function(w){var b=el('button','fc'+gcls(w.de));b.type='button';b.innerHTML=front(w);var on=false;
 b.onclick=function(){on=!on;b.className='fc'+gcls(w.de)+(on?' on':'');b.innerHTML=on?esc(w.ar):front(w)};g.appendChild(b)});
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
 var q=C.quiz[i];qb.appendChild(el('p','prog','سؤال '+(i+1)+' من '+C.quiz.length));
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
root.appendChild(el('p','note','المحتوى من تأليفنا على نفس موضوعات ومستوى الكتاب، من غير نسخ أي صفحات أو صوتيات منه. النقاط بتتحفظ على جهازك.'));
})();
