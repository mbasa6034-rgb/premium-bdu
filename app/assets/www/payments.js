(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
function last(){return B.get('payments?select=id,status,total,created_at&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1').catch(function(){return[]}).then(function(r){return r[0]||null})}
function sync(){var u=SB.uid();return Promise.all([B.get('purchases?select=course_id&user_id=eq.'+u).catch(function(){return null}),B.get('profiles?select=is_premium&id=eq.'+u).catch(function(){return null})]).then(function(r){if(r[0]){S.own={};r[0].forEach(function(x){S.own[x.course_id]=1})}if(r[1]&&r[1][0]&&S.prof)S.prof.is_premium=r[1][0].is_premium})}
var ob=R.buy;
R.buy=function(p){return last().then(function(l){if(!l||l.status!='pending')return ob(p);
 return{t:T('nav_premium'),h:'<div class="cd nt" style="text-align:center"><b>'+esc(L('waiting_approval','Waiting for approval'))+'</b><p class="sm">'+esc(L('waiting_note','Your payment is being checked. Tap Check status to refresh.'))+'</p><div class="sm">'+B.money(l.total)+' · '+B.date(l.created_at)+'</div></div><button class="bt gh" data-a="pstat">'+ic('check',20)+esc(L('check_status','Check status'))+'</button>'}})};
A.pstat=function(a){a.disabled=true;last().then(function(l){if(l&&l.status=='pending'){B.toast(L('still_pending','Still waiting for approval'));return}return sync().then(function(){B.toast(L('status_updated','Status updated'));B.go('buy',{},1)})}).catch(function(){B.toast(T('err_server'))}).then(function(){a.disabled=false})};
})();
