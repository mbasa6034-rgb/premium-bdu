function yk(v){return v==null||v===''||v==0?'201-':String(v)}
(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
var SEC=[['notes','crown','Premium Note',1],['practice','book','Practice',0],['mid','star','Mid Exam',1],['final','star','Final Exam',1],['test','star','Past Test',1]];
var LOCKED={notes:1,mid:1,final:1};
function chsOf(c){return S.chs.filter(function(x){return x.course_id==c.id})}
function aiBar(ctx){return B.aiBar?B.aiBar(ctx):''}
function chList(chs,act,sub){return chs.length?chs.map(function(x){return'<button class="li" data-a="'+act+'" data-id="'+x.id+'"><div class="avt">'+x.no+'</div><div class="b"><b>'+esc(B.nm(x))+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>'+ic('chev')+'</button>'}).join(''):B.empty('book',L('empty_chapters','No chapters yet'))}
R.subject=function(p){var c=S.co[p.id],own=S.access(c),chs=chsOf(c);
 var h='<div class="cd"><h3>'+esc(B.nm(c))+'</h3><div class="sm">'+esc('Year '+c.year+' · Sem '+c.semester)+' · '+chs.length+' '+esc(L('chapters','chapters'))+'</div>'+(own?'':'<button class="bt gd" style="margin-top:12px" data-a="buy1" data-id="'+c.id+'">'+ic('crown',20)+esc(L('unlock','Unlock'))+' '+esc(B.money(c.price))+'</button>')+'</div>';
 h+=SEC.map(function(s){var lock=s[3]&&!own;return'<button class="li" data-a="sec" data-id="'+c.id+'" data-k="'+s[0]+'"><div class="avt">'+ic(s[1])+'</div><div class="b"><b>'+esc(L('sec_'+s[0],s[2]))+'</b></div>'+(lock?ic('lock',20):ic('chev'))+'</button>'}).join('');
 return{t:B.nm(c),h:h}};
A.sec=function(a){var id=+a.getAttribute('data-id'),k=a.getAttribute('data-k'),c=S.co[id];if(!S.access(c)&&LOCKED[k])return B.toast(L('unlock_first','Unlock this subject first'));B.go('section',{id:id,k:k})};
R.section=function(p){var c=S.co[p.id],k=p.k,chs=chsOf(c),title=L('sec_'+k,k),ctx='Subject: '+B.nm(c)+', Section: '+k;
 if(k=='notes')return{t:title,h:aiBar(ctx)+chList(chs.filter(function(x){return x.no>0}),'chap')};
 if(k=='practice')return{t:title,h:aiBar(ctx)+chList(chs,'pq',L('practice','Practice'))};
 if(!chs.length)return{t:title,h:B.empty('book',L('empty_chapters','No chapters yet'))};
 return B.get('chapter_content?select=id,chapter_id,kind,title,data&kind=eq.'+k+'&chapter_id=in.('+chs.map(function(x){return x.id}).join(',')+')&order=id').catch(function(){return Promise.all(chs.map(function(x){return B.kv.get('ch:'+x.id).catch(function(){return null})})).then(function(a){return[].concat.apply([],a.map(function(v){return v&&v.rows?v.rows.filter(function(r){return r.kind==k}):[]}))})}).then(function(rows){S.exq=S.exq||{};S.exq[p.id+k]=rows;var ys={};rows.forEach(function(r){var y=yk(r.data&&r.data.year);ys[y]=(ys[y]||0)+1});var keys=Object.keys(ys).sort(function(a,b){return(/^\d+$/.test(b)?+b:0)-(/^\d+$/.test(a)?+a:0)});
  return{t:title,h:aiBar(ctx)+(keys.length?keys.map(function(y){return'<button class="li" data-a="exyear" data-id="'+p.id+'" data-k="'+k+'" data-y="'+esc(y)+'"><div class="avt">'+ic('book')+'</div><div class="b"><b>'+esc(L('year','Year')+' '+y)+'</b><small>'+ys[y]+' '+esc(L('exams','exams'))+'</small></div>'+ic('chev')+'</button>'}).join(''):B.empty('book',L('empty_exams','No exams yet')))}})};
A.pq=function(a){var id=+a.getAttribute('data-id'),ch=S.ch[id];B.get('chapter_content?select=*&chapter_id=eq.'+id+'&order=part,id').catch(function(){return B.kv.get('ch:'+id).then(function(v){return v&&v.rows||[]})}).then(function(rows){var its=[];rows.forEach(function(r){if(r.kind=='questions'||r.kind=='quiz'||r.kind=='practice')its=its.concat((r.data&&r.data.items)||[])});if(!its.length)return B.toast(L('empty_content','No practice questions yet'));B.go('quiz',{ch:id,title:B.nm(ch||{}),kind:'questions',items:its,m:'practice'})})};
A.exyear=function(a){B.go('exlist',{id:+a.getAttribute('data-id'),k:a.getAttribute('data-k'),y:a.getAttribute('data-y')})};
R.exlist=function(p){var rows=(S.exq&&S.exq[p.id+p.k]||[]).filter(function(r){return yk((r.data||{}).year)==String(p.y)});S.exl=rows;
 return{t:L('year','Year')+' '+p.y,h:aiBar('Subject id: '+p.id+', '+p.k+' exam, year '+p.y)+(rows.length?rows.map(function(r,i){return'<button class="li" data-a="exopen" data-i="'+i+'"><div class="avt">'+ic('star')+'</div><div class="b"><b>'+esc(r.title||(p.k+' '+p.y))+'</b><small>'+esc(((r.data&&r.data.items)||[]).length+' '+L('questions','questions'))+'</small></div>'+ic('chev')+'</button>'}).join(''):B.empty('book',L('empty_exams','No exams yet')))}};
A.exopen=function(a){var r=(S.exl||[])[+a.getAttribute('data-i')];if(!r)return;B.go('quiz',{ch:r.chapter_id,title:r.title||'',kind:r.kind,items:(r.data&&r.data.items)||[],m:'practice'})};
})();
