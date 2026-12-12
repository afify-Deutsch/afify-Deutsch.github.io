// Leaderboard client: talks to the Supabase project (anon publishable key, RLS-protected).
window.LB=(function(){
 var API='https://zxqhpwutinfineuldsuf.supabase.co/rest/v1/rpc/';
 var KEY='sb_publishable_Y3oxB3bDqNMJyzjyuyJszA_kR2WMhgw';
 function player(){try{return JSON.parse(localStorage.getItem('lbPlayer')||'null')}catch(e){return null}}
 function save(p){try{localStorage.setItem('lbPlayer',JSON.stringify(p))}catch(e){}}
 function rpc(name,body){return fetch(API+name,{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify(body||{})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw (j&&j.message)||'err';return j})})}
 var timer=null,px=0,pk=null;
 function push(){var p=player();if(!p)return Promise.resolve(0);
  var a=rpc('submit_score',{p_id:p.id,p_secret:p.secret,p_xp:px}).catch(function(){return 0});
  var b=pk?rpc('save_progress',{p_id:p.id,p_secret:p.secret,p_keys:pk}).catch(function(){return 0}):Promise.resolve(0);
  return Promise.all([a,b])}
 function sync(xp,keys){var p=player();if(!p)return;px=xp;if(keys)pk=keys;
  if(timer)clearTimeout(timer);timer=setTimeout(function(){timer=null;push()},1200)}
 function syncNow(xp,keys){var p=player();if(!p)return Promise.resolve(0);px=xp;if(keys)pk=keys;
  if(timer){clearTimeout(timer);timer=null}return push()}
 function register(nick){return rpc('register_player',{p_nickname:nick}).then(function(rows){var p={id:rows[0].id,secret:rows[0].secret,nickname:nick,code:rows[0].recovery_code};save(p);return p})}
 function restore(code){return rpc('restore_player',{p_code:code}).then(function(rows){if(!rows||!rows.length)throw 'bad_code';var r=rows[0];
  return {id:r.id,secret:r.secret,nickname:r.nickname,xp:r.xp||0,code:r.recovery_code,progress:r.progress||[]}})}
 function rotate(){var p=player();if(!p)return Promise.reject('no_player');
  return rpc('rotate_code',{p_id:p.id,p_secret:p.secret}).then(function(c){p.code=c;save(p);return c})}
 function applyRestore(r){
  var curXp=parseInt(localStorage.getItem('xp')||'0',10);var curDone={};
  try{curDone=JSON.parse(localStorage.getItem('xpDone')||'{}')}catch(e){curDone={}}
  var merged={},k;for(k in curDone){if(curDone[k])merged[k]=curDone[k]}
  (r.progress||[]).forEach(function(key){if(!merged[key])merged[key]=1});
  try{localStorage.setItem('xp',String(Math.max(curXp,r.xp||0)));
   localStorage.setItem('xpDone',JSON.stringify(merged));}catch(e){}
  save({id:r.id,secret:r.secret,nickname:r.nickname,code:r.code});}
 function pinEnter(nick,pin){return rpc('pin_enter',{p_nickname:nick,p_pin:pin}).then(function(rows){var r=rows&&rows[0];if(!r)throw 'err';if(!r.ok)throw (r.err||'err');
  return {id:r.id,secret:r.secret,nickname:r.nickname,xp:r.xp||0,code:r.recovery_code,progress:r.progress||[],created:!!r.created}})}
 function setPin(id,secret,pin,oldPin){return rpc('set_pin',{p_id:id,p_secret:secret,p_pin:pin,p_old_pin:oldPin||null})}
 function pinStatus(id,secret){return rpc('pin_status',{p_id:id,p_secret:secret})}
 function ownerStats(id,secret){return rpc('admin_owner_stats',{p_id:id,p_secret:secret})}
 function board(period){return rpc('get_leaderboard',{p_period:period})}
 function adminStatus(){return rpc('admin_status',{})}
 function adminSetPassword(pw){return rpc('admin_set_password',{p_password:pw})}
 function adminList(pw){return rpc('admin_list',{p_password:pw})}
 function adminBan(pw,id,ban){return rpc('admin_ban',{p_password:pw,p_id:id,p_ban:ban})}
 function adminDelete(pw,id){return rpc('admin_delete',{p_password:pw,p_id:id})}
 return{player:player,register:register,pinEnter:pinEnter,setPin:setPin,pinStatus:pinStatus,ownerStats:ownerStats,restore:restore,applyRestore:applyRestore,rotate:rotate,sync:sync,syncNow:syncNow,board:board,adminStatus:adminStatus,adminSetPassword:adminSetPassword,adminList:adminList,adminBan:adminBan,adminDelete:adminDelete};
})();
