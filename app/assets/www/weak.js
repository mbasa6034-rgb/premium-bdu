(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
R.tools=wrap(R.tools,function(r){if(!r||r.h==null)return r;r.h='<button class="li" data-a="weak"><div class="avt">'+ic('chart')+'</div><div class="b"><b>'+esc(L('weak_topics','Weak topics'))+'</b></div>'+ic('chev')+'</button>'+r.h;return r});
A.weak=function(){B.go('weak')};
A.wk=function(a){B.go('chapter',{id:+a.getAttribute('data-id')})};
R.weak=function(){return B.get('practice_attempts?select=chapter_id,score,total&user_id=eq.'+SB.uid()+'&limit=2000').catch(function(){return[]}).then(function(at){
 var m={};at.forEach(function(a){var k=a.chapter_id;if(!m[k])m[k]={s:0,t:0,n:0};m[k].s+=+a.score||0;m[k].t+=+a.total||0;m[k].n++});
 var rows=Object.keys(m).filter(function(k){return m[k].t>0}).map(function(k){var x=m[k],ch=S.ch&&S.ch[k];return{id:k,title:ch?B.nm(ch):'#'+k,acc:Math.round(x.s*100/x.t),n:x.n}}).sort(function(a,b){return a.acc-b.acc});
 var weak=rows.filter(function(r){return r.acc<60});
 var card=function(r,bad){return'<div class="cd"><div class="row"><b>'+esc(r.title)+'</b><span class="bdg f0 '+(bad?'er':'ok')+'">'+r.acc+'%</span></div><div class="sm">'+r.n+' '+esc(L('attempts','attempts'))+'</div>'+(bad?'<div class="nt" style="margin:8px 0">'+esc(L('revisit_tip','Re-read the notes for this chapter, then retry its practice questions.'))+'</div><button class="bt gh sm" data-a="wk" data-id="'+r.id+'">'+ic('book',18)+esc(L('revisit','Revisit chapter'))+'</button>':'')+'</div>'};
 var body=!rows.length?B.empty('chart',L('no_attempts','Do some practice to see your weak topics.')):(weak.length?'<h3>⚠️ '+esc(L('revisit_list','Revisit these'))+'</h3>'+weak.map(function(r){return card(r,true)}).join(''):'<div class="cd nt">🎉 '+esc(L('no_weak','No weak chapters. Keep it up!'))+'</div>')+(rows.length?'<h3 style="margin-top:12px">'+esc(L('all_chapters','All chapters'))+'</h3>'+rows.filter(function(r){return r.acc>=60}).map(function(r){return card(r,false)}).join(''):'');
 return{t:L('weak_topics','Weak topics'),h:body}})};
})();
