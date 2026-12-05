(function(){
var W=window,D=document,B=W.BDU,SB=W.SB,S=B.S,R=B.R,A=B.A,T=B.T,esc=B.esc,ic=B.ic,$=function(s){return D.querySelector(s)};
function L(k,en,am){var x=T(k);return x!=k?x:(B.am()&&am)||en}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
function tm(s){s=+s||0;return s<60?s+' s':s<3600?Math.floor(s/60)+' min':Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m'}
var st=D.createElement('style');
st.textContent='[hidden]{display:none!important}#cpg,#rtb{display:none!important}#au:has(#w1){visibility:hidden}'
+'html.nfs #hd,html.nfs #nv{display:none!important}'
+'.ntb{position:sticky;top:0;z-index:5;margin:0 0 12px;padding:8px 10px;border-radius:18px;background:var(--cd);border:1px solid var(--ln);box-shadow:var(--sh)}'
+'.ntb .tr{display:flex;align-items:center;gap:6px}.ntb button{min-height:40px;padding:0 12px;border-radius:12px;background:var(--s2);color:var(--ink);font-weight:800;font-size:14px;flex:none}.ntb .z{flex:1;text-align:center;font-size:13px;font-weight:700;color:var(--sub)}'
+'.ntb .cv{display:flex;justify-content:space-between;font-size:12px;color:var(--sub);margin:8px 2px 4px}.ntb .cv b{color:var(--ink)}.ntb .br{height:5px;border-radius:9px;background:var(--bg);overflow:hidden}.ntb .br i{display:block;height:100%;background:var(--pr);transition:width .3s}'
+'.ntv .nt{font-size:calc(1rem * var(--nz,1))}'
+'#rxp{position:fixed;z-index:60;display:flex;gap:2px;padding:6px 8px;border-radius:99px;background:var(--cd);box-shadow:0 8px 28px rgba(0,0,0,.3);border:1px solid var(--ln);animation:fi .15s ease both}#rxp button{font-size:26px;min-width:44px;height:44px;border-radius:50%;background:none;border:0;display:grid;place-items:center;transition:transform .12s}#rxp button:active{transform:scale(1.35)}'
+'.rxl{width:26px;height:26px;border-radius:7px;vertical-align:middle}.rxs{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.rxs:empty{display:none}.rxc{min-height:32px;padding:0 10px;border-radius:99px;background:var(--s2);border:1px solid var(--ln);display:inline-flex;align-items:center;gap:5px;font-size:15px;color:var(--ink)}.rxc.on{border-color:var(--pr);background:var(--ps)}.rxc small{font-size:12px;color:var(--sub);font-weight:700}.rxc .rxl{width:18px;height:18px;border-radius:5px}.rxw{margin-top:6px;font-size:12px;color:var(--sub)}'
+'.fbx{white-space:pre-wrap;margin:6px 0;line-height:1.5}.fbr{margin:8px 0 0 14px;padding:8px 12px;border-radius:14px 14px 14px 4px;background:var(--ps);border-inline-start:3px solid var(--pr)}.fbr b{font-size:12px;color:var(--pr)}.fbr div{white-space:pre-wrap}.fbr small{color:var(--sub);font-size:11px}.fbq{margin-top:10px}.fbq textarea{width:100%;box-sizing:border-box;min-height:80px;margin-bottom:8px}'
+'.nwb{flex-direction:column;align-items:stretch;gap:8px}.nwh{display:flex;align-items:center;gap:10px;font-weight:800}.nwi{display:block;width:100%;text-align:start;padding:9px 12px;border-radius:14px;background:rgba(255,255,255,.16);color:inherit;font:inherit}.nwi small{display:block;opacity:.85;font-size:12px}.nwa{display:flex;justify-content:flex-end}'
+'.insc{margin:0 0 12px}.ins-big{font-size:30px;font-weight:800}.ins-big span{font-size:16px;color:var(--pr);margin-inline-start:6px}.ins3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.ins3 b{display:block;font-size:20px}.ins3 small{color:var(--sub);font-size:12px}.insr{display:flex;gap:10px;margin:14px 0}.insr>i{font-style:normal;color:var(--sub);width:16px;flex:none;padding-top:1px}.insr>div{flex:1;min-width:0}.insr .t{display:flex;justify-content:space-between;gap:8px;font-weight:700}.insr .bar{height:9px;border-radius:9px;background:var(--bg);overflow:hidden;margin:6px 0}.insr .bar i{display:block;height:100%;background:var(--pr);border-radius:9px}.insr small{display:block;color:var(--sub);font-size:12px}.insb{display:flex;height:12px;border-radius:9px;overflow:hidden;margin:10px 0}.insb i{display:block;height:100%}.insl{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--sub)}.insl i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-inline-end:5px}'
+'.mh{position:relative;overflow:hidden;border-radius:24px;padding:16px;margin:0 0 12px;color:#fff;background:linear-gradient(135deg,var(--pr),#7c3aed 55%,#ec4899);box-shadow:0 12px 28px rgba(124,58,237,.3)}.mh .r{display:flex;align-items:center;gap:12px}.mh .av{flex:none;border:0;background:none;padding:0;position:relative}.mh .av em{position:absolute;right:-2px;bottom:-2px;width:22px;height:22px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:11px;font-style:normal}.mh .n{font-size:18px;font-weight:800;line-height:1.2}.mh .p{font-size:12.5px;opacity:.85}.mh .cs{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.mh .cs span{background:rgba(255,255,255,.2);border-radius:99px;padding:3px 9px;font-size:11.5px}.mh .bio{display:block;width:100%;text-align:start;margin-top:10px;font-style:italic;font-size:13px;opacity:.95;background:none;border:0;color:inherit;padding:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mh .ts{display:flex;gap:8px;margin-top:12px}.mh .ts button{flex:1;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.18);color:#fff;border-radius:14px;padding:8px 4px;font:inherit;font-weight:700;font-size:13px}'
+'.mtg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}.mtl{display:flex;align-items:center;gap:10px;min-height:62px;padding:8px 12px;border-radius:18px;background:var(--cd);border:1px solid var(--ln);box-shadow:var(--sh);text-align:start;color:var(--ink);font:inherit;font-weight:700;font-size:14px}.mtl small{display:block;font-weight:500;color:var(--sub);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.mtl>span:last-child{min-width:0}.mti{width:36px;height:36px;border-radius:12px;background:var(--ps);display:grid;place-items:center;font-size:18px;flex:none}.mtx{width:100%;margin-top:8px;background:none;border:1px solid var(--ln);color:var(--sub);border-radius:14px;min-height:42px;font:inherit;font-weight:700}';
D.head.appendChild(st);

/* 1) skip welcome screen */
var au=D.getElementById('au');
function skip(){var b=D.getElementById('w1');if(b)b.click()}
if(au){new MutationObserver(skip).observe(au,{childList:true});skip()}
ls('bdu_fs','0');D.documentElement.classList.remove('rfs');

/* 3,4) note viewer: toolbar, real tracking, resume */
var NC=null,NT=null,an=A.note,rn=R.note;
A.note=function(a){NC={ch:+a.getAttribute('data-id')};return an.apply(this,arguments)};
function zm(){return Math.min(2,Math.max(.8,+ls('bdu_nz')||1))}
function ui(){if(!NT)return;var z=$('#ntz'),c=$('#ntc'),b=$('#ntb'),v=$('#ntv'),f=$('#ntf');
if(v)v.style.setProperty('--nz',zm());if(z)z.textContent=Math.round(zm()*100)+'%';
if(c)c.innerHTML='<span>'+esc(L('coverage','Coverage','ሽፋን'))+' <b>'+NT.c+'%</b></span><span>'+esc(L('time_spent','Time spent','የቆየበት ጊዜ'))+' <b>'+tm(NT.s)+'</b></span>';
if(b)b.style.width=NT.c+'%';
if(f)f.textContent=D.documentElement.classList.contains('nfs')?L('exit_full','Exit full screen','ከሙሉ ማያ ውጣ'):L('full_screen','Full screen','ሙሉ ማያ')}
function sv(srv){if(!NT)return;B.kv.set(NT.k,{s:NT.s,c:NT.c,p:NT.p,r:NT.r});
if(srv&&SB.t&&NT.s>0)B.post('note_progress?on_conflict=user_id,note_key',{user_id:SB.uid(),note_key:NT.k,chapter_id:NT.ch,course_id:NT.co,seconds:NT.s,coverage:NT.c,pos:Math.round(NT.r*100),updated_at:new Date().toISOString()},'resolution=merge-duplicates,return=minimal').catch(function(){})}
function scr(){var e=$('#mn');if(!e||!NT||!NT.ok)return;var mx=e.scrollHeight-e.clientHeight;NT.p=e.scrollTop;NT.r=mx>0?e.scrollTop/mx:1;
var c=(e.scrollTop+e.clientHeight)/e.scrollHeight>=.99?100:Math.round((e.scrollTop+e.clientHeight)*100/e.scrollHeight);if(c>NT.c)NT.c=c;ui()}
function rest(n){var e=$('#mn');if(!NT||!e)return;var mx=e.scrollHeight-e.clientHeight;
if(NT.r>0&&mx>20){e.scrollTop=NT.r*mx;if(Math.abs(e.scrollTop-NT.r*mx)<3||n>=12){NT.ok=1;if(n<12)B.toast(L('resumed','Continued where you left off','ካቆሙበት ቀጥለዋል'));scr();return}}
else if(NT.r<=0||n>=12){NT.ok=1;scr();return}
setTimeout(function(){rest(n+1)},250)}
R.note=function(p){var r=rn.apply(this,arguments),ch=NC&&NC.ch||0,k='np:'+ch+'|'+(p.title||''),co=(S.ch[ch]||{}).course_id||0;
r.h='<div class="ntv" id="ntv"><div class="ntb"><div class="tr"><button data-a="nzm" aria-label="A-">A−</button><span class="z" id="ntz"></span><button data-a="nzp" aria-label="A+">A+</button><button data-a="nfs" id="ntf"></button></div><div class="cv" id="ntc"></div><div class="br"><i id="ntb"></i></div></div>'+r.h+'</div>';
var af=r.after;r.after=function(m){if(af)af(m);NT={k:k,ch:ch,co:co,s:0,c:0,p:0,r:0,ok:0,act:Date.now()};ui();var kk=k;
B.kv.get(k).then(function(o){if(!NT||NT.k!=kk)return;if(o){NT.s=o.s||0;NT.c=o.c||0;NT.r=o.r||0}ui();rest(0)})};return r};
A.nzp=function(){ls('bdu_nz',Math.min(2,Math.round((zm()+.1)*10)/10));ui()};
A.nzm=function(){ls('bdu_nz',Math.max(.8,Math.round((zm()-.1)*10)/10));ui()};
A.nfs=function(){D.documentElement.classList.toggle('nfs');ui();setTimeout(function(){var e=$('#mn');if(e&&NT){e.scrollTop=NT.r*(e.scrollHeight-e.clientHeight)}},60)};
D.addEventListener('scroll',function(e){if(e.target&&e.target.id=='mn'&&NT){NT.act=Date.now();scr()}},true);
D.addEventListener('touchstart',function(){if(NT)NT.act=Date.now()},{passive:true});
var tk=0;setInterval(function(){var t=B.top&&B.top();if(!NT||!t||t.n!='note')return;tk++;
if(NT.ok&&!D.hidden&&Date.now()-NT.act<45000){NT.s++;ui()}if(tk%5==0)sv(tk%30==0)},1000);
D.addEventListener('visibilitychange',function(){if(D.hidden)sv(true)});
B.hooks.push(function(){var t=B.top();if(!t||t.n!='note'){D.documentElement.classList.remove('nfs');if(NT){sv(true);NT=null}}});

/* 5) Telegram-style reactions */
var EM=['👍','❤️','🔥','😂','🙏'],LG='<img src="icon.png" alt="" class="rxl">',RX={},NM={};
function load(t,ids){if(!ids.length)return Promise.resolve();
return B.get('reactions?select=target_id,emoji,user_id&target=eq.'+t+'&target_id=in.('+ids.join(',')+')').catch(function(){return[]}).then(function(rx){
ids.forEach(function(i){RX[t+i]=[]});rx.forEach(function(r){(RX[t+r.target_id]=RX[t+r.target_id]||[]).push(r)});
var u=rx.map(function(r){return r.user_id}).filter(function(v,i,a){return a.indexOf(v)==i});
if(!SB.admin||t!='announcement'||!u.length)return;
return B.get('public_profiles?select=id,full_name&id=in.('+u.join(',')+')').catch(function(){return[]}).then(function(ps){ps.forEach(function(p){NM[p.id]=p.full_name})})})}
function chips(t,id){var a=RX[t+id]||[],c={},me={},h='',w='';
a.forEach(function(r){c[r.emoji]=(c[r.emoji]||0)+1;if(r.user_id==SB.uid())me[r.emoji]=1});
Object.keys(c).forEach(function(e){h+='<button class="rxc'+(me[e]?' on':'')+'" data-a="rxc" data-t="'+t+'" data-id="'+id+'" data-e="'+e+'">'+(e=='logo'?LG:e)+'<small>'+c[e]+'</small></button>'});
if(SB.admin&&t=='announcement'&&a.length)w='<div class="rxw">'+a.map(function(r){return esc(NM[r.user_id]||'—')+' '+(r.emoji=='logo'?'':r.emoji)}).join(' · ')+'</div>';
return h+w}
function repaint(t,id){var e=$('[data-rxs="'+t+':'+id+'"]');if(e)e.innerHTML=chips(t,id)}
function setRx(t,id,e){var k=t+id,a=RX[k]||[],same=a.some(function(r){return r.user_id==SB.uid()&&r.emoji==e});
RX[k]=a.filter(function(r){return r.user_id!=SB.uid()});if(!same)RX[k].push({target_id:+id,emoji:e,user_id:SB.uid()});repaint(t,id);
B.del('reactions','target=eq.'+t+'&target_id=eq.'+id+'&user_id=eq.'+SB.uid()).then(function(){return same?1:B.post('reactions',{target:t,target_id:+id,user_id:SB.uid(),emoji:e},'return=minimal')}).catch(function(){B.toast(T('err_server'))})}
function can(t){return t!='feedback'||SB.admin}
function cl(){var p=$('#rxp');if(p)p.remove()}
D.addEventListener('click',function(e){if(!e.target.closest('#rxp'))cl()},true);
A.rxopen=function(a){var t=a.getAttribute('data-t'),id=a.getAttribute('data-id');if(!can(t))return;
var p=D.createElement('div');p.id='rxp';p.innerHTML=EM.map(function(e){return'<button data-a="rxp" data-t="'+t+'" data-id="'+id+'" data-e="'+e+'">'+e+'</button>'}).join('')+'<button data-a="rxp" data-t="'+t+'" data-id="'+id+'" data-e="logo">'+LG+'</button>';
D.body.appendChild(p);var r=a.getBoundingClientRect(),w=p.offsetWidth;p.style.left=Math.max(8,Math.min(r.left+r.width/2-w/2,W.innerWidth-w-8))+'px';p.style.top=(r.top>80?r.top-54:Math.min(r.bottom+6,W.innerHeight-70))+'px'};
A.rxp=function(a){cl();setRx(a.getAttribute('data-t'),a.getAttribute('data-id'),a.getAttribute('data-e'))};
A.rxc=function(a){var t=a.getAttribute('data-t');if(can(t))setRx(t,a.getAttribute('data-id'),a.getAttribute('data-e'))};
var rno=R.notices;
R.notices=function(){return Promise.resolve(rno.apply(this,arguments)).then(function(x){var n=W.__an||[];if(!x||x.h==null||!n.length)return x;
var d=D.createElement('div');d.innerHTML=x.h;d.querySelectorAll('.rx,.rxw').forEach(function(e){e.remove()});
var cs=[].filter.call(d.children,function(c){return c.classList.contains('cd')});
return load('announcement',n.map(function(i){return i.id})).then(function(){cs.forEach(function(c,i){var it=n[i];if(!it)return;c.setAttribute('data-a','rxopen');c.setAttribute('data-t','announcement');c.setAttribute('data-id',it.id);
c.insertAdjacentHTML('beforeend','<div class="rxs" data-rxs="announcement:'+it.id+'">'+chips('announcement',it.id)+'</div>')});x.h=d.innerHTML;return x})})};

/* 5,6) feedback: admin-only reactions + admin replies */
function threads(rows){var ids=rows.map(function(r){return r.id});if(!ids.length)return Promise.resolve({});
return B.get('feedback_replies?select=feedback_id,body,created_at&feedback_id=in.('+ids.join(',')+')&order=created_at').catch(function(){return[]}).then(function(rp){var m={};rp.forEach(function(r){(m[r.feedback_id]=m[r.feedback_id]||[]).push(r)});return m})}
function fcard(f,m,adm){var rp=m[f.id]||(f.reply?[{body:f.reply,created_at:f.replied_at||f.created_at}]:[]);
return'<div class="cd"><div'+(adm?' data-a="rxopen" data-t="feedback" data-id="'+f.id+'"':'')+'>'+(adm?'<div class="row"><b>'+esc(f.name||'—')+'</b><span class="sm allow-copy">'+esc(f.phone||'')+'</span></div>':'')+'<div class="sm">'+B.date(f.created_at)+'</div><div class="fbx">'+esc(f.message)+'</div></div>'
+rp.map(function(r){return'<div class="fbr"><b>'+esc(L('admin','Admin','አስተዳዳሪ'))+'</b><div>'+esc(r.body)+'</div><small>'+B.dt(r.created_at)+'</small></div>'}).join('')
+'<div class="rxs" data-rxs="feedback:'+f.id+'">'+chips('feedback',f.id)+'</div>'
+(adm?'<button class="bt gh sm" style="margin-top:10px" data-a="fbreply" data-id="'+f.id+'">'+ic('send',18)+esc(L('reply','Reply','መልስ'))+'</button><div class="fbq" id="fq'+f.id+'" hidden><textarea class="in" maxlength="1000" placeholder="'+esc(L('reply','Reply','መልስ'))+'..."></textarea><button class="bt gd" data-a="fbq" data-id="'+f.id+'">'+ic('send',20)+esc(L('send','Send','ላክ'))+'</button></div>':'')+'</div>'}
R.fb=function(){return B.get('feedback?select=id,message,reply,replied_at,created_at&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=30').catch(function(){return[]}).then(function(rows){
return Promise.all([threads(rows),load('feedback',rows.map(function(r){return r.id}))]).then(function(z){
return{t:L('send_feedback','Send feedback','አስተያየት ላክ'),h:'<textarea class="in" id="fbm" rows="5" maxlength="1000" placeholder="'+esc(L('fb_ph','Write your comment or idea...','አስተያየትዎን ይጻፉ...'))+'" style="min-height:120px"></textarea><button class="bt gd" style="margin:12px 0" data-a="fbsend">'+ic('send',20)+esc(L('send','Send','ላክ'))+'</button>'+rows.map(function(f){return fcard(f,z[0],0)}).join('')}})})};
R.fbadm=function(){return B.get('feedback?select=*&order=created_at.desc&limit=100').catch(function(){return[]}).then(function(rows){
return Promise.all([threads(rows),load('feedback',rows.map(function(r){return r.id}))]).then(function(z){
return{t:L('feedback_inbox','Feedback inbox','የአስተያየት ሳጥን'),h:rows.length?rows.map(function(f){return fcard(f,z[0],1)}).join(''):B.empty('bell',L('empty_fb','No feedback yet','አስተያየት የለም'))}})})};
A.fbreply=function(a){var b=D.getElementById('fq'+a.getAttribute('data-id'));if(b){b.hidden=!b.hidden;if(!b.hidden){var t=b.querySelector('textarea');if(t)t.focus()}}};
A.fbq=function(a){var id=+a.getAttribute('data-id'),b=D.getElementById('fq'+id),t=((b&&b.querySelector('textarea')||{}).value||'').trim();if(!t)return B.toast(L('fb_empty','Write something first','መጀመሪያ ይጻፉ'));a.disabled=true;
B.fn('fb-reply',{id:id,reply:t}).then(function(){B.toast(L('saved','Saved'));B.refreshView()}).catch(function(){a.disabled=false;B.toast(T('err_server'))})};

/* 7) Insights */
var IK=[['final','Final','ፍጻሜ'],['mid','Midterm','መካከለኛ'],['test','Test','ፈተና']],IS={},CL=['#ec6aa5','#1fb386','#2f6fe0','#f0702f','#8b5cf6','#d4a017'];
function study(ids){return B.kv.keys().then(function(ks){var m={};(ks||[]).forEach(function(k){k=String(k);ids.forEach(function(i){if(k.indexOf('np:'+i+'|')==0)m[k]=i})});
return Promise.all(Object.keys(m).map(function(k){return B.kv.get(k).then(function(o){return[k,m[k],(o&&o.s)||0]})})).then(function(l){
return B.get('note_progress?select=note_key,chapter_id,seconds&chapter_id=in.('+ids.join(',')+')').catch(function(){return[]}).then(function(rs){var t={},seen={};
l.forEach(function(x){seen[x[0]]=Math.max(x[2],seen[x[0]]||0);t[x[1]]=t[x[1]]||{}});
rs.forEach(function(r){seen[r.note_key]=Math.max(+r.seconds||0,seen[r.note_key]||0);m[r.note_key]=r.chapter_id});
var o={};Object.keys(seen).forEach(function(k){var c=m[k];o[c]=(o[c]||0)+seen[k]});return o})})}).catch(function(){return{}})}
function calc(rows){var o={};rows.forEach(function(r){var k=r.kind,d=o[k]=o[k]||{ch:{},tt:{},fm:{},pp:{}};var c=d.ch[r.chapter_id]=d.ch[r.chapter_id]||{n:0,p:0};
var key=r.chapter_id+'|'+r.title;d.tt[key]=d.tt[key]||{tot:+r.tot||0,n:0,p:0,c:r.chapter_id};d.tt[key].n+=+r.n||0;d.tt[key].p+=+r.pts||0;d.pp[r.title]=1;
d.fm[r.fmt]=(d.fm[r.fmt]||0)+(+r.pts||0)});
Object.keys(o).forEach(function(k){var d=o[k];Object.keys(d.tt).forEach(function(x){var t=d.tt[x],c=d.ch[t.c];c.n+=Math.max(t.tot,t.n);c.p+=t.p*(t.tot>t.n&&t.n?t.tot/t.n:1)})});return o}
R.insights=function(p){var cid=+p.id,k=IS[cid]||'final',co=S.co[cid]||{},chs=S.chs.filter(function(c){return c.course_id==cid}).sort(function(a,b){return(a.no||0)-(b.no||0)}),ids=chs.map(function(c){return c.id});
var kk='ins:'+cid;
return Promise.all([B.rpc('course_insights',{p_course:cid}).then(function(r){var q=calc(r||[]);B.kv.set(kk,q);return q}).catch(function(){return B.kv.get(kk).then(function(v){return v||{}})}),
ids.length?study(ids):Promise.resolve({}),ids.length?B.cached('insa:'+cid,'practice_attempts?select=chapter_id,kind,score,total&user_id=eq.'+SB.uid()+'&chapter_id=in.('+ids.join(',')+')&limit=1000'):Promise.resolve([])]).then(function(z){
var q=z[0][k]||{ch:{},tt:{},fm:{},pp:{}},tm0=z[1],at=z[2]||[];
var tabs='<div class="chips">'+IK.map(function(x){return'<button class="chip'+(k==x[0]?' on':'')+'" data-a="insk" data-id="'+cid+'" data-k="'+x[0]+'">'+esc(B.am()?x[2]:x[1])+'</button>'}).join('')+'</div>';
var rows=chs.map(function(c){var d=q.ch[c.id]||{n:0,p:0};return{c:c,n:d.n,p:d.p}}).filter(function(r){return r.n>0}).sort(function(a,b){return b.n-a.n}),tot=rows.reduce(function(s,r){return s+r.n},0);
if(!rows.length)return{t:L('insights','Insights','ግንዛቤ')+' · '+B.nm(co),h:tabs+B.empty('chart',L('ins_empty','No exam data for this paper type yet.','ለዚህ የፈተና አይነት ገና መረጃ የለም።'))};
var pc=function(n){return Math.round(n*100/tot)},top=rows[0],top2=rows.slice(0,2).reduce(function(s,r){return s+r.n},0),npp=Object.keys(q.pp).length,hasP=rows.some(function(r){return Math.abs(r.p-r.n)>.01});
var h=tabs+'<div class="cd insc"><div class="sm" style="letter-spacing:.08em;text-transform:uppercase">'+esc(L('ins_start','Start with','ከዚህ ይጀምሩ'))+'</div><div class="ins-big">'+esc(B.nm(top.c))+'<span>'+pc(top.n)+'%</span></div><div class="sm">'+esc(L('ins_top','It carries more of the paper than any other chapter.','ከሌሎች ምዕራፎች የበለጠ ድርሻ አለው።'))+(rows.length>1?' '+esc(L('ins_top2','The top 2 chapters cover','ምርጥ 2 ምዕራፎች የሚሸፍኑት'))+' '+pc(top2)+'%.':'')+'</div>'
+'<div class="ins3"><div><b>'+npp+'</b><small>'+esc(L('ins_papers','papers analysed','የተተነተኑ ወረቀቶች'))+'</small></div><div><b>'+tot+'</b><small>'+esc(L('questions','questions','ጥያቄዎች'))+'</small></div><div><b>'+rows.length+'</b><small>'+esc(L('ins_chs','chapters tested','የተፈተኑ ምዕራፎች'))+'</small></div></div></div>'
+'<div class="cd"><b>'+esc(L('ins_every','Every chapter, by share of questions','ምዕራፍ በጥያቄ ድርሻ'))+'</b>'+rows.map(function(r,i){var a=at.filter(function(x){return x.chapter_id==r.c.id&&x.kind!='retry'}),sc=a.length?Math.round(a.reduce(function(s,x){return s+(x.total?x.score*100/x.total:0)},0)/a.length):null,s=tm0[r.c.id]||0;
return'<div class="insr"><i>'+(i+1)+'</i><div><div class="t"><span>'+esc(B.nm(r.c))+'</span><span>'+pc(r.n)+'%</span></div><div class="bar"><i style="width:'+pc(r.n)+'%"></i></div><small>'+r.n+' '+esc(L('questions','questions','ጥያቄዎች'))+(hasP?' · '+(Math.round(r.p*10)/10)+' pts':'')+'</small><small>⏱ '+(s?tm(s):'0')+' · ✍️ '+a.length+' '+esc(L('attempts','attempts','ሙከራዎች'))+(sc!=null?' · '+sc+'%':'')+'</small></div></div>'}).join('')+'</div>';
var fk=Object.keys(q.fm),ft=fk.reduce(function(s,f){return s+q.fm[f]},0);
if(ft>0)h+='<div class="cd"><b>'+esc(L('ins_made','What the paper is made of','ወረቀቱ የተሰራበት'))+'</b><div class="insb">'+fk.map(function(f,i){return'<i style="width:'+q.fm[f]*100/ft+'%;background:'+CL[i%CL.length]+'"></i>'}).join('')+'</div><div class="insl">'+fk.map(function(f,i){return'<span><i style="background:'+CL[i%CL.length]+'"></i>'+esc(f)+' '+Math.round(q.fm[f]*100/ft)+'%</span>'}).join('')+'</div></div>';
return{t:L('insights','Insights','ግንዛቤ')+' · '+B.nm(co),h:h}})};
A.insk=function(a){IS[+a.getAttribute('data-id')]=a.getAttribute('data-k');B.refreshView()};
A.insights=function(a){B.go('insights',{id:+a.getAttribute('data-id')})};
var rsu=R.subject;
R.subject=function(p){return Promise.resolve(rsu.apply(this,arguments)).then(function(r){if(r&&r.h!=null&&p&&p.id)r.h='<button class="li" data-a="insights" data-id="'+p.id+'"><div class="avt">📊</div><div class="b"><b>'+esc(L('insights','Insights','ግንዛቤ'))+'</b><small>'+esc(L('ins_sub','Which chapters matter most','የትኞቹ ምዕራፎች አስፈላጊ ናቸው'))+'</small></div>'+ic('chev')+'</button>'+r.h;return r})};

/* 8) detailed new-content notification */
var CU={max:0},KL={notes:['Notes','ማስታወሻ'],questions:['Questions','ጥያቄዎች'],practice:['Practice','ልምምድ'],mid:['Mid exam','የመካከለኛ ፈተና'],final:['Final exam','የማጠቃለያ ፈተና'],quiz:['Quiz','ጥያቄ'],mock:['Mock exam','ሞክ ፈተና']};
function trk(c){var t=c.tracks;if(SB.admin||!t||!S.track)return true;if(typeof t=='string')t=t.replace(/[{}"]/g,'').split(',');return t.indexOf('all')>=0||t.indexOf(S.track)>=0}
function seen(){CU.max&&ls('bdu_cu',CU.max)}
function news(){return B.cached('cu','content_updates?select=*&order=id.desc&limit=60').then(function(rows){CU.max=rows.length?rows[0].id:0;var s=ls('bdu_cu');
if(s==null){ls('bdu_cu',CU.max);return[]}return rows.filter(function(r){var c=S.co[r.course_id];return r.id>+s&&c&&trk(c)})}).catch(function(){return[]})}
var rh=R.home;
R.home=function(){return Promise.resolve(rh.apply(this,arguments)).then(function(r){if(!r||r.h==null)return r;return news().then(function(it){if(!it.length)return r;
var d=D.createElement('div');d.innerHTML=r.h;var o=d.querySelector('[data-a=updcontent]'),b=o&&o.closest('.ban');if(b)b.remove();
var am=B.am(),sh=it.slice(0,5);
var h='<div class="ban nwb"><div class="nwh">'+ic('download')+'<span>'+esc(L('content_new','New content is available','አዲስ ይዘት አለ'))+'</span></div>'+sh.map(function(x){var c=S.co[x.course_id]||{},ch=S.ch[x.chapter_id],ks=(x.kinds||[]).map(function(k){return(KL[k]||[k,k])[am?1:0]}).join(' · ');
return'<button class="nwi" data-a="chap" data-id="'+x.chapter_id+'"><b>'+esc(B.nm(c)||x.course_title)+'</b> · '+esc(ch?B.nm(ch):x.chapter_title)+'<small>'+esc(ks)+'</small></button>'}).join('')+(it.length>5?'<div class="sm" style="color:inherit">+'+(it.length-5)+' '+esc(L('more','more','ተጨማሪ'))+'</div>':'')
+'<div class="nwa"><button class="bt" data-a="'+(S.newContent?'updcontent':'nwok')+'">'+esc(S.newContent?T('update'):L('ok','OK'))+'</button></div></div>';
d.insertAdjacentHTML('afterbegin',h);r.h=d.innerHTML;return r})})};
A.nwok=function(){seen();B.refreshView()};
var uc=A.updcontent;A.updcontent=function(a){if(a&&a.tagName)seen();return uc.apply(this,arguments)};

/* 9) Me page */
function av(sz){var i=(S.prof&&S.prof.avatar!=null)?S.prof.avatar:0;return B.av?B.av(i,sz):'<div class="avt">'+ic('user')+'</div>'}
function tile(a,i,t,s,x){return'<button class="mtl" data-a="'+a+'"'+(x||'')+'><span class="mti">'+i+'</span><span><b>'+esc(t)+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</span></button>'}
var th0=function(){return ls('bdu_theme')||'auto'},SHT={
lang:function(){return'<h3>'+esc(T('language'))+'</h3><div class="chips"><button class="chip'+(I18N.lang=='en'?' on':'')+'" data-a="lang" data-v="en">English</button><button class="chip'+(I18N.lang=='am'?' on':'')+'" data-a="lang" data-v="am">አማርኛ</button></div>'},
theme:function(){return'<h3>'+esc(T('theme'))+'</h3><div class="chips">'+['auto','light','dark'].map(function(x){return'<button class="chip'+(th0()==x?' on':'')+'" data-a="theme" data-v="'+x+'">'+esc(T('theme_'+x))+'</button>'}).join('')+'</div>'},
col:function(){return'<h3>'+esc(T('colour'))+'</h3><div class="pal">'+B.PAL.map(function(p,i){return'<button class="dt'+(B.palIdx==i?' on':'')+'" data-a="pal" data-v="'+i+'" style="background:'+p.l+'" aria-label="'+esc(T('c_'+p.k))+'"></button>'}).join('')+'</div>'},
rem:function(){return'<h3>'+esc(T('daily_reminder'))+'</h3><div class="li" style="min-height:56px"><div class="b"><b>'+esc(T('daily_reminder'))+'</b></div><label class="sw"><input type="checkbox" data-a="rem"'+(ls('bdu_rem')&&JSON.parse(ls('bdu_rem'))?' checked':'')+'><i></i></label></div>'+(S.U&&S.U.info&&!S.U.info.notif?'<button class="bt gh" style="margin-top:8px" data-a="perm">'+ic('bell',20)+esc(T('enable_notif'))+'</button>':'')},
fld:function(){return'<h3>'+esc(L('field_study','Field of study','የትምህርት መስክ'))+'</h3><p class="sm">'+esc((S.prof&&S.prof.field_of_study)||'—')+'</p><button class="bt" data-a="field">'+esc(L('change','Change','ቀይር'))+'</button>'},
bio:function(){return'<h3>'+esc(L('about_me','About me','ስለ እኔ'))+'</h3><textarea id="bio" class="in" maxlength="150" rows="3" placeholder="'+esc(L('bio_ph','Write something short about yourself','ስለራስዎ አጭር ይጻፉ'))+'">'+esc((S.prof||{}).bio||'')+'</textarea><button class="bt" style="margin-top:10px" data-a="biosv">'+esc(T('save'))+'</button>'}};
A.msh=function(a){B.sheet(SHT[a.getAttribute('data-k')]())};
A.biosv=function(a){var e=$('#bio'),v=e?e.value.trim().slice(0,150):'';a.disabled=true;B.patch('profiles','id=eq.'+SB.uid(),{bio:v}).then(function(){S.prof.bio=v;B.close();B.refreshView()}).catch(function(){a.disabled=false;B.toast(T('err_server'))})};
A.open_fbadm=function(){B.go('fbadm')};
R.me=function(){var pr=S.prof||{},nm=pr.full_name||SB.name||'',ph=pr.phone||SB.phone||'',bg=SB.admin?'🛡️ Admin':(pr.is_premium||Object.keys(S.own||{}).length?'⭐ Premium':'🆓 Free'),lg=I18N.lang=='am'?'አማርኛ':'English',thn=T('theme_'+th0());
return B.rpc('my_coins').catch(function(){return 0}).then(function(c){
var h='<div class="mh"><div class="r"><button class="av" data-a="avpick" aria-label="avatar">'+av(60)+'<em>✏️</em></button><div style="min-width:0;flex:1"><div class="n">'+esc(nm)+'</div><div class="p allow-copy">'+esc(ph)+'</div><div class="cs">'+(pr.field_of_study?'<span>🎓 '+esc(pr.field_of_study)+'</span>':'')+'<span>'+esc(bg)+'</span></div></div></div>'
+'<button class="bio" data-a="msh" data-k="bio">'+(pr.bio?'“'+esc(pr.bio)+'”':'✏️ '+esc(L('bio_ph','Write something short about yourself','ስለራስዎ አጭር ይጻፉ')))+'</button>'
+'<div class="ts"><button data-a="open_lb">🏆 '+esc(L('leaderboard','Leaderboard','ደረጃ'))+'</button><button data-a="open_lb">🪙 '+(+c||0)+' '+esc(L('my_coins','My coins','ሳንቲሞቼ'))+'</button></div></div>'
+'<div class="mtg">'+tile('open_stats','📊',L('nav_stats','Stats','ስታትስቲክስ'))+tile('open_bm','🔖',L('bookmarks','Bookmarks','ዕልባቶች'))+tile('msh','🎓',L('field_study','Field of study','የትምህርት መስክ'),pr.field_of_study||'',' data-k="fld"')+tile('msh','🌐',L('language','Language','ቋንቋ'),lg,' data-k="lang"')+tile('msh','🌓',L('theme','Theme','ገጽታ'),thn,' data-k="theme"')+tile('msh','🎨',L('colour','Colour','ቀለም'),'',' data-k="col"')+tile('msh','⏰',L('daily_reminder','Daily study reminder','ዕለታዊ ማስታወሻ'),'',' data-k="rem"')+tile('refresh','🔄',L('check_updates','Check for updates','ዝማኔ ፈልግ'))+'</div>'
+(SB.admin?'<div class="mtg">'+tile('open_an','📈',L('analytics','Analytics','ትንታኔ'))+tile('open_admin','🛡️',L('admin','Admin','አስተዳዳሪ'))+tile('open_fbadm','💬',L('feedback_inbox','Feedback inbox','የአስተያየት ሳጥን'))+'</div>':'')
+'<button class="mtx" data-a="logout">'+ic('logout',18)+' '+esc(T('logout'))+'</button>';
return{t:T('nav_me'),h:h}})};
R.settings=function(){B.go('me',{},1);return{h:''}};
})();
