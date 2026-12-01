(function(){
var W=window,D=document,B=W.BDU,T=B.T,esc=B.esc,ic=B.ic,SB=W.SB,S=B.S,$=B.$,A=B.A,R=B.R;
S.sel={};S.dl={};S.bm={};S.prof={};S.courses=[];S.chs=[];S.ch={};S.co={};S.own={};S.tiers=[];S.cfg={};S.track='';S.U={info:{v:'',b:0,notif:false},cfg:null,dl:null,need:false};
function wifi(){try{return localStorage.getItem('bdu_wifi')!='0'}catch(e){return true}}
function lsget(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
S.load=function(){var uid=SB.uid();
 return Promise.all([B.cached('prof','profiles?select=*&id=eq.'+uid),B.cached('courses','courses?select=*&order=year,semester,sort,id'),B.cached('chs','chapters?select=*&order=course_id,no&limit=5000'),B.cached('own','purchases?select=course_id&user_id=eq.'+uid),B.cached('tiers','discount_tiers?select=*&order=min_subjects'),B.cached('cfg','settings?select=key,value&limit=500'),B.cached('bm','bookmarks?select=chapter_id&user_id=eq.'+uid)]).then(function(r){
  S.prof=r[0][0]||{};S.courses=r[1];S.chs=r[2];S.own={};r[3].forEach(function(x){S.own[x.course_id]=1});S.tiers=r[4];S.cfg={};r[5].forEach(function(x){S.cfg[x.key]=x.value});S.bm={};r[6].forEach(function(x){S.bm[x.chapter_id]=1});
  S.ch={};S.chs.forEach(function(c){S.ch[c.id]=c});S.co={};S.courses.forEach(function(c){S.co[c.id]=c});
  return B.cached('trk','field_tracks?select=track&field_of_study=eq.'+B.enc(S.prof.field_of_study||'')).then(function(t){S.track=(t[0]||{}).track||''});
 }).then(function(){return B.kv.keys()}).then(function(k){S.dl={};k.forEach(function(x){if(String(x).indexOf('ch:')==0)S.dl[String(x).slice(3)]=1})})};
S.access=function(c){return SB.admin||(S.prof&&S.prof.is_premium)||!!S.own[c.id]};
S.chOpen=function(ch){return SB.admin||ch.is_free||ch.no==1||S.access(S.co[ch.course_id]||{})};
function trackOk(c){var t=c.tracks;if(SB.admin||!t||!S.track)return true;if(typeof t=='string')t=t.replace(/[{}"]/g,'').split(',');return t.indexOf('all')>=0||t.indexOf(S.track)>=0}
function ysTag(c){return T('year_n',{n:c.year})+' · '+T('sem_n',{n:c.semester})}
function courseRow(c){var own=S.access(c);return'<button class="li" data-a="subj" data-id="'+c.id+'"><div class="avt">'+ic('book')+'</div><div class="b"><b>'+esc(B.nm(c))+'</b><small>'+esc(ysTag(c))+'</small></div>'+(own?'<span class="bdg ok">'+ic('check',14)+esc(T('unlocked'))+'</span>':'<span class="bdg g">'+esc(B.money(c.price))+'</span>')+'</button>'}
R.home=function(){var last=lsget('bdu_last',null),f=lsget('bdu_ys','all'),list=S.courses.filter(trackOk),ys={};list.forEach(function(c){ys[c.year+'-'+c.semester]=[c.year,c.semester]});
 var chips='<button class="chip'+(f=='all'?' on':'')+'" data-a="ys" data-v="all">'+esc(T('all'))+'</button>'+Object.keys(ys).sort().map(function(k){return'<button class="chip'+(f==k?' on':'')+'" data-a="ys" data-v="'+k+'">'+esc(T('year_n',{n:ys[k][0]})+' · '+T('sem_n',{n:ys[k][1]}))+'</button>'}).join('');
 var shown=list.filter(function(c){return f=='all'||f==c.year+'-'+c.semester});
 var h=banners()+'<div class="hero"><small>'+esc(T('hello'))+'</small><h2>'+esc(S.prof.full_name||SB.name||'')+'</h2><small>'+esc((S.prof.campus||'')+(S.prof.field_of_study?' · '+S.prof.field_of_study:''))+'</small></div>';
 if(last&&S.ch&&S.ch[last.ch]){h+='<button class="li" data-a="chap" data-id="'+last.ch+'"><div class="avt">'+ic('clock')+'</div><div class="b"><small>'+esc(T('continue'))+'</small><b>'+esc(B.nm(S.ch[last.ch]))+'</b></div>'+ic('chev')+'</button>'}
 h+='<div class="chips">'+chips+'</div>'+(shown.length?shown.map(courseRow).join(''):B.empty('book',T('empty_subjects')));
 return{t:T('app_name'),h:h,lead:'<button class="ib" data-a="tools" aria-label="'+esc(T('tools'))+'">'+ic('dots')+'</button>',act:'<button class="ib" data-a="search" aria-label="'+esc(T('search'))+'">'+ic('search')+'</button><button class="ib" data-a="refresh" aria-label="'+esc(T('refresh'))+'">'+ic('refresh')+'</button>'}};
A.ys=function(a){lsset('bdu_ys',a.getAttribute('data-v'));B.refreshView()};
function banners(){var h='',U=S.U;
 if(S.newContent)h+='<div class="ban">'+ic('download')+'<div style="flex:1"><b>'+esc(T('content_new'))+'</b></div><button class="bt" data-a="updcontent">'+esc(T('update'))+'</button></div>';
 if(U.dl&&U.dl.st=='running')h+='<div class="ban gd"><div style="flex:1"><b>'+esc(T('app_downloading'))+' '+(U.dl.p||0)+'%</b><div class="bar"><i style="width:'+(U.dl.p||0)+'%"></i></div></div></div>';
 if(U.dl&&U.dl.st=='done')h+='<div class="ban gd">'+ic('download')+'<div style="flex:1"><b>'+esc(T('app_ready'))+'</b></div><button class="bt" data-a="install">'+esc(T('install'))+'</button></div>';
 if(U.need)h+='<div class="ban gd">'+ic('shield')+'<div style="flex:1"><b>'+esc(T('unknown_why'))+'</b></div><button class="bt" data-a="unknown">'+esc(T('allow'))+'</button></div>';
 if(!U.info.notif&&lsget('bdu_asked',false))h+='<div class="ban">'+ic('bell')+'<div style="flex:1"><b>'+esc(T('notif_banner'))+'</b></div><button class="bt" data-a="perm">'+esc(T('enable'))+'</button></div>';
 return h}
R.subject=function(p){var c=S.co[p.id],own=S.access(c),chs=S.chs.filter(function(x){return x.course_id==c.id});
 var h='<div class="cd"><h3>'+esc(B.nm(c))+'</h3><div class="sm">'+esc(ysTag(c))+' · '+esc(T('chapters_n',{n:chs.length}))+'</div>'+(own?'':'<button class="bt gd" style="margin-top:12px" data-a="buy1" data-id="'+c.id+'">'+ic('crown',20)+esc(T('unlock_for',{p:B.money(c.price)}))+'</button>')+'<button class="bt gh" style="margin-top:8px" data-a="dlall" data-id="'+c.id+'">'+ic('download',20)+esc(T('download_all'))+'</button></div>';
 h+=chs.length?chs.map(function(x){var open=S.chOpen(x);return'<button class="li" data-a="chap" data-id="'+x.id+'"><div class="avt">'+x.no+'</div><div class="b"><b>'+esc(B.nm(x))+'</b><small>'+(S.dl[x.id]?esc(T('offline_ready')):'')+'</small></div>'+(open?((x.is_free||x.no==1)&&!own?'<span class="bdg ok">'+esc(T('free'))+'</span>':''):ic('lock',20))+'</button>'}).join(''):B.empty('book',T('empty_chapters'));
 return{t:B.nm(c),h:h}};
A.subj=function(a){B.go('subject',{id:+a.getAttribute('data-id')})};
A.chap=function(a){B.go('chapter',{id:+a.getAttribute('data-id')})};
function getRows(id){return B.get('chapter_content?select=*&chapter_id=eq.'+id+'&order=part,id').then(function(r){if(S.dl[id])B.kv.set('ch:'+id,{rows:r,at:S.ver||0});return r}).catch(function(e){return B.kv.get('ch:'+id).then(function(v){if(v)return v.rows;throw e})})}
function group(rows){var g={},o=[];rows.forEach(function(r){var k=r.kind+'|'+r.title;if(!g[k]){g[k]={kind:r.kind,title:r.title,data:{},items:[],total:0,html:''};o.push(g[k])}var d=r.data||{};if(d.items)g[k].items=g[k].items.concat(d.items);if(d.total)g[k].total=Math.max(g[k].total,d.total);if(d.html)g[k].html+=d.html;if(d.minutes)g[k].data.minutes=d.minutes});return o}
var EX=['questions','quiz','mid','final','mock','test'];
R.chapter=function(p){var ch=S.ch[p.id];if(!ch)return{h:B.empty('alert',T('err_server'))};lsset('bdu_last',{ch:ch.id});
 return getRows(ch.id).then(function(rows){var g=group(rows).filter(function(x){return x.kind!='mid'&&x.kind!='final'&&x.kind!='test'}),open=S.chOpen(ch),h='<div class="cd"><div class="row"><div><h3>'+esc(B.nm(ch))+'</h3><div class="sm">'+esc(B.nm(S.co[ch.course_id]||{}))+'</div></div><button class="ib f0" data-a="bm" data-id="'+ch.id+'" aria-label="'+esc(T('bookmark'))+'" style="'+(S.bm[ch.id]?'color:var(--gold)':'')+'">'+ic('bookmark')+'</button></div></div>';
  if(!g.length)h+=B.empty('file',T('empty_content'));
  g.forEach(function(x,i){if(x.kind=='notes'||x.html){h+='<button class="li" data-a="note" data-id="'+ch.id+'" data-i="'+i+'"><div class="avt">'+ic('file')+'</div><div class="b"><b>'+esc(x.title)+'</b><small>'+esc(T('notes'))+'</small></div>'+ic('chev')+'</button>'}
   else{var n=x.items.length,tot=Math.max(x.total,n);h+='<div class="cd"><b>'+esc(x.title)+'</b><div class="sm">'+esc(T('questions_n',{n:tot}))+'</div>'+(tot>n?'<div class="ban gd" style="margin:8px 0">'+ic('lock',20)+'<div style="flex:1">'+esc(T('locked_more',{n:tot-n}))+'</div><button class="bt" data-a="buy1" data-id="'+ch.course_id+'">'+esc(T('unlock'))+'</button></div>':'')+'<div class="row" style="margin-top:8px"><button class="bt" data-a="quiz" data-id="'+ch.id+'" data-i="'+i+'" data-m="practice">'+esc(T('practice'))+'</button><button class="bt gh" data-a="quiz" data-id="'+ch.id+'" data-i="'+i+'" data-m="mock">'+ic('clock',20)+esc(T('mock'))+'</button></div></div>'}});
  return B.kv.get('wrong:'+ch.id).then(function(w){if(w&&w.length)h+='<button class="bt gh" data-a="rtm" data-id="'+ch.id+'">'+ic('refresh',20)+esc(T('retry_mistakes',{n:w.length}))+'</button>';
   if(!open&&!g.length)h+='<button class="bt gd" data-a="buy1" data-id="'+ch.course_id+'">'+esc(T('unlock'))+'</button>';
   h+='<div class="row" style="margin-bottom:12px;flex-wrap:wrap"><button class="bt gh sm" data-a="aisum" data-id="'+ch.id+'">'+esc(T('ai_summary'))+'</button><button class="bt gh sm" data-a="aigl" data-id="'+ch.id+'">'+esc(T('ai_glossary'))+'</button><button class="bt gh sm" data-a="aitut" data-id="'+ch.id+'">'+esc(T('ai_tutor'))+'</button></div>';
   S.cur={ch:ch,g:g};return{t:B.nm(ch),h:h}})})};
A.bm=function(a){var id=+a.getAttribute('data-id');if(S.bm[id]){delete S.bm[id];B.del('bookmarks','user_id=eq.'+SB.uid()+'&chapter_id=eq.'+id).catch(function(){})}else{S.bm[id]=1;B.post('bookmarks',{user_id:SB.uid(),chapter_id:id},'return=minimal').catch(function(){})}a.style.color=S.bm[id]?'var(--gold)':'';B.toast(T(S.bm[id]?'bookmarked':'bookmark_removed'))};
A.note=function(a){var x=S.cur.g[+a.getAttribute('data-i')];B.go('note',{html:x.html,title:x.title})};
R.note=function(p){return{t:p.title,h:'<div class="nt cd">'+B.san(p.html)+'</div>'}};
var Q=null,iv=null;
B.hooks.push(function(){if(iv){clearInterval(iv);iv=null}});
function nq(q,i){var am=B.am(),o=(am&&q.options_am)||q.options||q.o||q.choices||[],a=q.answer!=null?q.answer:q.a!=null?q.a:q.correct;if(typeof a=='string'){var k='ABCDEFGH'.indexOf(a.toUpperCase());a=(a.length==1&&k>=0)?k:o.indexOf(a)}
 return{i:i,q:(am&&q.q_am)||q.q||q.question||q.text||'',o:o,a:a,e:(am&&q.explain_am)||q.explain||q.explanation||q.e||'',raw:q}}
A.quiz=function(a){var x=S.cur.g[+a.getAttribute('data-i')],m=a.getAttribute('data-m'),n=x.items.length;if(!n)return B.toast(T('empty_content'));
 var ch=S.cur.ch.id;Promise.all([B.kv.get('wrong:'+ch),B.kv.get('okq:'+ch)]).then(function(r){var its=m=='practice'?adapt(x.items,r[0]||[],r[1]||[]):x.items;if(m=='practice'&&its.length==x.items.length&&(r[1]||[]).length)B.kv.del('okq:'+ch);B.go('quiz',{ch:ch,title:x.title,kind:x.kind,items:its,m:m,min:x.data.minutes})})};
function adapt(items,wr,okq){var k=JSON.stringify,W={},O={};wr.forEach(function(x){W[k(x)]=1});okq.forEach(function(x){O[x]=1});var pool=items.filter(function(x){return!O[k(x)]});if(pool.length<3)pool=items;return pool.filter(function(x){return W[k(x)]}).concat(pool.filter(function(x){return!W[k(x)]}))}
function strip(h){return String(h||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()}
function aiErrKey(e){return e&&e.s==429?'ai_limit':'ai_error'}
A.rtm=function(a){var id=+a.getAttribute('data-id');B.kv.get('wrong:'+id).then(function(w){if(w&&w.length)B.go('quiz',{ch:id,title:T('mistakes'),kind:'retry',items:w,m:'practice'})})};
R.quiz=function(p){var qs=p.items.map(nq);Q={pg:pgm(p.items),po:{},p:p,qs:qs,i:0,ans:[],t0:Date.now(),done:false,limit:p.m=='mock'?(p.min||Math.ceil(qs.length))*60:0};
 iv=setInterval(tick,1000);return{t:p.title,nonav:true,h:qHtml()}};
B.hooks.push(function(){if(Q&&!Q.done&&B.top()&&B.top().n!='quiz')Q=null});
function el(){return Math.floor((Date.now()-Q.t0)/1000)}
function fmt(s){s=Math.max(0,s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function tick(){if(!Q||Q.done){clearInterval(iv);return}var e=$('#qt');if(!e)return;var s=Q.limit?Q.limit-el():el();e.textContent=fmt(s);if(Q.limit&&s<=0)finish()}
function qHtml(){var q=Q.qs[Q.i],pr=Q.p.m=='practice',got=Q.ans[Q.i],shown=pr&&got!=null,L='ABCDEFGH';
 var h='<div class="row" style="margin-bottom:8px"><span class="chip f0">'+(Q.i+1)+' / '+Q.qs.length+'</span><span class="chip f0" id="qt">'+fmt(Q.limit?Q.limit-el():el())+'</span><button class="ib f0" data-a="qnav" aria-label="'+esc(T('navigator'))+'">'+ic('grid')+'</button></div><div class="bar"><i style="width:'+Math.round((Q.ans.filter(function(x){return x!=null}).length/Q.qs.length)*100)+'%"></i></div>';
 var pks=String(q.raw.pg||'').split(',').map(function(k){return k.trim()}).filter(function(k){return Q.pg[k]});pks.forEach(function(k,n){h+='<button class="bt gh" data-a="qpg" data-k="'+k+'" style="margin-bottom:8px">📖 '+esc((Q.po[k]?'Hide ':'Read ')+(pks.length>1?'Passage '+(n+1):'passage'))+'</button>'+(Q.po[k]?'<div class="cd nt">'+B.san(Q.pg[k])+'</div>':'')});h+='<div class="q nt">'+B.san(q.q)+'</div>'+q.o.map(function(o,k){var c='op';if(shown){if(k==q.a)c+=' ok';else if(k==got)c+=' no'}else if(k==got)c+=' sel';return'<button class="'+c+'" data-a="qp" data-k="'+k+'"><span>'+L[k]+'</span><div class="nt" style="flex:1">'+B.san(o)+'</div></button>'}).join('');
 if(shown&&q.e)h+='<div class="cd nt"><b>'+esc(T('explanation'))+'</b><div>'+B.san(q.e)+'</div></div>';
 h+='<div class="row" style="margin-top:12px"><button class="bt gh" data-a="qprev"'+(Q.i?'':' disabled')+'>'+esc(T('prev'))+'</button>'+(Q.i<Q.qs.length-1?'<button class="bt" data-a="qnext">'+esc(T('next'))+'</button>':'<button class="bt gd" data-a="qfin">'+esc(T('finish'))+'</button>')+'</div>';return h}
function rq(){var m=$('#mn');m.innerHTML=qHtml();B.after(m)}
A.qp=function(a){if(Q.p.m=='practice'&&Q.ans[Q.i]!=null)return;Q.ans[Q.i]=+a.getAttribute('data-k');rq()};
A.qpg=function(a){var k=a.getAttribute('data-k');Q.po[k]=!Q.po[k];rq()};function pgm(it){var m={};it.forEach(function(x){if(x.passage)m[x.pg||'1']=x.passage});return m}
A.qnext=function(){if(Q.i<Q.qs.length-1){Q.i++;rq()}};A.qprev=function(){if(Q.i>0){Q.i--;rq()}};
A.qnav=function(){B.sheet('<h3>'+esc(T('navigator'))+'</h3><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px">'+Q.qs.map(function(q,i){return'<button class="chip'+(Q.ans[i]!=null?' on':'')+'" style="justify-content:center;min-height:48px;'+(i==Q.i?'outline:2px solid var(--gold)':'')+'" data-a="qgo" data-i="'+i+'">'+(i+1)+'</button>'}).join('')+'</div>')};
A.qgo=function(a){Q.i=+a.getAttribute('data-i');B.close();rq()};
A.qfin=function(){var un=Q.qs.length-Q.ans.filter(function(x){return x!=null}).length;if(un)B.confirm(T('finish'),T('unanswered',{n:un}),T('finish')).then(function(y){if(y)finish()});else finish()};
function finish(){if(!Q||Q.done)return;Q.done=true;clearInterval(iv);var sc=0,wrong=[],wq=[];Q.qs.forEach(function(q,i){if(Q.ans[i]==q.a)sc++;else{wrong.push(i);wq.push(q.raw)}});var secs=Math.min(el(),Q.limit||1e9),p=Q.p,ch=S.ch[p.ch]||{};
 B.queue('practice_attempts',{user_id:SB.uid(),course_id:ch.course_id,chapter_id:p.ch,kind:p.kind,score:sc,total:Q.qs.length,seconds:secs,wrong:wrong});
 if(p.m=='practice'&&p.kind!='retry'){var ck=Q.qs.filter(function(q,i){return Q.ans[i]==q.a}).map(function(q){return JSON.stringify(q.raw)});B.kv.get('okq:'+p.ch).then(function(o){B.kv.set('okq:'+p.ch,Array.from(new Set((o||[]).concat(ck))))})}
 B.kv.get('wrong:'+p.ch).then(function(old){var keep=p.kind=='retry'?wq:(old||[]).concat(wq);var seen={},out=[];keep.forEach(function(x){var k=JSON.stringify(x);if(!seen[k]){seen[k]=1;out.push(x)}});return B.kv.set('wrong:'+p.ch,out)});
 var days=lsget('bdu_days',[]),td=new Date().toDateString();if(days.indexOf(td)<0)days.push(td);lsset('bdu_days',days.slice(-400));
 var pct=Math.round(sc*100/Q.qs.length),h='<div class="ring" style="--p:'+pct+'"><b>'+pct+'%</b></div><h2 style="text-align:center">'+esc(T('score',{a:sc,b:Q.qs.length}))+'</h2><p class="sm" style="text-align:center;margin-bottom:16px">'+esc(T('time_spent'))+': '+fmt(secs)+'</p>';
 h+=Q.qs.map(function(q,i){var ok=Q.ans[i]==q.a;return'<div class="cd"><div class="row"><span class="bdg '+(ok?'ok':'er')+' f0">'+(i+1)+'</span><div class="nt">'+B.san(q.q)+'</div></div><div class="sm">'+esc(T('your_answer'))+': '+(Q.ans[i]!=null?esc(String(q.o[Q.ans[i]]).replace(/<[^>]*>/g,'')):'—')+'</div>'+(ok?'':'<div class="sm" style="color:var(--ok)">'+esc(T('correct_answer'))+': '+esc(String(q.o[q.a]||'').replace(/<[^>]*>/g,''))+'</div>')+(ok?'':'<button class="bt gh sm" data-a="aiexp" data-i="'+i+'">'+esc(T('ai_explain'))+'</button><div id="ax'+i+'"></div>')+(q.e?'<div class="nt sm">'+B.san(q.e)+'</div>':'')+'</div>'}).join('');
 h+=(wrong.length?'<button class="bt gh" data-a="aimis" style="margin-bottom:8px">'+ic('star',20)+esc(T('ai_misc'))+'</button><div id="mis"></div>':'')+'<button class="bt" data-a="done">'+esc(T('done'))+'</button>';var m=$('#mn');m.innerHTML=h;B.after(m);m.scrollTop=0}
A.done=function(){Q=null;B.back()};
B.leaveQuiz=function(){return Q&&!Q.done};
R.stats=function(){return B.get('practice_attempts?select=*&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=500').catch(function(){return[]}).then(function(at){
 if(!at.length)return{t:T('nav_stats'),h:B.empty('chart',T('empty_stats'))};
 var sc=0,tot=0,secs=0,byC={},byCh={},days={};at.forEach(function(a){sc+=a.score;tot+=a.total;secs+=a.seconds||0;[[byC,a.course_id],[byCh,a.chapter_id]].forEach(function(z){var o=z[0][z[1]]||(z[0][z[1]]={s:0,t:0});o.s+=a.score;o.t+=a.total});days[new Date(a.created_at).toDateString()]=1});
 var st=0,d=new Date();if(!days[d.toDateString()])d.setDate(d.getDate()-1);while(days[d.toDateString()]){st++;d.setDate(d.getDate()-1)}
 function bar(n,o){var p=Math.round(o.s*100/o.t);return'<div style="margin-bottom:12px"><div class="row"><span style="flex:1;font-weight:600">'+esc(n)+'</span><span class="f0 sm">'+p+'%</span></div><div class="bar"><i style="width:'+p+'%"></i></div></div>'}
 var h='<div class="row" style="margin-bottom:12px"><div class="cd" style="margin:0;text-align:center"><h2 style="margin:0">'+Math.round(sc*100/tot)+'%</h2><div class="sm">'+esc(T('accuracy'))+'</div></div><div class="cd" style="margin:0;text-align:center"><h2 style="margin:0">'+st+'</h2><div class="sm">'+esc(T('streak'))+'</div></div><div class="cd" style="margin:0;text-align:center"><h2 style="margin:0">'+Math.round(secs/60)+'</h2><div class="sm">'+esc(T('minutes'))+'</div></div></div>';
 h+='<div class="cd"><h3>'+esc(T('by_subject'))+'</h3>'+Object.keys(byC).map(function(k){return bar(B.nm(S.co[k]||{title:'#'+k}),byC[k])}).join('')+'</div>';
 var weak=Object.keys(byCh).map(function(k){return[k,byCh[k]]}).filter(function(x){return x[1].t>=3}).sort(function(a,b){return a[1].s/a[1].t-b[1].s/b[1].t}).slice(0,5);
 if(weak.length)h+='<div class="cd"><h3>'+esc(T('weak_topics'))+'</h3>'+weak.map(function(x){return'<button style="display:block;width:100%;text-align:start" data-a="chap" data-id="'+x[0]+'">'+bar(B.nm(S.ch[x[0]]||{title:'#'+x[0]}),x[1])+'</button>'}).join('')+'</div>';
 return{t:T('nav_stats'),h:h}})};
function tiers(n){var t=null;(S.tiers||[]).forEach(function(x){if(n>=x.min_subjects&&(!t||x.min_subjects>t.min_subjects))t=x});return t}
function quote(){var ids=Object.keys(S.sel),sub=0;ids.forEach(function(i){sub+=+(S.co[i]||{}).price||0});var t=tiers(ids.length),pct=t?+t.percent:0,nx=null;(S.tiers||[]).forEach(function(x){if(x.min_subjects>ids.length&&+x.percent>pct&&(!nx||x.min_subjects<nx.min_subjects))nx=x});
 return{n:ids.length,sub:sub,pct:pct,tot:Math.round(sub*(100-pct))/100,nx:nx}}
function sum(){var q=quote(),h='<table class="tb"><tr><td>'+esc(T('subtotal'))+'</td><td>'+B.money(q.sub)+'</td></tr><tr><td>'+esc(T('discount'))+' ('+q.pct+'%)</td><td>−'+B.money(q.sub-q.tot)+'</td></tr><tr><td>'+esc(T('total'))+'</td><td style="font-size:18px">'+B.money(q.tot)+'</td></tr></table>';
 if(q.nx&&q.n)h+='<p class="sm" style="margin-top:8px;color:var(--gold)">'+esc(T('nudge',{n:q.nx.min_subjects-q.n,p:q.nx.percent}))+'</p>';
 var e=$('#sum');if(e)e.innerHTML=h;return h}
R.buy=function(p){if(p&&p.pre)S.sel[p.pre]=1;
 return B.get('payments?select=*&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1').catch(function(){return[]}).then(function(pm){var last=pm[0],pend=last&&last.status=='pending';
  var list=S.courses.filter(function(c){return trackOk(c)&&!S.access(c)}),h='';
  if(last)h+='<div class="cd"><div class="row"><b>'+esc(T('last_payment'))+'</b><span class="bdg f0 '+(last.status=='approved'?'ok':last.status=='declined'?'er':'g')+'">'+esc(T('st_'+last.status))+'</span></div><div class="sm">'+B.money(last.total)+' · '+B.date(last.created_at)+'</div></div>';
  if(!list.length)return{t:T('nav_premium'),h:h+B.empty('check',T('all_unlocked'))};
  h+='<h2>'+esc(T('pick_subjects'))+'</h2>'+list.map(function(c){return'<label class="ck'+(S.sel[c.id]?' on':'')+'"><input type="checkbox" data-a="tog" data-id="'+c.id+'"'+(S.sel[c.id]?' checked':'')+'><div style="flex:1"><b>'+esc(B.nm(c))+'</b><div class="sm">'+esc(ysTag(c))+'</div></div><span class="bdg g">'+esc(B.money(c.price))+'</span></label>'}).join('');
  h+='<div class="cd" id="sum">'+sum()+'</div><div class="cd"><h3>'+esc(T('choose_bank'))+'</h3><div class="chips" id="bk"></div><div class="allow-copy" id="bi" style="white-space:pre-wrap;margin:12px 0 8px"></div><button class="bt gh sm" data-a="cpinfo">'+ic('copy',18)+esc(T('copy'))+'</button></div>';
  h+='<div id="rc"></div><button class="bt gh" data-a="rcpick" '+(pend?'disabled':'')+'>'+ic('image',20)+esc(T('choose_receipt'))+'</button><button class="bt gd" style="margin-top:8px" data-a="send" '+(pend?'disabled':'')+'>'+ic('send',20)+esc(T('send_approval'))+'</button>'+(pend?'<p class="sm" style="margin-top:8px">'+esc(T('pending_note'))+'</p>':'');
  S.pendingPay=pend;return{t:T('nav_premium'),h:h,after:bankView}})};
A.tog=function(a){var id=a.getAttribute('data-id');if(a.checked)S.sel[id]=1;else delete S.sel[id];a.closest('.ck').className='ck'+(a.checked?' on':'');sum()};
A.cpinfo=function(){B.copy(bankInfo(S.bank||'telebirr'))};
A.buy1=function(a){S.sel={};B.go('buy',{pre:+a.getAttribute('data-id')},1)};
A.rcpick=function(){B.pick().then(function(b){S.rc=b;var e=$('#rc');if(e)e.innerHTML='<img alt="" style="max-width:100%;border-radius:12px;margin-bottom:12px" src="data:image/jpeg;base64,'+b+'">'})};
A.send=function(a){var ids=Object.keys(S.sel).map(Number);if(!ids.length)return B.toast(T('err_select'));if(!S.rc)return B.toast(T('err_receipt'));
 a.disabled=true;B.fn('submit-receipt',{course_ids:ids,image:S.rc,mime:'image/jpeg',bank:S.bank||'telebirr'}).then(function(r){S.rc=null;S.sel={};B.toast(T('sent_ok'));B.go('buy',{},1)}).catch(function(e){a.disabled=false;B.toast(T(e&&e.j&&e.j.error=='pending'?'err_pending':e&&e.s==429?'err_rate':'err_server'))})};
A.aiexp=function(a){var i=+a.getAttribute('data-i'),q=Q.qs[i],el=$('#ax'+i);el.innerHTML='<div class="sk"></div>';
 B.fn('ai',{action:'explain',q:strip(q.q),your:Q.ans[i]!=null?strip(q.o[Q.ans[i]]):'',correct:strip(q.o[q.a]),lang:I18N.lang}).then(function(r){el.innerHTML='<div class="cd nt" style="white-space:pre-wrap">'+esc(r.text||'')+'</div>'}).catch(function(e){el.innerHTML='<div class="sm">'+esc(T(aiErrKey(e)))+'</div>'})};
A.aimis=function(){var el=$('#mis');el.innerHTML='<div class="sk"></div>';var items=[];Q.qs.forEach(function(q,i){if(Q.ans[i]!=q.a)items.push({q:strip(q.q),your:Q.ans[i]!=null?strip(q.o[Q.ans[i]]):'',correct:strip(q.o[q.a])})});
 B.fn('ai',{action:'misconceptions',items:items,lang:I18N.lang}).then(function(r){el.innerHTML=(r.items||[]).map(function(x){return'<div class="cd nt"><b>'+esc(x.misconception||'')+'</b><div>'+esc(x.fix||'')+'</div></div>'}).join('')}).catch(function(e){el.innerHTML='<div class="sm">'+esc(T(aiErrKey(e)))+'</div>'})};
A.aisum=function(a){B.go('aisum',{id:+a.getAttribute('data-id')})};A.aigl=function(a){B.go('aigl',{id:+a.getAttribute('data-id')})};A.aitut=function(a){B.go('aitut',{id:+a.getAttribute('data-id')})};
S.tut={};
function tutHtml(h){return h.map(function(m){return'<div class="cd nt" style="'+(m.role=='user'?'margin-inline-start:24px;background:var(--bg)':'margin-inline-end:24px')+'">'+esc(m.content).replace(/\n/g,'<br>')+'</div>'}).join('')}
R.aitut=function(p){var h=S.tut[p.id]=S.tut[p.id]||[];return{t:T('ai_tutor'),h:'<div id="tl" style="max-height:60vh;overflow:auto">'+tutHtml(h)+'</div><div class="row" style="margin-top:12px"><input class="in" id="tq" placeholder="'+esc(T('ai_ph'))+'" style="margin:0;flex:1"><button class="bt sm" data-a="tsend" data-id="'+p.id+'">'+esc(T('ai_send'))+'</button></div>',after:function(){var l=$('#tl');if(l)l.scrollTop=l.scrollHeight}}};
A.tsend=function(a){var id=+a.getAttribute('data-id'),q=$('#tq'),t=q.value.trim();if(!t)return;var h=S.tut[id]=S.tut[id]||[];h.push({role:'user',content:t});q.value='';$('#tl').innerHTML=tutHtml(h)+'<div class="sm">…</div>';
 B.fn('ai',{action:'ask',chapter_id:id,messages:h,lang:I18N.lang}).then(function(r){h.push({role:'assistant',content:r.text||''})}).catch(function(e){h.push({role:'assistant',content:T(aiErrKey(e))})}).then(function(){B.refreshView()})};
R.aisum=function(p){return{t:T('ai_summary'),h:'<div class="chips">'+[['1',T('ai_len_1')],['5',T('ai_len_5')],['full',T('ai_len_full')]].map(function(x){return'<button class="chip" data-a="sumgo" data-id="'+p.id+'" data-v="'+x[0]+'">'+esc(x[1])+'</button>'}).join('')+'</div><div id="ao" style="margin-top:12px"></div>'}};
A.sumgo=function(a){var o=$('#ao');o.innerHTML='<div class="sk"></div>';B.fn('ai',{action:'summary',chapter_id:+a.getAttribute('data-id'),len:a.getAttribute('data-v'),lang:I18N.lang}).then(function(r){o.innerHTML='<div class="cd nt" style="white-space:pre-wrap">'+esc(r.text||'')+'</div>'}).catch(function(e){o.innerHTML='<div class="sm">'+esc(T(aiErrKey(e)))+'</div>'})};
R.aigl=function(p){return B.fn('ai',{action:'glossary',chapter_id:p.id,lang:I18N.lang}).then(function(r){var ts=r.terms||[];return{t:T('ai_glossary'),h:ts.length?ts.map(function(x){return'<button class="li" style="display:block;width:100%" data-a="gldef"><b>'+esc(x.en||'')+'</b>'+(x.am?' · '+esc(x.am):'')+'<div class="sm" style="display:none;margin-top:6px">'+esc(x.def||'')+'</div></button>'}).join(''):B.empty('file',T('ai_error'))}}).catch(function(e){return{t:T('ai_glossary'),h:B.empty('alert',T(aiErrKey(e)))}})};
A.gldef=function(a){var d=a.querySelector('div');d.style.display=d.style.display=='none'?'block':'none'};
R.notices=function(){return B.cached('ann','announcements?select=*&order=pinned.desc,created_at.desc&limit=100').then(function(an){
 var latest=an.reduce(function(m,x){return Math.max(m,new Date(x.created_at).getTime())},0);lsset('bdu_nseen',latest);S.unread=0;B.nav();
 if(!an.length)return{t:T('notice_board'),h:B.empty('bell',T('empty_notices'))};
 return{t:T('notice_board'),h:an.map(function(x){var body=esc((B.am()&&x.body_am)||x.body||'').replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" style="color:var(--pr)">$1</a>').replace(/\n/g,'<br>'),m='';
  if(x.media_url){var k=x.media_kind;m=k=='image'?'<img data-a="zoom" src="'+esc(x.media_url)+'" alt="" style="width:100%;border-radius:12px;margin:8px 0">':(k=='audio'||k=='voice')?'<audio controls src="'+esc(x.media_url)+'" style="width:100%;margin:8px 0"></audio>':'<a class="bt gh sm" style="margin:8px 0" target="_blank" href="'+esc(x.media_url)+'">'+ic('file',18)+esc(T('open_file'))+'</a>'}
  return'<div class="cd">'+(x.pinned?'<span class="bdg g">'+ic('pin',14)+esc(T('pinned'))+'</span> ':'')+'<h3>'+esc((B.am()&&x.title_am)||x.title||'')+'</h3><div class="nt">'+body+'</div>'+m+'<div class="sm">'+B.date(x.created_at)+'</div></div>'}).join('')}})};
S.checkUnread=function(){return B.cached('ann','announcements?select=id,created_at&order=created_at.desc&limit=50').then(function(an){var seen=lsget('bdu_nseen',0);S.unread=an.filter(function(x){return new Date(x.created_at).getTime()>seen}).length;B.nav()})};
function li(a,i,t,x){return'<button class="li" data-a="'+a+'"><div class="avt">'+ic(i)+'</div><div class="b"><b>'+esc(T(t))+'</b></div>'+(x||ic('chev'))+'</button>'}
R.tools=function(){return{t:T('tools'),h:li('open_notices','bell','ads_board',S.unread?'<i class="bdg er">'+S.unread+'</i>':'')+li('open_gpa','chart','gpa')+li('open_search','search','search')+li('open_bm','bookmark','bookmarks')+li('open_log','list','changelog')+li('open_about','info','about')+li('open_terms','file','terms')+li('open_priv','shield','privacy')+'<p class="sm" style="text-align:center;margin-top:16px">v'+esc(S.U.info.v||'—')+' ('+(S.U.info.b||0)+')</p>'}};
R.me=function(){var st=R.settings(),pr=S.prof||{};
 return{t:T('nav_me'),h:'<div class="cd"><div class="row"><div class="avt">'+ic('user')+'</div><div style="flex:1;min-width:0"><b>'+esc(pr.full_name||SB.name||'')+'</b><div class="sm allow-copy">'+esc(pr.phone||SB.phone||'')+'</div><div class="sm">'+esc((pr.campus||'')+(pr.field_of_study?' · '+pr.field_of_study:''))+'</div></div></div></div>'+li('open_stats','chart','nav_stats')+li('open_bm','bookmark','bookmarks')+st.h+(SB.admin?li('open_admin','shield','admin'):'')+'<button class="bt dn" style="margin-top:16px" data-a="logout">'+ic('logout',20)+esc(T('logout'))+'</button>'}};
R.exams=function(){var l=S.courses.filter(trackOk);return{t:T('nav_exams'),h:l.length?l.map(courseRow).join(''):B.empty('book',T('empty_subjects'))}};
var GP={'A+':4,'A':4,'A-':3.75,'B+':3.5,'B':3,'B-':2.75,'C+':2.5,'C':2,'C-':1.75,'D':1,'F':0},gr=[{c:3,g:'A'}];
function gpaSum(){var sc=0,cr=0;gr.forEach(function(r){var c=+r.c||0;sc+=c*GP[r.g];cr+=c});var e=$('#gs');if(e)e.innerHTML='<h2 style="margin:0">'+(cr?(sc/cr).toFixed(2):'0.00')+'</h2><div class="sm">'+cr+' '+esc(T('credits'))+'</div>'}
function gpaHtml(){return'<div class="cd" style="text-align:center" id="gs"></div>'+gr.map(function(r,i){return'<div class="row" style="margin-bottom:8px"><input class="in" type="number" min="0" data-i="'+i+'" data-k="c" value="'+r.c+'" placeholder="'+esc(T('credit'))+'" style="margin:0;flex:1"><select class="in" data-i="'+i+'" data-k="g" style="margin:0;flex:2">'+Object.keys(GP).map(function(k){return'<option'+(k==r.g?' selected':'')+'>'+k+'</option>'}).join('')+'</select></div>'}).join('')+'<button class="bt gh" data-a="gadd">'+ic('plus',20)+esc(T('add'))+'</button>'}
R.gpa=function(){return{t:T('gpa'),h:'<div id="gp">'+gpaHtml()+'</div>',after:function(){gpaSum();var g=$('#gp');g.oninput=g.onchange=function(e){var t=e.target,i=+t.getAttribute('data-i');if(gr[i])gr[i][t.getAttribute('data-k')]=t.value;gpaSum()}}}};
A.gadd=function(){gr.push({c:3,g:'A'});$('#gp').innerHTML=gpaHtml();gpaSum()};
var BANKS=[{k:'telebirr',n:'Telebirr',key:'bank_telebirr'},{k:'abyssinia',n:'Abyssinia',key:'bank_abyssinia'},{k:'cbe',n:'CBE',key:'bank_cbe'}];
function bankInfo(k){var b=BANKS.filter(function(x){return x.k==k})[0]||BANKS[0];return(B.am()&&S.cfg[b.key+'_am'])||S.cfg[b.key]||''}
function bankView(){var k=S.bank||'telebirr';S.bank=k;var e=$('#bi'),c=$('#bk');if(e)e.textContent=bankInfo(k);if(c)c.innerHTML=BANKS.map(function(b){return'<button class="chip'+(k==b.k?' on':'')+'" data-a="bank" data-v="'+b.k+'">'+esc(b.n)+'</button>'}).join('')}
A.bank=function(a){S.bank=a.getAttribute('data-v');bankView()};
A.pal=function(a){B.accent(+a.getAttribute('data-v'));B.refreshView()};
A.tools=function(){B.go('tools')};A.open_gpa=function(){B.go('gpa')};A.open_stats=function(){B.go('stats')};
A.open_notices=function(){B.go('notices')};A.open_bm=function(){B.go('bookmarks')};A.open_search=A.search=function(){B.go('search')};A.open_settings=function(){B.go('settings')};A.open_log=function(){B.go('changelog')};
A.open_about=function(){B.go('page',{k:'about'})};A.open_terms=function(){B.go('page',{k:'terms'})};A.open_priv=function(){B.go('page',{k:'privacy'})};A.open_admin=function(){B.go('admin')};
A.logout=function(){B.confirm(T('logout'),T('logout_q'),T('logout'),true).then(function(y){if(y)SB.logout()})};
R.page=function(p){var k=p.k,v=(B.am()&&S.cfg[k+'_am'])||S.cfg[k]||T(k+'_body'),h='<div class="cd nt" style="white-space:pre-wrap">'+esc(v)+'</div>';
 if(k=='about')h+='<div class="cd"><h3>'+esc(T('contact'))+'</h3><div class="allow-copy">'+esc(S.cfg.contact_telegram||'')+'</div></div>';return{t:T(k=='about'?'about':k),h:h}};
R.changelog=function(){return B.get('app_config?select=*&id=eq.1').catch(function(){return[]}).then(function(r){var c=r[0]||{};return{t:T('changelog'),h:'<div class="cd nt" style="white-space:pre-wrap"><b>v'+esc(c.version||S.U.info.v)+'</b><br>'+esc((B.am()&&c.changelog_am)||c.changelog||T('empty_changelog'))+'</div>'}})};
R.bookmarks=function(){var ids=Object.keys(S.bm);return{t:T('bookmarks'),h:ids.length?ids.map(function(i){var c=S.ch[i];return c?'<button class="li" data-a="chap" data-id="'+i+'"><div class="avt">'+ic('bookmark')+'</div><div class="b"><b>'+esc(B.nm(c))+'</b><small>'+esc(B.nm(S.co[c.course_id]||{}))+'</small></div></button>':''}).join(''):B.empty('bookmark',T('empty_bm'))}};
R.search=function(){return{t:T('search'),h:'<input class="in" id="q" placeholder="'+esc(T('search_ph'))+'" autocomplete="off"><div id="sr"></div>',after:function(){var q=$('#q');q.focus();q.oninput=function(){var v=q.value.trim().toLowerCase(),o='';if(v.length>1){S.courses.filter(function(c){return(c.title+' '+(c.title_am||'')+' '+(c.name_am||'')).toLowerCase().indexOf(v)>=0}).forEach(function(c){o+=courseRow(c)});S.chs.filter(function(c){return(c.title+' '+(c.title_am||'')).toLowerCase().indexOf(v)>=0}).slice(0,30).forEach(function(c){o+='<button class="li" data-a="chap" data-id="'+c.id+'"><div class="avt">'+c.no+'</div><div class="b"><b>'+esc(B.nm(c))+'</b><small>'+esc(B.nm(S.co[c.course_id]||{}))+'</small></div></button>'})}$('#sr').innerHTML=o||(v.length>1?B.empty('search',T('no_results')):'')}}}};
function sw(a,on,t){return'<div class="li" style="min-height:56px"><div class="b"><b>'+esc(T(t))+'</b></div><label class="sw"><input type="checkbox" data-a="'+a+'"'+(on?' checked':'')+'><i></i></label></div>'}
R.settings=function(){var th=lsget('bdu_theme',null)||(function(){try{return localStorage.getItem('bdu_theme')||'auto'}catch(e){return'auto'}})();
 var h='<h3>'+esc(T('language'))+'</h3><div class="chips"><button class="chip'+(I18N.lang=='en'?' on':'')+'" data-a="lang" data-v="en">English</button><button class="chip'+(I18N.lang=='am'?' on':'')+'" data-a="lang" data-v="am">አማርኛ</button></div>';
 h+='<h3>'+esc(T('theme'))+'</h3><div class="chips">'+['auto','light','dark'].map(function(x){return'<button class="chip'+(th==x?' on':'')+'" data-a="theme" data-v="'+x+'">'+esc(T('theme_'+x))+'</button>'}).join('')+'</div>';
 h+='<h3>'+esc(T('colour'))+'</h3><div class="pal">'+B.PAL.map(function(p,i){return'<button class="dt'+(B.palIdx==i?' on':'')+'" data-a="pal" data-v="'+i+'" style="background:'+p.l+'" aria-label="'+esc(T('c_'+p.k))+'" title="'+esc(T('c_'+p.k))+'"></button>'}).join('')+'</div>';
 h+=sw('rem',lsget('bdu_rem',false),'daily_reminder');
 if(!S.U.info.notif)h+='<button class="bt gh" style="margin-top:8px" data-a="perm">'+ic('bell',20)+esc(T('enable_notif'))+'</button>';
 h+='<button class="bt gh" style="margin-top:8px" data-a="refresh">'+ic('refresh',20)+esc(T('check_updates'))+'</button>';return{t:T('settings'),h:h}};
A.lang=function(a){I18N.set(a.getAttribute('data-v'));touch();remind()};
A.theme=function(a){B.theme(a.getAttribute('data-v'));B.wm();B.refreshView()};
A.wifi=function(a){try{localStorage.setItem('bdu_wifi',a.checked?'1':'0')}catch(e){}};
A.rem=function(a){lsset('bdu_rem',a.checked);remind();if(a.checked&&!S.U.info.notif)A.perm()};
function remind(){var on=lsget('bdu_rem',false);B.nat({a:'remind',on:on,h:19,m:0,title:T('app_name'),body:T('reminder_text')})}
A.perm=function(){lsset('bdu_asked',true);B.nat({a:'perm'});setTimeout(function(){B.nat({a:'info'})},1500)};
B.askNotif=function(){if(lsget('bdu_asked',false))return;B.dlg({title:T('notif_title'),body:T('notif_why'),ok:T('allow'),cancel:T('later'),onok:A.perm,oncancel:function(){lsset('bdu_asked',true)}})};
 A.dlall=function(a){
  var id=+a.getAttribute('data-id');

  var chs=S.chs.filter(function(x){
    return x.course_id==id && S.chOpen(x);
  });

  // Do not download an empty subject
  if(!chs.length){
    B.toast(T('empty_chapters'));
    return Promise.resolve();
  }

  B.toast(T('downloading'));

  return chs.reduce(function(p,ch){
    return p.then(function(){
      S.dl[ch.id]=1;

      return getRows(ch.id).then(function(rows){
        var urls={};

        rows.forEach(function(r){
          var data=JSON.stringify(r.data||{});
          var matches=data.match(/src=\\?"([^"\\]+)/g)||[];

          matches.forEach(function(m){
            urls[m.replace(/src=\\?"/,'')]=1;
          });
        });

        return Promise.all(Object.keys(urls).map(function(u){
          var full=B.media(u);

          return fetch(full).then(function(r){
            if(!r.ok) throw new Error('Download failed');

            return r.blob();
          }).then(function(b){
            return B.kv.set('img:'+full,b);
          }).catch(function(e){
            console.warn('Image download failed:',e);
          });
        }));
      }).catch(function(e){
        delete S.dl[ch.id];
        console.error('Chapter download failed:',e);
      });
    });
  },Promise.resolve()).then(function(){
    B.toast(T('downloaded'));
    B.refreshView();
  });
};
A.refresh=function(){B.toast(T('checking'));return checkAll(true)};
A.updcontent=function(){S.newContent=false;S.load().then(function(){var ids=Object.keys(S.dl);return ids.reduce(function(p,i){return p.then(function(){return getRows(i)})},Promise.resolve())}).then(function(){B.toast(T('updated'));B.refreshView()})};
function checkAll(manual){return Promise.all([B.get('content_version?select=version&id=eq.1').catch(function(){return null}),B.get('app_config?select=*&id=eq.1').catch(function(){return null}),B.get('payments?select=id,status&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1').catch(function(){return null})]).then(function(r){
  var v=r[0]&&r[0][0]&&r[0][0].version,seen=lsget('bdu_cv',null);if(v&&seen!=null&&v!=seen)S.newContent=true;if(v&&seen==null)lsset('bdu_cv',v);S.ver=v||S.ver;if(manual&&v&&!S.newContent)B.toast(T('up_to_date'));
  var cfg=r[1]&&r[1][0];if(cfg){S.U.cfg=cfg;appCheck(cfg)}
  var pm=r[2]&&r[2][0];if(pm){var old=lsget('bdu_pay',null);if(old&&old.id==pm.id&&old.s=='pending'&&pm.status!='pending'){B.toast(T('st_'+pm.status));S.load().then(function(){B.refreshView()})}lsset('bdu_pay',{id:pm.id,s:pm.status})}
  if(manual)return S.load().then(function(){return S.checkUnread()}).then(function(){B.refreshView()});S.checkUnread();var t=B.top();if(t&&(t.n=='home'||t.n=='me'))B.refreshView()})}
S.checkAll=checkAll;
function appCheck(c){var U=S.U;if(!U.info.b||!c.build)return;
 if(c.min_build&&U.info.b<c.min_build)block(c);
 if(+c.build>U.info.b&&c.apk_url&&(!U.dl||U.dl.st=='failed'||U.dl.st=='sha_bad'||U.dl.st==null)){B.nat({a:'dl',url:c.apk_url,sha:c.apk_sha256||'',build:+c.build,wifi:wifi()});poll()}}
var pi=null;function poll(){if(pi)return;pi=setInterval(function(){B.nat({a:'dlstatus'})},1500)}
function block(c){var b=$('#blk');if(!b){b=D.createElement('div');b.id='blk';b.className='blk';D.body.appendChild(b);B.blocked=true}var d=S.U.dl,msg=d&&d.st=='done'?'<button class="bt gd" data-a="install">'+esc(T('install'))+'</button>':'<p>'+esc(T('app_downloading'))+' '+((d&&d.p)||0)+'%</p><div class="bar"><i style="width:'+((d&&d.p)||0)+'%"></i></div>';b.innerHTML=ic('shield',64)+'<h2>'+esc(T('update_required'))+'</h2><p class="sm">'+esc(T('update_required_sub'))+'</p>'+msg}
B.on('dl',function(m){S.U.dl=m;if(m.st=='done'||m.st=='failed'||m.st=='sha_bad'){clearInterval(pi);pi=null}if(S.U.cfg&&S.U.cfg.min_build&&S.U.info.b<S.U.cfg.min_build)block(S.U.cfg);var t=B.top();if(t&&t.n=='home')B.refreshView()});
B.on('info',function(m){S.U.info={v:m.v,b:+m.b,notif:!!m.notif};if(S.U.cfg)appCheck(S.U.cfg);touch()});
B.on('need_unknown',function(){S.U.need=true;B.refreshView()});
B.on('push',function(m){B.toast((m.title?m.title+': ':'')+(m.body||''));S.checkUnread();checkAll(false)});
B.on('open',function(m){if(m.to=='notices')B.go('notices',{},0)});
B.on('resume',function(){if(SB.t)checkAll(false)});
B.on('fcm',function(m){if(!SB.t||!m.token)return;B.post('device_tokens?on_conflict=token',{token:m.token,user_id:SB.uid(),language:I18N.lang,updated_at:new Date().toISOString()},'resolution=merge-duplicates,return=minimal').catch(function(){})});
A.install=function(){B.nat({a:'install'})};A.unknown=function(){B.nat({a:'unknown'});S.U.need=false};
function touch(){if(!SB.t)return;B.rpc('touch_app',{p_version:S.U.info.v||'',p_build:S.U.info.b||0,p_lang:I18N.lang}).catch(function(){})}
S.touch=touch;S.remind=remind;
})();
