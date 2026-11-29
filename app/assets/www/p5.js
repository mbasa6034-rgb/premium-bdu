(function(){
var W=window,D=document,B=W.BDU,SB=W.SB,R=B.R,T=B.T,esc=B.esc;
function L(k,en){var x=T(k);return x==k?en:x}
function pad(n){return n<10?'0'+n:''+n}
function top(){var t=B.top&&B.top();return t?t.n:''}
var sty=D.createElement('style');
sty.textContent='.lv{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--ok);font-weight:700;margin-bottom:10px}.lv i{width:8px;height:8px;border-radius:50%;background:var(--ok);animation:lvp 1.6s infinite}@keyframes lvp{0%{box-shadow:0 0 0 0 rgba(15,122,80,.5)}100%{box-shadow:0 0 0 8px rgba(15,122,80,0)}}.hm{display:flex;align-items:flex-end;gap:3px;height:80px;margin:12px 0}.hm span{flex:1;background:var(--pr);opacity:.45;border-radius:4px 4px 0 0}.hm span.t{opacity:1}';
D.head.appendChild(sty);

function beat(){if(SB.t&&!D.hidden)B.rpc('touch_seen').catch(function(){})}
beat();setInterval(beat,60000);B.on('resume',beat);
setInterval(function(){if(!D.hidden&&top()=='adm_act')B.refreshView()},10000);

var ra=R.adm_act;
R.adm_act=function(){var r=ra.apply(this,arguments);return Promise.resolve(r).then(function(x){if(!x||x.h==null)return x;
 x.h='<div class="lv"><i></i>'+esc(L('live_now','Live · refreshes every 10 s'))+'</div>'+x.h;return x})};

function row(u,badge){return'<div class="li" style="cursor:default"><div class="b"><b>'+esc(u.full_name||'—')+'</b><small>'+esc(u.phone||'')+'</small></div>'+badge+'</div>'}

var rs=R.adm_sta;
R.adm_sta=function(){var r=rs.apply(this,arguments);return Promise.resolve(r).then(function(x){if(!x||x.h==null)return x;
 var s3=new Date(Date.now()-3*60000).toISOString(),s30=new Date(Date.now()-30*864e5).toISOString();
 return Promise.all([
  B.get('profiles?select=id,full_name,phone,last_seen&last_seen=gte.'+encodeURIComponent(s3)+'&order=last_seen.desc&limit=500').catch(function(){return[]}),
  B.get('profiles?select=id,full_name,phone,last_seen&order=last_seen.desc&limit=50').catch(function(){return[]}),
  B.get('events?select=created_at&type=eq.login&created_at=gte.'+encodeURIComponent(s30)+'&limit=20000').catch(function(){return[]}),
  B.count('profiles').catch(function(){return 0})
 ]).then(function(q){
  var on=q[0],rec=q[1],ev=q[2],total=+q[3]||0,onIds={},h=[],i;
  on.forEach(function(u){onIds[u.id]=1});
  for(i=0;i<24;i++)h.push(0);
  ev.forEach(function(e){h[(new Date(e.created_at).getUTCHours()+3)%24]++});
  var ranked=h.map(function(n,k){return{h:k,n:n}}).sort(function(a,b){return b.n-a.n}).slice(0,3),best=ranked.map(function(o){return o.h}),mx=Math.max.apply(null,h)||1;
  var bars=h.map(function(n,k){return'<span class="'+(best.indexOf(k)>=0?'t':'')+'" style="height:'+Math.max(4,Math.round(n/mx*100))+'%" title="'+pad(k)+':00 · '+n+'"></span>'}).join('');
  var offl=rec.filter(function(u){return !onIds[u.id]});
  x.h+='<div class="cd"><h3>'+esc(L('online_now','Online now'))+' · '+on.length+'</h3>'+(on.length?on.map(function(u){return row(u,'<span class="bdg ok">● '+esc(L('online','Online'))+'</span>')}).join(''):'<div class="sm">—</div>')+'</div>'
  +'<div class="cd"><h3>'+esc(L('offline_now','Offline'))+' · '+Math.max(0,total-on.length)+'</h3><div class="sm" style="margin-bottom:8px">'+esc(L('last_seen','Last seen, latest 50'))+'</div>'+(offl.length?offl.map(function(u){return row(u,'<small class="sm">'+(u.last_seen?B.dt(u.last_seen):'')+'</small>')}).join(''):'<div class="sm">—</div>')+'</div>'
  +'<div class="cd"><h3>'+esc(L('best_ad_time','Best time to send ads'))+'</h3><div class="sm">'+esc(L('addis_time','Logins by hour, Addis Ababa time, last 30 days'))+'</div><div class="hm">'+bars+'</div>'
  +ranked.map(function(o,k){return'<div class="li" style="cursor:default"><div class="avt">'+(k+1)+'</div><div class="b"><b>'+pad(o.h)+':00 – '+pad((o.h+1)%24)+':00</b><small>'+o.n+' '+esc(L('logins','logins'))+'</small></div></div>'}).join('')+'</div>';
  return x;
 })})};
})();
