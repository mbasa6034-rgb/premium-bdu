(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
R.tools=wrap(R.tools,function(r){if(!r||r.h==null)return r;var b='<button class="li" data-a="fb"><div class="avt">'+ic('edit')+'</div><div class="b"><b>'+esc(L('send_feedback','Send feedback'))+'</b></div>'+ic('chev')+'</button>';
 if(SB.admin)b+='<button class="li" data-a="fbadm"><div class="avt">'+ic('bell')+'</div><div class="b"><b>'+esc(L('feedback_inbox','Feedback inbox'))+'</b></div>'+ic('chev')+'</button>';
 r.h=b+r.h;return r});
A.fb=function(){B.go('fb')};
R.fb=function(){return B.get('feedback?select=message,reply,created_at&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=20').catch(function(){return[]}).then(function(rows){
 return{t:L('send_feedback','Send feedback'),h:'<textarea class="in" id="fbm" rows="6" maxlength="1000" placeholder="'+esc(L('fb_ph','Write your comment or idea...'))+'" style="min-height:140px"></textarea><button class="bt gd" style="margin-top:12px" data-a="fbsend">'+ic('send',20)+esc(L('send','Send'))+'</button>'+rows.map(function(f){return'<div class="cd"><div class="sm">'+B.date(f.created_at)+'</div><div style="margin:6px 0;white-space:pre-wrap">'+esc(f.message)+'</div>'+(f.reply?'<div class="nt" style="white-space:pre-wrap">↩ '+esc(f.reply)+'</div>':'')+'</div>'}).join('')}})};
A.fbsend=function(a){var m=((B.$('#fbm')||{}).value||'').trim();if(!m)return B.toast(L('fb_empty','Write something first'));a.disabled=true;
 B.post('feedback',{user_id:SB.uid(),name:(S.prof&&S.prof.full_name)||'',phone:(S.prof&&S.prof.phone)||'',message:m},'return=minimal').then(function(){B.toast(L('fb_sent','Sent. Thank you!'));B.go('fb',{},1)}).catch(function(){a.disabled=false;B.toast(T('err_server'))})};
R.fbadm=function(){return B.get('feedback?select=*&order=created_at.desc&limit=100').catch(function(){return[]}).then(function(rows){
 return{t:L('feedback_inbox','Feedback inbox'),h:rows.length?rows.map(function(f){return'<div class="cd"><div class="row"><b>'+esc(f.name||'—')+'</b><span class="sm">'+esc(f.phone||'')+'</span></div><div style="margin:8px 0;white-space:pre-wrap">'+esc(f.message)+'</div>'+(f.reply?'<div class="nt" style="white-space:pre-wrap">↩ '+esc(f.reply)+'</div>':'')+'<button class="bt gh sm" style="margin-top:8px" data-a="fbreply" data-id="'+f.id+'">'+esc(L('reply','Reply'))+'</button></div>'}).join(''):B.empty('bell',L('empty_fb','No feedback yet'))}})};
A.fbadm=function(){B.go('fbadm')};
A.fbreply=function(a){S.fbid=a.getAttribute('data-id');B.go('fbreply')};
R.fbreply=function(){return{t:L('reply','Reply'),h:'<textarea class="in" id="fbr" rows="5" style="min-height:120px"></textarea><button class="bt gd" style="margin-top:12px" data-a="fbsave">'+ic('send',20)+esc(L('send','Send'))+'</button>'}};
A.fbsave=function(a){var t=((B.$('#fbr')||{}).value||'').trim();if(!t)return B.toast(L('fb_empty','Write something first'));a.disabled=true;
 B.fn('fb-reply',{id:+S.fbid,reply:t}).then(function(){B.toast(L('saved','Saved'));B.go('fbadm',{},1)}).catch(function(){a.disabled=false;B.toast(T('err_server'))})};
})();
