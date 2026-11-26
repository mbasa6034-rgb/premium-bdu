(function(){
var D=document,W=window,B=W.BDU,R=B.R,S=B.S,esc=B.esc,T=B.T;
function L(k,e){var x=T(k);return x==k?e:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
var AV=B.AV||[],PK=Array.from('😂😉🤠🤓😎🥳🤩😍🥰😜🤪🤗🤔🧐😇😺😻🥹🫡😝🤣🦁🐯🦊🐼🐨🐸🦉🦅🐬🦋🐙🦄🐧🦜🐝🐳🦈🐻🐰🦔🚀⚡🧠🎓🔬🌟🎯💎🏆'),IX=[];
PK.forEach(function(e){var i=AV.findIndex(function(a){return a[0]==e});if(i>-1&&IX.indexOf(i)<0)IX.push(i)});
var st=D.createElement('style');
st.textContent='.hero2{position:relative;overflow:hidden;border-radius:28px;padding:22px 16px 16px;margin:0 0 14px;color:#fff;text-align:center;background:linear-gradient(135deg,var(--pr),#7c3aed 55%,#ec4899);box-shadow:0 16px 36px rgba(124,58,237,.35)}'
+'.hero2:before,.hero2:after{content:"";position:absolute;border-radius:50%;background:#fff;opacity:.16;animation:h2d 7s ease-in-out infinite}.hero2:before{width:160px;height:160px;left:-50px;top:-60px}.hero2:after{width:120px;height:120px;right:-30px;bottom:-40px;animation-delay:-3s}'
+'.h2av{position:relative;z-index:1;width:112px;height:112px;margin:0 auto 10px;display:grid;place-items:center;border:0;background:none;padding:0;cursor:pointer;color:inherit;animation:h2f 4s ease-in-out infinite}'
+'.h2av:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#fff,#fde68a,#f9a8d4,#a5b4fc,#fff);animation:h2s 5s linear infinite;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px))}'
+'.h2av:after{content:"";position:absolute;inset:-8px;border-radius:50%;box-shadow:0 0 34px 6px rgba(255,255,255,.45);animation:h2p 2.4s ease-in-out infinite}'
+'.h2in{position:relative;z-index:1;width:96px;height:96px;display:grid;place-items:center}.h2in>div{width:96px!important;height:96px!important;font-size:50px!important;box-shadow:0 6px 18px rgba(0,0,0,.25)}'
+'.h2ed{position:absolute;z-index:2;right:0;bottom:2px;width:32px;height:32px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:16px;box-shadow:0 4px 12px rgba(0,0,0,.3)}'
+'.h2sp{position:absolute;z-index:1;font-size:16px;animation:h2t 3s ease-in-out infinite}'
+'.h2n{position:relative;z-index:1;font-size:22px;font-weight:800;margin:4px 0 2px}.h2ph{position:relative;z-index:1;opacity:.85;font-size:13px}'
+'.h2c{display:inline-block;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:5px 12px;font-size:12.5px;margin:3px 2px;position:relative;z-index:1}'
+'.h2b{position:relative;z-index:1;margin:10px 6px 0;font-style:italic;font-size:14px;line-height:1.45;opacity:.95;word-break:break-word}'
+'.h2t{display:flex;gap:10px;margin-top:14px;position:relative;z-index:1}.h2t button{flex:1;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.18);color:#fff;border-radius:18px;padding:10px 6px;font:inherit;font-weight:700;cursor:pointer;transition:transform .15s}.h2t button:active{transform:scale(.94)}.h2t small{display:block;font-weight:500;opacity:.85;font-size:11.5px}'
+'.apv{text-align:center;margin:4px 0 16px}.apv .h2av{animation:none}.apg{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}'
+'.apt{border:0;background:var(--cd);border-radius:22px;padding:10px 0;display:grid;place-items:center;position:relative;box-shadow:0 2px 10px rgba(0,0,0,.07);transition:transform .15s,box-shadow .2s;cursor:pointer}.apt:active{transform:scale(.88)}'
+'.apt.on{outline:3px solid var(--pr);box-shadow:0 0 0 7px rgba(124,58,237,.18),0 8px 20px rgba(124,58,237,.3)}.apt.on:after{content:"✓";position:absolute;top:-7px;right:-5px;width:22px;height:22px;border-radius:50%;background:var(--pr);color:#fff;font-size:13px;display:grid;place-items:center}'
+'@keyframes h2s{to{transform:rotate(360deg)}}@keyframes h2p{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}@keyframes h2f{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes h2d{0%,100%{transform:translate(0,0)}50%{transform:translate(18px,14px)}}@keyframes h2t{0%,100%{transform:translateY(0) scale(1);opacity:.4}50%{transform:translateY(-10px) scale(1.25);opacity:1}}'
+'@media(prefers-reduced-motion:reduce){.hero2:before,.hero2:after,.h2av,.h2av:before,.h2av:after,.h2sp{animation:none!important}}';
D.head.appendChild(st);
function aura(sz,ro){var a=S.prof&&S.prof.avatar!=null?S.prof.avatar:0;return'<button class="h2av"'+(ro?' disabled':' data-a="avpick"')+' aria-label="avatar"><span class="h2in">'+B.av(a,sz)+'</span>'+(ro?'':'<span class="h2ed">✏️</span>')+'</button>'}
R.me=wrap(R.me,function(r){if(!r||r.h==null)return r;var pr=S.prof||{},nm=pr.full_name||(W.SB&&SB.name)||'',ph=pr.phone||(W.SB&&SB.phone)||'',pm=(W.SB&&SB.admin)?'🛡️ Admin':(pr.is_premium||Object.keys(S.own||{}).length?'⭐ Premium':'🆓 Free');
return B.rpc('my_coins').catch(function(){return 0}).then(function(c){
var hh='<div class="hero2 mehd"><span class="h2sp" style="left:14%;top:22px">✨</span><span class="h2sp" style="right:15%;top:48px;animation-delay:-1s">⭐</span><span class="h2sp" style="left:22%;top:118px;animation-delay:-2s">✨</span>'+aura(96)+'<div class="h2n">'+esc(nm)+'</div><div class="h2ph allow-copy">'+esc(ph)+'</div><div>'+(pr.campus?'<span class="h2c">🏫 '+esc(pr.campus)+'</span>':'')+(pr.field_of_study?'<span class="h2c">🎓 '+esc(pr.field_of_study)+'</span>':'')+'<span class="h2c">'+esc(pm)+'</span></div>'+(pr.bio?'<div class="h2b">“'+esc(pr.bio)+'”</div>':'<div class="h2b">'+esc(L('pick_avatar_hint','Tap ✏️ to pick your animated avatar'))+'</div>')+'<div class="h2t"><button data-a="open_lb">🏆<small>'+esc(L('leaderboard','Leaderboard'))+'</small></button><button data-a="open_lb">🪙 '+(+c||0)+'<small>'+esc(L('my_coins','My coins'))+'</small></button></div></div>';
var d=D.createElement('div');d.innerHTML=r.h;var o=d.querySelector('.mehd');if(o)o.outerHTML=hh;else d.insertAdjacentHTML('afterbegin',hh);r.h=d.innerHTML;return r})});
R.avpick=function(){var pr=S.prof||{},cur=pr.avatar!=null?pr.avatar:0;
return{t:L('avatar','Profile picture'),h:'<div class="hero2 apv" style="padding-bottom:14px">'+aura(96,1)+'<div class="h2n">'+esc(L('choose_avatar','Choose your avatar'))+'</div><div class="h2ph">'+IX.length+' '+esc(L('animated','animated avatars'))+'</div></div><div class="apg">'+IX.map(function(i){return'<button class="apt'+(i==cur?' on':'')+'" data-a="avset" data-v="'+i+'" aria-label="'+(i+1)+'">'+B.av(i,58)+'</button>'}).join('')+'</div>'}};
})();
