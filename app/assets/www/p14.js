(function(){
var W=window,B=W.BDU,T=B.T,esc=B.esc,ic=B.ic,S=B.S,R=B.R,A=B.A;
function L(k,e){var x=T(k);return x==k?e:x}
function rows(path){var out=[],f=0;function go(){return B.get(path+'&limit=1000&offset='+f).then(function(r){r=r||[];out=out.concat(r);if(r.length<1000)return out;f+=1000;return go()})}return go()}
var ad=R.admin;
R.admin=function(){var r=ad.apply(this,arguments);r.h+='<button class="li" data-a="adm" data-k="subs"><div class="avt">'+ic('list')+'</div><div class="b"><b>'+esc(L('subs_buyers','Subject buyers'))+'</b></div>'+ic('chev')+'</button>';return r};
R.adm_subs=function(p){
var cid=p&&p.c;
if(!cid)return{t:L('subs_buyers','Subject buyers'),h:(S.courses||[]).map(function(c){return'<button class="li" data-a="subs" data-c="'+c.id+'"><div class="avt">'+ic('book')+'</div><div class="b"><b>'+esc(B.nm(c))+'</b></div>'+ic('chev')+'</button>'}).join('')||B.empty('book',L('no_results','No results'))};
cid=+cid;
var c=(S.co&&S.co[cid])||{title:'#'+cid};
return Promise.all([rows('purchases?select=user_id,created_at&course_id=eq.'+cid+'&order=created_at.desc'),rows('payments?select=user_id,total,course_ids,created_at&status=eq.approved&order=created_at.desc')]).then(function(x){
var buys=x[0],pays=x[1],ids=buys.map(function(b){return b.user_id}).filter(function(v,i,a){return a.indexOf(v)==i}),pm={};
pays.forEach(function(p){if((p.course_ids||[]).indexOf(cid)>=0&&!pm[p.user_id])pm[p.user_id]=p});
return(ids.length?rows('profiles?select=id,full_name,phone,campus,field_of_study&id=in.('+ids.join(',')+')'):Promise.resolve([])).then(function(us){
var um={};us.forEach(function(u){um[u.id]=u});
var h='<div class="cd"><b>'+esc(B.nm(c))+'</b><div class="sm">'+esc(L('subs_count','Students'))+': '+buys.length+'</div></div>';
h+=buys.map(function(b){var u=um[b.user_id]||{},p=pm[b.user_id];
return'<div class="cd"><div class="row"><b>'+esc(u.full_name||'—')+'</b><span class="bdg f0 '+(p?'ok':'g')+'">'+esc(p?L('subs_paid','Paid'):L('subs_nopay','No payment record'))+'</span></div><div class="sm allow-copy">'+esc(u.phone||'')+' · '+esc(u.campus||'')+' · '+esc(u.field_of_study||'')+'</div><div class="sm">'+esc(L('subs_bought','Bought'))+': '+B.dt(b.created_at)+(p?' · '+B.money(p.total)+' · '+B.dt(p.created_at):'')+'</div></div>'}).join('')||B.empty('users',L('no_results','No results'));
return{t:B.nm(c),h:h};
});
});
};
A.subs=function(a){B.go('adm_subs',{c:+a.getAttribute('data-c')})};
})();
