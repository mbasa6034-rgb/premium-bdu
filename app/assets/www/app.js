(function(){
var W=window,B=W.BDU,SB=W.SB,T=B.T,S=B.S,$=B.$;
function start(){B.wm();B.nat({a:'ready'});B.nat({a:'info'});
 S.load().catch(function(){}).then(function(){B.reset();B.go('home',{},1);S.checkAll(false);S.touch();S.remind();B.flush();setTimeout(B.askNotif,1500)})}
W.addEventListener('loggedin',start);
W.addEventListener('loggedout',function(){B.reset();S.sel={};S.prof={};$('#mn').innerHTML='';$('#hd').innerHTML='';$('#nv').innerHTML='';B.wm()});
B.on('resume',function(){SB.chk&&SB.chk()});
W.goBack=function(){var au=$('#au');if(au&&au.style.display!='none')return false;
 if($('#ov').className){B.A.x();return true}
 if($('#zm').className){B.A.zx();return true}
 if(B.blocked)return true;
 if(B.leaveQuiz&&B.leaveQuiz()){B.confirm(T('leave_quiz'),T('leave_quiz_q'),T('leave')).then(function(y){if(y)B.A.done()});return true}
 if(B.back())return true;
 var t=B.top();if(t&&t.n!='home'){B.go('home',{},1);return true}
 B.dlg({title:T('exit_title'),body:T('exit_body'),ok:T('exit'),cancel:T('stay'),onok:function(){B.nat('exit')}});return true};
})();
