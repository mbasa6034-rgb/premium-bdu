(function(){
var W=window,B=W.BDU,A=B.A,S=B.S,T=B.T,esc=B.esc,ic=B.ic,$=B.$;
var TG=/^https:\/\/(t|telegram)\.me\//i;
function L(k,en){var x=T(k);return x==k?en:x}
function cu(){var c=S.U&&S.U.cfg,b=S.U&&S.U.info&&S.U.info.b;return c&&b&&c.apk_url&&TG.test(c.apk_url)&&+c.build>b?c:null}
function go(){var c=cu();if(!c)return false;W.location.href=c.apk_url;return true}
A.gotg=go;
var n0=B.nat;B.nat=function(o){if(o&&o.a=='dl'&&TG.test(o.url||''))return;return n0.apply(this,arguments)};
var rf=A.refresh;A.refresh=function(){return Promise.resolve(rf.apply(this,arguments)).then(function(){go()})};
var ca=S.checkAll;
S.checkAll=function(m){return Promise.resolve(ca.apply(this,arguments)).then(function(r){var c=cu();if(!c)return r;
var b=$('#blk');if(b)b.innerHTML=ic('shield',64)+'<h2>'+esc(T('update_required'))+'</h2><p class="sm">'+esc(T('update_required_sub'))+'</p><button class="bt gd" data-a="gotg">'+esc(L('update_now','Update now'))+'</button>';
else if(!m&&!B.blocked)B.kv.get('upd_seen').then(function(s){if(s==c.build)return;B.kv.set('upd_seen',c.build);B.dlg({title:'🚀 '+L('new_update','New update')+' '+(c.version||''),body:(B.am()&&c.changelog_am)||c.changelog||'',ok:L('update_now','Update now'),cancel:T('later'),onok:go})});
return r})};
B.on('open',function(){setTimeout(function(){S.checkAll(false).then(function(){B.kv.get('upd_open').then(function(s){var c=cu();if(c&&s!=c.build){B.kv.set('upd_open',c.build);go()}})})},2500)});
})();
