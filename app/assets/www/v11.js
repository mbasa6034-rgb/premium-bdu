(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
var TABS={home:1,pnotes:1,exams:1,me:1},og=B.go;
B.go=function(n){if(TABS[n])W.__tab=n;return og.apply(this,arguments)};
var KEEP={pnotes:['notes'],exams:['mid','final','practice']};
R.subject=wrap(R.subject,function(r){var k=KEEP[W.__tab];if(!k||!r||r.h==null)return r;var d=document.createElement('div');d.innerHTML=r.h;
 [].forEach.call(d.querySelectorAll('button[data-a=sec]'),function(b){if(k.indexOf(b.getAttribute('data-k'))<0)b.parentNode.removeChild(b)});r.h=d.innerHTML;return r});
A.exopen=function(a){var r=(S.exl||[])[+a.getAttribute('data-i')];if(!r)return;S.pendEx=r;
 B.sheet('<h3>'+esc(L('choose_mode','Choose mode'))+'</h3><div class="sm" style="margin-bottom:12px">'+esc(r.title||'')+'</div>'+
 '<button class="li" data-a="exmode" data-m="practice"><div class="avt">'+ic('book')+'</div><div class="b"><b>'+esc(L('practice_mode','Practice mode'))+'</b><small>'+esc(L('practice_mode_d','See right/wrong and explanation after each question'))+'</small></div></button>'+
 '<button class="li" data-a="exmode" data-m="mock"><div class="avt">'+ic('star')+'</div><div class="b"><b>'+esc(L('exam_mode','Exam mode'))+'</b><small>'+esc(L('exam_mode_d','Answer all, then submit for score and explanations'))+'</small></div></button>')};
A.exmode=function(a){var r=S.pendEx;B.close();if(!r)return;B.go('quiz',{ch:r.chapter_id,title:r.title||'',kind:r.kind,items:(r.data&&r.data.items)||[],m:a.getAttribute('data-m'),min:r.data&&r.data.minutes})};

var PROT={quiz:1,note:1},lastS=null;
B.hooks.push(function(){var t=B.top(),s=!!(t&&PROT[t.n])?'on':'off';if(s===lastS)return;lastS=s;try{W.Native&&Native.postMessage('secure:'+s)}catch(e){}});

function att(){return B.get('practice_attempts?select=chapter_id,kind,score,total,created_at&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1000').catch(function(){return[]}).then(function(r){S.att=r||[];return S.att})}
function pct(a){return a.total?Math.round(a.score*100/a.total):0}
function avg(x){return x.length?Math.round(x.reduce(function(s,v){return s+v},0)/x.length):null}
function fp(x){return x==null?'—':x+'%'}
function cid(a){var c=S.ch[a.chapter_id];return c?c.course_id:0}
function subj(a){var co=S.co[cid(a)];return co?B.nm(co):'—'}
function summary(rows){var m={};rows.forEach(function(a){var id=cid(a);if(!id||a.kind=='retry')return;var o=m[id]||(m[id]={n:subj(a),mid:[],fin:[],pr:[]});(a.kind=='mid'?o.mid:a.kind=='final'?o.fin:o.pr).push(pct(a))});return Object.keys(m).map(function(k){return m[k]})}
function card(rows){var s=summary(rows),all=avg(rows.filter(function(a){return a.kind!='retry'}).map(pct));
 return'<div class="hh rc"><div class="eb">'+esc(L('report_card','Report card'))+'</div><div class="hn">'+fp(all)+'</div><div class="hs">'+esc(L('overall','Overall average'))+' · '+rows.length+' '+esc(L('attempts','attempts'))+'</div>'+
 (s.length?'<div class="sts">'+s.slice(0,3).map(function(o){return'<div class="stt"><b>'+fp(avg(o.mid.concat(o.fin,o.pr)))+'</b><span>'+esc(o.n)+'</span></div>'}).join('')+'</div>':'')+
 '<button class="bt gh sm" style="margin-top:14px" data-a="rc">'+ic('chart',18)+esc(L('view_report','View report card'))+'</button></div>'}
R.home=wrap(R.home,function(r){if(!r||r.h==null)return r;var d=document.createElement('div');d.innerHTML=r.h;var hh=d.querySelector('.hh');if(!hh)return r;
 return att().then(function(rows){hh.outerHTML=card(rows);r.h=d.innerHTML;return r})});
A.rc=function(){B.go('report',{})};
R.report=function(){return att().then(function(rows){var s=summary(rows),ex=rows.filter(function(a){return a.kind=='mid'||a.kind=='final'});
 var h='<div class="cd"><h3>'+esc(L('report_card','Report card'))+'</h3><div class="sm">'+esc(L('report_note','Average score per subject'))+'</div></div>';
 h+=s.length?s.map(function(o){return'<div class="cd rcs"><b>'+esc(o.n)+'</b><div class="rcg"><span><small>Mid</small><b>'+fp(avg(o.mid))+'</b></span><span><small>Final</small><b>'+fp(avg(o.fin))+'</b></span><span><small>Practice</small><b>'+fp(avg(o.pr))+'</b></span></div></div>'}).join(''):B.empty('chart',L('empty_report','No scores yet. Take a practice or exam to see your report.'));
 h+='<div class="st" style="margin-top:14px">'+esc(L('score_history','Score history'))+'</div>';
 h+=ex.length?ex.slice(0,100).map(function(a){return'<div class="li"><div class="avt">'+ic('star')+'</div><div class="b"><b>'+esc(subj(a))+' · '+(a.kind=='mid'?'Mid':'Final')+'</b><small>'+esc(B.date(a.created_at))+'</small></div><b>'+a.score+'/'+a.total+' · '+pct(a)+'%</b></div>'}).join(''):'<div class="sm">'+esc(L('no_exam_hist','No exams taken yet.'))+'</div>';
 return{t:L('report_card','Report card'),h:h}})};
})();
