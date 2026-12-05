(function(){
var W=window,D=document,B=W.BDU,S=B.S,A=B.A,R=B.R,T=B.T,esc=B.esc,ic=B.ic,SB=W.SB;
function L(k,en){var x=T(k);return x==k?en:x}
function st(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ld(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function courseOpen(id){return S.chs.filter(function(x){return x.course_id==id&&S.chOpen(x)})}
function shItem(q){var o=q.options||q.o;if(!Array.isArray(o)||o.length<2)return q;if(o.length==2&&String(o[0]).toLowerCase()=='true')return q;var a=q.answer!=null?q.answer:q.a;if(typeof a!='number')return q;var keep=[],mv=[];o.forEach(function(t,i){(/^(all|none) of the above/i.test(String(t).trim())?keep:mv).push(i)});var ord=shuffle(mv).concat(keep),na=ord.indexOf(a),n=Object.assign({},q);n.o=ord.map(function(i){return o[i]});n.options=n.o;if(Array.isArray(q.options_am))n.options_am=ord.map(function(i){return q.options_am[i]});if(q.a!=null)n.a=na;if(q.answer!=null)n.answer=na;return n}
function imgs(rows){var u={};rows.forEach(function(x){(JSON.stringify(x.data||{}).match(/src=\\?"([^"\\]+)/g)||[]).forEach(function(m){u[B.media(m.replace(/src=\\?"/,''))]=1})});return Promise.all(Object.keys(u).map(function(f){return B.kv.get('img:'+f).then(function(v){if(v)return;return fetch(f).then(function(x){return x.blob()}).then(function(b){return B.kv.set('img:'+f,b)})}).catch(function(){})}))}
function rowsOf(id){return B.get('chapter_content?select=*&chapter_id=eq.'+id+'&order=part,id').then(function(r){if(!r||!r.length)throw 0;return r})}
function dlOne(id){return rowsOf(id).then(function(r){S.dl[id]=1;return B.kv.set('ch:'+id,{rows:r,at:S.ver||0}).then(function(){return imgs(r)})})}
var hid;
function show(label,p){var b=D.getElementById('dlx');if(!b){b=D.createElement('div');b.id='dlx';D.body.appendChild(b)}b.innerHTML='<div class="t"><b>'+esc(label)+'</b><span>'+p+'%</span></div><div class="bar"><i style="width:'+p+'%"></i></div>';b.className='on';clearTimeout(hid)}
function hide(){hid=setTimeout(function(){var b=D.getElementById('dlx');if(b)b.className=''},900)}
function job(ids,label){var tot=ids.length,d=0,ok=0;show(label,0);return ids.reduce(function(p,id){return p.then(function(){return dlOne(id).then(function(){ok++}).catch(function(){delete S.dl[id]}).then(function(){d++;show(label,Math.round(d/tot*100))})})},Promise.resolve()).then(function(){hide();return ok})}
var busy={};
function chRows(h){return h.replace(/<button class="li" data-a="(chap|pq)" data-id="(\d+)">[\s\S]*?<\/button>/g,function(m,act,id){var ch=S.ch[id];if(!ch)return m;var open=S.chOpen(ch),dn=S.dl[id];return'<div class="chrow">'+m+'<button class="chdl" data-a="dlch" data-id="'+id+'" aria-label="'+esc(L('download','Download'))+'"'+(open?'':' disabled')+'>'+(open?(dn?ic('check',18):ic('download',18)):ic('lock',18))+'</button></div>'})}
function fixSub(r,p){if(!r||r.h==null||!p)return r;var id=p.id,c=S.co[id]||{},own=S.access(c),open=courseOpen(id),done=open.length&&open.every(function(x){return S.dl[x.id]});
 r.h=r.h.replace(/<button[^>]*data-a="dlall"[\s\S]*?<\/button>/g,'');
 r.h=r.h.replace(/<div class="cd"><div class="row"><b>📈[\s\S]*?(?=<div class="cd"><h3>|<button)/,'');
 if(!own)r.h=r.h.replace(/(<button class="li" data-a="sec" data-id="\d+" data-k="notes">[\s\S]*?)<svg class="ic"[^>]*><path d="M6 11h12v9H6zM8 11V7a4 4 0 0 1 8 0v4"\/><\/svg>(<\/button>)/,'$1'+ic('chev',20)+'$2');
 r.h='<button class="bt gh" style="margin-bottom:12px" data-a="dlall" data-id="'+id+'"'+(done||!open.length?' disabled':'')+'>'+ic(done?'check':'download',20)+esc(done?L('downloaded','Downloaded'):L('download_all','Download for offline'))+'</button>'+(own?'':'<div class="sm" style="margin:0 0 12px">'+esc(L('free_sample','Free: part of Chapter 1 only'))+'</div>')+r.h;return r}
function qp(){var t=B.top&&B.top();return t&&t.n=='quiz'?t.p:null}
function key(p){return [p.ch||'',p.kind||'',p.title||''].join('|')}
function pos(){var c=D.querySelectorAll('#mn .chip');for(var i=0;i<c.length;i++){var m=/^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(c[i].textContent);if(m)return{i:+m[1],n:+m[2]}}return null}
function paint(p){var k=key(p),m=D.getElementById('mn');if(!m)return;var c=pos(),g=ld('bdu_eprog:'+k)||{tm:0,max:0,n:0};if(!D.hidden)g.tm++;if(c){g.n=c.n;if(c.i>g.max)g.max=c.i}st('bdu_eprog:'+k,g);
 var cv=g.n?Math.min(100,Math.round(g.max/g.n*100)):0,mi=Math.floor(g.tm/60),ts=mi>=60?Math.floor(mi/60)+'h '+(mi%60)+'m':mi+' min';
 var b=D.getElementById('epg');if(!b){b=D.createElement('div');b.id='epg';b.className='cpg';m.insertBefore(b,m.firstChild)}
 b.innerHTML='<div class="r"><span>'+esc(L('coverage','Coverage'))+'</span><b>'+cv+'%</b></div><div class="bar"><i style="width:'+cv+'%"></i></div><div class="r" style="margin:10px 0 0"><span>'+esc(L('time_spent','Time spent'))+'</span><b>'+ts+'</b></div>'}
function qzGet(){return +(ld('bdu_qz')||1)}
function setQz(z){z=Math.min(1.6,Math.max(0.8,Math.round(z*10)/10));st('bdu_qz',z);D.documentElement.style.setProperty('--qz',z);var s=D.getElementById('qzl');if(s)s.textContent=Math.round(z*100)+'%'}
function qzBar(){var m=D.getElementById('mn');if(!m||D.getElementById('qzb'))return;var b=D.createElement('div');b.id='qzb';b.className='qzb';b.innerHTML='<button data-a="qzm" aria-label="A-">A−</button><span id="qzl"></span><button data-a="qzp" aria-label="A+">A+</button>';m.insertBefore(b,m.firstChild);setQz(qzGet())}
var sty=D.createElement('style');
sty.textContent='#cpg{display:none!important}.chrow{display:flex;align-items:center;gap:8px}.chrow .li{flex:1;min-width:0}.chdl{flex:none;width:44px;height:44px;border-radius:14px;background:var(--s2);color:var(--pr);display:grid;place-items:center;border:0}.chdl[disabled]{opacity:.5}#dlx{position:fixed;left:16px;right:16px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:60;background:var(--cd);border:1px solid var(--ln);border-radius:16px;padding:12px 14px;box-shadow:0 8px 24px rgba(20,26,82,.18);opacity:0;transform:translateY(20px);pointer-events:none;transition:opacity .25s,transform .25s}#dlx.on{opacity:1;transform:none}#dlx .t{display:flex;justify-content:space-between;font-size:14px;margin-bottom:8px}#dlx .bar{height:6px;border-radius:9px;background:var(--bg);overflow:hidden}#dlx .bar i{display:block;height:100%;background:var(--pr);border-radius:9px;transition:width .25s}#fsm{position:fixed;inset:0;z-index:99;background:var(--bg);opacity:0;pointer-events:none}#fsm.on{opacity:1;pointer-events:auto}html.inquiz #mn{zoom:var(--qz,1)}.qzb{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin:0 0 10px}.qzb button{min-width:40px;height:36px;border-radius:12px;border:1px solid var(--ln);background:var(--cd);color:var(--ink)}.qzb span{font-size:13px;color:var(--sub)}';
D.head.appendChild(sty);
function init(){
Object.keys(S.dl).forEach(function(id){B.kv.get('ch:'+id).then(function(v){if(!v||!v.rows||!v.rows.length){delete S.dl[id];B.kv.del('ch:'+id);B.refreshView&&B.refreshView()}})});
var fm=D.createElement('div');fm.id='fsm';D.body.appendChild(fm);
D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-a="fsm"],[data-a="nfs"],[data-z="f"]')){fm.className='on';setTimeout(function(){fm.className=''},450)}},true);
var gb=B.get;B.get=function(u){var m=/^chapter_content\?.*chapter_id=eq\.(\d+)/.exec(String(u));if(!m)return gb.apply(this,arguments);var id=+m[1],ch=S.ch[id]||{},own=SB.admin||S.access(S.co[ch.course_id]||{}),kv=function(){return B.kv.get('ch:'+id).then(function(v){return v&&v.rows||[]})};
 if(own)return gb.apply(this,arguments).catch(kv);
 return B.fn('content',{chapter_id:id}).then(function(x){return Array.isArray(x)?x:[]}).catch(kv)};
var rq=R.quiz;R.quiz=function(p){if(p&&Array.isArray(p.items)&&!p.__s){p.__s=1;var it=p.items.slice();if(p.m=='practice')shuffle(it);p.items=it.map(shItem)}return rq.apply(this,arguments)};
var rsu=R.subject;R.subject=function(p){var f=rsu.apply(this,arguments);return f&&f.then?f.then(function(r){return fixSub(r,p)}):fixSub(f,p)};
var rsec=R.section;R.section=function(p){var f=rsec.apply(this,arguments);function fx(r){if(r&&r.h!=null&&(p.k=='notes'||p.k=='practice'))r.h=chRows(r.h);return r}return f&&f.then?f.then(fx):fx(f)};
var asec=A.sec;A.sec=function(a){if(a.getAttribute('data-k')=='notes')return B.go('section',{id:+a.getAttribute('data-id'),k:'notes'});return asec.apply(this,arguments)};
var rwk=R.weak;R.weak=function(){var a=arguments;return B.get('practice_attempts?select=chapter_id&user_id=eq.'+SB.uid()+'&limit=2000').catch(function(){return[]}).then(function(at){var miss=[];at.forEach(function(x){var k=x.chapter_id;if(k&&!S.ch[k]&&miss.indexOf(k)<0)miss.push(k)});if(!miss.length)return;return B.get('chapters?select=*&id=in.('+miss.join(',')+')').catch(function(){return[]}).then(function(rows){rows.forEach(function(c){S.ch[c.id]=c;if(!S.chs.some(function(x){return x.id==c.id}))S.chs.push(c)})})}).then(function(){return rwk.apply(null,a)})};
A.dlch=function(a){var id=+a.getAttribute('data-id'),ch=S.ch[id];if(!ch)return;
 if(S.dl[id])return B.confirm(L('remove_offline','Remove offline copy?'),B.nm(ch),L('remove','Remove'),true).then(function(y){if(y){delete S.dl[id];B.kv.del('ch:'+id);B.refreshView()}});
 if(!S.chOpen(ch))return B.toast(L('unlock_first','Unlock this subject first'));
 a.disabled=true;return job([id],L('downloading','Downloading')).then(function(n){B.toast(n?L('downloaded','Downloaded'):L('dl_fail','Download failed'));B.refreshView()})};
A.dlall=function(a){var id=+a.getAttribute('data-id');if(busy[id])return;var ids=courseOpen(id).map(function(x){return x.id}).filter(function(i){return !S.dl[i]});
 if(!ids.length)return B.toast(L('nothing_dl','Nothing to download'));
 busy[id]=1;a.disabled=true;return job(ids,L('downloading','Downloading')).then(function(n){busy[id]=0;B.toast(n?L('downloaded','Downloaded'):L('dl_fail','Download failed'));B.refreshView()})};
A.qzm=function(){setQz(qzGet()-0.1)};A.qzp=function(){setQz(qzGet()+0.1)};
B.hooks.push(function(){var t=B.top&&B.top(),on=!!(t&&t.n=='quiz');D.documentElement.classList.toggle('inquiz',on);if(!on){var z=D.getElementById('qzb');if(z)z.parentNode.removeChild(z)}});
setInterval(function(){var q=qp();if(!q)return;var m=D.getElementById('mn');if(!m)return;qzBar();paint(q)},1000);
}
if(D.readyState=='loading')D.addEventListener('DOMContentLoaded',init);else init();
})();
