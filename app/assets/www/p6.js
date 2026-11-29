(function(){
var W=window,D=document,B=W.BDU,S=B.S,SB=W.SB,R=B.R,A=B.A,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
function ld(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function st(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function top(){var t=B.top&&B.top();return t?t.n:''}
var sty=D.createElement('style');
sty.textContent='.cc,.cd{border-radius:22px;box-shadow:0 1px 2px rgba(19,26,43,.05),0 12px 30px rgba(19,26,43,.07)}.st{letter-spacing:.08em;text-transform:uppercase;font-size:12px;font-weight:800;color:var(--sub)}.cc h3{font-weight:800;letter-spacing:-.01em}.li{border-radius:18px}.rcs{border-radius:22px;padding:16px}.rcg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.rcg span{background:var(--s2);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:2px}.rcg b{font-size:22px;font-weight:800}.svb{display:flex;align-items:center;gap:12px;background:var(--ps);border-radius:18px;padding:14px 16px;margin-bottom:12px}.svb b{flex:1}.svb button{min-height:40px;padding:0 14px;border-radius:12px;background:var(--pr);color:var(--prt);font-weight:700}';
D.head.appendChild(sty);

function courseBySlug(slug){return(S.courses||[]).filter(function(x){return x.slug==slug})[0]}
function check(){if(!SB.t||D.hidden)return;
 B.get('subject_versions?select=slug,hash').catch(function(){return null}).then(function(rows){if(!rows)return;
  var seen=ld('bdu_sv')||{},pend=ld('bdu_svp')||[],added=0;
  rows.forEach(function(r){var prev=seen[r.slug];seen[r.slug]=r.hash;if(prev===undefined||prev==r.hash)return;
   var c=courseBySlug(r.slug);if(c&&S.access&&S.access(c)&&pend.indexOf(r.slug)<0){pend.push(r.slug);added++}});
  st('bdu_sv',seen);st('bdu_svp',pend);
  if(added){B.toast(L('update_avail','Update available'));if(top()=='home')B.refreshView()}})}
setTimeout(check,4000);setInterval(check,300000);B.on('resume',check);

A.svupd=function(a){var slug=a.getAttribute('data-slug'),c=courseBySlug(slug);if(!c)return;
 var pend=(ld('bdu_svp')||[]).filter(function(x){return x!=slug});st('bdu_svp',pend);
 var el=D.createElement('i');el.setAttribute('data-id',c.id);A.dlall(el);B.refreshView()};

R.home=wrap(R.home,function(r){if(!r||r.h==null)return r;var pend=ld('bdu_svp')||[];if(!pend.length)return r;
 r.h=pend.map(function(slug){var c=courseBySlug(slug);if(!c)return'';return'<div class="svb">'+ic('download',22)+'<b>'+esc(L('update_avail','Update')+': '+B.nm(c))+'</b><button data-a="svupd" data-slug="'+esc(slug)+'">'+esc(L('update','Update'))+'</button></div>'}).join('')+r.h;return r});

function fixSrc(h){return String(h).replace(/src=(["'])(?!https?:|data:|blob:|\/)([^"']+)\1/g,function(m,q,p){return'src="'+B.media(p)+'"'})}
function cacheImgs(h){(String(h).match(/src="[^"]+"/g)||[]).forEach(function(m){var f=m.slice(5,-1);if(!/^https?:/.test(f))return;B.kv.get('img:'+f).then(function(v){if(!v)return fetch(f).then(function(x){return x.blob()}).then(function(b){return B.kv.set('img:'+f,b)})}).catch(function(){})})}

var gb=B.get;
B.get=function(u){var p=gb.apply(this,arguments),m=/^chapter_content\?.*chapter_id=eq\.(\d+)/.exec(String(u));if(!m)return p;var id=m[1];
 return p.then(function(rows){if(!Array.isArray(rows))return rows;
  var out=rows.map(function(x){if(!x.data||!x.data.html)return x;var h=fixSrc(x.data.html);cacheImgs(h);return Object.assign({},x,{data:Object.assign({},x.data,{html:h})})});
  if(S.dl[id])B.kv.set('ch:'+id,{rows:out,at:S.ver||0}).catch(function(){});
  return out})};
})();
