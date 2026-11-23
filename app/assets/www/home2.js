(function(){
var W=window,D=document,B=W.BDU,R=B.R,S=B.S,SB=W.SB,esc=B.esc,ic=B.ic,T=B.T,I=W.I18N_DATA;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
try{if(!B.PAL.some(function(p){return p.k=='bdu'})){B.PAL.push({k:'bdu',l:'#A95F00',d:'#F6B85A'});if(I){I.en.c_bdu='BDU Amber';I.am.c_bdu='BDU Amber'}if(localStorage.getItem('bdu_pal')==null)B.accent(B.PAL.length-1)}}catch(e){}
function streak(){var d;try{d=JSON.parse(localStorage.getItem('bdu_days')||'[]')}catch(e){d=[]}var m={};d.forEach(function(x){m[x]=1});var n=0,t=new Date();if(!m[t.toDateString()])t.setDate(t.getDate()-1);while(m[t.toDateString()]){n++;t.setDate(t.getDate()-1)}return n}
function tile(n,l){return'<div class="stt"><b>'+n+'</b><span>'+esc(l)+'</span></div>'}
R.home=wrap(R.home,function(r){if(!r||r.h==null)return r;
 var d=D.createElement('div');d.innerHTML=r.h;var hero=d.querySelector('.hero');if(!hero)return r;
 var sm=hero.querySelectorAll('small'),nm=(hero.querySelector('h2')||{}).textContent||'',hi=sm[0]?sm[0].textContent:'',sub=sm.length>1?sm[sm.length-1].textContent:'';
 var cos=(S.courses||[]),open=cos.filter(function(c){return S.access&&S.access(c)}).length,chs=(S.chs||[]).filter(function(c){return S.chOpen&&S.chOpen(c)}).length;
 var h='<div class="hh"><div class="eb">'+esc(hi)+'</div><div class="hn">'+esc(nm)+'</div><div class="hs">'+esc(sub)+'</div><div class="sts">'+tile(streak(),L('streak','Day streak'))+tile(open,L('stat_subjects','Subjects unlocked'))+tile(chs,L('stat_chapters','Chapters open'))+'</div></div>';
 hero.insertAdjacentHTML('afterend',h);hero.remove();
 var ct=d.querySelector('button.li[data-a=chap]');
 if(ct){var cb=ct.querySelector('.b'),cs=cb?cb.querySelector('small'):null,cn=cb?cb.querySelector('b'):null;
  ct.insertAdjacentHTML('afterend','<button class="cont" data-a="chap" data-id="'+esc(ct.getAttribute('data-id'))+'"><span class="ci">'+ic('clock',22)+'</span><span class="cb"><small>'+esc(cs?cs.textContent:'')+'</small><b>'+esc(cn?cn.textContent:'')+'</b></span>'+ic('chev')+'</button>');ct.remove()}
 var rows=[].slice.call(d.querySelectorAll('button.li[data-a=subj]'));
 if(rows.length){var cards=rows.map(function(x,i){var id=x.getAttribute('data-id'),b=x.querySelector('b'),sm2=x.querySelector('small'),bd=x.querySelector('.bdg'),n=(S.chs||[]).filter(function(c){return c.course_id==id}).length;
   return'<button class="cc" data-a="subj" data-id="'+esc(id)+'"><div class="n">'+(i<9?'0':'')+(i+1)+'</div><h3>'+esc(b?b.textContent:'')+'</h3><div class="m">'+esc(sm2?sm2.textContent:'')+' · '+n+' '+esc(L('chapters','chapters'))+'</div><div class="f">'+(bd?bd.outerHTML:'')+ic('chev')+'</div></button>'}).join('');
  rows[0].insertAdjacentHTML('beforebegin','<div class="st">'+esc(L('your_subjects','Your subjects'))+'</div><div class="cg">'+cards+'</div>');rows.forEach(function(x){x.remove()})}
 r.h=d.innerHTML;return r});
})();
