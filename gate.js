// Soft gate: the platform opens only for someone who entered a name and PIN.
// The landing page (index.html) and the leaderboard stay open.
(function(){
  var ok=false;
  try{
    var p=JSON.parse(localStorage.getItem('lbPlayer')||'null');
    if(p&&p.id&&p.secret&&p.nickname)ok=true;
  }catch(e){}
  if(ok)return;
  location.replace('index.html?login=1');
})();
