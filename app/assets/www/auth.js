(function(){
var U='https://gpqmzioipdpgfwymjjfp.supabase.co';
var K='sb_publishable_hA9Shuy0QkhkX-VN0Ymzzw_yYMUegyW';
var S=null,boot=false,fresh=false,cur=null,keep={},$=function(i){return document.getElementById(i)},tt=function(k){return I18N.t(k)},tx=function(k,e){var v=tt(k);return v&&v!==k?v:e};
window.SB={U:U,K:K,t:null,phone:'',admin:false,name:''};
function did(){var d=window.DEVICE_ID;if(!d||d=='unknown'){try{d=localStorage.getItem('bdu_dev');if(!d){d='w'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('bdu_dev',d)}}catch(e){d='unknown'}}return d}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function secure(on){try{window.Native&&Native.postMessage('secure:'+(on?'on':'off'))}catch(e){}}
function uid(){try{return JSON.parse(atob(S.a.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub}catch(e){return ''}}
SB.uid=uid;
var st=document.createElement('style');
st.textContent="#au{position:fixed;inset:0;z-index:99;overflow:auto;background:#F4F5FB;color:#141A52;display:flex;flex-direction:column;padding:calc(20px + env(safe-area-inset-top)) 24px calc(24px + env(safe-area-inset-bottom));font-family:'Inter','Noto Sans Ethiopic',system-ui,sans-serif}#au.dk{background:#141A52;color:#fff}.au-l{align-self:flex-end;display:flex;background:rgba(127,135,190,.2);border-radius:99px;padding:4px}.au-l button{min-height:40px;padding:0 16px;border-radius:99px;font-weight:700;font-size:13px;color:inherit;opacity:.8}.au-l button.on{background:#fff;color:#141A52;opacity:1}.au-c{flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;max-width:420px;width:100%;margin:0 auto;padding:16px 0}.au-m{width:72px;height:72px;border-radius:20px;background:#E8A317;color:#141A52;font-size:40px;font-weight:800;display:grid;place-items:center}#au h1{font-size:30px;line-height:1.2;font-weight:800}#au p{font-size:16px;line-height:1.5;opacity:.8}#au label{font-size:13px;font-weight:600;margin-top:4px}#au input,#au select{width:100%;min-height:52px;padding:0 14px;border:1.5px solid #D5D9EA;border-radius:14px;background:#fff;color:#141A52;font:inherit;font-size:16px;outline:0;-webkit-user-select:text;user-select:text}#au input:focus,#au select:focus{border-color:#27338F}.au-b{width:100%;min-height:52px;border-radius:14px;font-weight:700;font-size:16px;background:#27338F;color:#fff;margin-top:6px}.au-b.w{background:#fff;color:#141A52}.au-b.o{background:none;border:1.5px solid #8C94D6;color:#fff}.au-b:disabled{opacity:.6}.au-t{min-height:48px;color:#27338F;font-weight:700;font-size:15px}#au-er{color:#B3261E;font-size:14px;min-height:20px}";
document.head.appendChild(st);
var ov=document.createElement('div');ov.id='au';document.body.appendChild(ov);
function api(path,body,tok){var h={'apikey':K,'Content-Type':'application/json'};if(tok)h['Authorization']='Bearer '+tok;
 return fetch(U+path,{method:'POST',headers:h,body:JSON.stringify(body)}).then(function(r){return r.json().catch(function(){return null}).then(function(j){return {ok:r.ok,s:r.status,j:j}})})}
function rest(q,retry){return fetch(U+'/rest/v1/'+q,{headers:{apikey:K,Authorization:'Bearer '+S.a}}).then(function(r){
 if(r.status==401&&!retry)return SB.refresh().then(function(ok){if(ok)return rest(q,1);throw 0});
 if(!r.ok)throw r.status;return r.json()})}
function persist(){try{localStorage.setItem('bdu_s',JSON.stringify(S))}catch(e){}}
function save(j,p){S={a:j.access_token,r:j.refresh_token,p:p,adm:S&&S.adm,n:S&&S.n};SB.t=j.access_token;SB.phone=p;persist()}
function er(m){var e=$('au-er');if(e)e.textContent=m||''}
function setAdmin(b){window.BDU_ADMIN=b;SB.admin=b;
 if(b&&!window._adm){window._adm=1;['contextmenu','copy','cut','dragstart','selectstart'].forEach(function(e){document.addEventListener(e,function(x){if(window.BDU_ADMIN)x.stopImmediatePropagation()},true)})}
 var s=$('au-adm');if(b&&!s){s=document.createElement('style');s.id='au-adm';s.textContent='*{-webkit-user-select:text!important;user-select:text!important}';document.head.appendChild(s)}if(!b&&s)s.remove()}
function logout(m,quiet){if(!quiet&&S)api('/rest/v1/rpc/log_event',{p_type:'logout'},S.a).catch(function(){});
 try{localStorage.removeItem('bdu_s')}catch(e){}S=null;SB.t=null;SB.name='';setAdmin(false);
 window.dispatchEvent(new Event('loggedout'));ov.style.display='flex';if(m){form('in');er(m)}else welcome()}
SB.logout=function(){logout('')};
SB.refresh=function(){if(!S)return Promise.resolve(false);
 return api('/auth/v1/token?grant_type=refresh_token',{refresh_token:S.r}).then(function(x){
  if(x.ok&&x.j.access_token){save(x.j,S.p);return true}
  if(x.s==400||x.s==401)logout(tt('err_again'),true);return false})};
function lsw(){return '<div class="au-l">'+['en','am'].map(function(l){return '<button data-l="'+l+'" class="'+(I18N.lang==l?'on':'')+'">'+(l=='en'?'EN':'አማ')+'</button>'}).join('')+'</div>'}
function grab(){['ph','pw','pw2','nm','cp','fd'].forEach(function(i){var e=$(i);if(e)keep[i]=e.value})}
function put(){for(var i in keep){var e=$(i);if(e)e.value=keep[i]}}
ov.addEventListener('click',function(e){var b=e.target.closest('[data-l]');if(!b||!cur)return;grab();I18N.set(b.getAttribute('data-l'));cur();put()});
function welcome(){cur=welcome;ov.className='dk';
 ov.innerHTML=lsw()+'<div class="au-c"><div class="au-m">B</div><h1>BDU PREMIUM</h1><p>'+esc(tt('tagline'))+'</p></div><button class="au-b w" id="w1">'+esc(tt('login'))+'</button><button class="au-b o" id="w2">'+esc(tt('create_account'))+'</button>';
 $('w1').onclick=function(){form('in')};$('w2').onclick=function(){form('up')}}
var CAMPUS=['Salam Campus','Peda Campus','Zenzelma Campus','Yibab Campus'],FIELDS=['Freshman','Natural Science (1st Semester)','Social Science (1st Semester)','Pre-Engineering (2nd Semester)','Other Natural Science (2nd Semester)','Other Social Science (2nd Semester)'];
function pick(id,list){if(!list.length)return '<input id="'+id+'" type="text" maxlength="80">';
 return '<select id="'+id+'"><option value="">'+esc(tt('choose'))+'</option>'+list.map(function(v){return '<option value="'+esc(v)+'">'+esc(v)+'</option>'}).join('')+'</select>'}
function form(m){cur=function(){form(m)};ov.className='';try{localStorage.setItem('bdu_seen','1')}catch(e){}
 var up=m=='up';
 var reg=up?'<label for="pw2">'+esc(tx('confirm_password','Confirm password'))+'</label><input id="pw2" type="password" autocomplete="new-password" placeholder="'+esc(tt('password_hint'))+'"><label for="nm">'+esc(tt('full_name'))+'</label><input id="nm" type="text" maxlength="80" autocomplete="name"><label for="cp">'+esc(tt('campus'))+'</label>'+pick('cp',CAMPUS)+'<label for="fd">'+esc(tt('field'))+'</label>'+pick('fd',FIELDS):'';
 ov.innerHTML=lsw()+'<div class="au-c"><div class="au-m">B</div><h1>'+esc(tt(up?'create_account':'login'))+'</h1><p>'+esc(tt(up?'signup_sub':'login_sub'))+'</p><label for="ph">'+esc(tt('phone'))+'</label><input id="ph" type="tel" inputmode="numeric" maxlength="10" placeholder="09XXXXXXXX"><label for="pw">'+esc(tt('password'))+'</label><input id="pw" type="password" autocomplete="'+(up?'new-password':'current-password')+'" placeholder="'+esc(tt('password_hint'))+'">'+reg+'<div id="au-er" role="alert"></div><button class="au-b" id="go">'+esc(tt(up?'create_account':'login'))+'</button><button class="au-t" id="au-sw">'+esc(tt(up?'have_account':'create_account'))+'</button>'+(up?'':'<button class="au-t" id="au-fp">'+esc(tt('forgot'))+'</button>')+'</div>';
 put();
 $('au-sw').onclick=function(){grab();form(up?'in':'up');put()};if(!up)$('au-fp').onclick=function(){grab();reset()};
 $('go').onclick=function(){var p=$('ph').value.trim(),w=$('pw').value,w2='',n='',c='',f='';
  if(!/^0[79]\d{8}$/.test(p))return er(tt('err_phone'));
  if(w.length<6)return er(tt('err_pass'));
  if(up){w2=$('pw2').value;n=$('nm').value.trim();c=$('cp').value.trim();f=$('fd').value.trim();
   if(w2!==w)return er(tx('err_match','Passwords do not match'));
   if(n.length<2)return er(tt('err_name'));
   if(!c||!f)return er(tt('err_pick'));}
  er(tt('wait'));$('go').disabled=true;
  api(up?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{email:p+'@bdupremium.app',password:w}).then(function(x){
   if(!(x.ok&&x.j&&x.j.access_token)){$('go').disabled=false;var g=String((x.j&&(x.j.msg||x.j.error_description||x.j.message))||'');return er(/already/i.test(g)?tt('err_exists'):/invalid/i.test(g)?tt('err_creds'):tt('err_server'))}
   S=null;save(x.j,p);fresh=true;boot=false;
   if(!up)return after();
   return api('/rest/v1/rpc/save_registration',{p_name:n,p_campus:c,p_field:f,p_lang:I18N.lang},S.a).then(function(r){if(r.ok){SB.name=n;S.n=n;persist()}return after()});
  }).catch(function(){$('go').disabled=false;er(tt('err_net'))})}}
function reset(){cur=reset;ov.className='';
 ov.innerHTML=lsw()+'<div class="au-c"><div class="au-m">B</div><h1>'+esc(tt('forgot_title'))+'</h1><p>'+esc(tt('forgot_sub'))+'</p><label for="ph">'+esc(tt('phone'))+'</label><input id="ph" type="tel" inputmode="numeric" maxlength="10" placeholder="09XXXXXXXX"><label for="rc">'+esc(tt('reset_code'))+'</label><input id="rc" type="text" inputmode="numeric" maxlength="8" autocomplete="one-time-code"><label for="pw">'+esc(tt('new_password'))+'</label><input id="pw" type="password" autocomplete="new-password" placeholder="'+esc(tt('password_hint'))+'"><div id="au-er" role="alert"></div><button class="au-b" id="go">'+esc(tt('save'))+'</button><button class="au-t" id="au-bk">'+esc(tt('back'))+'</button></div>';
 put();$('au-bk').onclick=function(){form('in')};
 $('go').onclick=function(){var p=$('ph').value.trim(),c=$('rc').value.trim(),w=$('pw').value;
  if(!/^0[79]\d{8}$/.test(p))return er(tt('err_phone'));if(!/^\d{8}$/.test(c))return er(tt('err_code'));if(w.length<6)return er(tt('err_pass'));
  er(tt('wait'));$('go').disabled=true;
  fetch(U+'/functions/v1/account',{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify({a:'use_reset',phone:p,code:c,password:w})}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{ok:r.ok,j:j}})}).then(function(x){$('go').disabled=false;if(x.ok){form('in');er(tt('reset_done'))}else er(tt(x.j&&x.j.error=='rate'?'err_rate':'err_code'))}).catch(function(){$('go').disabled=false;er(tt('err_net'))})}}
function chk(){if(!S||!SB.t)return;api('/rest/v1/rpc/claim_device',{p_device:did()},S.a).then(function(x){if(x.ok&&x.j!==true)logout(tt('err_device'),true)}).catch(function(){})}
SB.chk=chk;setInterval(chk,300000);
function loading(){cur=null;ov.className='';ov.innerHTML='<div class="au-c" style="align-items:center"><div class="au-m">B</div></div>'}
function offline(){SB.name=(S&&S.n)||'';setAdmin(!!(S&&S.adm));ov.style.display='none';window.dispatchEvent(new Event('loggedin'))}
function done(){ov.style.display='none';setAdmin(SB.admin);if(fresh){fresh=false;api('/rest/v1/rpc/log_event',{p_type:'login'},S.a).catch(function(){})}window.dispatchEvent(new Event('loggedin'))}
function after(){
 api('/rest/v1/rpc/claim_device',{p_device:did()},S.a).then(function(x){
  if(!x.ok)return boot?offline():(ov.style.display='flex',er(tt('err_server')));
  if(x.j!==true)return logout(tt('err_device'),true);
  return rest('profiles?select=full_name,is_admin&id=eq.'+uid()).then(function(a){
   var p=a[0]||{};SB.admin=!!p.is_admin;SB.name=p.full_name||'';S.adm=SB.admin;S.n=SB.name;persist();
   if(!SB.admin&&!p.full_name)return profileForm();
   done()})
 }).catch(function(){if(boot)offline();else er(tt('err_net'))})}
function profileForm(){cur=profileForm;ov.style.display='flex';ov.className='';
 ov.innerHTML=lsw()+'<div class="au-c"><h1>'+esc(tt('complete_title'))+'</h1><p>'+esc(tt('complete_sub'))+'</p><label for="nm">'+esc(tt('full_name'))+'</label><input id="nm" type="text" maxlength="80" autocomplete="name"><label for="cp">'+esc(tt('campus'))+'</label>'+pick('cp',CAMPUS)+'<label for="fd">'+esc(tt('field'))+'</label>'+pick('fd',FIELDS)+'<div id="au-er" role="alert"></div><button class="au-b" id="sv">'+esc(tt('save'))+'</button></div>';
 put();
 $('sv').onclick=function(){var n=$('nm').value.trim(),c=$('cp').value.trim(),f=$('fd').value.trim();
  if(n.length<2)return er(tt('err_name'));if(!c||!f)return er(tt('err_pick'));
  er(tt('wait'));$('sv').disabled=true;
  api('/rest/v1/rpc/save_registration',{p_name:n,p_campus:c,p_field:f,p_lang:I18N.lang},S.a).then(function(x){
   if(x.ok){SB.name=n;S.n=n;persist();done()}else{$('sv').disabled=false;er(tt('err_server'))}
  }).catch(function(){$('sv').disabled=false;er(tt('err_net'))})}}
function start(){var s=null;try{s=localStorage.getItem('bdu_s')}catch(e){}
 if(!s){var seen=null;try{seen=localStorage.getItem('bdu_seen')}catch(e){}seen?form('in'):welcome();return}
 S=JSON.parse(s);SB.t=S.a;SB.phone=S.p;boot=true;loading();
 api('/auth/v1/token?grant_type=refresh_token',{refresh_token:S.r}).then(function(x){
  if(x.ok&&x.j&&x.j.access_token){save(x.j,S.p);after()}
  else if(x.s==400||x.s==401)logout(tt('err_again'),true);
  else offline()}).catch(offline)}
if(window.DEVICE_ID)start();else window.addEventListener('deviceready',start);
})();
