(function(){
var W=window,D=document,B=W.BDU,S=B.S,A=B.A,R=B.R,esc=B.esc;
function w(o,k,f){var p=o[k];if(p)o[k]=function(){var r=p.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
function cfg(){return B.get('app_config?select=*&id=eq.1').then(function(r){return r[0]||{}}).catch(function(){return{}})}
function newer(c){var b=S.U&&S.U.info&&+S.U.info.b;return !!(c.update_url&&b&&+c.build>b)}
function open(u){var a=D.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';D.body.appendChild(a);a.click();a.remove()}
w(R,'changelog',function(r){if(!r||typeof r.h!='string')return r;return cfg().then(function(c){if(!newer(c))r.h=r.h.replace(/<button class="bt" data-a="upd"[\s\S]*?<\/button>/,'');return r})});
w(R,'notices',function(r){if(!r||typeof r.h!='string')return r;return cfg().then(function(c){if(!newer(c))return r;var d=D.createElement('div');d.innerHTML=r.h;var f=0;d.querySelectorAll('.cd').forEach(function(x){var h=x.querySelector('h3');if(!f&&h&&/^\s*🚀/.test(h.textContent)){f=1;x.setAttribute('data-a','relgo');x.style.cursor='pointer';var b=D.createElement('div');b.className='bt sm';b.style.marginTop='8px';b.textContent='⬇ '+(B.am()?'አውርድ':'Download');x.appendChild(b)}});r.h=d.innerHTML;return r})});
A.relgo=function(){cfg().then(function(c){if(c.update_url)open(c.update_url)})};

var vb=B.vib;B.vib=function(){if(D.getElementById('qt'))return;vb&&vb()};
function keep(k,top){var f=A[k];if(!f)return;A[k]=function(){var m=D.getElementById('mn'),y=top?0:(m?m.scrollTop:0),r=f.apply(this,arguments);m=D.getElementById('mn');if(m){m.scrollTop=y;requestAnimationFrame(function(){m.scrollTop=y})}return r}}
keep('qp');keep('qpg');keep('qnext',1);keep('qprev',1);keep('qgo',1);
var st=D.createElement('style');st.textContent=':root[data-theme=dark] .nt [style*="background:#"]{color:#1b2233!important}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .nt [style*="background:#"]{color:#1b2233!important}}#mn .op,#mn .bt,#mn .chip,#mn .q{transition:none!important;animation:none!important}#mn{touch-action:pan-y}#qt{font-variant-numeric:tabular-nums;min-width:64px;justify-content:center;text-align:center}#mn.qz>.row:first-child{position:sticky;top:0;z-index:6;background:var(--bg);padding:6px 0;margin:0 0 6px}#mn.qz>.row:last-child{position:sticky;bottom:0;z-index:6;background:var(--bg);padding:10px 0 6px;margin:0}#mn.qz .q{min-height:3.4em}#mn.qz .op{min-height:52px}';D.head.appendChild(st);
function qz(){var m=D.getElementById('mn');if(m)m.classList.toggle('qz',!!D.getElementById('qt'))}
new MutationObserver(qz).observe(D.getElementById('app')||D.body,{childList:true,subtree:true});qz();
})();
