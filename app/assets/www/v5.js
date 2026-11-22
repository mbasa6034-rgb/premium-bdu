(function(){
var W=window,D=document,B=W.BDU,R=B.R,A=B.A,S=B.S,T=B.T,esc=B.esc;
function L(k,en){var x=T(k);return x==k?en:x}
var P=7;
var st=D.createElement('style');
st.textContent='.anb{display:flex;align-items:flex-end;gap:2px}.anb>div{flex:1;height:100%;display:flex;align-items:flex-end}.anb i{display:block;width:100%;background:var(--pr);border-radius:3px 3px 0 0}.anl{display:flex;justify-content:space-between;font-size:11px;color:var(--sub);margin-top:4px}.ank{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}.ank .cd{margin:0;text-align:center}.ank b{font-size:22px;display:block}.ank span{font-size:12px;color:var(--sub)}.anp{display:flex;gap:8px;margin-bottom:12px}.anp .bt{flex:1}.ant{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;font-size:14px}';
D.head.appendChild(st);
function q(p){return B.get(p).catch(function(){return[]})}
function dk(t){var d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function bars(a,lab,h){var m=Math.max.apply(null,a.concat(1));return'<div class="anb" style="height:'+h+'px">'+a.map(function(v){return'<div><i style="height:'+Math.max(2,Math.round(v*100/m))+'%"></i></div>'}).join('')+'</div><div class="anl">'+lab+'</div>'}
function ids(c){if(typeof c=='string')c=c.replace(/[{}"]/g,'').split(',');return(c||[]).filter(Boolean)}
function top(o,n){return Object.keys(o).sort(function(a,b){return o[b]-o[a]}).slice(0,n)}
function row(name,v,max,suf){return'<div class="ant"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(name)+'</span><b>'+v+(suf||'')+'</b></div><div class="bar" style="margin:0 0 10px"><i style="width:'+Math.max(3,Math.round(v*100/max))+'%"></i></div>'}
function cn(id){var c=S.courses.filter(function(x){return x.id==id})[0];return c?B.nm(c):'#'+id}
R.adm_an=function(){var f=encodeURIComponent(new Date(Date.now()-P*864e5).toISOString());
return Promise.all([q('events?select=type,data,created_at&created_at=gte.'+f+'&order=created_at.desc&limit=5000'),q('practice_attempts?select=chapter_id&limit=5000'),q('profiles?select=created_at,campus,is_premium&limit=5000'),q('payments?select=total,course_ids,created_at&status=eq.approved&limit=2000')]).then(function(r){
var ev=r[0],pa=r[1],pr=r[2],py=r[3],hr=[],i;for(i=0;i<24;i++)hr.push(0);
var dl={},nu={},days=[],lbl=[];for(i=P-1;i>=0;i--){var t=Date.now()-i*864e5;days.push(dk(t));lbl.push(new Date(t))}
days.forEach(function(d){dl[d]=0;nu[d]=0});
var lg=0,er=0,cv={},sv={};
ev.forEach(function(e){if(e.type=='login'){lg++;var k=dk(e.created_at);if(k in dl)dl[k]++}if(e.type=='login'||e.type=='view_ch')hr[new Date(e.created_at).getHours()]++;if(e.type=='error')er++;if(e.type=='view_ch'){var c=e.data&&e.data.c;if(c){cv[c]=(cv[c]||0)+1;var ch=S.ch[c];if(ch)sv[ch.course_id]=(sv[ch.course_id]||0)+1}}});
var done={};pa.forEach(function(x){done[x.chapter_id]=(done[x.chapter_id]||0)+1});
var camp={},prem=0;pr.forEach(function(p){var k=dk(p.created_at);if(k in nu)nu[k]++;if(p.is_premium)prem++;var c=p.campus||'—';camp[c]=(camp[c]||0)+1});
var rev=0,revP=0,rs={},cut=Date.now()-P*864e5;
py.forEach(function(p){var tt=+p.total||0,a=ids(p.course_ids);rev+=tt;if(new Date(p.created_at).getTime()>=cut){revP+=tt;a.forEach(function(c){rs[c]=(rs[c]||0)+tt/a.length})}});
var ph=hr.indexOf(Math.max.apply(null,hr)),hv=Math.max.apply(null,hr);
var nl=function(n){return Math.round(n).toLocaleString()};
var h='<div class="anp">'+[7,14,30].map(function(d){return'<button class="bt'+(d==P?'':' gh')+' sm" data-a="anp" data-d="'+d+'">'+d+' '+esc(L('days','days'))+'</button>'}).join('')+'</div>'
+'<div class="ank"><div class="cd"><b>'+nl(pr.length)+'</b><span>'+esc(L('an_users','Users'))+'</span></div><div class="cd"><b>'+nl(prem)+'</b><span>'+esc(L('an_prem','Premium'))+'</span></div><div class="cd"><b>'+nl(revP)+'</b><span>ETB · '+P+' '+esc(L('days','days'))+'</span></div><div class="cd"><b>'+nl(rev)+'</b><span>ETB · '+esc(L('an_all','all time'))+'</span></div><div class="cd"><b>'+nl(lg)+'</b><span>'+esc(L('an_logins','Logins'))+'</span></div><div class="cd"><b>'+nl(er)+'</b><span>'+esc(L('an_err','Errors'))+'</span></div></div>';
if(hv>0)h+='<div class="cd"><h3>'+esc(L('an_hours','Busiest hours'))+'</h3>'+bars(hr,'<span>0</span><span>6</span><span>12</span><span>18</span><span>23</span>',90)+'<p class="sm" style="margin-top:8px">📣 '+esc(L('an_best','Best time to announce'))+': '+ph+':00–'+(ph+1)+':00</p></div>';
var dd=function(d){return d.getDate()+'/'+(d.getMonth()+1)};
h+='<div class="cd"><h3>'+esc(L('an_logins_day','Logins per day'))+'</h3>'+bars(days.map(function(d){return dl[d]}),'<span>'+dd(lbl[0])+'</span><span>'+dd(lbl[lbl.length-1])+'</span>',80)+'</div>'
+'<div class="cd"><h3>'+esc(L('an_new_users','New users per day'))+'</h3>'+bars(days.map(function(d){return nu[d]}),'<span>'+dd(lbl[0])+'</span><span>'+dd(lbl[lbl.length-1])+'</span>',80)+'</div>';
var ts=top(sv,8);if(ts.length)h+='<div class="cd"><h3>'+esc(L('an_top_sub','Most opened subjects'))+'</h3>'+ts.map(function(c){return row(cn(c),sv[c],sv[ts[0]])}).join('')+'</div>';
var tr=top(rs,8);if(tr.length)h+='<div class="cd"><h3>'+esc(L('an_rev_sub','Sales by subject'))+'</h3>'+tr.map(function(c){return row(cn(c),Math.round(rs[c]),rs[tr[0]],' ETB')}).join('')+'</div>';
var tc=top(camp,6);if(tc.length)h+='<div class="cd"><h3>'+esc(L('an_campus','Users by campus'))+'</h3>'+tc.map(function(c){return row(c,camp[c],camp[tc[0]])}).join('')+'</div>';
var tp=top(cv,10);if(tp.length)h+='<div class="cd"><h3>'+esc(L('an_drop','Chapters students leave'))+'</h3>'+tp.map(function(c){var v=cv[c],d=done[c]||0,p=Math.min(100,Math.round(d*100/v)),ch=S.ch[c]||{title:'#'+c};return'<div class="ant"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(B.nm(ch))+'</span><b>'+v+' 👁</b></div><div class="bar" style="margin:0 0 4px"><i style="width:'+p+'%"></i></div><div class="sm" style="margin-bottom:10px">'+p+'% '+esc(L('practice_done','practice done'))+(v>=5&&p<40?' · ⚠ '+esc(L('dropoff','drop-off risk')):'')+'</div>'}).join('')+'</div>';
if(!ev.length&&!pr.length)h=B.empty('chart',L('no_data','No data yet'));
return{t:L('analytics','Analytics'),h:h}})};
A.anp=function(a){P=+a.getAttribute('data-d');B.refreshView()};
})();
