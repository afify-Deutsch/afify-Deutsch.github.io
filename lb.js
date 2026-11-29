// Leaderboard client: talks to the Supabase project (anon publishable key, RLS-protected).
window.LB=(function(){
 var API='https://zxqhpwutinfineuldsuf.supabase.co/rest/v1/rpc/';
 var KEY='sb_publishable_Y3oxB3bDqNMJyzjyuyJszA_kR2WMhgw';
 function player(){try{return JSON.parse(localStorage.getItem('lbPlayer')||'null')}catch(e){return null}}
 function rpc(name,body){return fetch(API+name,{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify(body||{})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw (j&&j.message)||'err';return j})})}
 var timer=null;
 function sync(xp){var p=player();if(!p)return;if(timer)clearTimeout(timer);
  timer=setTimeout(function(){rpc('submit_score',{p_id:p.id,p_secret:p.secret,p_xp:xp}).catch(function(){})},1200)}
 function syncNow(xp){var p=player();if(!p)return Promise.resolve(0);return rpc('submit_score',{p_id:p.id,p_secret:p.secret,p_xp:xp}).catch(function(){return 0})}
 function register(nick){return rpc('register_player',{p_nickname:nick}).then(function(rows){var p={id:rows[0].id,secret:rows[0].secret,nickname:nick};localStorage.setItem('lbPlayer',JSON.stringify(p));return p})}
 function board(period){return rpc('get_leaderboard',{p_period:period})}
 function adminStatus(){return rpc('admin_status',{})}
 function adminSetPassword(pw){return rpc('admin_set_password',{p_password:pw})}
 function adminList(pw){return rpc('admin_list',{p_password:pw})}
 function adminBan(pw,id,ban){return rpc('admin_ban',{p_password:pw,p_id:id,p_ban:ban})}
 function adminDelete(pw,id){return rpc('admin_delete',{p_password:pw,p_id:id})}
 return{player:player,register:register,sync:sync,syncNow:syncNow,board:board,adminStatus:adminStatus,adminSetPassword:adminSetPassword,adminList:adminList,adminBan:adminBan,adminDelete:adminDelete};
})();
