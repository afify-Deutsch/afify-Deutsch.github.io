(function(){
var C=window.CHAPTER,root=document.getElementById('app');
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function de(s){return '<span class="de">'+esc(s)+'</span>'}
function card(label,title){var c=el('section','card');c.appendChild(el('p','label',label));c.appendChild(el('h2','',title));root.appendChild(c);return c}
document.title=C.title+' | منصة الألماني';
root.appendChild(el('h1','',esc(C.title)));
root.appendChild(el('p','sub',esc(C.level)+' · '+de(C.de)));
root.appendChild(el('p','',esc(C.intro)));
var img=el('img','hero');img.src=C.hero;img.alt='رسم توضيحي';root.appendChild(img);

// flashcards
var c=card('كلمات الفصل','كروت الكلمات'),g=el('div','cards');
C.words.forEach(function(w){var b=el('button','fc');b.type='button';b.innerHTML=de(w.de);var on=false;
 b.onclick=function(){on=!on;b.className='fc'+(on?' on':'');b.innerHTML=on?esc(w.ar):de(w.de)};g.appendChild(b)});
c.appendChild(g);c.appendChild(el('p','note','دوس على الكارت عشان تشوف المعنى.'));

// grammar
c=card('القواعد','القواعد المهمة في الفصل');
C.grammar.forEach(function(r){c.appendChild(el('h3','',esc(r.title)+' <small class="de">'+esc(r.sub)+'</small>'));
 c.appendChild(el('p','',esc(r.text)));
 r.examples.forEach(function(x){c.appendChild(el('div','ex','<b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span>'))})});

// phrases
c=card('جمل جاهزة','قولها زي الألمان');
C.phrases.forEach(function(x){c.appendChild(el('div','ex','<b>'+esc(x.de)+'</b><span>'+esc(x.ar)+'</span>'))});

// quiz
c=card('تدريب ١','اختبار سريع: '+C.quiz.length+' أسئلة');
var qb=el('div');c.appendChild(qb);
function quiz(i,score){
 qb.innerHTML='';
 if(i>=C.quiz.length){var m=score>=8?'ممتاز! مستواك تمام للفصل ده.':score>=5?'كويس! راجع الكروت وجرب تاني.':'لا بأس، راجع الكروت والقواعد وجرب من جديد.';
  qb.appendChild(el('p','good','جبت '+score+' من '+C.quiz.length));qb.appendChild(el('p','',m));
  var r=el('button','btn','إعادة الاختبار');r.onclick=function(){quiz(0,0)};qb.appendChild(r);return}
 var q=C.quiz[i];qb.appendChild(el('p','prog','سؤال '+(i+1)+' من '+C.quiz.length));
 qb.appendChild(el('p','q','<span dir="auto">'+esc(q.q)+'</span>'));
 var box=el('div','opts'),fb=el('div'),done=false;
 q.options.forEach(function(o,k){var b=el('button','opt');b.type='button';b.setAttribute('dir','auto');b.textContent=o;
  b.onclick=function(){if(done)return;done=true;var ok=k===q.correct;if(ok)score++;
   [].forEach.call(box.children,function(x,j){x.className='opt'+(j===q.correct?' ok':j===k?' no':' dim')});
   fb.appendChild(el('p',ok?'good':'bad-t',ok?'صح!':'غلط، الصح: '+esc(q.options[q.correct])));
   fb.appendChild(el('p','',esc(q.why)));
   var n=el('button','btn',i+1>=C.quiz.length?'شوف النتيجة':'السؤال اللي بعده');n.onclick=function(){quiz(i+1,score)};fb.appendChild(n)};
  box.appendChild(b)});
 qb.appendChild(box);qb.appendChild(fb)}
quiz(0,0);

// matching
c=card('تدريب ٢','لعبة التوصيل');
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
   if(sel===i){lb[i].className='mi done';b.className='mi done';lb[i].disabled=b.disabled=true;sel=null;got++;
    if(got===P.length){var f=el('div');f.appendChild(el('p','good','برافو! وصلت الكلمات كلها صح.'));var r=el('button','btn','العب تاني');r.onclick=match;f.appendChild(r);mb.appendChild(f)}}
   else{var a=lb[sel];a.className='mi bad';b.className='mi bad';sel=null;setTimeout(function(){if(!a.disabled)a.className='mi';if(!b.disabled)b.className='mi'},600)}}});
 mb.appendChild(grid)}
match();
root.appendChild(el('p','note','المحتوى من تأليفنا على نفس موضوعات ومستوى الكتاب، من غير نسخ أي صفحات أو صوتيات منه.'));
})();
