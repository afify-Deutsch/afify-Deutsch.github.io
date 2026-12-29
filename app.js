(function(){
var PAGE=document.body.getAttribute('data-page')||'chapter',C=window.CHAPTER,root=document.getElementById('app');
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function de(s){return '<span class="de">'+esc(s).replace(/-/g,'-\u2060')+'</span>'}
function card(label,title,k,id){var c=el('section','card '+(k||''));if(id)c.id=id;c.appendChild(el('p','label',label));c.appendChild(el('h2','',title));root.appendChild(c);return c}
var th=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',th);
// XP: total + one-time award log (xpDone). Per-item keys so a shared leaderboard can sync later.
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
var UNLOCK={1:0,2:150,3:300,4:450,5:600,6:750};
function unlockAll(){return localStorage.getItem('unlockAll')==='1'}
function nextUnlock(){for(var n=1;n<=6;n++){if(XP.get()<UNLOCK[n])return {n:n,need:UNLOCK[n]}}return null}
var bar=el('div','bar');root.appendChild(bar);
var br=el(PAGE==='index'?'a':'div','brand','<b>Deutsch</b> <span>mit Ahmed</span> 🇩🇪');if(PAGE==='index'){br.href='index.html';br.title='الصفحة الرئيسية'}bar.appendChild(br);
var tb=el('button','pill th');tb.type='button';
function paintT(){tb.innerHTML=th==='dark'?'🌙 ليلي':'☀️ نهاري'}paintT();
tb.onclick=function(){th=th==='dark'?'light':'dark';localStorage.setItem('theme',th);document.documentElement.setAttribute('data-theme',th);paintT()};
bar.appendChild(tb);
var xe=el('span','pill xp');function paintX(){xe.innerHTML='⚡ XP '+XP.get()}paintX();bar.appendChild(xe);
var taps=[];xe.onclick=function(){var now=Date.now();taps=taps.filter(function(t){return now-t<3000});taps.push(now);
 if(taps.length>=5){taps=[];localStorage.setItem('unlockAll',unlockAll()?'0':'1');location.reload()}};
function xp(n,key){if(XP.once(key,n)){paintX();if(window.LB)LB.sync(XP.get(),XP.keys());return true}return false}
if(window.LB)LB.sync(XP.get(),XP.keys());
var lbA=el('a','pill lb','\ud83c\udfc6');lbA.href='leaderboard.html';lbA.title='\u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u062a\u0635\u062f\u0631\u064a\u0646';bar.appendChild(lbA);
if(PAGE!=='index'){var back=el('a','pill back','← كل الفصول');back.href='platform.html';bar.appendChild(back)}
var voice=null;function pick(){var v=window.speechSynthesis?speechSynthesis.getVoices():[];voice=null;for(var i=0;i<v.length;i++){if(/^de/i.test(v[i].lang)){voice=v[i];break}}}
if(window.speechSynthesis){pick();speechSynthesis.onvoiceschanged=pick}
function speak(t,r){if(!window.speechSynthesis)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,'').replace(/\+.*$/,''));u.lang='de-DE';if(voice)u.voice=voice;u.rate=r||1;speechSynthesis.speak(u)}
var EM={'Gefühl':'💭','nervös':'😬','aufgeregt':'🤩','stolz':'🦁','traurig':'😢','genervt':'😤','gestresst':'🥵','Hochzeit':'💒','Führerschein':'🚗','bestehen':'✅','gratulieren':'🎉','freuen':'😄','Glückwunschkarte':'💌','Geburt':'👶'};
function mix(q){var idx=q.options.map(function(_,i){return i});for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t}return {q:q.q,why:q.why,hint:q.hint,options:idx.map(function(i){return q.options[i]}),correct:idx.indexOf(q.correct)}}
function norm(w){if(Array.isArray(w))return {de:w[0],ar:w[1],e:w[2],ex:w[3]||null};return w}
// word tracking: 1 = known, 2 = needs review (kept in the XP key log, so a recovery code brings it back)
function wtKey(ch,de){return 'wt~'+ch+'|'+de}
function wtGet(ch,de){return XP.tag(wtKey(ch,de))}
function wtSet(ch,de,v){XP.setTag(wtKey(ch,de),v);if(window.LB)LB.sync(XP.get(),XP.keys());return v}
function exBlock(w,noAr){if(!w.ex)return null;var b=el('div','wex');
 b.appendChild(el('div','wd',esc(w.ex[0])));
 if(!noAr&&w.ex[1])b.appendChild(el('div','wa',esc(w.ex[1])));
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
function emoji(w){if(w.e)return w.e;for(var k in EM){if(w.de.indexOf(k)>-1)return EM[k]}return '✨'}
function gcls(s){var m=/^(der|die|das)\b/i.exec(s);return m?' g-'+m[1].toLowerCase():' g-none'}
function gtag(s){var m=/^(der|die|das)\b/i.exec(s);return m?'<i class="tag t-'+m[1].toLowerCase()+'">'+m[1].toLowerCase()+'</i>':''}
function plain(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss')}
function fold(s){return String(s).toLowerCase().replace(/ß/g,'ss').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim()}
function wordRow(w,chTag,track){
 var r=el('div','wcard'+gcls(w.de));
 var top=el('div','wtop');
 top.appendChild(el('span','em',emoji(w)));
 var m=el('div','wm');
 m.appendChild(el('div','wline',gtag(w.de)+de(w.de)));
 m.appendChild(el('div','ar',esc(w.ar)+(chTag?' <small class="chtag">'+chTag+'</small>':'')));
 top.appendChild(m);
 r.appendChild(top);
 var ex=exBlock(w);if(ex)r.appendChild(ex);
 var bar=el('div','wctl');
 bar.appendChild(spBtn('🔊','نطق عادي',function(){speak(w.de,1)}));
 bar.appendChild(spBtn('🐢','نطق بطيء',function(){speak(w.de,.6)},' slow'));
 bar.appendChild(spBtn('🔁','إعادة',function(){speak(w.ex?w.ex[0]:w.de,w.ex?0.85:1)},' rep'));
 r.appendChild(bar);
 if(track)r.appendChild(trackBar(w,w.ch||C.id));
 return r}
function searchBox(ph){var w=el('div','search');var i=el('input');i.type='search';i.placeholder=ph;i.setAttribute('dir','auto');w.appendChild(el('span','mag','🔎'));w.appendChild(i);return {wrap:w,input:i}}
function dictList(parent,items,chips){
 var sb=searchBox('دوّر بالألماني أو بالعربي...');parent.appendChild(sb.wrap);var sel=0,listEl=el('div','wlist'),cnt=el('p','note');
 if(chips){var cr=el('div','chips fl');chips.forEach(function(c,k){var b=el('button','chip fchip'+(k===0?' on':''),c.label);b.type='button';b.onclick=function(){sel=c.n;[].forEach.call(cr.children,function(x){x.className='chip fchip'});b.className='chip fchip on';draw()};cr.appendChild(b)});parent.appendChild(cr)}
 parent.appendChild(cnt);parent.appendChild(listEl);
 function draw(){var q=plain(sb.input.value.trim());listEl.innerHTML='';var n=0;
  items.forEach(function(w){if(sel&&w.ch!==sel)return;if(q&&plain(w.de).indexOf(q)<0&&w.ar.indexOf(sb.input.value.trim())<0)return;n++;if(n<=300)listEl.appendChild(wordRow(w,chips?'فصل '+w.ch:'',true))});
  cnt.textContent=n+' كلمة';if(!n)listEl.appendChild(el('p','note','مفيش نتيجة. جرب كلمة تانية.'))}
 sb.input.oninput=draw;draw()}
function addHead(title,intro,chipsArr){root.appendChild(el('div','hero-box','<h1>'+esc(title)+'</h1><p>'+esc(intro)+'</p><div class="chips">'+chipsArr.map(function(x){return '<span class="chip">'+x+'</span>'}).join('')+'</div>'))}
function fbCard(){var f=el('a','btn fbbtn','💡 عندك اقتراح أو مشكلة في الموقع؟ قولنا هنا');f.href='feedback.html';return f}
if(PAGE==='index'){
 document.title='Deutsch mit Ahmed';
 addHead('📚 منصة تعلم الألماني','شرح بالمصري وتدريبات وألعاب وسماع وقاموس على ٣ مستويات: Netzwerk neu A1.1 و A1.2 و A2.1',['كروت كلمات','قواعد','اختبارات','ألعاب','صور','كتابة','سماع','قاموس']);
 var nu=nextUnlock();
 if(nu)root.appendChild(el('p','note','اجمع ⚡ XP من التدريبات (أول إجابة صح في كل تمرين بتحسب) عشان تفتح <b>الفصل '+nu.n+'</b> عند '+nu.need+' XP. معاك دلوقتي '+XP.get()+'.'));
 else root.appendChild(el('p','note','كل الفصول اتفتحت ليك. كمّل تدريبات واجمع XP! 🏆'));
 root.appendChild(el('p','note','مسحت بيانات المتصفح أو دخلت من جهاز تاني؟ <a href="leaderboard.html#restore">استرجع نقاطك بكود الاسترجاع</a>.'));
 var dl=el('a','btn dictbtn','🔎 القاموس: دوّر على أي كلمة وسمع نطقها');dl.href='woerterbuch.html';root.appendChild(dl);
var rvl=el('a','btn revbtn','🔁 مراجعة الكلمات اللي محتاجة مراجعة');rvl.href='review.html';root.appendChild(rvl);
 root.appendChild(fbCard());
 var cols=['#3b82f6','#ec4899','#14b8a6','#f59e0b','#8b5cf6','#22c55e'];
 var LV=window.LEVELS||[{tag:'A2.1',note:'الفصول من ١ لـ ٦',chapters:CHAPTERS.map(function(c){return{n:c.n,title:c.title,de:c.de,ready:c.ready,href:'kapitel-'+c.n+'.html',gate:true}})}];
 LV.forEach(function(L){
  var lv=card('المستوى','<span class="badge">'+esc(L.tag)+'</span> '+esc(L.note||''),'c-lv');
  var prs=(L.pruefungen||(L.pruefung?[L.pruefung]:[]));
  function addExam(pr){
   var pe=el('a','chbtn exambtn','<b>🎓</b><span><span class="exl">'+esc(pr.ar||'امتحان')+'</span><b class="ext">'+esc(pr.title)+'</b><span class="de sm">'+esc(pr.de)+'</span></span><em>'+pr.pts+' P · ←</em>');
   pe.href=pr.href;lv.appendChild(pe);
  }
  L.chapters.forEach(function(ch,i){
   var req=UNLOCK[i+1]||0,a;
   var passed={};try{passed=JSON.parse(localStorage.getItem('a22pass')||'{}')}catch(e){}
   var needOk=!ch.needs||passed[ch.needs]!=null;
   var examLevel=!!(L.pruefungen||L.pruefung);
   var open=ch.ready&&ch.href&&needOk&&(examLevel||ch.needs?true:(unlockAll()||XP.get()>=req));
   if(open){a=el('a','chbtn','<b>'+ch.n+'</b><span>'+esc(ch.title)+'<br><span class="de sm">'+esc(ch.de)+'</span></span><em>←</em>');a.href=ch.href}
   else if(ch.ready&&ch.href&&ch.needs&&!needOk)a=el('div','chbtn lock','<b>🔒</b><span>'+esc(ch.title)+'<br><span class="de sm">'+esc(ch.de)+'</span></span><em>بعد النجاح في الامتحان</em>');
   else if(ch.ready&&ch.href&&!examLevel&&req)a=el('div','chbtn lock','<b>🔒</b><span>'+esc(ch.title)+'<br><span class="de sm">'+esc(ch.de)+'</span></span><em>يفتح عند '+req+' XP</em>');
   else a=el('div','chbtn lock','<b>'+ch.n+'</b><span>'+esc(ch.title)+'<br><span class="de sm">'+esc(ch.de)+'</span></span><em>Bald</em>');
   a.style.setProperty('--c',cols[i%6]);lv.appendChild(a);
   prs.forEach(function(pr){if(pr.after===ch.n)addExam(pr)})});
  prs.forEach(function(pr){if(!pr.after)addExam(pr)});
 });
 root.appendChild(el('p','note','المحتوى من تأليفنا على نفس موضوعات ومستوى الكتاب، من غير نسخ أي صفحات أو صوتيات منه. النقاط بتتحفظ على جهازك.'));
 return;
}
if(PAGE==='dict'){
 document.title='القاموس | Deutsch mit Ahmed';
 var items=[],chips=[{n:0,label:'الكل'}];
 Object.keys(window.ALL).sort().forEach(function(k){var ch=window.ALL[k];chips.push({n:+k,label:'فصل '+k});ch.words.forEach(function(w){w=norm(w);w.ch=+k;items.push(w)})});
 items.sort(function(a,b){return plain(a.de.replace(/^(der|die|das)\s+/i,'')).localeCompare(plain(b.de.replace(/^(der|die|das)\s+/i,'')))});
 addHead('🔎 القاموس','كل كلمات الفصول من ١ لـ ٦ مع المعنى بالعربي ونطق عادي وبطيء',['<i class="tag t-der">der</i>','<i class="tag t-die">die</i>','<i class="tag t-das">das</i>']);
 var dc=el('section','card c-words');root.appendChild(dc);dictList(dc,items,chips);
 root.appendChild(fbCard());return;
}
if(PAGE==='leaderboard'){
 document.title='لوحة المتصدرين | Deutsch mit Ahmed';
 addHead('🏆 لوحة المتصدرين','أعلى النقاط (XP) بين اللي بيتدربوا على الموقع. سجّل اسمك من الصفحة الرئيسية عشان تظهر هنا، من غير إيميل ولا باسورد.',['🏆 المتصدرين','⚡ XP','مجاني']);
 var period='total',me=LB.player();
 var bc=card('الترتيب','أعلى ٥٠ لاعب','c-quiz');
 var chips=el('div','chips fl');
 [['total','الكلي'],['week','هذا الأسبوع']].forEach(function(pp,i){var b=el('button','chip fchip'+(i===0?' on':''),pp[1]);b.type='button';b.onclick=function(){period=pp[0];[].forEach.call(chips.children,function(x){x.className='chip fchip'});b.className='chip fchip on';draw()};chips.appendChild(b)});
 bc.appendChild(chips);
 var list=el('div');bc.appendChild(list);
 var meNote=el('p','note');bc.appendChild(meNote);
 function draw(){list.innerHTML='';list.appendChild(el('p','note','بنحمّل الترتيب...'));
  var lp=LB.player();
  (lp?LB.syncNow(XP.get(),XP.keys()):Promise.resolve(0)).then(function(){LB.board(period).then(function(rows){list.innerHTML='';
   if(!rows.length){list.appendChild(el('p','note','لسه مفيش نقاط متسجلة '+(period==='week'?'الأسبوع ده':'')+'. ابدأ تدريب وكن أول واحد! 💪'));return}
   rows.forEach(function(r,i){var row=el('div','lbrow'+(me&&r.nickname===me.nickname?' me':''));
    var medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':String(i+1);
    row.appendChild(el('span','lbrank',medal));
    row.appendChild(el('span','lbnick',esc(r.nickname)));
    row.appendChild(el('span','lbxp','⚡ '+r.xp));
    list.appendChild(row)})})
  .catch(function(){list.innerHTML='';list.appendChild(el('p','bad-t','حصلت مشكلة في الاتصال بالسيرفر. جرب تاني بعد شوية.'))})})}
 var cc=card('الاسترجاع','🔑 كود الاسترجاع بتاعك','c-dict');
 var codeBox=el('div','codebox');var codeVal=el('div','codeval','—');codeBox.appendChild(codeVal);cc.appendChild(codeBox);
 var cbtns=el('div','prow2');var cpb=el('button','btn','📋 انسخ الكود');cpb.type='button';var rnb=el('button','btn slowb','🔄 كود جديد');rnb.type='button';
 cbtns.appendChild(cpb);cbtns.appendChild(rnb);cc.appendChild(cbtns);
 cc.appendChild(el('p','note','احفظ الكود ده. لو مسحت بيانات المتصفح أو دخلت من موبايل تاني، اكتبه في خانة الاسترجاع تحت وهترجع نقاطك وتقدمك زي ما هما. الكود مش بيخلص، وينفع تستخدمه أكتر من مرة وعلى أكتر من جهاز.'));
 var cres=el('div');cc.appendChild(cres);
 function paintCode(){var p=LB.player();codeVal.textContent=(p&&p.code)?p.code:'—'}
 cpb.onclick=function(){var p=LB.player();if(!p||!p.code)return;cres.innerHTML='';
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(p.code).then(function(){cres.innerHTML='<p class="good">اتنسخ ✅</p>'}).catch(function(){cres.innerHTML='<p class="note">انسخه بإيدك من فوق.</p>'})}
  else cres.innerHTML='<p class="note">انسخه بإيدك من فوق.</p>'};
 var armed=false,armT=null;
 rnb.onclick=function(){var p=LB.player();if(!p)return;
  if(!armed){armed=true;rnb.textContent='متأكد؟ القديم هيتلغي';armT=setTimeout(function(){armed=false;rnb.textContent='🔄 كود جديد'},4000);return}
  clearTimeout(armT);armed=false;rnb.disabled=true;rnb.textContent='بنجدد...';
  LB.rotate().then(function(c){paintCode();cres.innerHTML='<p class="good">الكود الجديد: <b class="mono">'+esc(c)+'</b> — الكود القديم بطّل يشتغل.</p>'})
   .catch(function(){cres.innerHTML='<p class="bad-t">حصلت مشكلة، جرب تاني.</p>'})
   .then(function(){rnb.disabled=false;rnb.textContent='🔄 كود جديد'})};
 var rr=card('استرجاع','📥 عندك كود استرجاع؟','c-write');rr.id='restore';
 rr.appendChild(el('p','note','دخلت من جهاز جديد أو مسحت بيانات المتصفح؟ اكتب الكود اللي حفظته وهترجع نقاطك وتقدمك زي ما هما.'));
 var rrow=el('div','nickrow');var ri=el('input');ri.type='text';ri.maxLength=12;ri.placeholder='مثال: 7K4M9QP2';ri.setAttribute('dir','ltr');
 var rb2=el('button','btn','استرجع 🔑');rb2.type='button';
 rrow.appendChild(ri);rrow.appendChild(rb2);rr.appendChild(rrow);
 var rres=el('div');rr.appendChild(rres);
 rb2.onclick=function(){var code=ri.value.trim();rres.innerHTML='';
  if(code.replace(/[^A-Za-z0-9]/g,'').length<6){rres.appendChild(el('p','bad-t','اكتب الكود كامل (٨ حروف وأرقام).'));return}
  rb2.disabled=true;rb2.textContent='بسترجع...';
  LB.restore(code).then(function(r){LB.applyRestore(r);
    rres.innerHTML='<p class="good">رجعت يا '+esc(r.nickname)+'! ⚡ '+Math.max(0,r.xp)+' XP. بنحدّث الصفحة...</p>';
    setTimeout(function(){location.reload()},1000)})
   .catch(function(m){rres.appendChild(el('p','bad-t',m==='banned'?'الحساب ده محظور.':'الكود مش صح. اتأكد منه وجرب تاني.'))})
   .then(function(){rb2.disabled=false;rb2.textContent='استرجع 🔑'})};
 function paintMe(){me=LB.player();
  cc.style.display=me?'':'none';
  if(me)paintCode();
  if(me)meNote.innerHTML='إنت مسجل باسم <b>'+esc(me.nickname)+'</b> ومعاك ⚡ '+XP.get()+' XP. نقاطك بتتسجل لوحدها كل ما تكسب.';
  else meNote.innerHTML='نقاطك بتتحفظ على جهازك حاليًا ومش بتظهر في الترتيب. <a href="index.html">سجّل اسمك من الصفحة الرئيسية</a> عشان تظهر هنا.'}
 paintMe();draw();
 if(location.hash==='#restore'){setTimeout(function(){try{rr.scrollIntoView({behavior:'smooth',block:'center'});ri.focus()}catch(e){}},400)}
 root.appendChild(fbCard());return;
}
if(PAGE==='admin'){
 document.title='إدارة اللوحة | Deutsch mit Ahmed';
 addHead('🛠️ إدارة لوحة المتصدرين','راقب المسجلين ونقاطهم، واحظر أو امسح أي حد بيتلاعب. الصفحة دي خاصة بيك انت بس.',['إدارة','حظر','مراقبة']);
 var pass=sessionStorage.getItem('lbAdminPass')||'';
 var state={rows:[]},panel=null;
 var gc=card('الدخول','🔑 كلمة سر الإدارة','c-quiz');
 var gr=el('div','nickrow');var gi=el('input');gi.type='password';gi.placeholder='كلمة السر';gi.setAttribute('dir','ltr');
 var gb=el('button','btn','دخول');gb.type='button';
 gr.appendChild(gi);gr.appendChild(gb);gc.appendChild(gr);
 var gres=el('div');gc.appendChild(gres);
 function fmtDate(s){try{var d=new Date(s);return d.toLocaleDateString('ar-EG',{day:'numeric',month:'short'})+' '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}catch(e){return s}}
 function drawPanel(){
  if(!panel){panel=card('اللاعبين','👥 كل المسجلين','c-reg');
   var tools=el('div','chips fl');var rb=el('button','chip fchip','🔄 تحديث');rb.type='button';rb.onclick=function(){load()};tools.appendChild(rb);panel.appendChild(tools);
   panel._list=el('div');panel.appendChild(panel._list)}
  panel._list.innerHTML='';
  var rows=state.rows;
  panel._list.appendChild(el('p','note',rows.length?'عدد المسجلين: '+rows.length:'لسه مفيش حد مسجل. أول ما الطلاب يسجلوا هيظهروا هنا.'));
  rows.forEach(function(r){
   var row=el('div','admrow'+(r.banned?' banned':''));
   row.appendChild(el('div','adminfo','<b>'+esc(r.nickname)+'</b> '+(r.banned?'<span class="bantag">محظور</span>':'')+'<br><small>⚡ '+r.xp+' · الأسبوع: '+r.week_xp+'<br>سجل: '+fmtDate(r.created_at)+' · آخر نشاط: '+fmtDate(r.updated_at)+'</small>'));
   var acts=el('div','admact');
   var bb=el('button','pill',r.banned?'فك الحظر':'⛔ حظر');bb.type='button';
   bb.onclick=function(){bb.disabled=true;LB.adminBan(pass,r.id,!r.banned).then(load).catch(function(m){bb.disabled=false;gres2(m)})};
   var db=el('button','pill danger','🗑️ مسح');db.type='button';
   db.onclick=function(){if(!confirm('تمسح "'+r.nickname+'" نهائيًا؟ اسمه هيتحرر ويقدر حد يسجل بيه تاني.'))return;db.disabled=true;LB.adminDelete(pass,r.id).then(load).catch(function(m){db.disabled=false;gres2(m)})};
   acts.appendChild(bb);acts.appendChild(db);row.appendChild(acts);
   panel._list.appendChild(row)});
 }
 function gres2(m){var p2=el('p','bad-t',m==='auth'?'انتهت الجلسة أو كلمة السر اتغيرت. سجل دخول تاني.':'حصلت مشكلة في الاتصال. جرب تاني.');panel?panel._list.prepend(p2):gres.appendChild(p2)}
 function load(){return LB.adminList(pass).then(function(rows){state.rows=rows;gc.style.display='none';drawPanel()}).catch(function(m){gc.style.display='';if(m==='auth'){sessionStorage.removeItem('lbAdminPass');pass='';gres.innerHTML='';gres.appendChild(el('p','bad-t','كلمة السر غلط. جرب تاني.'))}})}
 gb.onclick=function(){var v=gi.value;gres.innerHTML='';if(!v)return;gb.disabled=true;var lbl=gb.textContent;gb.textContent='ثواني...';
  LB.adminStatus().then(function(isSet){return (isSet?Promise.resolve(true):LB.adminSetPassword(v))})
  .then(function(){pass=v;sessionStorage.setItem('lbAdminPass',v);return load()})
  .catch(function(m){gres.appendChild(el('p','bad-t',m==='weak'?'كلمة السر لازم تكون ٨ حروف على الأقل.':m==='auth'?'كلمة السر غلط. جرب تاني.':'حصلت مشكلة في الاتصال. جرب تاني.'))})
  .then(function(){gb.disabled=false;gb.textContent=lbl})};
 LB.adminStatus().then(function(isSet){if(!isSet){gc.querySelector('h2').innerHTML='🔑 اضبط كلمة سر الإدارة';gb.textContent='اضبط وادخل';gres.appendChild(el('p','note','دي أول مرة تفتح الصفحة: اكتب كلمة السر اللي عايزها للإدارة (٨ حروف على الأقل) وهتتظبط.'))}});
 if(pass)load();
 root.appendChild(fbCard());return;
}
if(PAGE==='feedback'){
 document.title='اقتراح أو مشكلة | Deutsch mit Ahmed';
 addHead('💡 اقتراح أو مشكلة','الموقع بيتطور باقتراحاتكم أول بأول. لو لقيت غلطة أو عندك فكرة تمرين جديد، ابعتهالنا من هنا.',['اقتراح','غلطة','فكرة تمرين']);
 var c1=card('الطريقة الأسهل','✍️ اكتب ملحوظتك وابعتها','c-quiz');
 c1.appendChild(el('p','','اكتب هنا، دوس "انسخ"، وابعت النص لأحمد على واتساب على طول.'));
 var ta=el('textarea','wta');ta.dir='auto';ta.rows=6;
 ta.value='النوع: اقتراح / مشكلة\nالفصل: \nالصفحة: \nالملحوظة: \n';
 c1.appendChild(ta);
 var cp=el('button','btn','📋 انسخ النص');cp.type='button';
 cp.onclick=function(){ta.select();try{navigator.clipboard.writeText(ta.value)}catch(e){document.execCommand('copy')}cp.textContent='✅ اتنسخ! ابعته لأحمد'};
 c1.appendChild(cp);
 var c2=card('لو عندك GitHub','🐙 افتح Issue في المستودع','c-gram');
 c2.appendChild(el('p','','تقدر تفتح Issue مباشرة في مستودع الموقع ونتابعها هناك واحدة واحدة.'));
 var g=el('a','btn','فتح issue جديد');g.href='https://github.com/afify-Deutsch/afify-Deutsch.github.io/issues/new';g.target='_blank';g.rel='noopener';c2.appendChild(g);
 return;
}
if(PAGE==='review'){
 document.title='مراجعة الكلمات | Deutsch mit Ahmed';
 addHead('🔁 مراجعة الكلمات','الكلمات اللي علّمت عليها إنها محتاجة مراجعة بتتجمع هنا. شوف الكلمة والجملة، افتكر المعنى، وبعدين علّم عليها. اللي تعرفه بيخرج من القائمة.',['✅ عرفتها','🟡 محتاجة مراجعة','⚡ +2 XP']);
 var all=[];
 Object.keys(window.ALL).sort().forEach(function(k){window.ALL[k].words.forEach(function(w){w=norm(w);w.ch=+k;all.push(w)})});
 var rc2=card('قائمة المراجعة','📋 الكلمات اللي محتاجة مراجعة','c-review','review');
 var stats=el('p','note');rc2.appendChild(stats);
 var rbox=el('div');rc2.appendChild(rbox);
 function drawRev(){
  rbox.innerHTML='';
  var rev=all.filter(function(w){return wtGet(w.ch,w.de)===2});
  var known=all.filter(function(w){return wtGet(w.ch,w.de)===1});
  stats.innerHTML='محتاجة مراجعة: <b>'+rev.length+'</b> كلمة · عرفتها: <b>'+known.length+'</b> كلمة · كل كلمات الفصول: '+all.length;
  if(!rev.length){
   rbox.appendChild(el('p','good','مفيش كلمات محتاجة مراجعة دلوقتي 🎉'));
   rbox.appendChild(el('p','note','افتح أي فصل ودوس 🟡 محتاجة مراجعة تحت الكلمة اللي مش ثابتة معاك، وهتلاقيها هنا.'));return}
  rev.forEach(function(w){rbox.appendChild(revCard(w,drawRev))});
 }
 function revCard(w,redraw){
  var cd=el('div','wcard'+gcls(w.de)+' rvc');
  var top=el('div','wtop');
  top.appendChild(el('span','em',emoji(w)));
  var m=el('div','wm');
  m.appendChild(el('div','',gtag(w.de)+de(w.de)+' <small class="chtag">فصل '+w.ch+'</small>'));
  var arLine=el('div','ar','— — —');m.appendChild(arLine);
  top.appendChild(m);
  cd.appendChild(top);
  var ex=exBlock(w,true);if(ex)cd.appendChild(ex);
  var show=el('button','rvreveal','👁️ اعرض المعنى والترجمة');show.type='button';
  show.onclick=function(){arLine.textContent=w.ar;
   if(w.ex&&w.ex[1]&&ex)ex.appendChild(el('div','wa',esc(w.ex[1])));
   show.style.display='none'};
  cd.appendChild(show);
  var bar=el('div','wctl');
  bar.appendChild(spBtn('🔊','نطق عادي',function(){speak(w.de,1)}));
  bar.appendChild(spBtn('🐢','نطق بطيء',function(){speak(w.de,.6)},' slow'));
  bar.appendChild(spBtn('🔁','إعادة الجملة',function(){speak(w.ex?w.ex[0]:w.de,w.ex?0.85:1)},' rep'));
  cd.appendChild(bar);
  var tbar=el('div','wtrk');
  var kn=el('button','tk kn','✅ عرفتها');kn.type='button';
  kn.onclick=function(){wtSet(w.ch,w.de,1);xp(2,'rv'+w.ch+'|'+w.de);redraw()};
  var rv=el('button','tk rv','🟡 سيبها للمراجعة');rv.type='button';
  rv.onclick=function(){wtSet(w.ch,w.de,2);redraw()};
  tbar.appendChild(kn);tbar.appendChild(rv);cd.appendChild(tbar);
  return cd;
 }
 drawRev();
 root.appendChild(el('p','note','التعليمات بتتحفظ على جهازك، وبتترجع معاك لو استرجعت بكود الاسترجاع.'));
 root.appendChild(fbCard());return;
}
function gtTable(t){var w=el('div','gtwrap');
 if(t.title)w.appendChild(el('p','gttitle',esc(t.title)));
 var tb=el('table','gt'),hr=el('tr');
 (t.head||[]).forEach(function(h){hr.appendChild(el('th','',esc(h)))});tb.appendChild(hr);
 (t.rows||[]).forEach(function(r){var tr=el('tr');
  r.forEach(function(cell,k){var td=el('td',k===0?'gfirst':'','');
   td.innerHTML='<span dir="auto">'+esc(cell).replace(/\*([^*]+)\*/g,'<b>$1</b>')+'</span>';tr.appendChild(td)});
  tb.appendChild(tr)});
 w.appendChild(tb);return w}
if(PAGE==='exam')return;
C.words=C.words.map(norm);
var CK=(C.xpKey||C.id);
var hb=el('div','hero-box','<h1>'+esc(C.title)+'</h1>'+(C.de?'<p class="hde">Kapitel '+C.id+' · '+esc(C.de)+'</p>':'')+'<p>'+esc(C.intro)+'</p><div class="chips">'+(C.part?'<span class="chip part" dir="ltr">'+esc(C.part)+'</span>':'')+'<span class="chip">'+esc(C.level)+'</span><span class="chip">'+C.words.length+' كلمة</span></div>');
root.appendChild(hb);
if(C.nav){var nb=el('a','btn navbtn',(C.nav.label||'Teil wechseln'));nb.href=C.nav.href;root.appendChild(nb)}
if(C.hero){var img=el('img','hero');img.src=C.hero;img.alt='رسم توضيحي';root.appendChild(img)}
document.title=C.title+' | Deutsch mit Ahmed';
var toc=el('div','toc');
var has={'#words':1,'#gram':!!(C.grammar&&C.grammar.length),'#phr':!!(C.phrases&&C.phrases.length),'#quiz':!!(C.quiz&&C.quiz.length),'#match':!!(C.match&&C.match.length),'#pics':!!(C.pics&&C.pics.length),'#listen':!!(C.listening&&C.listening.length),'#write':!!C.writing,'#dict':1};
[['#words','📇 الكلمات'],['#gram','📐 القواعد'],['#phr','💬 جمل'],['#quiz','١ اختبار'],['#match','٢ توصيل'],['#pics','٣ صور'],['#listen','🎧 Hören'],['#write','٤ كتابة'],['#dict','🔎 قاموس']].forEach(function(x){if(!has[x[0]])return;var a=el('a','',x[1]);a.href=x[0];toc.appendChild(a)});
root.appendChild(toc);
function front(w){return gtag(w.de)+'<span class="em">'+emoji(w)+'</span>'+de(w.de)}
function topicsOf(){if(!C.topics)return [{t:null,words:C.words}];
 var used={},out=[];
 C.topics.forEach(function(tp){var ws=[];C.words.forEach(function(w,i){if(used[i])return;var base=w.de.split('(')[0].trim();
  for(var k=0;k<tp.k.length;k++){if(base.indexOf(tp.k[k])===0){used[i]=1;ws.push(w);break}}});
  if(ws.length)out.push({t:tp.t,words:ws})});
 var rest=[];C.words.forEach(function(w,i){if(!used[i])rest.push(w)});
 if(rest.length)out.push({t:'كلمات متفرقة ✨',words:rest});return out}
var c=card('كلمات الفصل','كل كلمة ومعاها جملة ألماني وترجمتها، ونطق عادي وبطيء وإعادة','c-words','words');
var wmode='list',wbody=el('div'),wstats=el('p','note'),mtog=el('div','chips fl');
[['list','📋 كلمة وجملة'],['cards','🎴 كروت للحفظ']].forEach(function(mm,i){
 var mb2=el('button','chip fchip'+(i===0?' on':''),mm[1]);mb2.type='button';
 mb2.onclick=function(){wmode=mm[0];[].forEach.call(mtog.children,function(x){x.className='chip fchip'});mb2.className='chip fchip on';drawWords()};
 mtog.appendChild(mb2)});
c.appendChild(mtog);c.appendChild(wstats);c.appendChild(wbody);
var wrev=el('a','btn revbtn','🔁 راجع الكلمات اللي محتاجة مراجعة');wrev.href='review.html';c.appendChild(wrev);
function wcount(v){var n=0;C.words.forEach(function(w){if(wtGet(C.id,w.de)===v)n++});return n}
function drawWords(){
 wbody.innerHTML='';
 wstats.innerHTML='علّمت على <b>'+wcount(1)+'</b> كلمة إنك عرفتها، و<b>'+wcount(2)+'</b> محتاجة مراجعة من '+C.words.length+'.';
 topicsOf().forEach(function(tp){
  if(tp.t)wbody.appendChild(el('h3','sec-h',esc(tp.t)));
  if(wmode==='cards'){
   var g=el('div','cards');
   tp.words.forEach(function(w){var b2=el('button','fc'+gcls(w.de));b2.type='button';b2.innerHTML=front(w);var on=false;
    b2.onclick=function(){on=!on;if(on)speak(w.de,1);b2.className='fc'+gcls(w.de)+(on?' on':'');
     b2.innerHTML=on?('<span class="fcar">'+esc(w.ar)+'</span>'+(w.ex?'<span class="fcex">'+esc(w.ex[0])+'</span><span class="fcar2">'+esc(w.ex[1])+'</span>':'')):front(w)};
    g.appendChild(b2)});
   wbody.appendChild(g);
  }else{
   var L=el('div');
   tp.words.forEach(function(w){L.appendChild(wordRow(w,'',true))});
   wbody.appendChild(L);
  }
 });
}
drawWords();
c.appendChild(el('p','note','دوس ✅ عرفتها أو 🟡 محتاجة مراجعة تحت كل كلمة، واللي بتعلّم عليه محتاج مراجعة بيتجمع في <a href="review.html">صفحة المراجعة</a>. <i class="tag t-der">der</i> <i class="tag t-die">die</i> <i class="tag t-das">das</i> ألوان الأسماء.'));
c=card('القواعد','القواعد المهمة في الفصل','c-gram','gram');
C.grammar.forEach(function(r){c.appendChild(el('h3','',esc(r.title)+' <small class="de">'+esc(r.sub)+'</small>'));
 c.appendChild(el('p','',esc(r.text)));
 if(r.tables){r.tables.forEach(function(t){c.appendChild(gtTable(t))})}
 r.examples.forEach(function(x){c.appendChild(el('div','ex','<b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span>'))})});
c=card('جمل جاهزة','قولها زي الألمان','c-phr','phr');
c.appendChild(el('p','note','دوس 🔊 تسمع الجملة بصوت ألماني طبيعي، و🐢 تسمعها بالراحة. لو الصوت مش شغال عندك، هيتقرا بصوت المتصفح.'));
function phraseTTS(s){return String(s).replace(/\(([^)]*)\)/g,'$1').replace(/\s*\/\s*/g,' oder ').replace(/\s*\.\.\.\s*$/,'.')}
C.phrases.forEach(function(x,pi){
 var row=el('div','ex phr','<b>'+esc(x.de)+'</b><span>'+esc(x.ar)+'</span>');
 var au=new Audio();au.preload='none';au.src='ch'+C.id+'-p'+(pi+1)+'.mp3';var fail=false;au.onerror=function(){fail=true};
 function playPhrase(r){if(fail){speak(phraseTTS(x.de),r);return}
  try{au.playbackRate=r;au.currentTime=0;var p=au.play();if(p&&p.catch)p.catch(function(){fail=true;speak(phraseTTS(x.de),r)})}catch(e){fail=true;speak(phraseTTS(x.de),r)}}
 var pb=el('div','prow');
 pb.appendChild(spBtn('🔊','اسمع الجملة بالألماني',function(){playPhrase(1)}));
 pb.appendChild(spBtn('🐢','اسمعها بالراحة',function(){playPhrase(.7)},' slow'));
 row.appendChild(pb);c.appendChild(row)});
c=card('تدريب ١','اختبار سريع: '+C.quiz.length+' أسئلة','c-quiz','quiz');
var qb=el('div');c.appendChild(qb);
function quiz(i,score){
 qb.innerHTML='';
 if(i>=C.quiz.length){var m=score>=Math.ceil(C.quiz.length*0.8)?'ممتاز! مستواك تمام للفصل ده. 🏆':score>=Math.ceil(C.quiz.length*0.5)?'كويس! راجع الكروت وجرب تاني. 👍':'لا بأس، راجع الكروت والقواعد وجرب من جديد. 💪';
  qb.appendChild(el('p','good','جبت '+score+' من '+C.quiz.length));qb.appendChild(el('p','',m));
  var r=el('button','btn','إعادة الاختبار');r.onclick=function(){quiz(0,0)};qb.appendChild(r);return}
 var q=mix(C.quiz[i]),qi=i;qb.appendChild(el('p','prog','سؤال '+(i+1)+' من '+C.quiz.length));
 qb.appendChild(el('p','q','<span dir="auto">'+esc(q.q)+'</span>'));
 if(q.hint){var hr=el('div','hintrow');var hb=el('button','hintbtn','👁');hb.type='button';hb.title='تلميح';
  var hs=el('span','hintw',esc(q.hint));hs.style.display='none';
  hb.onclick=function(){hs.style.display=hs.style.display==='none'?'inline':'none'};
  hr.appendChild(hb);hr.appendChild(hs);qb.appendChild(hr)}
 var box=el('div','opts'),fb=el('div'),done=false;
 q.options.forEach(function(o,k){var b=el('button','opt');b.type='button';b.setAttribute('dir','auto');b.textContent=o;
  b.onclick=function(){if(done)return;done=true;var ok=k===q.correct,got=false;
   if(ok){score++;got=xp(10,'q'+CK+':'+qi)}
   [].forEach.call(box.children,function(x,j){x.className='opt'+(j===q.correct?' ok':j===k?' no':' dim')});
   fb.appendChild(el('p',ok?'good':'bad-t',ok?(got?'صح! ✅ +10 XP':'صح! ✅ (نقاطها اتحسبت قبل كده)'):'غلط ❌ الصح: '+esc(q.options[q.correct])));
   fb.appendChild(el('p','',esc(q.why)));
   var n=el('button','btn',i+1>=C.quiz.length?'شوف النتيجة':'السؤال اللي بعده');n.onclick=function(){quiz(i+1,score)};fb.appendChild(n)};
  box.appendChild(b)});
 qb.appendChild(box);qb.appendChild(fb)}
quiz(0,0);
c=card('تدريب ٢','لعبة التوصيل','c-match','match');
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
   if(sel===i){lb[i].className='mi done';b.className='mi done';lb[i].disabled=b.disabled=true;sel=null;got++;xp(5,'m'+CK+':'+i);
    if(got===P.length){var f=el('div');f.appendChild(el('p','good','برافو! وصلت الكلمات كلها صح. 🎉'));var r=el('button','btn','العب تاني');r.onclick=match;f.appendChild(r);mb.appendChild(f)}}
   else{var a=lb[sel];a.className='mi bad';b.className='mi bad';sel=null;setTimeout(function(){if(!a.disabled)a.className='mi';if(!b.disabled)b.className='mi'},600)}}});
 mb.appendChild(grid)}
match();
// picture exercise: look at the picture, type the German word
if(C.pics&&C.pics.length){
 c=card('تدريب ٣','🖼️ اكتب اسم اللي في الصورة','c-pics','pics');
 c.appendChild(el('p','note','شوف الصورة واكتب الكلمة الألماني اللي اتعلمتها في الفصل (مع الأداة أو من غيرها). النطق متاح بعد الإجابة. عايز تلميح؟ دوس على المعنى العربي.'));
 var pg=el('div','picgrid');c.appendChild(pg);
 C.pics.forEach(function(p,pi){
  var item=el('div','picitem');
  var im=el('img');im.src=p.img;im.alt='صورة '+(pi+1);im.loading='lazy';item.appendChild(im);
  var hint=el('button','phint','👁️ المعنى');hint.type='button';var shown=false;
  hint.onclick=function(){shown=!shown;hint.textContent=shown?p.ar:'👁️ المعنى'};
  item.appendChild(hint);
  var row=el('div','prow2');
  var inp=el('input','pinp');inp.type='text';inp.placeholder='...die Antwort';inp.dir='ltr';inp.autocomplete='off';inp.setAttribute('autocapitalize','off');
  var ok=el('button','pok','✔');ok.type='button';
  var res=el('div','pres');
  function base(){return p.de.split('(')[0].trim()}
  function accept(s){var f=fold(s);if(!f)return false;
   var b=fold(base()),bare=b.replace(/^(der|die|das) /,'');
   return f===b||f===bare}
  function check(){if(item.className.indexOf('done')>-1)return;
   if(accept(inp.value)){item.className='picitem done';inp.disabled=true;ok.disabled=true;
    var got=xp(5,'p'+CK+':'+pi);
    res.appendChild(el('p','good',(got?'صح! +5 XP ':'صح! ')+'الإجابة: '+base()));
    var spk=el('button','sp','🔊');spk.type='button';spk.onclick=function(){speak(base(),1)};res.appendChild(spk)}
   else{res.innerHTML='';res.appendChild(el('p','bad-t','لأ، جرب تاني. راجع كروت الكلمات 👆'))}}
  ok.onclick=check;
  inp.onkeydown=function(e){if(e.key==='Enter')check()};
  row.appendChild(inp);row.appendChild(ok);item.appendChild(row);item.appendChild(res);
  pg.appendChild(item)})}
if(C.listening&&C.listening.length){
 c=card('Hören','🎧 Hörübungen','c-listen','listen');
 c.appendChild(el('p','note','Hör zu (▶ normal oder 🐢 langsam) und antworte. Der Text erscheint nach deiner Antwort.'));
 C.listening.forEach(function(L,li){
  var box=el('div','lbox');box.dir='ltr';box.appendChild(el('h3','','🎧 Übung '+(li+1)+(L.title?' · '+esc(L.title):'')));
  var au=new Audio();au.preload='none';au.src=L.id+'.mp3';var fail=false;au.onerror=function(){fail=true};
  function sp(r){speak(L.text.replace(/^[AB]:\s*/mg,''),r)}
  function play(r){if(fail){sp(r);return}try{au.playbackRate=r;au.currentTime=0;var p=au.play();if(p&&p.catch)p.catch(function(){fail=true;sp(r)})}catch(e){fail=true;sp(r)}}
  var pr=el('div','prow');var p1=el('button','btn play','▶ Hören');p1.type='button';p1.onclick=function(){play(1)};var p2=el('button','btn play slowb','🐢 Langsam');p2.type='button';p2.onclick=function(){play(.7)};pr.appendChild(p1);pr.appendChild(p2);box.appendChild(pr);
  var tr=el('div','tr de');tr.style.display='none';tr.textContent=L.text;var answered=0;var tt=el('button','pill','📄 Text zeigen');tt.type='button';tt.style.display='none';tt.onclick=function(){tr.style.display='block';tt.style.display='none'};
  L.qs.forEach(function(q0,qi2){var q=mix(q0);var qd=el('div','lq');qd.appendChild(el('p','q','<span dir="auto">'+esc(q.q)+'</span>'));var ob=el('div','opts'),done=false;
   q.options.forEach(function(o,k){var b=el('button','opt');b.type='button';b.setAttribute('dir','auto');b.textContent=o;b.onclick=function(){if(done)return;done=true;var ok=k===q.correct;if(ok)xp(10,'l'+L.id+':'+qi2);
    [].forEach.call(ob.children,function(x,j){x.className='opt'+(j===q.correct?' ok':j===k?' no':' dim')});answered++;if(answered===L.qs.length){tr.style.display='block';tt.style.display='none'}};ob.appendChild(b)});
   qd.appendChild(ob);box.appendChild(qd)});
  box.appendChild(tt);box.appendChild(tr);c.appendChild(box)})}
// writing exercise with rule-based check
if(C.writing){
 c=card('تدريب ٤','✍️ اكتب موضوع قصير','c-write','write');
 var W=C.writing;
 c.appendChild(el('p','','<b>الموضوع:</b> '+esc(W.topic)));
 c.appendChild(el('p','note','اكتب من ٧ لـ ٨ جمل. التصحيح هنا بقواعد بسيطة: عدد الجمل، كلمات الفصل اللي استخدمتها، بداية الجملة بحرف كبير، وعلامة آخر الجملة. بعدين قارن بالنموذج.'));
 var wta=el('textarea','wta');wta.dir='ltr';wta.rows=8;wta.placeholder='Schreib hier auf Deutsch ...';
 c.appendChild(wta);
 var wb=el('button','btn','🔍 صحح');wb.type='button';c.appendChild(wb);
 var wres=el('div');c.appendChild(wres);
 wb.onclick=function(){
  wres.innerHTML='';var txt=wta.value.trim();
  if(!txt){wres.appendChild(el('p','bad-t','اكتب الأول وبعدين صحح.'));return}
  var parts=txt.split(/([.!?…]+)/),sents=[],i;
  for(i=0;i<parts.length;i+=2){var s=parts[i].trim();if(s)sents.push({t:s,end:parts[i+1]||''})}
  var words=(txt.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length;
  var ftxt=' '+fold(txt)+' ';
  var hits=[];C.words.forEach(function(w){var b=fold(w.de.split('(')[0].trim().replace(/^(der|die|das) /i,'').split(' ≠')[0].split(' /')[0].split(',')[0].split(' ')[0]);
   if(b.length>=4&&ftxt.indexOf(' '+b)>-1)hits.push(w.de.split('(')[0].trim())});
  var nocap=[],noend=[];
  sents.forEach(function(s){if(!/^[A-ZÄÖÜ]/.test(s.t))nocap.push(s.t.slice(0,30));if(!s.end)noend.push(s.t.slice(0,30))});
  var okS=sents.length>=W.min,okH=hits.length>=W.hits;
  wres.appendChild(el('p',okS?'good':'bad-t','عدد الجمل: '+sents.length+' (المطلوب '+W.min+' على الأقل) '+(okS?'✅':'❌')));
  wres.appendChild(el('p','','عدد الكلمات: '+words));
  wres.appendChild(el('p',okH?'good':'bad-t','كلمات من الفصل استخدمتها: '+hits.length+' '+(okS&&okH?'✅':'(حاول تستخدم '+W.hits+' على الأقل)') ));
  if(hits.length)wres.appendChild(el('p','note','✅ '+hits.slice(0,12).map(esc).join(' · ')));
  if(nocap.length)wres.appendChild(el('p','bad-t','جمل مش بدأة بحرف كبير: '+nocap.map(esc).join(' | ')));
  if(noend.length)wres.appendChild(el('p','bad-t','جمل من غير نقطة أو علامة في الآخر: '+noend.map(esc).join(' | ')));
  if(!nocap.length&&!noend.length&&sents.length)wres.appendChild(el('p','good','بدايات الجمل وعلامات الآخر تمام ✅'));
  if(okS&&okH){if(xp(20,'w'+CK))wres.appendChild(el('p','good','+20 XP على موضوعك! 🎉'))}
  else wres.appendChild(el('p','note','لو وصلت '+W.min+' جمل و'+W.hits+' كلمات من الفصل هتاخد 20 XP.'));
 };
 var mt=el('button','pill','📄 اعرض النموذج');mt.type='button';c.appendChild(mt);
 var md=el('div','tr de');md.style.display='none';md.textContent=W.model;c.appendChild(md);
 mt.onclick=function(){var show=md.style.display==='none';md.style.display=show?'block':'none';mt.textContent=show?'🙈 اخفي النموذج':'📄 اعرض النموذج';if(show)speak(W.model,1)};
}
c=card('قاموس الفصل','🔎 قاموس كلمات الفصل','c-dict','dict');dictList(c,C.words,null);

root.appendChild(el('p','note','المحتوى من تأليفنا على نفس موضوعات ومستوى الكتاب، من غير نسخ أي صفحات أو صوتيات منه. النقاط بتتحفظ على جهازك.'));
root.appendChild(fbCard());
})();
