(function(){
var W=window,D=document,B=W.BDU,$=B.$,esc=B.esc,n=0,K=['#2f6fed','#e07b00','#1e9e5a','#d6336c','#8b5cf6'];
var F={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,exp:Math.exp,ln:Math.log,log:Math.log10,floor:Math.floor,ceil:Math.ceil,sign:Math.sign},RX=/^(asin|acos|atan|sinh|cosh|tanh|sqrt|cbrt|sign|floor|ceil|sin|cos|tan|abs|exp|log|ln|pi)/;
function op(o,l,r){return o=='+'?function(x){return l(x)+r(x)}:o=='-'?function(x){return l(x)-r(x)}:o=='*'?function(x){return l(x)*r(x)}:o=='/'?function(x){return l(x)/r(x)}:function(x){return Math.pow(l(x),r(x))}}
function cn(v){return function(){return v}}
function parse(s){
s=s.toLowerCase().replace(/\s+/g,'').replace(/π/g,'pi').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\u2212/g,'-').replace(/×/g,'*').replace(/\*\*/g,'^');var i=0;
function pk(){return s.charAt(i)}
function ex(){var a=tm(),o;while((o=pk())=='+'||o=='-'){i++;a=op(o,a,tm())}return a}
function tm(){var a=un(),o;for(;;){o=pk();if(o=='*'||o=='/'){i++;a=op(o,a,un())}else if(o&&/[a-z(\d.]/.test(o))a=op('*',a,un());else return a}}
function un(){var o=pk();if(o=='-'){i++;var v=un();return function(x){return-v(x)}}if(o=='+'){i++;return un()}return pw()}
function pw(){var a=at();if(pk()=='^'){i++;a=op('^',a,un())}return a}
function at(){var c=pk(),m;if(c=='('){i++;var v=ex();if(pk()!=')')throw 0;i++;return v}
if(/[\d.]/.test(c)){m=/^\d*\.?\d*/.exec(s.slice(i))[0];i+=m.length;return cn(+m)}
if(m=RX.exec(s.slice(i))){i+=m[0].length;if(m[0]=='pi')return cn(Math.PI);var f=F[m[0]],a=pk()=='('?at():pw();return function(x){return f(a(x))}}
if(c=='x'){i++;return function(x){return x}}if(c=='e'){i++;return cn(Math.E)}throw 0}
var r=ex();if(i<s.length)throw 0;return r}
function cfg(s){var o={f:[],p:[],v:[],h:[]};s.split(';').forEach(function(p){var k=p.indexOf('=');if(k<0)return;var a=p.slice(0,k).trim().toLowerCase(),b=p.slice(k+1).trim();
if(a=='f')o.f=b.split('|').map(function(e){e=e.replace(/^\s*(y|f\(x\))\s*=/i,'').trim();return{s:e,fn:parse(e)}});
else if(a=='x'||a=='y'){var r=b.split('..').map(Number);if(r.length==2&&r[0]<r[1])o[a]=r}
else if(a=='p')o.p=b.split('|').map(function(q){q=q.split(',');return{x:+q[0],y:+q[1],l:(q[2]||'').trim()}});
else if(a=='v'||a=='h')o[a]=b.split('|').map(Number);
else if(a=='t')o.t=b});return o}
function nice(r){var e=Math.pow(10,Math.floor(Math.log10(r))),f=r/e;return(f<1.5?1:f<3?2:f<7?5:10)*e}
function fm(v){return String(Math.abs(v)<1e-9?0:+v.toPrecision(6))}
function draw(o){
var Wd=360,Ht=270,L=36,R=10,T=o.t?24:10,Bm=22,w=Wd-L-R,h=Ht-T-Bm,u=++n;
var xr=o.x;if(!xr){if(!o.f.length&&o.p.length){var px=o.p.map(function(p){return p.x});xr=[Math.min.apply(0,px)-1,Math.max.apply(0,px)+1]}else xr=[-6,6]}
var yr=o.y;if(!yr){var v=[];o.f.forEach(function(f){for(var j=0;j<=200;j++){var y=f.fn(xr[0]+(xr[1]-xr[0])*j/200);if(isFinite(y)&&Math.abs(y)<1e4)v.push(y)}});o.p.forEach(function(p){v.push(p.y)});if(!v.length)v=[-5,5];v.sort(function(a,b){return a-b});var lo=v[Math.floor(v.length*.02)],hi=v[Math.ceil(v.length*.98)-1];if(hi-lo<1e-9){lo-=1;hi+=1}var pd=(hi-lo)*.1;yr=[lo-pd,hi+pd]}
function sx(x){return L+(x-xr[0])/(xr[1]-xr[0])*w}
function sy(y){return T+h-(y-yr[0])/(yr[1]-yr[0])*h}
var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+Wd+' '+Ht+'" style="width:100%;height:auto;display:block" font-family="sans-serif" font-size="9" fill="currentColor"><defs><clipPath id="gc'+u+'"><rect x="'+L+'" y="'+T+'" width="'+w+'" height="'+h+'"/></clipPath></defs>';
if(o.t)s+='<text x="'+Wd/2+'" y="15" text-anchor="middle" font-size="11" font-weight="700">'+esc(o.t)+'</text>';
var st=nice((xr[1]-xr[0])/6),t;for(t=Math.ceil(xr[0]/st)*st;t<=xr[1]+1e-9;t+=st)s+='<line x1="'+sx(t)+'" y1="'+T+'" x2="'+sx(t)+'" y2="'+(T+h)+'" stroke="currentColor" stroke-opacity=".15"/><text x="'+sx(t)+'" y="'+(T+h+12)+'" text-anchor="middle" opacity=".8">'+fm(t)+'</text>';
st=nice((yr[1]-yr[0])/6);for(t=Math.ceil(yr[0]/st)*st;t<=yr[1]+1e-9;t+=st)s+='<line x1="'+L+'" y1="'+sy(t)+'" x2="'+(L+w)+'" y2="'+sy(t)+'" stroke="currentColor" stroke-opacity=".15"/><text x="'+(L-4)+'" y="'+(sy(t)+3)+'" text-anchor="end" opacity=".8">'+fm(t)+'</text>';
s+='<rect x="'+L+'" y="'+T+'" width="'+w+'" height="'+h+'" fill="none" stroke="currentColor" stroke-opacity=".4"/><g clip-path="url(#gc'+u+')">';
if(xr[0]<0&&xr[1]>0)s+='<line x1="'+sx(0)+'" y1="'+T+'" x2="'+sx(0)+'" y2="'+(T+h)+'" stroke="currentColor" stroke-width="1.3" stroke-opacity=".8"/>';
if(yr[0]<0&&yr[1]>0)s+='<line x1="'+L+'" y1="'+sy(0)+'" x2="'+(L+w)+'" y2="'+sy(0)+'" stroke="currentColor" stroke-width="1.3" stroke-opacity=".8"/>';
o.v.forEach(function(x,i){s+='<line x1="'+sx(x)+'" y1="'+T+'" x2="'+sx(x)+'" y2="'+(T+h)+'" stroke="'+K[i%5]+'" stroke-dasharray="5 4"/>'});
o.h.forEach(function(y,i){s+='<line x1="'+L+'" y1="'+sy(y)+'" x2="'+(L+w)+'" y2="'+sy(y)+'" stroke="'+K[i%5]+'" stroke-dasharray="5 4"/>'});
o.f.forEach(function(f,i){var d='',pr=null,N=500,j,x,y,X,Y;for(j=0;j<=N;j++){x=xr[0]+(xr[1]-xr[0])*j/N;y=f.fn(x);if(!isFinite(y)||Math.abs(y)>1e6){pr=null;continue}X=sx(x);Y=sy(y);d+=(pr===null||Math.abs(Y-pr)>h*1.5?'M':'L')+X.toFixed(1)+' '+Y.toFixed(1);pr=Y}s+='<path d="'+d+'" fill="none" stroke="'+K[i%5]+'" stroke-width="2" stroke-linejoin="round"/>'});
o.p.forEach(function(p){s+='<circle cx="'+sx(p.x)+'" cy="'+sy(p.y)+'" r="3.5" fill="#d6336c"/>'+(p.l?'<text x="'+(sx(p.x)+5)+'" y="'+(sy(p.y)-5)+'" font-weight="700">'+esc(p.l)+'</text>':'')});
s+='</g>';
o.f.forEach(function(f,i){s+='<text x="'+(L+6)+'" y="'+(T+13+i*12)+'" fill="'+K[i%5]+'" font-weight="700">y = '+esc(f.s)+'</text>'});
return s+'</svg>'}
function run(){D.querySelectorAll('.gr:not([data-ok])').forEach(function(e){e.setAttribute('data-ok','1');e.setAttribute('data-a','grz');var s=e.getAttribute('data-gr');if(s==null){e.style.cssText+=';width:100%;height:auto';return}try{e.innerHTML=draw(cfg(s))}catch(x){e.innerHTML='<small>⚠ graph</small>'}})}
var st=D.createElement('style');st.textContent='.gr{position:relative;margin:10px 0;cursor:zoom-in}div.gr:after{content:"🔍";position:absolute;right:6px;top:2px;font-size:13px;opacity:.6}#gz{position:absolute;top:50%;left:50%;width:min(100vw,133vh);background:#fff;color:#111;transform-origin:50% 50%}#gz svg{width:100%;height:auto;display:block}';D.head.appendChild(st);
var q=0;function sched(){if(q)return;q=requestAnimationFrame(function(){q=0;run()})}
new MutationObserver(sched).observe(D.body,{childList:true,subtree:true});run();
B.A.grz=function(a){var g=/svg/i.test(a.tagName)?a:a.querySelector('svg');if(!g)return;var z=$('#zm');z.innerHTML='<button class="ib" data-a="zx" aria-label="'+esc(B.T('close'))+'">'+B.ic('x')+'</button><div id="gz">'+g.outerHTML+'</div>';z.className='on';
var e=$('#gz',z),s=1,x=0,y=0,d0=0,s0=1,p=null,lt=0;
function ap(){e.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+s+')'}ap();
function ds(t){return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}
z.ontouchstart=function(v){var t=v.touches;if(t.length==2){d0=ds(t);s0=s}else{p={x:t[0].clientX-x,y:t[0].clientY-y};var c=Date.now();if(c-lt<300){s=s>1?1:2.5;x=y=0;ap()}lt=c}};
z.ontouchmove=function(v){v.preventDefault();var t=v.touches;if(t.length==2&&d0){s=Math.max(1,Math.min(8,s0*ds(t)/d0));ap()}else if(s>1&&p){x=t[0].clientX-p.x;y=t[0].clientY-p.y;ap()}};
z.ontouchend=function(){d0=0;if(s<=1){x=y=0;ap()}}};
})();
