(function(){
var W=window,D=document,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic,$=B.$;
function L(k,en){var x=T(k);return x==k?en:x}
function fv(id){var e=$('#'+id);return e?e.value.trim():''}
var ent=0,H=D.documentElement;
W.addEventListener('loggedin',function(e){if(ent)e.stopImmediatePropagation();else ent=1},true);
W.addEventListener('loggedout',function(){ent=0;H.classList.remove('boot')});
try{var s=JSON.parse(localStorage.getItem('bdu_s')||'null');
if(s&&s.a&&(s.n||s.adm)){H.classList.add('boot');SB.t=s.a;SB.phone=s.p;SB.name=s.n||'';SB.admin=!!s.adm;W.BDU_ADMIN=SB.admin;
D.addEventListener('DOMContentLoaded',function(){ent=0;W.dispatchEvent(new Event('loggedin'))})}}catch(e){}
var rt=0;
B.cached=function(k,q){return B.kv.get('c:'+k).then(function(v){
var f=B.get(q).then(function(j){B.kv.set('c:'+k,j);if(v!=null&&JSON.stringify(j)!==JSON.stringify(v)){clearTimeout(rt);rt=setTimeout(function(){S.load().then(function(){B.refreshView()})},400)}return j});
if(v!=null){f.catch(function(){});return v}return f.catch(function(){return[]})})};
var st=D.createElement('style');
st.textContent='html.boot #au{display:none!important}.au-m{font-size:0!important;color:transparent!important;background:url(icon.png) center/cover no-repeat!important}*{-webkit-tap-highlight-color:transparent}#mn{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.li,.cd{box-shadow:none;contain:layout style}button,.li{touch-action:manipulation;transition:transform .12s,background-color .15s,opacity .15s}.li:active,.bt:active,.ib:active{transform:scale(.97)}.ib{width:42px;height:42px;border-radius:50%;display:grid;place-items:center}.ib:active{background:var(--bg)}#nv button.on::before{content:"";position:absolute;top:0;width:28px;height:3px;border-radius:0 0 3px 3px;background:var(--pr)}#nv button{transition:color .15s}.mehd{background:linear-gradient(135deg,var(--pr),#0b1030);color:#fff;border-radius:20px;padding:18px;margin-bottom:14px}.mehd .allow-copy{opacity:.85;font-size:14px}.mech{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.mech span{background:rgba(255,255,255,.16);border-radius:99px;padding:5px 11px;font-size:12px;font-weight:600}.sec{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--sub);margin:18px 4px 8px}details.fd{background:var(--cd);border:1px solid var(--ln);border-radius:var(--r);margin-bottom:8px;overflow:hidden}details.fd>summary{list-style:none;display:flex;align-items:center;gap:12px;min-height:64px;padding:12px 16px;font-weight:700}details.fd>summary::-webkit-details-marker{display:none}details.fd>summary .ch{margin-inline-start:auto;transition:transform .2s}details.fd[open]>summary .ch{transform:rotate(90deg)}details.fd .in2{padding:0 10px 10px}details.fd .li{border-radius:12px;box-shadow:none;margin-bottom:6px;background:var(--bg)}.dlw{display:flex;justify-content:flex-end;margin-bottom:6px}.dlc,.dlb{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--okb);color:var(--ok);font-size:14px;font-weight:800;line-height:1;padding:0;border:0}.dlb{width:20px;height:20px;font-size:12px}';
D.head.appendChild(st);
function dls(id){var c=S.chs.filter(function(x){return x.course_id==id&&S.chOpen(x)});return c.length>0&&c.every(function(x){return S.dl[x.id]})}
R.subject=(function(o){return function(p){return Promise.resolve(o.apply(this,arguments)).then(function(r){if(!r||r.h==null)return r;
r.h=r.h.replace(/<button class="bt gh" style="margin-bottom:12px" data-a="dlall"[\s\S]*?<\/button>/,'');
r.h=(dls(p.id)?'<div class="dlw"><button class="dlc" data-a="dlrm" data-id="'+p.id+'" aria-label="'+esc(L('remove','Remove'))+'">✓</button></div>':'<button class="bt gh" style="margin-bottom:12px" data-a="dlall" data-id="'+p.id+'">'+ic('download',20)+esc(L('download_all','Download for offline'))+'</button>')+r.h;return r})}})(R.subject);
A.dlrm=function(a){var id=+a.getAttribute('data-id');B.confirm(L('remove_dl','Remove download?'),L('remove_dl_q','The offline copy will be deleted from this phone.'),L('remove','Remove'),1).then(function(y){if(!y)return;
Promise.all(S.chs.filter(function(x){return x.course_id==id}).map(function(x){delete S.dl[x.id];return B.kv.del('ch:'+x.id)})).then(function(){return B.kv.del('sdl:'+id)}).then(function(){B.refreshView()})})};
var raf=0,mn=$('#mn');
function mark(){raf=0;[].forEach.call(mn.querySelectorAll('[data-a=subj]'),function(b){if(b.querySelector('.dlb'))return;if(dls(b.getAttribute('data-id'))){var f=b.querySelector('.f'),h='<span class="dlb">✓</span>';f?f.insertAdjacentHTML('afterbegin',h):b.insertAdjacentHTML('beforeend',h)}})}
if(mn)new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(mark)}).observe(mn,{childList:true});
var on=R.note;
R.note=function(p){var r=on(p);r.h='<button class="bt gh sm" data-a="nsum" style="margin-bottom:10px">'+ic('star',18)+esc(L('summarize','Summarize with AI'))+'</button><div id="nsr"></div>'+r.h;return r};
A.nsum=function(a){if(!B.canAI())return B.aiNoPremium();var d=D.querySelector('#mn .nt'),el=$('#nsr'),tx=(d?d.textContent:'').replace(/\s+/g,' ').slice(0,7000);if(!tx)return;
el.innerHTML='<div class="sk"></div>';a.disabled=true;
B.fn('ai',{action:'ask',q:'Summarize these study notes in short clear bullet points. Keep key formulas and definitions:\n\n'+tx,context:'',mode:'detail',lang:W.I18N.lang}).then(function(r){B.aiShow(el,r.text||'')}).catch(function(e){if(e&&e.s==403)return B.aiNoPremium();el.innerHTML='<div class="sm">'+esc(L('ai_fail','AI is unavailable right now. Try again.'))+'</div>'}).then(function(){a.disabled=false})};
function it(a,i,k,en,x){return'<button class="li" data-a="'+a+'"><div class="avt">'+ic(i)+'</div><div class="b"><b>'+esc(L(k,en))+'</b></div>'+(x||ic('chev'))+'</button>'}
function fd(i,t,body){return'<details class="fd"><summary><div class="avt">'+ic(i)+'</div>'+esc(t)+'<span class="ch">'+ic('chev',20)+'</span></summary><div class="in2">'+body+'</div></details>'}
R.tools=function(){var un=S.unread?'<i class="bdg er">'+S.unread+'</i>':'';
var tools=it('open_calc','grid','calc','Scientific calculator')+it('open_units','tag','units','Unit converter')+it('open_sci','grid','sci_units','Science unit converter')+it('open_formulas','edit','formulas','Formula sheet')+it('open_gpa','chart','gpa','GPA calculator')+it('open_grade','star','grade','Grade planner')+it('open_plan','clock','plan','Exam countdown & plan');
var study=it('open_prog','chart','progress','Progress')+it('open_cards','edit','flashcards','Flashcards')+it('cardgen','star','ai_cards','AI flashcards')+it('weak','chart','weak_topics','Weak topics');
var h=fd('grid',L('tools_folder','Tools'),tools)+fd('book',L('study_folder','Study'),study)+'<div class="sec">'+esc(L('more','More'))+'</div>'+it('open_notices','bell','ads_board','Ads board',un)+it('open_search','search','search','Search')+it('open_bm','bookmark','bookmarks','Bookmarks')+it('open_buy','crown','nav_premium','Premium')+it('open_log','list','changelog','Changelog')+it('open_a11y','eye','a11y','Accessibility')+it('fb','edit','send_feedback','Send feedback')+it('open_contact','send','contact_us','Contact us');
if(SB.admin)h+='<div class="sec">'+esc(L('admin','Admin'))+'</div>'+it('open_an','star','analytics','Analytics')+it('open_keys','shield','ai_keys','AI API keys');
h+='<div class="sec"></div>'+it('open_about','info','about_us','About us')+it('open_terms','file','terms','Terms')+it('open_priv','shield','privacy','Privacy')+'<p class="sm" style="text-align:center;margin:16px 0">v'+esc(S.U.info.v||'')+'</p>';
return{t:L('menu','Menu'),h:h}};
var om=R.me;
R.me=function(){return Promise.resolve(om.apply(this,arguments)).then(function(r){var pr=S.prof||{},m=(r.h||'').match(/<button data-a="avpick"[^>]*>[\s\S]*?<\/button>/),nm=pr.full_name||SB.name||'',ph=pr.phone||SB.phone||'',pm=SB.admin?'Admin':(pr.is_premium||Object.keys(S.own||{}).length?'⭐ Premium':'Free'),sg=R.settings();
r.h='<div class="mehd"><div class="row">'+(m?m[0]:'')+'<div style="flex:1;min-width:0;margin-inline-start:14px"><b style="font-size:19px;display:block">'+esc(nm)+'</b><div class="allow-copy">'+esc(ph)+'</div></div></div><div class="mech">'+(pr.campus?'<span>🏫 '+esc(pr.campus)+'</span>':'')+(pr.field_of_study?'<span>🎓 '+esc(pr.field_of_study)+'</span>':'')+'<span>'+esc(pm)+'</span></div></div>'+it('avpick','user','change_avatar','Change profile picture')+it('open_stats','chart','nav_stats','Stats')+it('open_bm','bookmark','bookmarks','Bookmarks')+'<div class="sec">'+esc(L('settings','Settings'))+'</div>'+sg.h+(SB.admin?'<div class="sec">'+esc(L('admin','Admin'))+'</div>'+it('open_an','star','analytics','Analytics')+it('open_admin','shield','admin','Admin'):'')+'<button class="bt dn" style="margin-top:16px" data-a="logout">'+ic('logout',20)+esc(T('logout'))+'</button>';return r})};
var rs=A.rsave;
A.rsave=function(a){var u=fv('r_u'),b=fv('r_b'),c=fv('r_c'),ca=fv('r_ca'),v=fv('r_v');rs(a);if(!u&&!c)return;var key=b+'|'+u+'|'+c;
B.kv.get('relann').then(function(o){if(o==key)return;setTimeout(function(){B.fn('announce',{title:'🚀 New update '+v,title_am:'🚀 አዲስ ዝማኔ '+v,body:c||'A new version is available. Open the app to update.',body_am:ca||null,pinned:false}).then(function(){B.kv.set('relann',key)}).catch(function(){})},1500)})};
B.askNotif=function(){if(S.U.info.notif)return;var t=+localStorage.getItem('bdu_na')||0;if(Date.now()-t<2592e5)return;localStorage.setItem('bdu_na',Date.now());
B.dlg({title:T('notif_title'),body:T('notif_why'),ok:T('allow'),cancel:T('later'),onok:A.perm})};
var ft=null;
function reg(){if(!ft||!SB.t)return;B.post('device_tokens?on_conflict=token',{token:ft,user_id:SB.uid(),language:W.I18N.lang,updated_at:new Date().toISOString()},'resolution=merge-duplicates,return=minimal').catch(function(){})}
B.on('fcm',function(m){ft=m.token;reg()});
W.addEventListener('loggedin',function(){setTimeout(reg,2500)});
W.addEventListener('langchange',reg);
var n=0;
function poll(){if(D.hidden||!SB.t||!ent)return;var u=S.unread||0;S.checkUnread().then(function(){if((S.unread||0)>u)B.toast(L('new_notice','📣 New announcement'))}).catch(function(){});if(++n%3==0)S.checkAll(false)}
setInterval(poll,60000);D.addEventListener('visibilitychange',function(){if(!D.hidden)poll()});
})();
