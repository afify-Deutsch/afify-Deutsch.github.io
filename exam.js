/* A2.1 Abschlusstest — interaktive Prüfung. Läuft auf a2-pruefung.html (data-page="exam"). */
(function(){
var P=window.PRUEFUNG, root=document.getElementById('app');
var host=document.createElement('div');root.appendChild(host);
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function de(s){return '<span class="de">'+esc(s)+'</span>'}
function norm(s){return String(s||'').toLowerCase()
 .replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss')
 .replace(/[.,!?;:„“"'’()\-–—]/g,' ').replace(/\s+/g,' ').trim()}
function eq(u,list){var n=norm(u);if(!n)return false;for(var i=0;i<list.length;i++){if(norm(list[i])===n)return true}return false}

/* ---------- state ---------- */
var KEY='prA2';
var ST={a:{},started:0,submitted:false,score:0,parts:{},best:0};
try{var raw=JSON.parse(localStorage.getItem(KEY)||'null');if(raw&&raw.a)ST=raw}catch(e){}
if(!ST.a)ST.a={};
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}

/* ---------- XP (same keys as the platform) ---------- */
function xp(n,key){
 var total=parseInt(localStorage.getItem('xp')||'0',10),done={};
 try{done=JSON.parse(localStorage.getItem('xpDone')||'{}')}catch(e){}
 if(done[key])return false;
 done[key]=Date.now();total+=n;
 localStorage.setItem('xp',String(total));localStorage.setItem('xpDone',JSON.stringify(done));
 var xe=document.querySelector('.pill.xp');if(xe)xe.innerHTML='⚡ XP '+total;
 if(window.LB&&LB.sync)try{LB.sync(total,Object.keys(done))}catch(e){}
 return true;
}

/* ---------- scoring ---------- */
function itemsOf(auf){
 if(auf.type==='gapbox'||auf.type==='gap'||auf.type==='free')return auf.items.length;
 if(auf.type==='match')return auf.items.length;
 if(auf.type==='listen')return auf.qs.length;
 if(auf.type==='mix'){var n=0;auf.parts.forEach(function(p){n+=p.items.length});return n}
 if(auf.type==='write')return 1;
 return 0;
}
function totalItems(){var n=0;P.teile.forEach(function(t){t.aufgaben.forEach(function(a){n+=itemsOf(a)})});return n}
function answeredItems(){
 var n=0;
 P.teile.forEach(function(t,ti){t.aufgaben.forEach(function(a,ai){
  var base=0;
  if(a.type==='gapbox'||a.type==='gap'||a.type==='free'||a.type==='match'||a.type==='listen'||a.type==='write'){
   if(a.type==='match'){a.items.forEach(function(it,ii){if(ST.a[id(a,ti,ai,ii)])n++});return}
   if(a.type==='listen'){a.qs.forEach(function(it,ii){if(ST.a[id(a,ti,ai,ii)]!=null&&ST.a[id(a,ti,ai,ii)]!=='')n++});return}
   if(a.type==='write'){if((ST.a[id(a,ti,ai,0)]||'').trim())n++;return}
   a.items.forEach(function(it,ii){
    if(a.type==='free'){if((ST.a[id(a,ti,ai,ii)]||'').trim())n++;return}
    var g=it.g||[];for(var k=0;k<g.length;k++){if((ST.a[id(a,ti,ai,ii)+'-'+k]||'').trim()){n++;break}}
   });
   return;
  }
  if(a.type==='mix'){
   a.parts.forEach(function(p){
    p.items.forEach(function(it,ii){
     if(p.kind==='gap'){var g=it.g||[];for(var k=0;k<g.length;k++){if((ST.a[id(a,ti,ai,base+ii)+'-'+k]||'').trim()){n++;return}}}
     else if(ST.a[id(a,ti,ai,base+ii)])n++;
    });
    base+=p.items.length;
   });
  }
 })});
 return n;
}
function id(a,ti,ai,ii){return 't'+ti+'a'+ai+'-'+ii}

function grade(){
 var parts={},score=0;
 P.teile.forEach(function(t,ti){
  var got=0;
  t.aufgaben.forEach(function(a,ai){
   var ok=0,marks=[];
   if(a.type==='gapbox'||a.type==='gap'){
    a.items.forEach(function(it,ii){var good=true;
     (it.g||[]).forEach(function(list,k){if(!eq(ST.a[id(a,ti,ai,ii)+'-'+k],list))good=false});
     if(good)ok++;marks.push({ii:ii,ok:good})});
   } else if(a.type==='free'){
    a.items.forEach(function(it,ii){var v=ST.a[id(a,ti,ai,ii)],good=eq(v,it.a);if(good)ok++;marks.push({ii:ii,ok:good})});
   } else if(a.type==='match'){
    a.items.forEach(function(it,ii){var good=String(ST.a[id(a,ti,ai,ii)]||'').toLowerCase()===it.a;if(good)ok++;marks.push({ii:ii,ok:good})});
   } else if(a.type==='listen'){
    a.qs.forEach(function(q,ii){var good=String(ST.a[id(a,ti,ai,ii)])===String(q.c);if(good)ok++;marks.push({ii:ii,ok:good})});
   } else if(a.type==='mix'){
    var base=0;
    a.parts.forEach(function(p){
     p.items.forEach(function(it,ii){
      if(p.kind==='gap'){var good=true;(it.g||[]).forEach(function(list,k){if(!eq(ST.a[id(a,ti,ai,base+ii)+'-'+k],list))good=false});
       if(good)ok++;marks.push({ii:base+ii,ok:good})}
      else{var good2=String(ST.a[id(a,ti,ai,base+ii)]||'')===it.a;if(good2)ok++;marks.push({ii:base+ii,ok:good2})}
     });
     base+=p.items.length;
    });
   } else if(a.type==='write'){
    var r=checkWrite(a,ST.a[id(a,ti,ai,0)]||'');
    ok=r.pts;marks.push({ii:0,ok:r.pts>=Math.ceil(a.pts*0.6),r:r});
   }
   var pts=(a.type==='write')?ok:Math.round(a.pts*(itemsOf(a)?ok/itemsOf(a):0));
   got+=pts;
   a._ok=ok;a._marks=marks;a._pts=pts;
  });
  parts[t.key]={got:got,max:t.pts};score+=got;
 });
 return {score:score,parts:parts};
}

/* ---------- writing checks ---------- */
function sentences(txt){
 var parts=txt.split(/([.!?]+)/),out=[],i;
 for(i=0;i<parts.length;i+=2){var s=(parts[i]||'').trim();if(s)out.push(s)}
 return out;
}
function checkWrite(a,txt){
 var checks=[],t=txt.trim(),low=t.toLowerCase(),sents=sentences(t);
 var words=(t.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length;
 function add(ok,de,ar){checks.push({ok:!!ok,de:de,ar:ar})}
 if(a.n===11){
  add(/sehr geehrte/.test(low),'Formelle Anrede („Sehr geehrte …")','التحية الرسمية');
  add(/absagen|entschuld|tut mir leid|leider/.test(low),'Absage / Entschuldigung','الاعتذار');
  add(/weil|denn|da |deshalb/.test(low),'Grund genannt','ذكر السبب');
  add(/(montag|dienstag|mittwoch|donnerstag|freitag)/.test(low)&&/(uhr|\d{1,2}[:.]\d{2})/.test(low),'Neuer Termin vorgeschlagen','اقتراح ميعاد تاني');
  add(/bestatig|bestätig/.test(low),'Um Bestätigung gebeten','طلب التأكيد');
  add(weilOk(sents),'Verb am Ende im weil-/dass-Satz','الفعل في آخر الجملة الفرعية');
  add(/sehr geehrte/.test(low)&&/\bSie\b/.test(t),'Höflichkeitsform „Sie" groß','صيغة الاحترام Sie بحرف كبير');
  add(/grüßen|grüße/.test(low),'Gruß am Ende','الختام');
 }else{
  add(/(habe|hat|haben|bin|sind|war|waren|hatte|hatten)\b/.test(low)&&/ge\w+(t|en)\b|\bwar\b|\bhatte\b/.test(low),'Vergangenheit (Perfekt / Präteritum)','الماضي');
  add(sents.length>=4&&words>=50,'Mindestens 4 Sätze','4 جمل على الأقل');
  add(/glücklich|müde|stolz|nervös|traurig|zufrieden|froh|aufgeregt|schön|toll|schlimm|ängstlich|erschöpft|wunderschön/.test(low),'Gefühl beschrieben','وصف الإحساس');
  add(/\bweil\b|\bwenn\b/.test(low),'„weil" oder „wenn" benutzt','استخدام weil أو wenn');
  add(weilOk(sents),'Verb am Ende im weil-/wenn-Satz','الفعل في آخر الجملة الفرعية');
  add(/\b(der|die|das|den|dem|einen|eine|einem|einer|ein|mein|meine|meinen|meinem|meiner|sein|seine|ihr|ihre)\s+[A-Za-zÄÖÜäöüß]+(e|en|em|er|es)\s+[A-ZÄÖÜ]/.test(t),'Adjektiv vor dem Nomen','صفة قبل الاسم');
  add(sents.length>0&&sents.every(function(s){return /^[A-ZÄÖÜ]/.test(s)}),'Jeder Satz fängt groß an','كل جملة بتبدأ بحرف كبير');
 }
 var ok=0;checks.forEach(function(c){if(c.ok)ok++});
 var pts=a.pts>0?Math.round(a.pts*ok/checks.length):0;
 return {checks:checks,pts:pts,words:words,min:a.min,max:a.max};
}
function weilOk(sents){
 for(var i=0;i<sents.length;i++){var s=sents[i].toLowerCase();
  if(/(weil|dass|wenn)\b/.test(s)){
   var w=s.replace(/[^a-zäöüß ]/g,' ').trim().split(/\s+/),last=w[w.length-1]||'';
   if(/^(muss|musst|müssen|kann|kannst|können|will|willst|wollen|soll|sollst|sollen|darf|dürfen|mag|möchte|ist|sind|bin|bist|hat|habe|haben|war|waren|hatte|hatten)$/.test(last))return true;
   if(/(e|en|t|st|m|n)$/.test(last)&&last.length>2&&!/^ge\w+t$/.test(last))return true;
  }}
 return false;
}

/* ---------- render helpers ---------- */
var showTab=0;
try{var hm=/^#teil-([1-4])$/.exec(location.hash);if(hm)showTab=Math.min(P.teile.length-1,parseInt(hm[1],10)-1)}catch(e){}
function card(label,title,cls){var c=el('section','card '+(cls||''));if(label)c.appendChild(el('p','label',label));if(title)c.appendChild(el('h2','',title));host.appendChild(c);return c}
function inp(val,ph,cls){
 var i=el('input','ex-in '+(cls||''));i.type='text';i.dir='ltr';i.autocomplete='off';i.setAttribute('autocapitalize','off');i.spellcheck=false;
 i.value=val||'';if(ph)i.placeholder=ph;return i}
function ro(i){i.disabled=true;i.setAttribute('readonly','readonly');return i}

function render(){
 host.innerHTML='';
 if(ST.submitted)grade(); // rebuild marks for the review
 hero();
 if(ST.submitted){result();tabs();teilViews();footer();return}
 tabs();
 if(!ST.started&&answeredItems()===0)overview();
 teilViews();
 footer();
}

function hero(){
 var t=P.meta;
 host.appendChild(el('div','hero-box','<h1>'+esc(t.level)+' · Abschlusstest</h1><p dir="ltr">Kapitel 1–6 · '+t.total+' Punkte · '+t.minutes+' Minuten · Wortschatz, Grammatik, Hören, Schreiben</p><div class="chips"><span class="chip" dir="ltr">'+t.total+' Punkte</span><span class="chip" dir="ltr">'+t.minutes+' Minuten</span><span class="chip" dir="ltr">Bestehen ab '+t.pass+'</span><span class="chip" dir="ltr">Deutsch</span></div>'));
}

function overview(){
 var c=card('قبل ما تبدأ','📋 نظرة على الامتحان','c-gram');
 var tb=el('table','ex-ov');
 P.teile.forEach(function(t){
  var tr=el('tr');
  tr.appendChild(el('td','','<b>Teil '+t.n+' · '+esc(t.name)+'</b><br><small>'+esc(t.ar)+'</small>'));
  tr.appendChild(el('td','ex-ovp','<span dir="ltr">'+t.pts+' Punkte</span>'));
  tb.appendChild(tr)});
 c.appendChild(tb);
 c.appendChild(el('p','note','<b>'+P.meta.total+' نقطة · '+P.meta.minutes+' دقيقة · النجاح من '+P.meta.pass+'</b>'));
 c.appendChild(el('p','note','الاستماع 3 تسجيلات — زي الامتحان الحقيقي اسمع كل تسجيل مرة واحدة الأول، وبعدين حل.'));
 c.appendChild(el('p','note','الإجابات الصح والشرح والترانسكريبت بيظهروا بعد ما تسلّم بس.'));
 c.appendChild(el('p','note','إجاباتك بتتحفظ لوحدها، لو سبت الصفحة ورجعت هتلاقيها زي ما هي. المؤقت 90 دقيقة بيبدأ من أول ما تفتح.'));
}

function tabs(){
 var w=el('div','ex-tabs');
 P.teile.forEach(function(t,i){
  var b=el('button','ex-tab'+(i===showTab?' on':''),'<b>'+t.n+'</b> <span dir="ltr">'+esc(t.name)+' <small>'+t.pts+' P</small></span>');
  b.type='button';b.onclick=function(){showTab=i;try{history.replaceState(null,'','#teil-'+(i+1))}catch(e){}render();window.scrollTo({top:0,behavior:'smooth'})};
  w.appendChild(b)});
 host.appendChild(w);
}

function teilViews(){
 P.teile.forEach(function(t,ti){
  var wrap=el('div','ex-teil');wrap.style.display=ti===showTab?'':'none';
  var sum=0;t.aufgaben.forEach(function(a){sum+=a.pts});
  wrap.appendChild(el('p','ex-teilhead','<b>Teil '+t.n+' · '+esc(t.name)+'</b> — '+t.pts+' Punkte · '+esc(t.ar)));
  t.aufgaben.forEach(function(a,ai){
   var c=el('section','card c-quiz');
   c.appendChild(el('p','label','Aufgabe '+a.n+' · '+a.pts+' Punkte'));
   c.appendChild(el('h2','',esc(a.title)));
   if(a.de)c.appendChild(el('p','ex-de',esc(a.de)));
   if(a.ar)c.appendChild(el('p','note',esc(a.ar)));
   if(a.type==='gapbox')gapbox(c,a,ti,ai);
   else if(a.type==='gap')gaplist(c,a,ti,ai,1);
   else if(a.type==='free')freelist(c,a,ti,ai);
   else if(a.type==='match')match(c,a,ti,ai);
   else if(a.type==='mix')mix(c,a,ti,ai);
   else if(a.type==='listen')listen(c,a,ti,ai);
   else if(a.type==='write')write(c,a,ti,ai);
   if(ST.submitted&&a._pts!=null)c.appendChild(el('p','ex-ptsline','النقاط: <b>'+a._pts+' / '+a.pts+'</b>'));
   wrap.appendChild(c);
  });
  var nav=el('div','ex-nav');
  var prev=el('button','pill','→ Teil vorher');prev.type='button';prev.disabled=ti===0;
  prev.onclick=function(){if(ti>0){showTab=ti-1;render();window.scrollTo({top:0,behavior:'smooth'})}};
  var next=el('button','pill','Teil danach ←');next.type='button';next.disabled=ti>=P.teile.length-1;
  next.onclick=function(){if(ti<P.teile.length-1){showTab=ti+1;render();window.scrollTo({top:0,behavior:'smooth'})}};
  nav.appendChild(prev);nav.appendChild(next);
  if(ti===P.teile.length-1){var sb=el('button','btn ex-submit2','Prüfung abgeben ✅');sb.type='button';
   sb.onclick=function(){if(ST.submitted)return;var done=answeredItems(),tot=totalItems();
    if(done<tot&&!confirm('لسه فيه '+(tot-done)+' سؤال من غير إجابة. تسلّم كده؟'))return;submit()};
   nav.appendChild(sb)}
  wrap.appendChild(nav);
  host.appendChild(wrap);
 });
}

function gapInputs(a,ti,ai,it,ii,base){
 var parts=String(it.t).split('___'),frag=document.createDocumentFragment();
 var g=it.g||[],inputs=[];
 parts.forEach(function(p,k){
  if(p)frag.appendChild(document.createTextNode(p));
  if(k<parts.length-1){
   var key=(base||id(a,ti,ai,ii))+'-'+k;
   var val=ST.a[key]||'';
   var i=inp(val,'…','ex-gap');i.style.width=Math.max(6,Math.min(22,(g[k]?String(g[k][0]).length:8)+4))+'ch';
   if(ST.submitted){var good=eq(val,g[k]);i.className='ex-in ex-gap '+(good?'ok':'no');ro(i)}
   else{i.oninput=function(){ST.a[key]=this.value;save();foot()};(function(inpEl){inpEl.onkeydown=function(e){if(e.key==='Enter')this.blur()}})(i)}
   inputs.push(i);frag.appendChild(i);
  }
 });
 var d=el('div','ex-sent');d.dir='ltr';d.appendChild(frag);
 if(ST.submitted){
  var bad=[];g.forEach(function(list,k){if(!eq(inputs[k].value,list))bad.push(list[0])});
  if(bad.length)d.appendChild(el('span','ex-fix',' → '+esc(bad.join(' · '))));
 }
 return d;
}

function gapbox(c,a,ti,ai){
 var box=el('div','ex-words');box.dir='ltr';a.box.forEach(function(w){box.appendChild(el('span','ex-word',esc(w)))});c.appendChild(box);
 var ol=el('ol','ex-list');
 a.items.forEach(function(it,ii){
  var li=el('li','');li.appendChild(gapInputs(a,ti,ai,it,ii));
  ol.appendChild(li)});
 c.appendChild(ol);
}

function gaplist(c,a,ti,ai){
 var ol=el('ol','ex-list');
 a.items.forEach(function(it,ii){var li=el('li','');li.appendChild(gapInputs(a,ti,ai,it,ii));ol.appendChild(li)});
 c.appendChild(ol);
}

function freelist(c,a,ti,ai){
 var ol=el('ol','ex-list');
 a.items.forEach(function(it,ii){
  var li=el('li','');
  li.appendChild(el('div','ex-sent','<span dir="ltr">'+esc(it.t)+'</span>'));
  var key=id(a,ti,ai,ii),t=el('textarea','ex-ta');t.dir='ltr';t.rows=2;t.spellcheck=false;t.value=ST.a[key]||'';
  if(ST.submitted){var good=eq(t.value,it.a);t.className='ex-ta '+(good?'ok':'no');ro(t);
   if(!good)li.appendChild(el('p','ex-fix','الصح: <span dir="ltr">'+esc(it.a[0])+'</span>'))}
  else t.oninput=function(){ST.a[key]=this.value;save();foot()};
  li.appendChild(t);ol.appendChild(li)});
 c.appendChild(ol);
}

function match(c,a,ti,ai){
 var defs=el('div','ex-defs');
 a.defs.forEach(function(d){defs.appendChild(el('div','ex-def','<b>'+d.k+'</b> <span dir="ltr">'+esc(d.t)+'</span>'))});
 c.appendChild(defs);
 var tb=el('table','ex-match');
 a.items.forEach(function(it,ii){
  var tr=el('tr');
  tr.appendChild(el('td','ex-num',String(ii+1)));
  tr.appendChild(el('td','ex-wordcell','<span dir="ltr">'+esc(it.w)+'</span>'));
  var td=el('td','');
  var key=id(a,ti,ai,ii);
  if(ST.submitted){
   var v=String(ST.a[key]||''),good=v.toLowerCase()===it.a;
   td.innerHTML='<span class="ex-letter '+(good?'ok':'no')+'">'+esc(v||'—')+'</span>'+(good?'':' <span class="ex-fix">→ '+it.a+'</span>');
  }else{
   var s=el('select','ex-sel');var o0=el('option','','—');o0.value='';s.appendChild(o0);
   a.defs.forEach(function(d){var o=el('option','',d.k);o.value=d.k;if(ST.a[key]===d.k)o.selected=true;s.appendChild(o)});
   s.onchange=function(){ST.a[key]=this.value;save();foot()};
   td.appendChild(s);
  }
  tr.appendChild(td);tb.appendChild(tr)});
 c.appendChild(tb);
}

function mix(c,a,ti,ai){
 var base=0;
 a.parts.forEach(function(p){
  c.appendChild(el('h3','',esc(p.label)));
  if(p.kind==='gap'){
   var ol=el('ol','ex-list');
   p.items.forEach(function(it,ii){var li=el('li','');li.appendChild(gapInputs(a,ti,ai,it,base+ii));ol.appendChild(li)});
   c.appendChild(ol);
  }else{
   p.items.forEach(function(it,ii){
    var key=id(a,ti,ai,base+ii),row=el('div','ex-choice');
    row.appendChild(el('p','ex-num2',(ii+1)+'.'));
    var box=el('div','ex-choicebox');
    it.words.forEach(function(w){
     var b=el('button','ex-copt','<span dir="ltr">'+esc(w)+'</span>');b.type='button';
     if(ST.submitted){
      b.disabled=true;
      if(w===it.a)b.className='ex-copt ok';
      else if(ST.a[key]===w)b.className='ex-copt no';
     }else{
      if(ST.a[key]===w)b.className='ex-copt sel';
      b.onclick=function(){ST.a[key]=w;save();
       [].forEach.call(box.children,function(x){x.className='ex-copt'});
       b.className='ex-copt sel';foot()};
     }
     box.appendChild(b)});
    row.appendChild(box);c.appendChild(row);
   });
  }
  base+=p.items.length;
 });
}

function listen(c,a,ti,ai){
 var au=new Audio();au.preload='metadata';au.src=a.audio;
 var pr=el('div','ex-audio');
 var p1=el('button','btn play','▶ Hören');p1.type='button';
 var p2=el('button','btn play slowb','🐢 Langsam');p2.type='button';
 function play(r){try{au.playbackRate=r;au.currentTime=0;var q=au.play();if(q&&q.catch)q.catch(function(){})}catch(e){}}
 p1.onclick=function(){play(1)};p2.onclick=function(){play(.85)};
 pr.appendChild(p1);pr.appendChild(p2);
 var st=el('span','ex-dur','');pr.appendChild(st);
 au.addEventListener('loadedmetadata',function(){if(au.duration&&isFinite(au.duration))st.textContent=Math.round(au.duration)+' Sek.'});
 c.appendChild(pr);
 var native=el('audio','ex-native');native.controls=true;native.preload='metadata';native.src=a.audio;c.appendChild(native);

 a.qs.forEach(function(q,ii){
  var key=id(a,ti,ai,ii),qd=el('div','ex-q');
  qd.appendChild(el('p','q','<span dir="ltr">'+(ii+1)+'. '+esc(q.q)+'</span>'));
  var box=el('div','opts');
  q.o.forEach(function(o,k){
   var b=el('button','opt','<span dir="ltr">'+esc(o)+'</span>');b.type='button';
   if(ST.submitted){
    b.disabled=true;
    if(k===q.c)b.className='opt ok';
    else if(String(ST.a[key])===String(k))b.className='opt no';
    else b.className='opt dim';
   }else{
    if(String(ST.a[key])===String(k))b.className='opt sel';
    b.onclick=function(){ST.a[key]=k;save();
     [].forEach.call(box.children,function(x){x.className='opt'});
     b.className='opt sel';foot()};
   }
   box.appendChild(b)});
  qd.appendChild(box);c.appendChild(qd);
 });
 if(ST.submitted){
  c.appendChild(el('p','note','📄 Transkript — اسمع التسجيل تاني وانت بتقرا'));
  var tr=el('div','tr de');tr.textContent=a.tr;c.appendChild(tr);
 }
}

function write(c,a,ti,ai){
 var key=id(a,ti,ai,0),t=el('textarea','ex-ta big');t.dir='ltr';t.rows=8;
 t.placeholder='Schreib hier auf Deutsch …';t.spellcheck=false;t.value=ST.a[key]||'';
 var cnt=el('p','note','');
 function count(){var w=((t.value||'').match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length;
  cnt.innerHTML='كلمات: <b>'+w+'</b> · المطلوب '+a.min+'–'+a.max;cnt.className=(w>=a.min&&w<=a.max)?'note good':'note'}
 if(ST.submitted){ro(t);c.appendChild(t)}
 else{t.oninput=function(){ST.a[key]=this.value;save();count();foot()};c.appendChild(t)}
 count();c.appendChild(cnt);
 if(ST.submitted){
  var r=checkWrite(a,ST.a[key]||'');
  c.appendChild(el('p','ex-ptsline','النقاط: <b>'+r.pts+' / '+a.pts+'</b> · كلمات: '+r.words));
  var ul=el('ul','ex-checks');
  r.checks.forEach(function(ch){ul.appendChild(el('li',ch.ok?'good':'bad-t',(ch.ok?'✅ ':'❌ ')+esc(ch.de)+' <span class="ex-ar">'+esc(ch.ar)+'</span>'))});
  c.appendChild(ul);
  var mb=el('button','pill','📄 Musterlösung');mb.type='button';c.appendChild(mb);
  var mv=el('div','tr de');mv.style.display='none';mv.textContent=a.model;c.appendChild(mv);
  mb.onclick=function(){var s=mv.style.display==='none';mv.style.display=s?'block':'none';mb.textContent=s?'🙈 اخفي':'📄 Musterlösung'};
  c.appendChild(el('p','note','التصحيح هنا آلي على نفس معايير التقييم اللي في ورقة الامتحان. راجع الموديل عشان تشوف الشكل الصح.'));
 }
}

/* ---------- footer: progress, timer, submit ---------- */
var footEl=null,timerEl=null,tick=null;
function foot(){
 if(!footEl)return;
 var done=answeredItems(),tot=totalItems();
 if(!ST.started&&done>0){ST.started=Date.now();save();startTimer()}
 footEl.querySelector('.ex-count').innerHTML='جاوبت <b>'+done+'</b> من '+tot;
 var pct=tot?Math.round(done/tot*100):0;
 footEl.querySelector('.ex-fill').style.width=pct+'%';
}
function footer(){
 footEl=el('div','ex-foot');
 footEl.appendChild(el('div','ex-bar','<div class="ex-fill" style="width:0%"></div>'));
 var row=el('div','ex-footrow');
 row.appendChild(el('span','ex-count',''));
 timerEl=el('span','ex-timer','');
 row.appendChild(timerEl);
 var sub=el('button','btn ex-submit','Prüfung abgeben ✅');sub.type='button';
 sub.onclick=function(){
  if(ST.submitted)return;
  var done=answeredItems(),tot=totalItems();
  if(done<tot&&!confirm('لسه فيه '+(tot-done)+' سؤال من غير إجابة. تسلّم كده؟'))return;
  submit();
 };
 row.appendChild(sub);footEl.appendChild(row);
 host.appendChild(footEl);
 foot();startTimer();
}
function startTimer(){
 if(tick)clearInterval(tick);
 function upd(){
  if(!timerEl)return;
  if(!ST.started){timerEl.innerHTML='⏱ '+P.meta.minutes+':00';timerEl.className='ex-timer';return}
  if(ST.submitted){var mins=Math.max(1,Math.round(((ST.finished||Date.now())-(ST.started||Date.now()))/60000));
   timerEl.innerHTML='⏱ خلصت في '+mins+' دقيقة';timerEl.className='ex-timer';return}
  var left=P.meta.minutes*60000-(Date.now()-ST.started);
  if(left<0){timerEl.innerHTML='⏱ الوقت خلص';timerEl.className='ex-timer over';return}
  var m=Math.floor(left/60000),s=Math.floor(left%60000/1000);
  timerEl.innerHTML='⏱ '+m+':'+(s<10?'0':'')+s;
  timerEl.className='ex-timer'+(left<5*60000?' over':'');
 }
 upd();tick=setInterval(upd,1000);
}

function submit(){
 var g=grade();
 ST.submitted=true;ST.finished=Date.now();ST.score=g.score;ST.parts=g.parts;
 ST.best=Math.max(ST.best||0,g.score);
 P.teile.forEach(function(t,ti){xp(5,'prA2:'+t.key)});
 if(g.score>=P.meta.pass)xp(10,'prA2:pass');
 save();
 render();window.scrollTo({top:0,behavior:'smooth'});
}

function result(){
 var t=P.meta,g={score:ST.score,parts:ST.parts},pct=Math.round(g.score/t.total*100),pass=g.score>=t.pass;
 var c=card('النتيجة','<span dir="ltr">📊 '+g.score+' von '+t.total+' Punkten</span>','c-lv');
 var ring=el('div','ex-ring'+(pass?' pass':' fail'),'<b>'+g.score+'</b><span>von '+t.total+'</span>');
 c.appendChild(ring);
 c.appendChild(el('p','ex-verdict','<span dir="ltr">'+(pass?'✅ Bestanden':'❌ Nicht bestanden')+' — '+pct+' % · ab '+t.pass+' Punkten bestanden</span>'));
 P.teile.forEach(function(tl){
  var p=g.parts[tl.key]||{got:0,max:tl.pts},w=Math.round(p.got/tl.pts*100);
  var row=el('div','ex-prow');
  row.appendChild(el('span','ex-pname','Teil '+tl.n+' · '+esc(tl.name)));
  row.appendChild(el('span','ex-pbar','<i style="width:'+w+'%"></i>'));
  row.appendChild(el('span','ex-pnum',p.got+' / '+tl.pts));
  c.appendChild(row);
 });
 if(ST.best>g.score)c.appendChild(el('p','note','أحسن نتيجة ليك: <b>'+ST.best+'</b> نقطة.'));
 c.appendChild(el('p','note','تحت كل سؤال فيه الإجابة الصح والشرح. امتحان الـ 90 دقيقة بيتحسب مرة واحدة، لكن تقدر تعيده في أي وقت.'));
 var btns=el('div','prow2');
 var again=el('button','btn','🔄 امتحان جديد');again.type='button';
 again.onclick=function(){
  if(!confirm('تحب تمسح إجاباتك وتبدأ من الأول؟'))return;
  ST={a:{},started:0,submitted:false,score:0,parts:{},best:ST.best||0};save();showTab=0;render();window.scrollTo({top:0,behavior:'smooth'})};
 btns.appendChild(again);
 var lb=el('a','btn slowb','🏆 لوحة المتصدرين');lb.href='leaderboard.html';btns.appendChild(lb);
 c.appendChild(btns);
}

/* ---------- go ---------- */
render();
})();
