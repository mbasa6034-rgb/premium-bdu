(function(){
var W=window,D=document,B=W.BDU,T=B.T,esc=B.esc,S=B.S,A=B.A,R=B.R;
function L(k,en){var x=T(k);return x==k?en:x}
function fv(id){var e=D.getElementById(id);return e?e.value.trim():''}
function open(u){var a=D.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';D.body.appendChild(a);a.click();a.remove()}
var nat=B.nat;
B.nat=function(m){if(m&&(m.a=='dl'||m.a=='dlstatus'))return;return nat.apply(this,arguments)};
function newer(c){return !!(c&&c.update_url&&S.U&&S.U.info&&+c.build>S.U.info.b)}
function prompt(){var c=S.U.cfg;if(!newer(c))return;var k='bdu_upd_'+c.build;try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1')}catch(e){}
 B.dlg({title:L('update_title','Update available')+' · v'+(c.version||''),body:L('update_body','A new version is ready. Tap Download to get the APK from our Telegram channel, then install it.')+(c.changelog?'\n\n'+c.changelog:''),ok:L('download','Download'),cancel:L('later','Later'),onok:function(){open(c.update_url)}})}
function wait(n){if(S.U.cfg){prompt();return}if(n>0)setTimeout(function(){wait(n-1)},1000)}
B.on('info',function(){wait(15)});

R.changelog=function(){return B.get('app_config?select=*&id=eq.1').catch(function(){return[]}).then(function(r){var c=r[0]||{};
 var btn=c.update_url?'<button class="bt" data-a="upd" data-v="'+esc(c.update_url)+'" style="margin-top:12px">'+esc(L('download','Download'))+' v'+esc(c.version||'')+'</button>':'';
 return{t:T('changelog'),h:'<div class="cd nt" style="white-space:pre-wrap"><b>v'+esc(c.version||S.U.info.v)+'</b><br>'+esc((B.am()&&c.changelog_am)||c.changelog||T('empty_changelog'))+'</div>'+btn}})};
A.upd=function(a){open(a.getAttribute('data-v'))};

R.adm_rel=function(){return B.get('app_config?select=*&id=eq.1').catch(function(){return[]}).then(function(r){var c=r[0]||{};
 var f=function(id,lab,val,type){return'<label class="lb" for="'+id+'">'+esc(lab)+'</label><input class="in" id="'+id+'" type="'+(type||'text')+'" value="'+esc(val==null?'':val)+'">'};
 var ta=function(id,lab,val){return'<label class="lb" for="'+id+'">'+esc(lab)+'</label><textarea class="in" id="'+id+'">'+esc(val||'')+'</textarea>'};
 return{t:T('adm_release'),h:'<div class="cd">'+f('r_v','Version',c.version)+f('r_b','Build number',c.build,'number')+f('r_u','Telegram APK link (https://t.me/…)',c.update_url)+ta('r_c',"What's new (English)",c.changelog)+ta('r_ca',"What's new (Amharic)",c.changelog_am)+'<button class="bt" data-a="rsave">'+esc(T('save'))+'</button></div><p class="sm">Upload the APK to your Telegram channel, paste its link here, then save. Users are notified when the build number goes up.</p>'}})};
A.rsave=function(){var c={id:1,version:fv('r_v'),build:+fv('r_b')||0,update_url:fv('r_u'),changelog:fv('r_c'),changelog_am:fv('r_ca')||null},cur=0;
 if(c.update_url&&!/^https:\/\//.test(c.update_url))return B.toast('Link must start with https://');
 B.get('app_config?select=build&id=eq.1').catch(function(){return[]}).then(function(r){cur=(r[0]||{}).build||0;return B.post('app_config?on_conflict=id',c,'resolution=merge-duplicates,return=minimal')}).then(function(){
  if(c.update_url&&c.build>cur)return B.post('events',{type:'release',data:{version:c.version}},'return=minimal').catch(function(){});
 }).then(function(){B.toast(T('saved'));B.refreshView()}).catch(function(){B.toast(T('err_server'))})};
})();
