(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
var FIELDS=['Freshman','Natural Science (1st Semester)','Social Science (1st Semester)','Pre-Engineering (2nd Semester)','Other Natural Science (2nd Semester)','Other Social Science (2nd Semester)'];
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
function fieldRow(){return'<div class="cd"><h3>'+esc(L('field_study','Field of study'))+'</h3><div class="sm">'+esc((S.prof&&S.prof.field_of_study)||'—')+'</div><button class="bt gh sm" style="margin-top:10px" data-a="field">'+esc(L('change','Change'))+'</button></div>'}
R.settings=wrap(R.settings,function(r){if(r&&r.h!=null)r.h=fieldRow()+r.h;return r});
R.home=wrap(R.home,function(r){if(r&&r.h!=null)r.h+='<div class="cd sm">'+esc(L('sem2_soon','2nd semester courses — coming soon'))+'</div>';return r});
R.field=function(){return{t:L('field_study','Field of study'),h:FIELDS.map(function(f){var on=S.prof&&S.prof.field_of_study==f;return'<button class="li'+(on?' on':'')+'" data-a="setfield" data-v="'+esc(f)+'"><div class="b"><b>'+esc(f)+'</b></div>'+(on?ic('check',20):ic('chev'))+'</button>'}).join('')}};
A.field=function(){B.go('field')};
function save(f){var u=SB.uid(),old=S.track;B.get('field_tracks?select=track&field_of_study=eq.'+encodeURIComponent(f)).catch(function(){return[]}).then(function(r){var tr=r[0]?r[0].track:'',body={field_of_study:f};
 if(old=='natural'&&tr!=old&&!SB.admin)body.is_premium=false;
 return B.patch('profiles','id=eq.'+u,body).then(function(){S.prof.field_of_study=f;if('is_premium' in body)S.prof.is_premium=false;S.track=tr;B.toast(L('saved','Saved'));B.go('settings',{},1)})}).catch(function(){B.toast(T('err_server'))})}
A.setfield=function(a){var f=a.getAttribute('data-v');if(S.prof&&S.prof.field_of_study==f)return B.toast(L('saved','Saved'));
 B.dlg({title:L('field_study','Field of study'),body:L('field_warn','Changing from natural science removes blanket premium. You can still buy each subject. Continue?'),ok:L('yes','Yes'),cancel:L('no','No'),onok:function(){save(f)}})};
})();
