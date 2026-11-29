(function(){
var W=window,D=document,B=W.BDU,A=B.A,T=B.T;
function L(k,en){var x=T(k);return x==k?en:x}
function ld(k){try{return localStorage.getItem(k)}catch(e){return null}}
function st(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var sty=D.createElement('style');
sty.textContent=[
'#au{align-items:center;justify-content:center;background:radial-gradient(120% 80% at 50% 0%,#FFF7E0 0%,#F8F1E0 45%,#EFE6CF 100%);perspective:1400px}',
'#au .au-c{flex:none;margin:auto;width:100%;max-width:400px;background:var(--cd);border-radius:30px;padding:30px 26px;box-shadow:0 30px 70px rgba(60,44,10,.18),0 2px 0 rgba(255,255,255,.7) inset;border:1px solid rgba(200,165,90,.25);transform-style:preserve-3d}',
'#au .au-m{width:76px;height:76px;margin:0 auto 6px;border-radius:24px;background:linear-gradient(145deg,#F6C453,#C98A10);color:#fff;box-shadow:0 14px 30px rgba(201,138,16,.38),inset 0 1px 0 rgba(255,255,255,.5)}',
'#au h1{text-align:center;font-weight:800;letter-spacing:-.02em;color:var(--ink)}',
'#au p{text-align:center;color:var(--sub)}',
'#au .au-b{min-height:54px;border-radius:16px;background:linear-gradient(145deg,#2B2A6B,#17163F);color:#fff;box-shadow:0 12px 26px rgba(23,22,63,.3);letter-spacing:.02em;transition:transform .15s,box-shadow .2s}',
'#au .au-b:active{transform:scale(.98)}',
'#au .au-b.w{background:linear-gradient(145deg,#FFFFFF,#F6EFDD);color:#17163F}',
'#au .au-b.o{background:transparent;border:1.5px solid #C9A65A;color:#8A6412}',
'#au .au-t{color:#8A6412}',
'#au input{border-color:#E4D6B3;background:#FFFCF4}',
'#au input:focus{border-color:#C98A10;box-shadow:0 0 0 4px rgba(201,138,16,.15)}',
'#au .au-l{background:rgba(201,138,16,.12)}',
'#au .au-c.door-out-l{animation:doorOutL .42s cubic-bezier(.55,0,.75,.2) both;transform-origin:left center}',
'#au .au-c.door-out-r{animation:doorOutR .42s cubic-bezier(.55,0,.75,.2) both;transform-origin:right center}',
'#au .au-c.door-in-l{animation:doorInL .6s cubic-bezier(.2,.8,.2,1) both;transform-origin:left center}',
'#au .au-c.door-in-r{animation:doorInR .6s cubic-bezier(.2,.8,.2,1) both;transform-origin:right center}',
'@keyframes doorOutL{to{transform:rotateY(-86deg);opacity:0}}',
'@keyframes doorOutR{to{transform:rotateY(86deg);opacity:0}}',
'@keyframes doorInL{from{transform:rotateY(86deg);opacity:0}to{transform:none;opacity:1}}',
'@keyframes doorInR{from{transform:rotateY(-86deg);opacity:0}to{transform:none;opacity:1}}',
'.rtb{display:flex;align-items:center;gap:8px;justify-content:space-between;background:var(--cd);border:1px solid var(--ln);border-radius:18px;padding:8px 10px;margin:0 0 12px;box-shadow:var(--sh)}',
'.rtb button{min-height:44px;padding:0 12px;border-radius:14px;background:var(--s2);color:var(--ink);font-weight:800;font-size:14px}',
'.rtb .rz{font-size:13px;color:var(--sub);font-weight:700;min-width:52px;text-align:center}',
'.nt{font-size:calc(1rem * var(--rz,1))}',
'html.rfs #hd,html.rfs #nv{display:none!important}',
'html.rfs #mn{padding-top:env(safe-area-inset-top)}'
].join('');
D.head.appendChild(sty);

D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#au-sw');if(!b||W.__door)return;
 var card=D.querySelector('#au .au-c');if(!card)return;
 e.stopImmediatePropagation();e.preventDefault();
 var up=!!D.querySelector('#au input[autocomplete="new-password"]'),goUp=!up;
 card.classList.add(goUp?'door-out-l':'door-out-r');
 setTimeout(function(){W.__door=1;b.click();W.__door=0;var nc=D.querySelector('#au .au-c');if(nc)nc.classList.add(goUp?'door-in-l':'door-in-r')},400)},true);

var zoom=+ld('bdu_rz')||1,fsOn=ld('bdu_fs')==='1';
function apply(){D.documentElement.style.setProperty('--rz',zoom);D.documentElement.classList.toggle('rfs',fsOn)}
function fsText(){return fsOn?L('exit_full','Exit full screen'):L('full_screen','Full screen')}
A.rzp=function(){zoom=Math.min(2,Math.round((zoom+.1)*10)/10);st('bdu_rz',zoom);apply()};
A.rzm=function(){zoom=Math.max(.8,Math.round((zoom-.1)*10)/10);st('bdu_rz',zoom);apply()};
A.fsm=function(){fsOn=!fsOn;st('bdu_fs',fsOn?'1':'0');apply();
 try{if(fsOn&&D.documentElement.requestFullscreen)D.documentElement.requestFullscreen().catch(function(){});
  if(!fsOn&&D.fullscreenElement&&D.exitFullscreen)D.exitFullscreen().catch(function(){})}catch(e){}};
apply();

function ensure(){var t=B.top&&B.top(),m=D.getElementById('mn');if(!t||t.n!='chapter'||!m)return;
 var b=D.getElementById('rtb');
 if(!b){b=D.createElement('div');b.id='rtb';b.className='rtb';b.innerHTML='<button data-a="rzm" aria-label="'+L('zoom_out','Zoom out')+'">A−</button><span class="rz" id="rzl"></span><button data-a="rzp" aria-label="'+L('zoom_in','Zoom in')+'">A+</button><button data-a="fsm" id="fsb"></button>';m.insertBefore(b,m.firstChild)}
 var rl=D.getElementById('rzl'),fb=D.getElementById('fsb');
 if(rl)rl.textContent=Math.round(zoom*100)+'%';if(fb)fb.textContent=fsText()};
setInterval(ensure,700);
})();
