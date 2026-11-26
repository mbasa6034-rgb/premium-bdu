(function(){
var W=window,D=document,SB=W.SB,I=W.I18N,B=W.BDU={S:{},A:{},R:{},hooks:[]};
var T=function(k,v){return I.t(k,v)},$=function(s,r){return(r||D).querySelector(s)};
B.T=T;B.$=$;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
B.esc=esc;
var P={dots:'M3 6h18M3 12h18M3 18h18',home:'M3 11l9-8 9 8M5 10v10h14V10',book:'M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4zM4 16a4 4 0 0 1 4-4h12',crown:'M3 7l4 4 5-7 5 7 4-4-2 12H5z',chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',menu:'M3 6h18M3 12h18M3 18h18',back:'M15 5l-7 7 7 7',lock:'M6 11h12v9H6zM8 11V7a4 4 0 0 1 8 0v4',check:'M5 13l4 4L19 7',x:'M6 6l12 12M18 6L6 18',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',bookmark:'M6 3h12v18l-6-4-6 4z',bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',moon:'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z',download:'M12 4v11M7 11l5 5 5-5M5 20h14',refresh:'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21a8 8 0 0 1 16 0',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',copy:'M9 9h11v11H9zM5 15V4h11',image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9h.01',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',edit:'M4 20h4L19 9l-4-4L4 16z',plus:'M12 5v14M5 12h14',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.01',logout:'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',file:'M6 3h8l4 4v14H6zM14 3v5h5',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',alert:'M12 3l10 18H2zM12 10v5M12 18v.01',chev:'M9 5l7 7-7 7',send:'M3 11l18-8-8 18-2-8z',pin:'M9 3h6l-1 6 3 3H7l3-3zM12 12v9',users:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 14a6 6 0 0 1 3 6',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',wallet:'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l2-3h12M16 14h2',tag:'M3 12V4h8l10 10-8 8z',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',flag:'M5 21V4h12l-2 4 2 4H5',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'};
B.ic=function(n,s){return'<svg class="ic" width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(P[n]||'')+'"/></svg>'};
B.am=function(){return I.lang=='am'};
B.nm=function(o,a){a=a||'title';var am=B.am()?(o[a+'_am']||o.name_am||o.title_am):'';return am||o[a]||o.title||o.name||''};
B.money=function(n){return new Intl.NumberFormat(B.am()?'am-ET':'en-US',{maximumFractionDigits:0}).format(Math.round(+n||0))+' '+T('birr')};
B.num=function(n){return new Intl.NumberFormat(B.am()?'am-ET':'en-US').format(+n||0)};
B.date=function(d){try{return new Date(d).toLocaleDateString(B.am()?'am-ET':'en-US',{year:'numeric',month:'short',day:'numeric'})}catch(e){return''}};
B.dt=function(d){try{return new Date(d).toLocaleString(B.am()?'am-ET':'en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return''}};
B.vib=function(){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
function call(m,p,b,x,r){var h={apikey:SB.K,'Content-Type':'application/json'};if(SB.t)h.Authorization='Bearer '+SB.t;if(x)for(var k in x)h[k]=x[k];
 return fetch(SB.U+p,{method:m,headers:h,body:b==null?undefined:JSON.stringify(b)}).then(function(r0){
  if(r0.status==401&&!r&&SB.refresh)return SB.refresh().then(function(ok){if(!ok)throw{s:401};return call(m,p,b,x,1)});
  return r0.text().then(function(tx){var j=null;try{j=tx?JSON.parse(tx):null}catch(e){}if(!r0.ok)throw{s:r0.status,j:j};return{j:j,r:r0}})})}
B.call=call;
B.get=function(q){return call('GET','/rest/v1/'+q).then(function(x){return x.j||[]})};
B.post=function(t,row,pref){return call('POST','/rest/v1/'+t,row,{Prefer:pref||'return=representation'}).then(function(x){return x.j})};
B.patch=function(t,f,row){return call('PATCH','/rest/v1/'+t+'?'+f,row,{Prefer:'return=representation'}).then(function(x){return x.j})};
B.del=function(t,f){return call('DELETE','/rest/v1/'+t+'?'+f).then(function(){return 1})};
B.rpc=function(n,a){return call('POST','/rest/v1/rpc/'+n,a||{}).then(function(x){return x.j})};
B.fn=function(n,a){return call('POST','/functions/v1/'+n,a||{}).then(function(x){return x.j})};
B.count=function(t,f){return call('HEAD','/rest/v1/'+t+'?select=id'+(f?'&'+f:''),null,{Prefer:'count=exact'}).then(function(x){return+((x.r.headers.get('content-range')||'').split('/')[1]||0)})};
B.enc=encodeURIComponent;
var db=null;
function idb(){return db||(db=new Promise(function(ok,no){try{var r=indexedDB.open('bdu',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}}catch(e){no(e)}}))}
function tx(m,f){return idb().then(function(d){return new Promise(function(ok,no){var q=f(d.transaction('kv',m).objectStore('kv'));q.onsuccess=function(){ok(q.result)};q.onerror=function(){no(q.error)}})})}
B.kv={
get:function(k){return tx('readonly',function(s){return s.get(k)}).catch(function(){try{var v=localStorage.getItem('kv:'+k);return v?JSON.parse(v):undefined}catch(e){}})},
set:function(k,v){return tx('readwrite',function(s){return s.put(v,k)}).catch(function(){try{localStorage.setItem('kv:'+k,JSON.stringify(v))}catch(e){}})},
del:function(k){return tx('readwrite',function(s){return s.delete(k)}).catch(function(){try{localStorage.removeItem('kv:'+k)}catch(e){}})},
keys:function(){return tx('readonly',function(s){return s.getAllKeys()}).catch(function(){return[]})}};
B.cached=function(k,q){return B.get(q).then(function(j){B.kv.set('c:'+k,j);return j}).catch(function(){return B.kv.get('c:'+k).then(function(v){return v||[]})})};
B.queue=function(t,row){return B.post(t,row,'return=minimal').catch(function(e){if(e&&e.s&&e.s<500&&e.s!=401)return;return B.kv.get('q').then(function(q){q=q||[];q.push({t:t,r:row});return B.kv.set('q',q)})})};
B.flush=function(){return B.kv.get('q').then(function(q){if(!q||!q.length)return;return B.kv.set('q',[]).then(function(){return Promise.all(q.map(function(x){return B.queue(x.t,x.r)}))})})};
B.nat=function(o){try{W.Native&&Native.postMessage(typeof o=='string'?o:JSON.stringify(o))}catch(e){}};
var NL={};B.on=function(t,f){(NL[t]=NL[t]||[]).push(f)};
W.onNative=function(m){if(m&&NL[m.t])NL[m.t].forEach(function(f){try{f(m)}catch(e){}})};
var pk=null;W.onPicked=function(b){if(pk){pk(b);pk=null}};
B.pick=function(){return new Promise(function(ok){pk=ok;B.nat('pick')})};
B.copy=function(s){B.nat('copy:'+s);B.toast(T('copied'))};
B.toast=function(m){var e=$('#tt');e.textContent=m;e.className='on';clearTimeout(e._t);e._t=setTimeout(function(){e.className=''},2800)};
B.close=function(){var o=$('#ov');o.className='';o.innerHTML='';o._f=o._c=null};
B.dlg=function(o){var v=$('#ov');v.innerHTML='<div class="mk" data-a="x"></div><div class="dg" role="dialog" aria-modal="true"><h3>'+esc(o.title||'')+'</h3><p>'+(o.html?o.body:esc(o.body||''))+'</p><div class="dr">'+(o.cancel?'<button class="bt gh" data-a="x">'+esc(o.cancel)+'</button>':'')+'<button class="bt'+(o.danger?' dn':'')+'" data-a="k">'+esc(o.ok||T('ok'))+'</button></div></div>';v.className='on';v._f=o.onok;v._c=o.oncancel};
B.sheet=function(h){var v=$('#ov');v.innerHTML='<div class="mk" data-a="x"></div><div class="sht" role="dialog" aria-modal="true">'+h+'</div>';v.className='on'};
B.A.x=function(){var c=$('#ov')._c;B.close();c&&c()};
B.A.k=function(){var f=$('#ov')._f;B.close();f&&f()};
B.confirm=function(title,body,ok,danger){return new Promise(function(r){B.dlg({title:title,body:body,ok:ok||T('ok'),cancel:T('cancel'),danger:danger,onok:function(){r(true)},oncancel:function(){r(false)}})})};
B.sk=function(n){var s='';for(n=n||5;n--;)s+='<div class="sk"></div>';return s};
B.empty=function(icon,msg){return'<div class="em">'+B.ic(icon,48)+'<p>'+esc(msg)+'</p></div>'};
B.san=function(h){var d=new DOMParser().parseFromString('<body>'+(h||''),'text/html');
 d.querySelectorAll('script,iframe,object,embed,style,link,meta,form,base').forEach(function(n){n.remove()});
 d.querySelectorAll('*').forEach(function(n){[].slice.call(n.attributes).forEach(function(a){var k=a.name.toLowerCase();if(k.indexOf('on')==0||(/^(href|src|xlink:href|srcset|action)$/.test(k)&&/^\s*(javascript|vbscript|data:text)/i.test(a.value)))n.removeAttribute(a.name)})});
 d.querySelectorAll('img').forEach(function(i){i.setAttribute('src',B.media(i.getAttribute('src')||''));i.setAttribute('loading','lazy');i.setAttribute('data-a','zoom')});
 d.querySelectorAll('a').forEach(function(a){a.setAttribute('target','_blank')});
 return d.body.innerHTML};
B.media=function(s){return/^(https?:|data:|blob:)/.test(s)?s:SB.U+'/storage/v1/object/public/content-media/'+s.replace(/^\/?(media\/)?/,'')};
B.PAL=[{k:'indigo',l:'#27338F',d:'#7B88FF'},{k:'green',l:'#1E7A4A',d:'#34C27F'},{k:'gray',l:'#4B5563',d:'#9CA3AF'},{k:'yellow',l:'#A16207',d:'#E0A526'},{k:'red',l:'#B3261E',d:'#FF6B60'},{k:'blue',l:'#1D5FBF',d:'#5B9BFF'},{k:'purple',l:'#6D28D9',d:'#B98CFF'},{k:'orange',l:'#C2410C',d:'#FF9A4D'},{k:'teal',l:'#0F766E',d:'#3FD1C0'},{k:'pink',l:'#BE185D',d:'#FF7AB6'}];
try{B.palIdx=+(localStorage.getItem('bdu_pal')||0)}catch(e){B.palIdx=0}
function isDark(){var r=D.documentElement,v=r.getAttribute('data-theme');return v=='dark'||(v!='light'&&!!W.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)}
function acc(){var p=B.PAL[B.palIdx]||B.PAL[0];D.documentElement.style.setProperty('--pr',isDark()?p.d:p.l)}
B.accent=function(i){B.palIdx=i;try{localStorage.setItem('bdu_pal',i)}catch(e){}acc()};
B.theme=function(v){try{localStorage.setItem('bdu_theme',v)}catch(e){}var r=D.documentElement;if(v=='light'||v=='dark')r.setAttribute('data-theme',v);else r.removeAttribute('data-theme');acc()};
try{B.theme(localStorage.getItem('bdu_theme')||'auto')}catch(e){}
try{W.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',acc)}catch(e){}
B.wm=function(){var w=$('#wm');if(SB.admin||!SB.phone){w.style.backgroundImage='none';return}var c=getComputedStyle(D.documentElement).getPropertyValue('--ink').trim()||'#000';
 var s='<svg xmlns="http://www.w3.org/2000/svg" width="220" height="160"><text x="10" y="90" transform="rotate(-25 110 80)" font-family="sans-serif" font-size="16" fill="'+c+'" fill-opacity="0.07">'+SB.phone+'</text></svg>';w.style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(s)+'")'};
var stk=[],cur=null;
B.top=function(){return stk[stk.length-1]};
B.go=function(n,p,tab){if(tab)stk=[];stk.push({n:n,p:p||{}});draw()};
B.back=function(){if(stk.length>1){stk.pop();draw();return true}return false};
B.reset=function(){stk=[]};
B.refreshView=function(){if(stk.length)draw(true)};
var TABS=[['home','home','nav_home'],['pnotes','crown','nav_pnotes'],['exams','book','nav_exams'],['me','user','nav_me']];
function nav(){var s=stk[0]&&stk[0].n,u=B.S.unread||0;$('#nv').innerHTML=TABS.map(function(t){return'<button data-a="tab" data-t="'+t[0]+'" class="'+(s==t[0]?'on':'')+'" aria-label="'+esc(T(t[2]))+'">'+B.ic(t[1])+'<span>'+esc(T(t[2]))+'</span>'+(t[0]=='home'&&u?'<i class="dot">'+u+'</i>':'')+'</button>'}).join('')}
B.nav=nav;
B.A.tab=function(a){B.go(a.getAttribute('data-t'),{},1)};
function draw(keep){var s=B.top(),f=B.R[s.n];if(!f)return;B.close();B.hooks.forEach(function(h){h()});var m=$('#mn');if(!keep)m.innerHTML=B.sk();
 Promise.resolve().then(function(){return f(s.p)}).then(function(r){if(B.top()!==s)return;r=typeof r=='string'?{h:r}:(r||{});
  $('#hd').innerHTML=(stk.length>1?'<button class="ib" data-a="back" aria-label="'+esc(T('back'))+'">'+B.ic('back')+'</button>':(r.lead||''))+'<h1>'+esc(r.t||T('app_name'))+'</h1>'+(r.act||'');
  $('#nv').style.display=r.nonav?'none':'flex';nav();
  if(r.h!=null){m.innerHTML=r.h;after(m)}
  if(r.after)r.after(m)}).catch(function(e){if(B.top()!==s)return;m.innerHTML='<div class="em">'+B.ic('alert',48)+'<p>'+esc(T(e&&e.s?'err_server':'err_net'))+'</p><button class="bt sm" data-a="retry">'+esc(T('retry'))+'</button></div>'})}
B.A.retry=function(){draw()};B.A.back=function(){B.back()};
function after(m){
 if(W.renderMathInElement){try{renderMathInElement(m,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}}
 [].slice.call(m.querySelectorAll('img[data-a=zoom]')).forEach(function(i){var u=i.getAttribute('src');B.kv.get('img:'+u).then(function(b){if(b&&b.size)i.src=URL.createObjectURL(b)})})}
B.after=after;
var zs=null;
B.A.zoom=function(a){var z=$('#zm');z.innerHTML='<button class="ib" data-a="zx" aria-label="'+esc(T('close'))+'">'+B.ic('x')+'</button><img alt="" src="'+esc(a.src)+'">';z.className='on';zs={s:1,x:0,y:0};var im=$('img',z);
 function ap(){im.style.transform='translate(-50%,-50%) translate('+zs.x+'px,'+zs.y+'px) scale('+zs.s+')'}ap();
 var d0=0,s0=1,p0=null,lt=0;
 z.ontouchstart=function(e){if(e.touches.length==2){d0=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);s0=zs.s}else{p0={x:e.touches[0].clientX-zs.x,y:e.touches[0].clientY-zs.y};var n=Date.now();if(n-lt<300){zs.s=zs.s>1?1:2.5;zs.x=zs.y=0;ap()}lt=n}};
 z.ontouchmove=function(e){e.preventDefault();if(e.touches.length==2&&d0){zs.s=Math.max(1,Math.min(6,s0*Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)/d0));ap()}else if(zs.s>1&&p0){zs.x=e.touches[0].clientX-p0.x;zs.y=e.touches[0].clientY-p0.y;ap()}};
 z.ontouchend=function(){d0=0;if(zs.s<=1){zs.x=zs.y=0;ap()}}};
B.A.zx=function(){var z=$('#zm');z.className='';z.innerHTML=''};
D.addEventListener('click',function(e){var a=e.target.closest('[data-a]');if(!a)return;var f=B.A[a.getAttribute('data-a')];if(f){B.vib();f(a,e)}});
['contextmenu','copy','cut','dragstart','selectstart'].forEach(function(ev){D.addEventListener(ev,function(e){if(SB.admin)return;if(e.target.closest&&e.target.closest('.allow-copy'))return;if(e.target.tagName=='INPUT'||e.target.tagName=='TEXTAREA')return;e.preventDefault()})});
var py=0,pull=false;
D.addEventListener('touchstart',function(e){var m=$('#mn');pull=m&&m.scrollTop<=0&&e.target.closest&&e.target.closest('#mn');py=e.touches[0].clientY},{passive:true});
D.addEventListener('touchend',function(e){if(pull&&e.changedTouches[0].clientY-py>110&&B.top()&&B.top().n=='home'&&B.A.refresh)B.A.refresh();pull=false},{passive:true});
W.addEventListener('langchange',function(){B.wm();if(SB.t&&stk.length){nav();draw(true)}});
W.onerror=function(m,s,l){try{if(SB.t)B.rpc('log_event',{p_type:'error',p_data:{m:String(m).slice(0,200),at:(s||'').split('/').pop()+':'+l}}).catch(function(){})}catch(e){}};
W.addEventListener('unhandledrejection',function(e){try{if(SB.t&&e.reason&&!e.reason.s)B.rpc('log_event',{p_type:'error',p_data:{m:String(e.reason.message||e.reason).slice(0,200)}}).catch(function(){})}catch(x){}});
})();
