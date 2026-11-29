(function(){
var W=window,D=document,B=W.BDU,R=B.R,T=B.T,esc=B.esc;
function L(k,en){var x=T(k);return x==k?en:x}
function st(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ld(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var rq=R.quiz;
R.quiz=function(p){if(p&&Array.isArray(p.items)&&!p.__s){p.__s=1;p.items=shuffle(p.items.slice())}return rq.apply(this,arguments)};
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
