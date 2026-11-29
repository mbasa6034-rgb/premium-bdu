(function(){
var W=window,D=document,B=W.BDU,S=B.S,T=B.T,esc=B.esc,ic=B.ic,A=B.A,R=B.R;
function L(k,en){var x=T(k);return x==k?en:x}
function st(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ld(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
var sty=D.createElement('style');
sty.textContent='.chrow{display:flex;align-items:center;gap:8px}.chrow .li{flex:1;min-width:0}.chdl{flex:none;width:44px;height:44px;border-radius:14px;background:var(--s2);color:var(--pr);display:grid;place-items:center}.cpg{margin:0 0 12px;padding:14px 16px;border-radius:20px;background:var(--cd);border:1px solid var(--ln);box-shadow:var(--sh)}.cpg .r{display:flex;justify-content:space-between;font-size:13px;color:var(--sub);margin-bottom:8px}.cpg .r b{color:var(--ink);font-size:15px}.cpg .bar{height:6px;border-radius:9px;background:var(--bg);overflow:hidden}.cpg .bar i{display:block;height:100%;background:var(--pr);border-radius:9px;transition:width .3s}';
D.head.appendChild(sty);

function imgs(rows){var u={};rows.forEach(function(x){(JSON.stringify(x.data||{}).match(/src=\\?"([^"\\]+)/g)||[]).forEach(function(m){u[m.replace(/src=\\?"/,'')]=1})});
 Object.keys(u).forEach(function(s){var f=B.media(s);B.kv.get('img:'+f).then(function(v){if(!v)return fetch(f).then(function(x){return x.blob()}).then(function(b){return B.kv.set('img:'+f,b)})}).catch(function(){})})}

var gb=B.get;
B.get=function(u){var p=gb.apply(this,arguments),m=/^chapter_content\?.*chapter_id=eq\.(\d+)/.exec(String(u));if(!m)return p;var id=m[1];
 return p.then(function(r){if(Array.isArray(r)&&r.length){S.dl[id]=1;B.kv.set('ch:'+id,{rows:r,at:S.ver||0}).catch(function(){});imgs(r)}return r})};

A.dlch=function(a){var id=a.getAttribute('data-id');a.disabled=true;
 B.get('chapter_content?select=*&chapter_id=eq.'+id+'&order=part,id').then(function(){B.toast(T('downloaded'));B.refreshView()}).catch(function(){a.disabled=false;B.toast(L('dl_fail','Download failed'))})};

var rs=R.subject;
R.subject=function(){var r=rs.apply(this,arguments);return Promise.resolve(r).then(function(x){if(!x||x.h==null)return x;
 x.h=x.h.replace(/<button class="li" data-a="chap" data-id="(\d+)">[\s\S]*?<\/button>/g,function(m,id){return'<div class="chrow">'+m+'<button class="chdl" data-a="dlch" data-id="'+id+'" aria-label="'+esc(L('download','Download'))+'">'+(S.dl[id]?'✓':ic('download',18))+'</button></div>'});return x})};

function cur(){var t=B.top&&B.top();return t&&t.n=='chapter'?t.p.id:null}
function sc(){var e=D.getElementById('mn');return e&&e.scrollHeight>e.clientHeight+5?e:D.scrollingElement}
function paint(){var id=cur(),m=D.getElementById('mn');if(!id||!m)return;var b=D.getElementById('cpg');
 if(!b){b=D.createElement('div');b.id='cpg';b.className='cpg';m.insertBefore(b,m.firstChild)}
 var cv=ld('bdu_cov:'+id)||0,tm=ld('bdu_tm:'+id)||0,mi=Math.floor(tm/60),ts=mi>=60?Math.floor(mi/60)+'h '+(mi%60)+'m':mi+' min';
 b.innerHTML='<div class="r"><span>'+esc(L('coverage','Coverage'))+'</span><b>'+cv+'%</b></div><div class="bar"><i style="width:'+cv+'%"></i></div><div class="r" style="margin:10px 0 0"><span>'+esc(L('time_spent','Time spent'))+'</span><b>'+ts+'</b></div>'}

function restore(id,n){var p=ld('bdu_pos:'+id);if(!p)return;var e=sc();
 if(e&&e.scrollHeight>e.clientHeight+20){e.scrollTop=p.y;paint();return}
 if(n<12)setTimeout(function(){restore(id,n+1)},250)}

var ac=A.chap;
A.chap=function(a){var r=ac.apply(this,arguments),id=a.getAttribute('data-id');setTimeout(function(){restore(id,0)},200);return r};

D.addEventListener('scroll',function(){var id=cur();if(!id)return;var e=sc(),max=e.scrollHeight-e.clientHeight,p=max>0?Math.min(100,Math.round(e.scrollTop/max*100)):100;
 st('bdu_pos:'+id,{y:e.scrollTop,p:p});if(p>(ld('bdu_cov:'+id)||0))st('bdu_cov:'+id,p);paint()},{passive:true,capture:true});

setInterval(function(){var id=cur();if(!id)return;if(!D.hidden)st('bdu_tm:'+id,(ld('bdu_tm:'+id)||0)+1);paint()},1000);
})();
