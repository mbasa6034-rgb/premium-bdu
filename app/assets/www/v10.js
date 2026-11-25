(function(){
var D=document,W=window,U='https://t.me/bdupremiumexamappsupport_bot';
function hint(){var g=D.getElementById('go');if(!g||D.getElementById('au-tg'))return;var p=D.createElement('p'),t=W.I18N&&I18N.lang=='am'?'ኮድ ለማግኘት በቴሌግራም አስተዳዳሪውን ያነጋግሩ':'Contact the admin on Telegram to get the reset code';p.id='au-tg';p.style.cssText='font-size:14px;margin:12px 0;text-align:center;line-height:1.5';
p.innerHTML='<a href="'+U+'" target="_blank" rel="noopener" style="color:var(--pr);font-weight:700;text-decoration:underline;display:inline-block;padding:8px 4px">✈️ '+t+'</a>';g.parentNode.insertBefore(p,g)}
D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#au-fp'))setTimeout(hint,0)});
})();
