(function(){
var D=document,W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,$=B.$,esc=B.esc,ic=B.ic,T=B.T,U='https://t.me/bdupremiumexamappsupport_bot',P='week';
function L(k,e){var x=T(k);return x==k?e:x}
function hint(){var g=D.getElementById('go');if(!g||D.getElementById('au-tg'))return;var p=D.createElement('p'),t=W.I18N&&I18N.lang=='am'?'ኮድ ለማግኘት በቴሌግራም አስተዳዳሪውን ያነጋግሩ':'Contact the admin on Telegram to get the reset code';p.id='au-tg';p.style.cssText='font-size:14px;margin:12px 0;text-align:center;line-height:1.5';
p.innerHTML='<a href="'+U+'" target="_blank" rel="noopener" style="color:var(--pr);font-weight:700;text-decoration:underline;display:inline-block;padding:8px 4px">✈️ '+t+'</a>';g.parentNode.insertBefore(p,g)}
D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#au-fp'))setTimeout(hint,0)});
var PL=[['day','Today'],['week','This week'],['month','This month'],['all','All time']],MD=['🥇','🥈','🥉'];
function tm(m){m=+m||0;return m>=60?Math.floor(m/60)+'h '+m%60+'m':m+'m'}
R.leaderboard=function(){return B.rpc('leaderboard',{p_period:P}).catch(function(){return[]}).then(function(rs){rs=Array.isArray(rs)?rs:[];
var h='<div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">'+PL.map(function(x){return'<button class="bt sm'+(x[0]==P?'':' gh')+'" style="flex:1;min-width:70px" data-a="lbp" data-p="'+x[0]+'">'+esc(L('lb_'+x[0],x[1]))+'</button>'}).join('')+'</div>';
h+=rs.length?rs.map(function(r){return'<div class="li" style="display:flex;align-items:center;gap:10px;margin-bottom:6px;'+(r.me?'border:2px solid var(--pr)':'')+'"><b style="width:34px;text-align:center;font-size:'+(r.rank<4?22:15)+'px">'+(MD[r.rank-1]||r.rank)+'</b>'+(B.av?B.av(r.avatar||0,40):'')+'<div style="flex:1;min-width:0"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(r.full_name||'—')+(r.me?' ('+esc(L('you','You'))+')':'')+'</b><small class="sm">'+esc(r.phone||'')+'</small>'+(r.bio?'<div class="sm" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(r.bio)+'</div>':'')+'</div><div style="text-align:end"><b>✓ '+r.correct+'</b><div class="sm">⏱ '+tm(r.minutes)+'</div></div></div>'}).join(''):'<div class="cd sm" style="text-align:center">'+esc(L('lb_empty','No scores yet. Practice to get on the board!'))+'</div>';
return{t:L('leaderboard','Leaderboard'),h:h}})};
A.lbp=function(a){P=a.getAttribute('data-p')||'week';B.refreshView()};
A.open_lb=function(){B.go('leaderboard')};
var rt=R.tools;
R.tools=function(){var r=rt.apply(this,arguments);function f(r){if(!r||r.h==null)return r;var b='<button class="li" data-a="open_lb"><div class="avt">🏆</div><div class="b"><b>'+esc(L('leaderboard','Leaderboard'))+'</b></div>'+ic('chev')+'</button>',k='<button class="li" data-a="open_prog">';r.h=r.h.indexOf(k)>-1?r.h.replace(k,b+k):b+r.h;return r}return r&&r.then?r.then(f):f(r)};
var om=R.me;
R.me=function(){return Promise.resolve(om.apply(this,arguments)).then(function(r){if(!r||r.h==null)return r;var k='<button class="li" data-a="avpick">',c='<div class="cd"><h3>'+esc(L('about_me','About me'))+'</h3><textarea id="bio" maxlength="150" rows="3" placeholder="'+esc(L('bio_ph','Write something short about yourself'))+'" style="width:100%;box-sizing:border-box;border:1px solid var(--ln);border-radius:12px;padding:10px;background:var(--bg);color:inherit;font:inherit;resize:none">'+esc((S.prof||{}).bio||'')+'</textarea><button class="bt sm" style="margin-top:8px" data-a="biosave">'+esc(T('save'))+'</button></div>';r.h=r.h.indexOf(k)>-1?r.h.replace(k,c+k):r.h+c;return r})};
A.biosave=function(a){var e=$('#bio'),v=e?e.value.trim().slice(0,150):'';a.disabled=true;B.patch('profiles','id=eq.'+SB.uid(),{bio:v}).then(function(){S.prof.bio=v;B.toast(T('saved'))}).catch(function(){B.toast(T('err_server'))}).then(function(){a.disabled=false})};
})();
