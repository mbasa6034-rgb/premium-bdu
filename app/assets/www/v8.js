(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic,$=B.$;
function L(k,e){var x=T(k);return x==k?e:x}
var C=2*Math.PI*52,SENDING=0;
B.nat=function(o){if(o&&o.a=='dl'&&/t\.me\//.test(o.url||''))return;try{W.Native&&Native.postMessage(typeof o=='string'?o:JSON.stringify(o))}catch(e){}};
function shrink(b64){return new Promise(function(ok,no){var im=new Image();im.onload=function(){var s=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s)||1;c.height=Math.round(im.height*s)||1;c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.8).split(',')[1])};im.onerror=no;im.src='data:image/jpeg;base64,'+b64})}
function up(body,cb,retry){return new Promise(function(ok,no){var x=new XMLHttpRequest();x.open('POST',SB.U+'/functions/v1/submit-receipt');x.setRequestHeader('Content-Type','application/json');x.setRequestHeader('apikey',SB.K);if(SB.t)x.setRequestHeader('Authorization','Bearer '+SB.t);x.timeout=120000;
 x.upload.onprogress=function(e){if(e.lengthComputable)cb(Math.min(99,Math.round(e.loaded*100/e.total)))};
 x.upload.onload=function(){cb(100,1)};
 x.onload=function(){var j=null;try{j=JSON.parse(x.responseText)}catch(e){}if(x.status==401&&!retry&&SB.refresh)return SB.refresh().then(function(k){if(k)up(body,cb,1).then(ok,no);else no({s:401})});x.status<300?ok(j):no({s:x.status,j:j})};
 x.onerror=function(){no(new TypeError('net'))};x.ontimeout=x.onerror;x.send(JSON.stringify(body))})}
function ring(){var v=$('#ov');v.innerHTML='<div class="mk"></div><div class="dg" role="dialog" aria-modal="true" style="text-align:center"><h3>'+esc(L('sending_receipt','Sending receipt'))+'</h3><svg width="140" height="140" viewBox="0 0 120 120" style="margin:12px auto;display:block"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--ln)" stroke-width="10"/><circle id="rp" cx="60" cy="60" r="52" fill="none" stroke="var(--pr)" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'" transform="rotate(-90 60 60)" style="transition:stroke-dashoffset .2s"/><text id="rv" x="60" y="68" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">0%</text></svg><p class="sm" id="rl"></p></div>';v.className='on'}
function setRing(p,done){var c=$('#rp'),t=$('#rv'),l=$('#rl');if(c)c.setAttribute('stroke-dashoffset',String(C*(1-p/100)));if(t)t.textContent=p+'%';if(l)l.textContent=done?L('checking_receipt','Checking receipt…'):''}
function thumb(){return'<div class="row" style="margin:0 0 12px;gap:12px"><img alt="" data-a="zoom" src="data:image/jpeg;base64,'+S.rc+'" style="width:72px;height:72px;object-fit:cover;border-radius:12px;flex:none"><div class="sm" style="flex:1">'+esc(L('receipt_ready','Receipt ready. Tap the photo to view.'))+'</div></div>'}
var pb=R.buy;
R.buy=function(p){return Promise.resolve(pb(p)).then(function(x){if(!x||!x.h||x.h.indexOf('data-a="send"')<0)return x;var oa=x.after;x.act='<button class="bt sm" data-a="send"'+(S.pendingPay?' disabled':'')+'>'+ic('send',18)+esc(T('send_approval'))+'</button>';x.after=function(m){if(oa)oa(m);m.querySelectorAll('[data-a="send"]').forEach(function(b){b.remove()});var rc=m.querySelector('#rc');if(rc)rc.innerHTML=S.rc?thumb():''};return x})};
A.rcpick=function(){B.pick().then(shrink).then(function(b){S.rc=b;B.refreshView()}).catch(function(){B.toast(T('err_receipt'))})};
A.send=function(){if(SENDING)return;var ids=Object.keys(S.sel).map(Number);if(!ids.length)return B.toast(T('err_select'));if(!S.rc)return B.toast(T('err_receipt'));if(!S.bank)return B.toast(L('err_method','Choose a payment method first'));SENDING=1;ring();
 up({course_ids:ids,image:S.rc,mime:'image/jpeg',bank:S.bank},setRing).then(function(){SENDING=0;S.sel={};B.close();B.toast(T('sent_ok'));B.go('buy',{},1)}).catch(function(e){SENDING=0;B.close();B.toast(T(e&&e.j&&e.j.error=='pending'?'err_pending':e&&e.s==429?'err_rate':'err_server'))})};
})();
