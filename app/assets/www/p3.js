(function(){
var W=window,D=document,B=W.BDU,R=B.R,T=B.T,S=B.S,SB=W.SB,esc=B.esc,rq=R.quiz,ow=R.weak;
function L(k,en){var x=T(k);return x==k?en:x}
function st(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ld(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var ARR=['options','options_am','o','choices'],FIX=/(all|none) of the above/i;
function opts(q){return q.options||q.o||q.choices||[]}
function ansIdx(q){var a=q.answer!=null?q.answer:q.a!=null?q.a:q.correct;if(typeof a=='string'){var k='ABCDEFGH'.indexOf(a.toUpperCase());return(a.length==1&&k>=0)?k:opts(q).indexOf(a)}return a}
function perm(o){var mv=[],fx=[];o.forEach(function(x,i){(FIX.test(String(x))?fx:mv).push(i)});return shuffle(mv).concat(fx)}
function reorder(q,pm,a){var c=Object.assign({},q),na=a!=null&&a>=0?pm.indexOf(a):-1;
 ARR.forEach(function(k){if(Array.isArray(q[k])&&q[k].length)c[k]=pm.map(function(i){return q[k][i]})});
 if(na>=0)['answer','a','correct'].forEach(function(k){var v=q[k];if(v==null)return;c[k]=typeof v=='string'?(v.length==1&&/[a-h]/i.test(v)?String.fromCharCode((v===v.toLowerCase()?97:65)+na):opts(c)[na]):na});
 return c}
function build(p){var src=p.__o||(p.__o=p.items.slice()),its=src.slice();if(p.m=='practice')shuffle(its);
 p.items=its.map(function(q){if(!q||typeof q!='object')return q;var o=opts(q);return o.length?reorder(q,perm(o),ansIdx(q)):q})}
R.quiz=function(p){if(p&&Array.isArray(p.items)&&p.items.length)build(p);return rq.apply(this,arguments)};
R.weak=function(){var a=arguments,th=this;return B.get('practice_attempts?select=chapter_id&user_id=eq.'+SB.uid()+'&limit=2000').catch(function(){return[]}).then(function(at){
 var ids=[];at.forEach(function(x){if(x.chapter_id&&!S.ch[x.chapter_id]&&ids.indexOf(x.chapter_id)<0)ids.push(x.chapter_id)});
 if(!ids.length)return ow.apply(th,a);
 return B.get('chapters?select=*&id=in.('+ids.join(',')+')').catch(function(){return[]}).then(function(cs){(cs||[]).forEach(function(c){S.ch[c.id]=c;if(!S.chs.some(function(x){return x.id==c.id}))S.chs.push(c)});return ow.apply(th,a)})})};
var qz=+ld('bdu_qz')||1;
function qset(v){qz=Math.min(2,Math.max(.8,Math.round(v*10)/10));st('bdu_qz',qz);D.documentElement.style.setProperty('--qz',qz);var l=D.getElementById('qzl');if(l)l.textContent=Math.round(qz*100)+'%'}
var css=D.createElement('style');css.textContent='html.inquiz body .nt{font-size:calc(1rem*var(--qz,1))!important}#qzc{display:inline-flex;align-items:center;gap:4px;margin:0 0 10px;padding:3px;border-radius:999px;background:var(--cd);border:1px solid var(--ln)}#qzc button{width:34px;height:34px;border-radius:50%;background:var(--s2);color:var(--ink);font-weight:800;font-size:16px}#qzc span{min-width:46px;text-align:center;font-size:12.5px;font-weight:700;color:var(--sub)}#fsm{position:fixed;inset:0;z-index:2147483000;pointer-events:none;opacity:0;transition:opacity .35s}#fsm.on{opacity:1;transition:none}';
D.head.appendChild(css);
D.documentElement.style.setProperty('--qz',qz);
setInterval(function(){var t=B.top&&B.top(),q=!!(t&&t.n=='quiz'),m=D.getElementById('mn');D.documentElement.classList.toggle('inquiz',q);
 if(!q||!m||D.getElementById('qzc'))return;var c=D.createElement('div');c.id='qzc';c.innerHTML='<button data-qz="-">−</button><span id="qzl">'+Math.round(qz*100)+'%</span><button data-qz="+">+</button>';m.insertBefore(c,m.firstChild)},300);
D.addEventListener('click',function(e){var z=e.target.closest&&e.target.closest('[data-qz]');if(z)qset(qz+(z.getAttribute('data-qz')=='+'?.1:-.1))});
D.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('[data-z="f"],[data-a="fsm"],[data-a="nfs"]')))return;
 var m=D.getElementById('fsm');if(!m){m=D.createElement('div');m.id='fsm';D.body.appendChild(m)}
 m.style.background=getComputedStyle(D.body).backgroundColor;m.classList.add('on');clearTimeout(W.__fst);W.__fst=setTimeout(function(){m.classList.remove('on')},700)},true);
function qp(){var t=B.top&&B.top();return t&&t.n=='quiz'?t.p:null}
function key(p){return [p.ch||'',p.kind||'',p.title||''].join('|')}
function pos(){var c=D.querySelectorAll('#mn .chip');for(var i=0;i<c.length;i++){var m=/^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(c[i].textContent);if(m)return{i:+m[1],n:+m[2]}}return null}
function paint(p){var k=key(p),m=D.getElementById('mn');if(!m)return;var c=pos(),g=ld('bdu_eprog:'+k)||{tm:0,max:0,n:0};
 if(!D.hidden)g.tm++;if(c){g.n=c.n;if(c.i>g.max)g.max=c.i}st('bdu_eprog:'+k,g);
 var cv=g.n?Math.min(100,Math.round(g.max/g.n*100)):0,mi=Math.floor(g.tm/60),ts=mi>=60?Math.floor(mi/60)+'h '+(mi%60)+'m':mi+' min';
 var b=D.getElementById('epg');if(!b){b=D.createElement('div');b.id='epg';b.className='cpg';m.insertBefore(b,m.firstChild)}
 b.innerHTML='<div class="r"><span>'+esc(L('coverage','Coverage'))+'</span><b>'+cv+'%</b></div><div class="bar"><i style="width:'+cv+'%"></i></div><div class="r" style="margin:10px 0 0"><span>'+esc(L('time_spent','Time spent'))+'</span><b>'+ts+'</b></div>'}
setInterval(function(){var p=qp();if(p)paint(p)},1000);
})();
