(function(){
var W=window,D=document,B=W.BDU,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
function ld(k){try{return +localStorage.getItem(k)||0}catch(e){return 0}}
function st(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
var sty=D.createElement('style');
sty.textContent='#wlc{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;background:rgba(20,16,4,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .4s}#wlc.on{opacity:1}.wlc-c{width:min(88vw,380px);background:linear-gradient(160deg,#FFFBF1,#F8EDD2);border-radius:28px;padding:28px 24px;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.25);transform:translateY(24px) scale(.96);transition:transform .6s cubic-bezier(.2,.8,.2,1)}#wlc.on .wlc-c{transform:none}.wlc-ic{width:72px;height:72px;margin:0 auto 12px;border-radius:24px;background:linear-gradient(145deg,#F6C453,#C98A10);color:#fff;display:grid;place-items:center}.wlc-k{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#8A6412;font-weight:800}.wlc h2{margin:6px 0;font-size:24px;font-weight:800;color:#1E1A12}.wlc p{color:#6B5F45;line-height:1.5}.wlc-b{margin-top:14px;min-height:50px;width:100%;border-radius:16px;background:linear-gradient(145deg,#2B2A6B,#17163F);color:#fff;font-weight:700}';
D.head.appendChild(sty);

function period(){var h=(new Date().getUTCHours()+3)%24;
 if(h>=5&&h<12)return{en:'Good morning',am:'እንደምን አደሩ',msg:'Start strong. Today is a great day to learn.',amm:'ዛሬ ለመማር ጥሩ ቀን ነው።'};
 if(h>=12&&h<17)return{en:'Good afternoon',am:'ከሰዓት በኋላ ሰላም',msg:'Keep your momentum going. One more chapter!',amm:'ጉልበትዎን ይቀጥሉ። ሌላ ምዕራፍ!'};
 if(h>=17&&h<21)return{en:'Good evening',am:'መልካም ምሽት',msg:'A calm session tonight will strengthen what you learned today.',amm:'ዛሬ የተማሩትን ዛሬ ማጠናከር ጥሩ ነው።'};
 return{en:'Good night',am:'መልካም ሌሊት',msg:'Rest well. A short review before sleep helps memory.',amm:'በደንብ ያርፉ። ከመተኛት በፊት አጭር ድግግሞሽ ይረዳል።'}}

function show(){if(!SB.t)return;if(Date.now()-ld('bdu_wel')<12*3600e3)return;st('bdu_wel',Date.now());
 var am=W.I18N&&I18N.lang=='am',p=period(),nm=(SB.name||'').trim().split(' ')[0]||'';
 var title=am?p.am+(nm?'፣ '+nm:'')+'!':p.en+(nm?', '+nm:'')+'!';
 var el=D.createElement('div');el.id='wlc';
 el.innerHTML='<div class="wlc-c"><div class="wlc-ic">'+ic('crown',34)+'</div><div class="wlc-k">'+esc(am?'እንኳን ደህና መጡ':'Welcome back')+'</div><h2>'+esc(title)+'</h2><p>'+esc(am?p.amm:p.msg)+'</p><button class="wlc-b" id="wlc-x">'+esc(am?'ቀጥል':'Continue')+'</button></div>';
 D.body.appendChild(el);
 var close=function(){el.classList.remove('on');setTimeout(function(){el.remove()},400)};
 requestAnimationFrame(function(){el.classList.add('on')});
 el.addEventListener('click',function(e){if(e.target==el||e.target.id=='wlc-x')close()});
 setTimeout(close,5000)}

W.addEventListener('loggedin',function(){setTimeout(show,1200)});
})();
