(function(){
var W=window,D=document,B=W.BDU,S=B.S,A=B.A,R=B.R,esc=B.esc,SB=W.SB,noop=function(){};
var M=function(a,e){return B.am()?a:e};
var oc=B.cached;
B.cached=function(k,q){
if(k!='courses'&&k!='chs')return oc.apply(this,arguments);
return B.get(q).then(function(j){
if(j&&j.length){B.kv.set('c:'+k,j);return j}
return B.kv.get('c:'+k).then(function(v){return v&&v.length?v:(j||[])})
}).catch(function(){return B.kv.get('c:'+k).then(function(v){return v&&v.length?v:[]})})
};
function entitled(){return !!(SB.admin||(S.prof&&S.prof.is_premium)||Object.keys(S.own||{}).length)}
function box(m,retry){return '<div class="cd"><p>'+esc(m)+'</p>'+(retry?'<button class="bt" data-a="bdu_retry">↻ '+M('እንደገና ሞክር','Retry')+'</button>':'')+'</div>'}
A.bdu_retry=function(){S.load().then(function(){B.refreshView()}).catch(noop)};
var ob=R.buy;
R.buy=function(p){
return Promise.resolve(ob.apply(this,arguments)).then(function(r){
if(!r||typeof r.h!='string')return r;
if(!S.prof||!S.prof.id)return{t:r.t,h:box(M('ለመመዝገብ መጀመሪያ ይመዝገቡ።','Please register first to see subjects and prices.'))};
var co=S.courses||[];
if(!co.length){
if(p&&p._r)return{t:r.t,h:box(M('ትምህርቶች አልተጫኑም። ኢንተርኔትዎን ይፈትሹ።','Could not load subjects. Check your internet.'),1)};
return Promise.resolve(S.load()).catch(noop).then(function(){return R.buy(Object.assign({},p,{_r:1}))});
}
if(entitled())return r;
var t=B.T('all_unlocked'),d=D.createElement('div'),f=0;d.innerHTML=r.h;
d.querySelectorAll('*').forEach(function(e){if(!f&&!e.children.length&&e.textContent.trim()==t){f=1;e.outerHTML=box(M('ለትምህርት መስክዎ ገና ትምህርት የለም። መስክዎን በ"እኔ" ገጽ ይቀይሩ።','No subjects for your field yet. Change it in Me › Field of study.'))}});
if(f)r.h=d.innerHTML;
return r;
});
};
})();
