(function(){
var W=window,D=document,B=W.BDU,R=B.R,S=B.S,SB=W.SB,esc=B.esc,ic=B.ic,T=B.T,I=W.I18N_DATA;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
try{if(!B.PAL.some(function(p){return p.k=='bdu'})){B.PAL.push({k:'bdu',l:'#A95F00',d:'#F6B85A'});if(I){I.en.c_bdu='BDU Amber';I.am.c_bdu='BDU Amber'}if(localStorage.getItem('bdu_pal')==null)B.accent(B.PAL.length-1)}}catch(e){}
function streak(){var d;try{d=JSON.parse(localStorage.getItem('bdu_days')||'[]')}catch(e){d=[]}var m={};d.forEach(function(x){m[x]=1});var n=0,t=new Date();if(!m[t.toDateString()])t.setDate(t.getDate()-1);while(m[t.toDateString()]){n++;t.setDate(t.getDate()-1)}return n}
function tile(n,l){return'<div class="stt"><b>'+n+'</b><span>'+esc(l)+'</span></div>'}
var SI={
  fit:['#e8590c','<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>'],
  phys:['#1c7ed6','<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'],
  psy:['#d6336c','<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 3 3 3 0 0 0 1.5 2.6A3 3 0 0 0 7 17a3 3 0 0 0 5 1.5V5.5A3 3 0 0 0 9 4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 3 3 3 0 0 1-1.5 2.6A3 3 0 0 1 17 17a3 3 0 0 1-5 1.5"/>'],
  geo:['#2f9e44','<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'],
  trend:['#0c8599','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'],
  hist:['#9c6b1a','<path d="M3 9l9-6 9 6M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18"/>'],
  logic:['#7048e8','<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M6 8.5v2c0 1.5 1 2.5 2.5 2.5h7c1.5 0 2.5-1 2.5-2.5v-2M12 13v3.5"/>'],
  math:['#f08c00','<path d="M18 5H6l7 7-7 7h12"/>'],
  eng:['#3b5bdb','<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'],
  econ:['#37b24d','<circle cx="12" cy="12" r="9"/><path d="M14.5 9c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6v1.5M12 16.5V18"/>'],
  tech:['#495057','<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'],
  biz:['#e67700','<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'],
  anth:['#c2255c','<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.7 0 4.5 1.8 4.5 4.5"/>'],
  book:['#3b5bdb','<path d="M4 21V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7"/>']};
function subjKey(t){t=(t||'').toLowerCase();
 if(/fitness|sport/.test(t))return'fit';if(/physic/.test(t))return'phys';if(/psycholog/.test(t))return'psy';
 if(/geograph/.test(t))return'geo';if(/global|trend/.test(t))return'trend';if(/histor/.test(t))return'hist';
 if(/logic|critical/.test(t))return'logic';if(/math/.test(t))return'math';if(/english|communicat/.test(t))return'eng';
 if(/econom/.test(t))return'econ';if(/technolog|computer/.test(t))return'tech';if(/entrepren|business/.test(t))return'biz';
 if(/anthropolog/.test(t))return'anth';return'book'}
function subjIco(id,title){var c=(S.co&&S.co[id])||{},o=SI[subjKey((c.slug||'')+' '+(c.name||'')+' '+(c.name_en||'')+' '+(title||''))];
 return'<div class="si" style="color:'+o[0]+';background:'+o[0]+'1f"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+o[1]+'</svg></div>'}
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
   return'<button class="cc" data-a="subj" data-id="'+esc(id)+'">'+subjIco(id,b?b.textContent:'')+'<h3>'+esc(b?b.textContent:'')+'</h3><div class="m">'+esc(sm2?sm2.textContent:'')+' · '+n+' '+esc(L('chapters','chapters'))+'</div><div class="f">'+(bd?bd.outerHTML:'')+ic('chev')+'</div></button>'}).join('');
  rows[0].insertAdjacentHTML('beforebegin','<div class="st">'+esc(L('your_subjects','Your subjects'))+'</div><div class="cg">'+cards+'</div>');rows.forEach(function(x){x.remove()})}
 r.h=d.innerHTML;return r});
})();
