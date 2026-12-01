(function(){var W=window,D=document,si=W.setInterval.bind(W),H=0,V=0,q=0;
W.setInterval=function(f,m){m=+m||0;if(m<1500&&m!==1000)m=1500;return si(function(){if(!D.hidden)f.apply(null,arguments)},m)};
var s=D.createElement('style');s.textContent='html,body,#app{height:var(--fh,100%)}*{-webkit-tap-highlight-color:transparent}#mn{overscroll-behavior:contain}#mn:empty:before,#mn:empty:after{content:"";display:block;margin:16px;height:150px;border-radius:20px;background:linear-gradient(90deg,var(--ps) 25%,var(--ln) 50%,var(--ps) 75%);background-size:200% 100%;animation:sk 1.1s linear infinite}#mn:empty:after{height:90px}@keyframes sk{to{background-position:-200% 0}}';
D.head.appendChild(s);
function fit(){var h=W.innerHeight,w=W.innerWidth;if(w!==V||h>=H*.85||!H){H=h;V=w}D.documentElement.style.setProperty('--fh',H+'px');W.scrollTo(0,0);D.body.scrollTop=0}
fit();W.addEventListener('resize',fit);W.addEventListener('orientationchange',function(){H=0;setTimeout(fit,200)});
function fix(){q=0;var m=D.getElementById('mn'),B=W.BDU;if(!m||!B)return;var n=m.querySelector('.nwb');if(!n)return;
m.querySelectorAll('.ban:not(.nwb) [data-a=updcontent]').forEach(function(b){var x=b.closest('.ban');x&&x.remove()});
if(B.S&&B.S.newContent){var b=n.querySelector('.nwa .bt');if(b&&b.getAttribute('data-a')!=='updcontent'){b.setAttribute('data-a','updcontent');b.textContent=B.T('update')}}}
var m=D.getElementById('mn');if(m)new MutationObserver(function(){q||(q=requestAnimationFrame(fix))}).observe(m,{childList:true})})();
