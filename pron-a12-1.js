/* A1.2 Kapitel 1 — تمرين نطق (تجربة). كله في المتصفح: مفيش صوت بيترفع على سيرفر. */
(function(){
 var SENTS=[
  {de:'Um fünf gehe ich nach Hause.', ar:'الساعة خمسة بروح البيت.', au:'a1k7t1-g2-s1.mp3'},
  {de:'Ich fahre mit dem Bus zur Arbeit.', ar:'بروح الشغل بالأتوبيس.', au:'a1k7t1-g3-s1.mp3'},
  {de:'Kann ich mit Kreditkarte zahlen?', ar:'أقدر أدفع بكارت الائتمان؟', au:'a1k7t2-g3-s2.mp3'}
 ];
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
 var voice=null;
 function pickVoice(){var v=window.speechSynthesis?speechSynthesis.getVoices():[];voice=null;for(var i=0;i<v.length;i++){if(/^de/i.test(v[i].lang)){voice=v[i];break}}}
 if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
 function say(txt,rate){
  if(!window.speechSynthesis)return;
  speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(txt);
  u.lang='de-DE'; if(voice)u.voice=voice; u.rate=rate||1;
  speechSynthesis.speak(u);
 }
 function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
 function norm(s){
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss')
   .replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
 }
 /* ---------- word-level alignment with tolerance ---------- */
 var NUMS={0:'null',1:'eins',2:'zwei',3:'drei',4:'vier',5:'funf',6:'sechs',7:'sieben',8:'acht',9:'neun',
  10:'zehn',11:'elf',12:'zwolf',13:'dreizehn',14:'vierzehn',15:'funfzehn',16:'sechzehn',17:'siebzehn',18:'achtzehn',19:'neunzehn',
  20:'zwanzig',30:'dreissig',40:'vierzig',50:'funfzig',60:'sechzig',70:'siebzig',80:'achtzig',90:'neunzig',100:'hundert',1000:'tausend'};
 function numWord(t){var m=/^\d{1,4}$/.exec(t);if(!m)return null;return NUMS[parseInt(m[0],10)]||null}
 function lev(a,b){
  var n=a.length,m=b.length,i,j;
  if(!n)return m; if(!m)return n;
  var prev=[],cur=[];
  for(j=0;j<=m;j++)prev[j]=j;
  for(i=1;i<=n;i++){
   cur[0]=i;
   for(j=1;j<=m;j++){
    var d=prev[j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1);
    cur[j]=Math.min(d,prev[j]+1,cur[j-1]+1);
   }
   var t=prev;prev=cur;cur=t;
  }
  return prev[m];
 }
 /* 0 = مطابقة، 1 = قريبة (حرف واحد أو رقم مقابل الكلمة)، -1 = مش مطابقة */
 function eq(a,b){
  if(a===b)return 0;
  if(numWord(a)===b||numWord(b)===a)return 0;
  var L=Math.max(a.length,b.length);
  if(L>=5&&lev(a,b)<=1)return 1;
  return -1;
 }
 function align(T,H){
  var n=T.length,m=H.length,i,j;
  var cost=[],bk=[];
  for(i=0;i<=n;i++){cost.push([]);bk.push([]);for(j=0;j<=m;j++){cost[i][j]=Infinity;bk[i][j]=null}}
  cost[0][0]=0;
  function relax(x,y,c,op){if(c<cost[x][y]-1e-9){cost[x][y]=c;bk[x][y]=op}}
  for(i=0;i<=n;i++)for(j=0;j<=m;j++){
   var c=cost[i][j]; if(!isFinite(c))continue;
   if(i<n&&j<m){
    var r=eq(T[i],H[j]);
    relax(i+1,j+1,c+(r<0?1:(r===0?0:0.5)),{t:'m',i:i,j:j,k:r});
    if(j+1<m&&eq(T[i],H[j]+H[j+1])===0)relax(i+1,j+2,c,{t:'mh',i:i,j:j});
   }
   if(i+1<n&&j<m&&eq(T[i]+T[i+1],H[j])===0)relax(i+2,j+1,c,{t:'mt',i:i,j:j});
   if(i<n)relax(i+1,j,c+1,{t:'del',i:i,j:j});
   if(j<m)relax(i,j+1,c+0.6,{t:'ins',i:i,j:j});
  }
  var out=[],x=n,y=m;
  while(x>0||y>0){
   var b=bk[x][y];
   if(!b){ if(x>0){out.push({a:x-1,z:x-1,st:'miss'});x--} else {y--} continue }
   if(b.t==='m'){out.push({a:b.i,z:b.i,st:b.k===0?'ok':(b.k===1?'near':'off'),heard:H[b.j]});x=b.i;y=b.j}
   else if(b.t==='mh'){out.push({a:b.i,z:b.i,st:'near',heard:H[b.j]+' '+H[b.j+1]});x=b.i;y=b.j}
   else if(b.t==='mt'){out.push({a:b.i,z:b.i+1,st:'near',heard:H[b.j]});x=b.i;y=b.j}
   else if(b.t==='del'){out.push({a:b.i,z:b.i,st:'miss'});x=b.i;y=b.j}
   else {x=b.i;y=b.j}
  }
  out.reverse();
  return out;
 }
 /* ---------- styles ---------- */
 function css(){
  if(document.getElementById('pronCss'))return;
  var s=el('style','',''+
   '.pron-item{background:var(--card2);border:1.5px solid var(--line);border-radius:18px;padding:14px;margin:12px 0}'+
   '.pron-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}'+
   '.pron-de{font-weight:800;font-size:1.06em;direction:ltr;text-align:left;unicode-bidi:isolate;flex:1 1 auto}'+
   '.pron-ar{color:var(--ink2);margin:6px 0 0}'+
   '.pron-prompt{font-weight:800;font-size:1.14em;flex:1 1 auto}'+
   '.pron-hint{color:var(--ink2);font-size:.9em;font-weight:600;margin:8px 0 0}'+
   '.pron-ctl{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}'+
   '.pron-ctl .btn{min-height:44px;margin-top:0;padding:8px 18px;font-size:.95em}'+
   '.pron-rec.on{background:linear-gradient(135deg,#ef4444,#b91c1c)}'+
   '.pron-ok{background:linear-gradient(135deg,#22c55e,#15803d)}'+
   '.btn[disabled]{opacity:.45;cursor:not-allowed;box-shadow:none}'+
   '.pron-live{display:none;margin-top:10px;padding:10px 12px;border-radius:12px;border:1.5px dashed var(--line);background:rgba(56,189,248,.10);font-weight:800;direction:ltr;text-align:left;unicode-bidi:isolate;min-height:1.4em}'+
   '.pron-live.on{display:block}'+
   '.pron-live.ph{color:var(--ink2);font-weight:600}'+
   '.pron-out{margin-top:10px}'+
   '.pron-words{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0;direction:ltr;justify-content:flex-start}'+
   '.pw{padding:3px 9px;border-radius:9px;font-weight:800;font-size:.95em;border:1.5px solid var(--line);background:var(--pill);color:var(--ink)}'+
   '.pw.ok{background:rgba(34,197,94,.18);border-color:#22c55e;color:#bbf7d0}'+
   '.pw.near{background:rgba(251,191,36,.16);border-color:#fbbf24;color:#fde68a}'+
   '.pw.off,.pw.miss{background:rgba(239,68,68,.16);border-color:#ef4444;color:#fecaca}'+
   '.pw small{display:block;font-size:.72em;font-weight:700;opacity:.9}'+
   '.pron-mid{color:#fbbf24;font-weight:800;margin:10px 0 2px}'+
   '.pron-heard{color:var(--ink2);font-size:.92em;direction:ltr;text-align:left;unicode-bidi:isolate;margin:8px 0 0}'+
   '.pron-audio{width:100%;margin-top:8px}'+
   '.pron-msg{color:var(--ink2);font-weight:700;margin:10px 0 0}'+
   '.pron-msg.bad{color:#f87171}');
  s.id='pronCss';document.head.appendChild(s);
 }
 /* ---------- one sentence ---------- */
 function item(s){
  var wrap=el('div','pron-item');
  var top=el('div','pron-top');
  top.appendChild(el('div','pron-prompt',s.ar));
  var au=null,fail=false;
  function audio(){if(!au){au=new Audio();au.preload='none';au.src=s.au+'?v=1';au.onerror=function(){fail=true}}return au}
  function play(rate){
   var a=audio();
   if(fail){say(s.de,rate);return}
   try{a.playbackRate=rate;a.currentTime=0;var p=a.play();if(p&&p.catch)p.catch(function(){fail=true;say(s.de,rate)})}
   catch(e){fail=true;say(s.de,rate)}
  }
  var b1=el('button','sp','🔊');b1.type='button';b1.title='اسمع الجملة';b1.onclick=function(){play(1)};
  var b2=el('button','sp slow','🐢');b2.type='button';b2.title='اسمعها بالراحة';b2.onclick=function(){play(.7)};
  top.appendChild(b1);top.appendChild(b2);
  wrap.appendChild(top);
  var deLine=el('div','pron-de',s.de);deLine.style.display='none';
  wrap.appendChild(deLine);
  var hint=el('p','pron-hint','الجملة بالألماني مخفية. اسمعها بالزرار، قولها بنفسك، وبعد «تأكيد» هتظهر كلمة بكلمة.');
  wrap.appendChild(hint);

  var ctl=el('div','pron-ctl');
  var rec=el('button','btn pron-rec','🎙️ سجّل');rec.type='button';
  var ok=el('button','btn pron-ok','✓ تأكيد');ok.type='button';ok.disabled=true;
  ctl.appendChild(rec);ctl.appendChild(ok);
  wrap.appendChild(ctl);
  var live=el('div','pron-live');
  wrap.appendChild(live);
  var out=el('div','pron-out');
  wrap.appendChild(out);

  var state='idle',recog=null,stopRec=null,lastText='',mr=null;
  var disp=s.de.replace(/[.,!?;:]+$/,'').split(/\s+/);

  function livePaint(txt){
   if(!txt){live.className='pron-live on ph';live.textContent='النص هيظهر هنا وأنت بتتكلم…';return}
   live.className='pron-live on';live.textContent=txt;
  }
  function setOk(on){ok.disabled=!on}
  function reset(){
   state='idle';rec.className='btn pron-rec';rec.textContent='🎙️ سجّل';rec.onclick=start;stopRec=null;
  }
  function clearAll(){
   out.innerHTML='';lastText='';live.className='pron-live';live.textContent='';setOk(false);
   deLine.style.display='none';hint.style.display='block';
  }
  function start(){
   clearAll();
   if(mr){try{mr.stop()}catch(e){};mr=null}
   state='rec';
   rec.className='btn pron-rec on';rec.textContent='⏹ وقف';rec.onclick=function(){stopAll()};
   livePaint('');
   if(SR)startASR();else startRecorder();
  }
  function stopAll(){
   if(stopRec){var f=stopRec;stopRec=null;try{f()}catch(e){}}
   reset();
  }
  function startASR(){
   var finals={},r=new SR();
   recog=r;
   r.lang='de-DE';r.continuous=true;r.interimResults=true;r.maxAlternatives=1;
   r.onresult=function(e){
    var interim='';
    for(var i=e.resultIndex;i<e.results.length;i++){
     var res=e.results[i];
     if(res.isFinal)finals[i]=String(res[0].transcript||'').trim();
     else interim+=res[0].transcript;
    }
    var parts=[];
    Object.keys(finals).forEach(function(k){if(finals[k])parts.push(finals[k])});
    var full=(parts.join(' ')+' '+interim).replace(/\s+/g,' ').trim();
    lastText=full;
    if(full){livePaint(full);setOk(true)}else{livePaint('')}
   };
   r.onerror=function(e){
    if(e.error==='not-allowed'||e.error==='service-not-allowed')livePaint('محتاج إذن المايك: اسمح للموقع بالمايك من إعدادات المتصفح.');
    else if(e.error==='audio-capture')livePaint('مفيش مايك متاح على الجهاز ده.');
    else if(e.error==='no-speech')livePaint('مسعتش حاجة. جرّب تاني.');
    else livePaint('التعرف على الكلام وقف ('+e.error+'). جرّب تاني.');
    live.className='pron-live on';
   };
   r.onend=function(){
    if(recog===r)recog=null;
    if(state==='rec'){reset();if(lastText)setOk(true)}
   };
   stopRec=function(){try{r.stop()}catch(e){}};
   try{r.start()}catch(err){livePaint('مش قادر أبدأ التسجيل: '+err.message);live.className='pron-live on';reset()}
  }
  function startRecorder(){
   if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    livePaint('المتصفح ده مش بيدعم التسجيل من المايك.');live.className='pron-live on';reset();return;
   }
   navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    var chunks=[];
    try{mr=new MediaRecorder(stream)}catch(e){
     stream.getTracks().forEach(function(t){t.stop()});
     livePaint('التسجيل مش مدعوم في المتصفح ده.');live.className='pron-live on';reset();return;
    }
    mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    mr.onstop=function(){
     stream.getTracks().forEach(function(t){t.stop()});
     clearAll();
     var blob=new Blob(chunks,{type:(chunks[0]&&chunks[0].type)||'audio/webm'});
     out.appendChild(el('p','pron-msg','المتصفح ده مش بيعرف يتعرّف على الكلام، فاسمع نفسك وقارن بالنص بنفسك:'));
     var a=el('audio','pron-audio');a.controls=true;a.src=URL.createObjectURL(blob);out.appendChild(a);
     out.appendChild(el('p','pron-msg','النص: '+s.de));
     reset();
    };
    mr.start();
    livePaint('بسجّل… اتكلم دلوقتي، ودوس ⏹ لما تخلص.');
    stopRec=function(){try{mr.stop()}catch(e){};mr=null};
   }).catch(function(err){
    var n=(err&&err.name)||'';
    if(n==='NotAllowedError'||n==='SecurityError')livePaint('محتاج إذن المايك: اسمح للموقع بالمايك من إعدادات المتصفح.');
    else if(n==='NotFoundError'||n==='OverconstrainedError')livePaint('مفيش مايك متاح على الجهاز ده.');
    else livePaint('مش قادر أفتح المايك ('+(n||'خطأ')+'). جرّب تاني.');
    live.className='pron-live on';reset();
   });
  }
  ok.onclick=function(){
   var heard=lastText;
   stopAll();
   if(!heard)return;
   showResult(heard);
  };
  function showResult(heard){
   out.innerHTML='';
   deLine.style.display='block';hint.style.display='none';
   var T=norm(s.de).split(' ').filter(Boolean), H=norm(heard).split(' ').filter(Boolean);
   var res=align(T,H);
   var bad=0,okAll=true;
   res.forEach(function(r){if(r.st==='off'||r.st==='miss'){bad++;okAll=false}else if(r.st==='near')okAll=false});
   if(okAll)out.appendChild(el('p','good','✓ الكلام اللي اتسمع مطابق للجملة'));
   else if(!bad)out.appendChild(el('p','good','✓ قريب جدًا — الكلام اللي اتسمع مطابق'));
   else out.appendChild(el('p','bad-t','فيه كلمات مش مطابقة ('+bad+')'));
   var w=el('div','pron-words');
   res.forEach(function(r){
    var txt=disp.slice(r.a,r.z+1).join(' ')||T.slice(r.a,r.z+1).join(' ');
    var sp=el('span','pw '+r.st);
    sp.appendChild(document.createTextNode(txt));
    if(r.st==='off'||r.st==='miss'||r.st==='near'){
     var h=r.heard?('اتسمع: '+r.heard):'مسمعناهاش';
     sp.appendChild(el('small','',h));
    }
    w.appendChild(sp);
   });
   out.appendChild(w);
   out.appendChild(el('p','pron-heard','الكلام اللي اتسمع: '+heard));
   out.appendChild(el('p','pron-msg','دي الكلمات اللي اتسمعت، مش حكم على مخارج الحروف.'));
   var again=el('button','btn','جرّب تاني');again.type='button';
   again.onclick=function(){clearAll()};
   out.appendChild(again);
  }
  rec.onclick=start;
  return wrap;
 }
 function build(){
  css();
  var sec=el('section','card');sec.id='pronBlock';
  sec.appendChild(el('h3','sec-h','🗣️ تمرين النطق (تجربة)'));
  sec.appendChild(el('p','note','قدامك المعنى بالعربي. اسمع الألماني بالزرار، قول الجملة بالألماني، وكلامك بيظهر على الشاشة وأنت بتتكلم. لما تدوس «تأكيد» الجملة الألماني تظهر وبنقارنها بكلمة بكلمة ونقولك أنهي كلمة مش مطابقة. مفيش صوت بيترفع على سيرفر بتاعنا ولا بيتحفظ عندنا.'));
  SENTS.forEach(function(s){sec.appendChild(item(s))});
  sec.appendChild(el('p','note','التعرف على الكلام بيستخدم خدمة المتصفح نفسه (كروم/أندرويد). في سفاري الآيفون: تسجيل وتسمع نفسك وتقارن بالنص بنفسك.'));
  return sec;
 }
 function place(){
  var old=document.getElementById('pronBlock');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var h=(location.hash||'').replace(/^#/,'');
  if(h!=='t2/q')return;
  var nb=document.querySelector('#app .nextbox');
  if(!nb||!nb.parentNode)return;
  nb.parentNode.insertBefore(build(),nb);
 }
 addEventListener('hashchange',function(){setTimeout(place,0)});
 place();
})();
