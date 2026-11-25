(function(){
var W=window,D=document,B=W.BDU,A=B.A,R=B.R,S=B.S,T=B.T,esc=B.esc,$=B.$;
function L(k,en){var x=T(k);return x==k?en:x}
try{localStorage.setItem('bdu_wifi','0')}catch(e){}
var st=D.createElement('style');
st.textContent='#dlp{position:fixed;left:16px;right:16px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:60;background:var(--cd);border:1px solid var(--ln);border-radius:16px;padding:12px 14px;box-shadow:0 8px 24px rgba(20,26,82,.18);opacity:0;transform:translateY(20px);pointer-events:none;transition:opacity .25s,transform .25s}#dlp.on{opacity:1;transform:none}.dlt{display:flex;justify-content:space-between;font-size:14px;margin-bottom:8px}.dlbar{height:6px;border-radius:9px;background:var(--bg);overflow:hidden}.dlbar i{display:block;height:100%;background:var(--pr);border-radius:9px;transition:width .25s}'
+'@keyframes aup{from{opacity:0;transform:translateY(26px) scale(.98)}to{opacity:1;transform:none}}@keyframes aflt{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes agr{0%{background-position:0 0}50%{background-position:100% 100%}100%{background-position:0 0}}'
+'#au{padding-top:calc(64px + env(safe-area-inset-top))}.au-l{position:absolute;top:calc(14px + env(safe-area-inset-top));right:18px}#au.dk{justify-content:center;align-items:center;background:linear-gradient(160deg,#141A52,#27338F 55%,#141A52);background-size:200% 200%;animation:agr 10s ease infinite}#au.dk .au-c{flex:none;align-items:center;text-align:center;margin:0;padding:0 0 12px}#au.dk .au-b{max-width:420px;box-shadow:0 8px 22px rgba(0,0,0,.25);animation:aup .5s .2s both}#au.dk #w2{animation-delay:.3s}#au:not(.dk){align-items:center;background:radial-gradient(circle at 20% 0,#E4E8FF,#F4F5FB 60%)}#au:not(.dk) .au-c{flex:none;margin:auto;background:#fff;border-radius:26px;padding:26px 22px;box-shadow:0 18px 50px rgba(39,51,143,.16)}.au-c{animation:aup .55s cubic-bezier(.2,.8,.2,1) both}.au-m{animation:aflt 3.2s ease-in-out infinite;box-shadow:0 10px 24px rgba(232,163,23,.35)}.au-b{transition:transform .15s,box-shadow .2s,opacity .2s}.au-b:active{transform:scale(.97)}#au input,#au select{transition:border-color .2s,box-shadow .2s}#au input:focus,#au select:focus{box-shadow:0 0 0 4px rgba(39,51,143,.14)}@media(prefers-reduced-motion:reduce){#au *{animation:none!important}}';
D.head.appendChild(st);
var rs=R.settings;
R.settings=function(){var r=rs.apply(this,arguments);if(r&&r.h!=null)r.h=r.h.replace(/<div class="li" style="min-height:56px"><div class="b"><b>[^<]*<\/b><\/div><label class="sw"><input type="checkbox" data-a="wifi"[^>]*><i><\/i><\/label><\/div>/,'');return r};
var pe;
function prog(t,p){if(!pe){pe=D.createElement('div');pe.id='dlp';D.body.appendChild(pe)}pe.innerHTML='<div class="dlt"><b>'+esc(t)+'</b><span>'+p+'%</span></div><div class="dlbar"><i style="width:'+p+'%"></i></div>';pe.className='on';if(p>=100)setTimeout(function(){pe.className=''},900)}
function rows(id){return B.get('chapter_content?select=*&chapter_id=eq.'+id+'&order=part,id').then(function(r){return B.kv.set('ch:'+id,{rows:r,at:S.ver||0}).then(function(){return r})})}
function imgs(r){var u={};r.forEach(function(x){(JSON.stringify(x.data||{}).match(/src=\\?"([^"\\]+)/g)||[]).forEach(function(m){u[m.replace(/src=\\?"/,'')]=1})});
return Promise.all(Object.keys(u).map(function(s){var f=B.media(s);return fetch(f).then(function(r){return r.blob()}).then(function(b){return B.kv.set('img:'+f,b)}).catch(function(){})}))}
function hide(){if(pe)pe.className=''}
function job(ids,label,load,el){var tot=ids.length*2+(load?1:0),d=0;if(!tot){hide();return Promise.resolve()}
function up(){var p=Math.min(100,Math.round(d/tot*100)||0);prog(label,p);if(el&&el.isConnected)el.textContent=label+' '+p+'%'}
up();var p0=load?S.load().catch(function(){}).then(function(){d++;up()}):Promise.resolve();
return ids.reduce(function(p,id){return p.then(function(){return rows(id).then(function(r){d++;up();S.dl[id]=1;return imgs(r)}).then(function(){d++;up()}).catch(function(){delete S.dl[id];d+=2;up()})})},p0).then(function(){d=tot;up()})}
var busy={};
A.dlall=function(a){var id=+a.getAttribute('data-id');if(busy[id])return;
var ids=S.chs.filter(function(x){return x.course_id==id&&S.chOpen(x)}).map(function(x){return x.id});if(!ids.length){hide();return B.toast(L('nothing_dl','Nothing to download'))}busy[id]=1;a.disabled=true;
job(ids,L('downloading','Downloading'),0,a).then(function(){return B.kv.set('sdl:'+id,1)}).then(function(){busy[id]=0;B.toast(T('downloaded'));B.refreshView()})};
A.updcontent=function(a){if(busy.u)return;busy.u=1;var v=S.ver,el=a&&a.tagName?a:$('[data-a=updcontent]');if(el)el.disabled=true;
job(Object.keys(S.dl),L('updating','Updating'),1,el).then(function(){S.newContent=false;if(v!=null)try{localStorage.setItem('bdu_cv',JSON.stringify(v))}catch(e){}busy.u=0;B.toast(T('updated'));B.refreshView()})};
var rf=A.refresh;
A.refresh=function(){return Promise.resolve(rf.apply(this,arguments)).then(function(){if(S.newContent)A.updcontent()})};
B.on('open',function(){setTimeout(function(){S.checkAll(false).then(function(){if(S.newContent)A.updcontent()})},3500)});
})();
