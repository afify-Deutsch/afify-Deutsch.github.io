/* A1.1 Sprechen — تمرين نطق في آخر صفحة اختبار كل Teil. كله في المتصفح: مفيش صوت بيترفع على سيرفر. */
(function(){
 var DATA = /*DATA*/{"11":{"1":[{"de":"Ich heiße Niklas und komme aus Berlin.","ar":"اسمي نيكلاس وأنا من برلين.","au":"a1t1-g1-s1.mp3"},{"de":"Wie heißen Sie?","ar":"اسم حضرتك إيه؟","au":"a1t1-g2-s1.mp3"},{"de":"Ich bin Student.","ar":"أنا طالب.","au":"a1t1-g3-s1.mp3"},{"de":"Hallo Nina, wie geht's dir?","ar":"أهلاً نينا، إزيك؟","au":"a1t1-g4-s1.mp3"},{"de":"Das ist Nina. Sie wohnt in München.","ar":"دي نينا. هي ساكنة في ميونخ.","au":"a1t1-g5-s1.mp3"}],"2":[{"de":"Wie ist deine Telefonnummer? — Null eins fünf, drei vier.","ar":"رقم تليفونك إيه؟ — صفر واحد خمسة، تلاتة أربعة.","au":"a1t2-g1-s1.mp3"},{"de":"Ich wohne in Zimmer dreizehn.","ar":"بسكن في أوضة ١٣.","au":"a1t2-g1-s2.mp3"},{"de":"Woher kommst du? — Aus Ägypten.","ar":"إنت منين؟ — من مصر.","au":"a1t2-g2-s1.mp3"},{"de":"Woher kommt Alessia? — Aus der Schweiz.","ar":"أليسيا منين؟ — من سويسرا.","au":"a1t2-g2-s2.mp3"},{"de":"Er lernt Arabisch.","ar":"هو بيتعلم عربي.","au":"a1t2-g4-s2.mp3"}]},"22":{"1":[{"de":"Ich koche gern.","ar":"بحب أطبخ.","au":"a1k2t1-g1-s1.mp3"},{"de":"Ich reise sehr gern.","ar":"بحب أسافر جدًا.","au":"a1k2t1-g2-s1.mp3"},{"de":"Gehen wir zusammen ins Kino?","ar":"نروح السينما مع بعض؟","au":"a1k2t1-g3-s1.mp3"},{"de":"Am Mittwoch habe ich frei.","ar":"الأربع أنا فاضي.","au":"a1k2t1-g4-s1.mp3"},{"de":"Wann gehen wir ins Kino? — Am Freitag.","ar":"إمتى نروح السينما؟ — الجمعة.","au":"a1k2t1-g5-s1.mp3"}],"2":[{"de":"Der Stift ist neu.","ar":"القلم جديد.","au":"a1k2t2-g1-s1.mp3"},{"de":"Ich arbeite fünfundvierzig Stunden pro Woche.","ar":"بشتغل ٤٥ ساعة في الأسبوع.","au":"a1k2t2-g3-s1.mp3"},{"de":"Ich habe am Freitag frei.","ar":"أنا فاضي الجمعة.","au":"a1k2t2-g4-s2.mp3"},{"de":"Was bist du von Beruf? — Ich bin Studentin.","ar":"بتشتغل إيه؟ — أنا طالبة.","au":"a1k2t2-g5-s1.mp3"},{"de":"Wo arbeitest du? — Ich arbeite im Krankenhaus.","ar":"بتشتغل فين؟ — بشتغل في المستشفى.","au":"a1k2t2-g5-s2.mp3"}]},"31":{"1":[{"de":"Das ist ein Hotel. Das Hotel heißt Linde.","ar":"ده فندق. الفندق اسمه لينده.","au":"a1k3t1-g1-s1.mp3"},{"de":"Das ist kein Bus, das ist eine U-Bahn.","ar":"ده مش أتوبيس، ده مترو.","au":"a1k3t1-g2-s1.mp3"},{"de":"Was ist das? Das ist eine Brücke.","ar":"ده إيه؟ ده كوبري.","au":"a1k3t1-g3-s1.mp3"},{"de":"Das ist ein Museum.","ar":"ده متحف.","au":"a1k3t1-g4-s1.mp3"},{"de":"Der Turm ist 132 Meter hoch.","ar":"البرج طوله ١٣٢ متر.","au":"a1k3t1-g5-s1.mp3"}],"2":[{"de":"Gehen Sie zuerst rechts und dann geradeaus.","ar":"روح الأول يمين وبعدين على طول.","au":"a1k3t2-g1-s1.mp3"},{"de":"Entschuldigung, wo ist bitte der Park?","ar":"لو سمحت، فين الجنينة؟","au":"a1k3t2-g2-s1.mp3"},{"de":"Im Sommer fahren wir ans Meer.","ar":"في الصيف بنروح البحر.","au":"a1k3t2-g3-s1.mp3"},{"de":"Das Museum ist heute zu.","ar":"المتحف مقفول النهاردة.","au":"a1k3t2-g4-s1.mp3"},{"de":"Das Schiff fährt in 175 Länder.","ar":"المركب بيروح ١٧٥ دولة.","au":"a1k3t2-g5-s2.mp3"}]},"41":{"1":[{"de":"Ich nehme den Käse.","ar":"هاخد الجبنة.","au":"a1k4t1-g1-s1.mp3"},{"de":"Ich möchte einen Kaffee, bitte.","ar":"عايز قهوة لو سمحت.","au":"a1k4t1-g2-s1.mp3"},{"de":"Ich kaufe den Fisch und die Kartoffeln.","ar":"بشتري السمك والبطاطس.","au":"a1k4t1-g3-s1.mp3"},{"de":"Ich möchte ein Kilo Tomaten.","ar":"عايز كيلو طماطم.","au":"a1k4t1-g4-s1.mp3"},{"de":"Das ist zu teuer.","ar":"ده غالي أوي.","au":"a1k4t1-g5-s3.mp3"}],"2":[{"de":"Ich mag Gemüse, aber ich esse wenig Fleisch.","ar":"بحب الخضار، بس باكل لحمة قليلة.","au":"a1k4t2-g1-s1.mp3"},{"de":"Heute koche ich Nudeln.","ar":"النهاردة هطبخ مكرونة.","au":"a1k4t2-g2-s1.mp3"},{"de":"Was isst du zum Frühstück?","ar":"بتاكل إيه في الفطار؟","au":"a1k4t2-g3-s1.mp3"},{"de":"Zum Frühstück esse ich gern Brot mit Käse.","ar":"في الفطار بحب آكل عيش بجبنة.","au":"a1k4t2-g4-s1.mp3"},{"de":"Am Morgen esse ich ein Brötchen.","ar":"الصبح باكل قرص.","au":"a1k4t2-g5-s1.mp3"}]},"51":{"1":[{"de":"Es ist Viertel vor acht.","ar":"الساعة سبعة إلا ربع.","au":"a1k5t1-g1-s3.mp3"},{"de":"Der Kurs ist von neun bis zwölf Uhr.","ar":"الكورس من تسعة لاتناشر.","au":"a1k5t1-g2-s1.mp3"},{"de":"Ich muss heute lernen.","ar":"لازم أذاكر النهاردة.","au":"a1k5t1-g3-s1.mp3"},{"de":"Ich muss um sieben Uhr aufstehen.","ar":"لازم أصحى الساعة سبعة.","au":"a1k5t1-g4-s1.mp3"},{"de":"Er schläft bis zehn Uhr.","ar":"هو بينام لحد عشرة.","au":"a1k5t1-g5-s1.mp3"}],"2":[{"de":"Mein Bruder ist 22 Jahre alt.","ar":"أخويا عنده ٢٢ سنة.","au":"a1k5t2-g1-s1.mp3"},{"de":"Ich besuche heute meinen Onkel.","ar":"هزور عمي النهاردة.","au":"a1k5t2-g2-s1.mp3"},{"de":"Geht es am Montag um neun Uhr?","ar":"ينفع يوم الاتنين الساعة تسعة؟","au":"a1k5t2-g3-s2.mp3"},{"de":"Tut mir leid, ich habe keine Zeit.","ar":"آسف، معنديش وقت.","au":"a1k5t2-g4-s1.mp3"},{"de":"Hast du Geschwister? Ja, einen Bruder.","ar":"عندك أخوات؟ أيوه، أخ.","au":"a1k5t2-g5-s1.mp3"}]},"61":{"1":[{"de":"Heute ist der erste Schultag.","ar":"النهاردة أول يوم دراسة.","au":"a1k6t1-g2-s1.mp3"},{"de":"Ich lade meine Freunde zur Party ein.","ar":"بعزم أصحابي على الحفلة.","au":"a1k6t1-g3-s1.mp3"},{"de":"Die Party war sehr schön.","ar":"الحفلة كانت حلوة جدًا.","au":"a1k6t1-g4-s1.mp3"},{"de":"Hast du am Samstag Lust?","ar":"نفسك تيجي السبت؟","au":"a1k6t1-g5-s1.mp3"},{"de":"Das ist mein zweites Fest in Berlin.","ar":"دي تاني حفلة ليا في برلين.","au":"a1k6t1-g2-s2.mp3"}],"2":[{"de":"Ich hole dich um acht ab.","ar":"هجيبك الساعة تمانية.","au":"a1k6t2-g1-s1.mp3"},{"de":"Ich habe ein Geschenk für dich.","ar":"عندي هدية ليك.","au":"a1k6t2-g2-s1.mp3"},{"de":"Ich nehme die Tomatensuppe und ein Glas Wasser.","ar":"هاخد شوربة الطماطم وكوباية مية.","au":"a1k6t2-g3-s1.mp3"},{"de":"Ich möchte dich einladen.","ar":"عايز أعزمك.","au":"a1k6t2-g4-s1.mp3"},{"de":"Was ist los? Hast du keine Lust?","ar":"إيه الحكاية؟ نفسك مش في؟","au":"a1k6t2-g5-s1.mp3"}]}};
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
 var UNITS={'null':0,'eins':1,'ein':1,'zwei':2,'drei':3,'vier':4,'funf':5,'sechs':6,'sieben':7,'acht':8,'neun':9,
  'zehn':10,'elf':11,'zwolf':12,'dreizehn':13,'vierzehn':14,'funfzehn':15,'sechzehn':16,'siebzehn':17,
  'achtzehn':18,'neunzehn':19};
 var TENS={'zwanzig':20,'dreissig':30,'vierzig':40,'funfzig':50,'sechzig':60,'siebzig':70,'achtzig':80,'neunzig':90};
 function numOf(t){
  if(/^\d+$/.test(t))return parseInt(t,10);
  if(UNITS.hasOwnProperty(t))return UNITS[t];
  if(TENS.hasOwnProperty(t))return TENS[t];
  var m=/^([a-z]+)und([a-z]+)$/.exec(t);
  if(m&&UNITS.hasOwnProperty(m[1])&&TENS.hasOwnProperty(m[2]))return UNITS[m[1]]+TENS[m[2]];
  m=/^([a-z]+)hundert$/.exec(t);
  if(m&&UNITS.hasOwnProperty(m[1]))return UNITS[m[1]]*100;
  return null;
 }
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
  var na=numOf(a),nb=numOf(b);
  if(na!==null&&nb!==null&&na===nb)return 0;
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
  if(document.getElementById('sprCss'))return;
  var s=el('style','',''+
   '.spr-item{background:var(--card2);border:1.5px solid var(--line);border-radius:18px;padding:14px;margin:12px 0}'+
   '.spr-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}'+
   '.spr-de{font-weight:800;font-size:1.06em;direction:ltr;text-align:left;unicode-bidi:isolate;flex:1 1 auto}'+
   '.spr-ar{color:var(--ink2);margin:6px 0 0}'+
   '.spr-ctl{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}'+
   '.spr-ctl .btn{min-height:44px;margin-top:0;padding:8px 18px;font-size:.95em}'+
   '.spr-rec.on{background:linear-gradient(135deg,#ef4444,#b91c1c)}'+
   '.spr-ok{background:linear-gradient(135deg,#22c55e,#15803d)}'+
   '.btn[disabled]{opacity:.45;cursor:not-allowed;box-shadow:none}'+
   '.spr-live{display:none;margin-top:10px;padding:10px 12px;border-radius:12px;border:1.5px dashed var(--line);background:rgba(56,189,248,.10);font-weight:800;direction:ltr;text-align:left;unicode-bidi:isolate;min-height:1.4em}'+
   '.spr-live.on{display:block}'+
   '.spr-live.ph{color:var(--ink2);font-weight:600}'+
   '.spr-out{margin-top:10px}'+
   '.spr-words{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0;direction:ltr;justify-content:flex-start}'+
   '.pw{padding:3px 9px;border-radius:9px;font-weight:800;font-size:.95em;border:1.5px solid var(--line);background:var(--pill);color:var(--ink)}'+
   '.pw.ok{background:rgba(34,197,94,.18);border-color:#22c55e;color:#bbf7d0}'+
   '.pw.near{background:rgba(251,191,36,.16);border-color:#fbbf24;color:#fde68a}'+
   '.pw.off,.pw.miss{background:rgba(239,68,68,.16);border-color:#ef4444;color:#fecaca}'+
   '.pw small{display:block;font-size:.72em;font-weight:700;opacity:.9}'+
   '.spr-mid{color:#fbbf24;font-weight:800;margin:10px 0 2px}'+
   '.spr-heard{color:var(--ink2);font-size:.92em;direction:ltr;text-align:left;unicode-bidi:isolate;margin:8px 0 0}'+
   '.spr-audio{width:100%;margin-top:8px}'+
   '.spr-msg{color:var(--ink2);font-weight:700;margin:10px 0 0}'+
   '.spr-msg.bad{color:#f87171}');
  s.id='sprCss';document.head.appendChild(s);
 }
 /* ---------- one sentence ---------- */
 function item(s){
  var wrap=el('div','spr-item');
  var top=el('div','spr-top');
  top.appendChild(el('div','spr-de',s.de));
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
  wrap.appendChild(el('div','spr-ar',s.ar));

  var ctl=el('div','spr-ctl');
  var rec=el('button','btn spr-rec','🎙️ سجّل');rec.type='button';
  var ok=el('button','btn spr-ok','✓ تأكيد');ok.type='button';ok.disabled=true;
  ctl.appendChild(rec);ctl.appendChild(ok);
  wrap.appendChild(ctl);
  var live=el('div','spr-live');
  wrap.appendChild(live);
  var out=el('div','spr-out');
  wrap.appendChild(out);

  var state='idle',recog=null,stopRec=null,lastText='',mr=null;
  var disp=[];
  s.de.split(/\s+/).forEach(function(w){
   var parts=norm(w).split(' ').filter(Boolean);
   if(parts.length===1)disp.push(w.replace(/[.,!?;:]+$/,''));
   else if(parts.length>1)parts.forEach(function(p){disp.push(p)});
  });

  function livePaint(txt){
   if(!txt){live.className='spr-live on ph';live.textContent='النص هيظهر هنا وأنت بتتكلم…';return}
   live.className='spr-live on';live.textContent=txt;
  }
  function setOk(on){ok.disabled=!on}
  function reset(){
   state='idle';rec.className='btn spr-rec';rec.textContent='🎙️ سجّل';rec.onclick=start;stopRec=null;
  }
  function clearAll(){
   out.innerHTML='';lastText='';live.className='spr-live';live.textContent='';setOk(false);
  }
  function start(){
   clearAll();
   if(mr){try{mr.stop()}catch(e){};mr=null}
   state='rec';
   rec.className='btn spr-rec on';rec.textContent='⏹ وقف';rec.onclick=function(){stopAll()};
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
    live.className='spr-live on';
   };
   r.onend=function(){
    if(recog===r)recog=null;
    if(state==='rec'){reset();if(lastText)setOk(true)}
   };
   stopRec=function(){try{r.stop()}catch(e){}};
   try{r.start()}catch(err){livePaint('مش قادر أبدأ التسجيل: '+err.message);live.className='spr-live on';reset()}
  }
  function startRecorder(){
   if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    livePaint('المتصفح ده مش بيدعم التسجيل من المايك.');live.className='spr-live on';reset();return;
   }
   navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    var chunks=[];
    try{mr=new MediaRecorder(stream)}catch(e){
     stream.getTracks().forEach(function(t){t.stop()});
     livePaint('التسجيل مش مدعوم في المتصفح ده.');live.className='spr-live on';reset();return;
    }
    mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    mr.onstop=function(){
     stream.getTracks().forEach(function(t){t.stop()});
     clearAll();
     var blob=new Blob(chunks,{type:(chunks[0]&&chunks[0].type)||'audio/webm'});
     out.appendChild(el('p','spr-msg','المتصفح ده مش بيعرف يتعرّف على الكلام، فاسمع نفسك وقارن بالنص بنفسك:'));
     var a=el('audio','spr-audio');a.controls=true;a.src=URL.createObjectURL(blob);out.appendChild(a);
     out.appendChild(el('p','spr-msg','النص: '+s.de));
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
    live.className='spr-live on';reset();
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
   var T=norm(s.de).split(' ').filter(Boolean), H=norm(heard).split(' ').filter(Boolean);
   var res=align(T,H);
   var bad=0,okAll=true;
   res.forEach(function(r){if(r.st==='off'||r.st==='miss'){bad++;okAll=false}else if(r.st==='near')okAll=false});
   if(okAll)out.appendChild(el('p','good','✓ الكلام اللي اتسمع مطابق للجملة'));
   else if(!bad)out.appendChild(el('p','good','✓ قريب جدًا — الكلام اللي اتسمع مطابق'));
   else out.appendChild(el('p','bad-t','فيه كلمات مش مطابقة ('+bad+')'));
   var w=el('div','spr-words');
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
   out.appendChild(el('p','spr-heard','الكلام اللي اتسمع: '+heard));
   out.appendChild(el('p','spr-msg','دي الكلمات اللي اتسمعت، مش حكم على مخارج الحروف.'));
   var again=el('button','btn','جرّب تاني');again.type='button';
   again.onclick=function(){clearAll()};
   out.appendChild(again);
  }
  rec.onclick=start;
  return wrap;
 }
 function sents(){
  var c=window.CHAPTER;
  if(!c||!c.id)return null;
  var m=/^t(\d)\/q$/.exec((location.hash||'').replace(/^#/,''));
  if(!m)return null;
  var ch=DATA[String(c.id)];
  if(!ch)return null;
  return ch[m[1]]||null;
 }
 function build(list){
  css();
  var sec=el('section','card');sec.id='sprBlock';
  sec.appendChild(el('h3','sec-h','Sprechen'));
  sec.appendChild(el('p','note','اسمع • قول • أكّد'));
  list.forEach(function(s){sec.appendChild(item(s))});
  return sec;
 }
 function place(){
  var old=document.getElementById('sprBlock');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var list=sents();
  if(!list||!list.length)return;
  var nb=document.querySelector('#app .nextbox');
  if(!nb||!nb.parentNode)return;
  nb.parentNode.insertBefore(build(list),nb);
 }
 addEventListener('hashchange',function(){setTimeout(place,0)});
 place();
})();
