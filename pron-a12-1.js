/* A1.2 Kapitel 1 — تمرين نطق (تجربة). كله في المتصفح: مفيش صوت بيتبعت لأي سيرفر. */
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
  var u=new SpeechSynthesisUtterance(txt.replace(/\?/g,'?'));
  u.lang='de-DE'; if(voice)u.voice=voice; u.rate=rate||1;
  speechSynthesis.speak(u);
 }
 function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
 function norm(s){
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss')
   .replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
 }
 function compare(target,heard){
  var T=norm(target).split(' ').filter(Boolean), H=norm(heard).split(' ').filter(Boolean);
  var missing=T.filter(function(w){return H.indexOf(w)<0});
  return {hit:T.length-missing.length,total:T.length,missing:missing};
 }
 function css(){
  if(document.getElementById('pronCss'))return;
  var s=el('style','',''+
   '.pron-item{background:var(--card2);border:1.5px solid var(--line);border-radius:18px;padding:14px;margin:12px 0}'+
   '.pron-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}'+
   '.pron-de{font-weight:800;font-size:1.06em;direction:ltr;text-align:left;unicode-bidi:isolate;flex:1 1 auto}'+
   '.pron-ar{color:var(--ink2);margin:6px 0 0}'+
   '.pron-ctl{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}'+
   '.pron-ctl .btn{min-height:44px;margin-top:0;padding:8px 18px;font-size:.95em}'+
   '.pron-rec.on{background:linear-gradient(135deg,#ef4444,#b91c1c)}'+
   '.pron-out{margin-top:10px}'+
   '.pron-mid{color:#fbbf24;font-weight:800;margin:10px 0 2px}'+
   '.pron-heard{color:var(--ink2);font-size:.92em;direction:ltr;text-align:left;unicode-bidi:isolate}'+
   '.pron-audio{width:100%;margin-top:8px}'+
   '.pron-msg{color:var(--ink2);font-weight:700;margin:10px 0 0}'+
   '.pron-msg.bad{color:#f87171}');
  s.id='pronCss';document.head.appendChild(s);
 }
 function item(s){
  var wrap=el('div','pron-item');
  var top=el('div','pron-top');
  top.appendChild(el('div','pron-de',s.de));
  var au=null,fail=false;
  function audio(){
   if(!au){au=new Audio();au.preload='none';au.src=s.au+'?v=1';au.onerror=function(){fail=true}}
   return au;
  }
  function play(rate){
   var a=audio();
   if(fail){say(s.de,rate);return}
   try{
    a.playbackRate=rate;a.currentTime=0;
    var p=a.play();
    if(p&&p.catch)p.catch(function(){fail=true;say(s.de,rate)});
   }catch(e){fail=true;say(s.de,rate)}
  }
  var b1=el('button','sp','🔊');b1.type='button';b1.title='اسمع الجملة';b1.onclick=function(){play(1)};
  var b2=el('button','sp slow','🐢');b2.type='button';b2.title='اسمعها بالراحة';b2.onclick=function(){play(.7)};
  top.appendChild(b1);top.appendChild(b2);
  wrap.appendChild(top);
  wrap.appendChild(el('div','pron-ar',s.ar));

  var ctl=el('div','pron-ctl');
  var rec=el('button','btn pron-rec','🎙️ سجّل');rec.type='button';
  ctl.appendChild(rec);
  wrap.appendChild(ctl);
  var out=el('div','pron-out');
  wrap.appendChild(out);

  var msg=null;
  function setMsg(t,cls){
   if(!msg){msg=el('p','pron-msg');out.appendChild(msg)}
   msg.className='pron-msg'+(cls?' '+cls:'');msg.textContent=t;
  }
  function clearOut(){out.innerHTML='';msg=null}
  function reset(){rec.className='btn pron-rec';rec.textContent='🎙️ سجّل';rec.onclick=onRec;stop=null}
  var stop=null;
  function onRec(){
   clearOut();
   rec.className='btn pron-rec on';rec.textContent='⏹ وقف';
   rec.onclick=function(){if(stop)stop();reset()};
   if(SR)startASR(); else startRecorder();
  }
  function startASR(){
   var r=new SR(),final='';
   r.lang='de-DE';r.interimResults=true;r.continuous=false;r.maxAlternatives=3;
   r.onstart=function(){setMsg('بسمعك… اتكلم دلوقتي')};
   r.onresult=function(e){
    var t='';
    for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;
    t=t.trim();
    if(t)setMsg('بسمعك… '+t);
    if(e.results[e.results.length-1].isFinal)final=t;
   };
   r.onerror=function(e){
    if(e.error==='not-allowed'||e.error==='service-not-allowed')setMsg('محتاج إذن المايك: اسمح للموقع بالمايك من إعدادات المتصفح وجرّب تاني.','bad');
    else if(e.error==='audio-capture')setMsg('مفيش مايك متاح على الجهاز ده.','bad');
    else if(e.error==='no-speech')setMsg('مسعتش حاجة. جرّب تاني وبصوت أعلى شوية.','bad');
    else setMsg('التعرف على الكلام وقف ('+e.error+'). جرّب تاني.','bad');
   };
   r.onend=function(){
    if(final)showResult(final);
    reset();
   };
   stop=function(){try{r.stop()}catch(e){}};
   try{r.start()}catch(err){setMsg('مش قادر أبدأ التسجيل: '+err.message,'bad');reset()}
  }
  function showResult(heard){
   clearOut();
   var c=compare(s.de,heard);
   if(!c.hit){setMsg('مسعتش الجملة. اسمعها تاني وجرّب.','bad')}
   else if(!c.missing.length){
    out.appendChild(el('p','good','✓ نطقتها كاملة 👏'));
   }else if(c.hit/c.total>=0.5){
    out.appendChild(el('p','pron-mid','قربت — '+c.hit+' من '+c.total+' كلمة'));
    out.appendChild(el('p','pron-msg','ناقص: '+c.missing.join(' · ')));
   }else{
    out.appendChild(el('p','bad-t','✗ مش واضحة — '+c.hit+' من '+c.total+' كلمة'));
    out.appendChild(el('p','pron-msg','ناقص: '+c.missing.join(' · ')));
   }
   out.appendChild(el('p','pron-heard','سمعت: '+heard));
   var again=el('button','btn','جرّب تاني');again.type='button';
   again.onclick=function(){clearOut();onRec()};
   out.appendChild(again);
  }
  function startRecorder(){
   if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    setMsg('المتصفح ده مش بيدعم التسجيل من المايك.','bad');reset();return;
   }
   navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    var chunks=[],mr;
    try{mr=new MediaRecorder(stream)}catch(e){
     stream.getTracks().forEach(function(t){t.stop()});
     setMsg('التسجيل مش مدعوم في المتصفح ده.','bad');reset();return;
    }
    mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    mr.onstop=function(){
     stream.getTracks().forEach(function(t){t.stop()});
     clearOut();
     var blob=new Blob(chunks,{type:(chunks[0]&&chunks[0].type)||'audio/webm'});
     var url=URL.createObjectURL(blob);
     out.appendChild(el('p','pron-msg','المتصفح ده مش بيعرف يتعرّف على الكلام، فاسمع نفسك وقارن بالنص بنفسك:'));
     var a=el('audio','pron-audio');a.controls=true;a.src=url;out.appendChild(a);
     out.appendChild(el('p','pron-msg','النص: '+s.de));
     reset();
    };
    mr.start();
    setMsg('بسجّل… اتكلم دلوقتي، ودوس ⏹ لما تخلص.');
    stop=function(){try{mr.stop()}catch(e){};reset()};
   }).catch(function(err){
    var n=(err&&err.name)||'';
    if(n==='NotAllowedError'||n==='SecurityError')setMsg('محتاج إذن المايك: اسمح للموقع بالمايك من إعدادات المتصفح وجرّب تاني.','bad');
    else if(n==='NotFoundError'||n==='OverconstrainedError')setMsg('مفيش مايك متاح على الجهاز ده.','bad');
    else setMsg('مش قادر أفتح المايك ('+(n||'خطأ')+'). جرّب تاني.','bad');
    reset();
   });
  }
  rec.onclick=onRec;
  return wrap;
 }
 function build(){
  css();
  var sec=el('section','card');sec.id='pronBlock';
  sec.appendChild(el('h3','sec-h','🗣️ تمرين النطق (تجربة)'));
  sec.appendChild(el('p','note','اسمع الجملة، وبعدين دوس سجّل وقولها. مفيش صوت بيترفع على سيرفر بتاعنا ولا بيتحفظ عندنا.'));
  SENTS.forEach(function(s){sec.appendChild(item(s))});
  sec.appendChild(el('p','note','التصحيح الآلي بيشتغل في كروم وأندرويد، وبستخدم خدمة التعرف على الكلام بتاعة المتصفح نفسه (جوجل) عشان تحوّل كلامك لنص. في سفاري الآيفون التسجيل شغال بس من غير تصحيح — هتسمع نفسك وتقارن بنفسك.'));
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
