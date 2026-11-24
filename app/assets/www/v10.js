(function(){
var W=window,D=document,SB=W.SB,H;
function ar(){return W.I18N&&I18N.lang=='am'}
function handle(){if(H!==undefined)return Promise.resolve(H);return fetch(SB.U+'/rest/v1/settings?select=value&key=eq.contact_telegram',{headers:{apikey:SB.K}}).then(function(r){return r.json()}).then(function(j){H=(j[0]&&j[0].value)||'';return H}).catch(function(){return''})}
function hint(){var g=D.getElementById('go');if(!g||D.getElementById('au-tg'))return;handle().then(function(h){if(D.getElementById('au-tg'))return;var u=/^@?[A-Za-z0-9_]{4,}$/.test(h)?h.replace(/^@/,''):'',p=D.createElement('p');p.id='au-tg';p.style.cssText='font-size:14px;margin:12px 0;text-align:center;opacity:.9;line-height:1.5';
 var lead=ar()?'ኮድ ለማግኘት በቴሌግራም አስተዳዳሪውን ያነጋግሩ፦':'Did not get a code? Contact the admin on Telegram to get the reset code:';
 p.innerHTML=lead+(u?'<a href="https://t.me/'+u+'" target="_blank" rel="noopener" style="display:block;margin-top:8px;padding:12px;border-radius:12px;background:var(--pr);color:#fff;font-weight:700;text-decoration:none">'+(ar()?'ኮድ ከቴሌግራም ያግኙ':'Get reset code on Telegram')+'</a>':'<b>'+(ar()?'አስተዳዳሪ':'the admin')+'</b>');
 g.parentNode.insertBefore(p,g)})}
D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#au-fp'))setTimeout(hint,0)});
})();
