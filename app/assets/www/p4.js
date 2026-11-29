(function(){
var W=window,D=document,B=W.BDU,SB=W.SB,R=B.R,A=B.A,T=B.T,esc=B.esc,ic=B.ic;
function L(k,en){var x=T(k);return x==k?en:x}
function mk(p){p=String(p||'');return p.length>=8?p.slice(0,4)+'****'+p.slice(-2):'****'}
function tm(m){m=+m||0;return m>=60?Math.floor(m/60)+'h '+m%60+'m':m+'m'}
var I=W.I18N_DATA;if(I){I.en.ads_board='Notice board';I.am.ads_board='ማስታወቂያ ሰሌዳ';I.en.notice_board='Notice board';I.am.notice_board='ማስታወቂያ ሰሌዳ'}
var E=['👍','❤️','🔥','👏','😂','😮','😢','🙏','💯','🎓'],LOGO='<img src="icon.png" alt="" style="width:18px;height:18px;vertical-align:middle;border-radius:5px">';
var sty=D.createElement('style');
sty.textContent='.rx{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.rx button{min-height:34px;padding:0 10px;border-radius:99px;background:var(--s2);border:1px solid var(--ln);font-size:15px;display:inline-flex;align-items:center;gap:4px;color:var(--ink)}.rx button.on{border-color:var(--pr);background:var(--ps)}.rx button:disabled{opacity:.85}.rx small{font-size:12px;color:var(--sub)}.rxw{margin-top:8px;font-size:12px;color:var(--sub)}';
D.head.appendChild(sty);

var bc=B.cached;B.cached=function(k){var p=bc.apply(this,arguments);return k=='ann'?p.then(function(v){W.__an=v;return v}):p};
var rpc=B.rpc;B.rpc=function(n){var p=rpc.apply(this,arguments);return n=='leaderboard'?p.then(function(v){W.__lb=v;return v}):p};

function loadRx(t,list){if(!list.length)return Promise.resolve({rx:[],nm:{}});
 return B.get('reactions?select=target_id,emoji,user_id&target=eq.'+t+'&target_id=in.('+list.map(function(x){return x.id}).join(',')+')').catch(function(){return[]}).then(function(rx){
  var u=rx.map(function(r){return r.user_id}).filter(function(v,i,a){return a.indexOf(v)==i}),nm={};
  return(u.length?B.get('public_profiles?select=id,full_name&id=in.('+u.join(',')+')').catch(function(){return[]}):Promise.resolve([])).then(function(ps){ps.forEach(function(p){nm[p.id]=p.full_name});return{rx:rx,nm:nm}})})}

function rxHtml(t,id,d){var mine=SB.uid(),rx=d.rx.filter(function(r){return r.target_id==id}),can=t!='feedback'||SB.admin,ks=E.concat(['logo']),cnt={},on={};
 rx.forEach(function(r){cnt[r.emoji]=(cnt[r.emoji]||0)+1;if(r.user_id==mine)on[r.emoji]=1});
 var btn=ks.map(function(e){var n=cnt[e]||0;if(!can&&!n)return'';return'<button data-a="react" data-t="'+t+'" data-id="'+id+'" data-e="'+e+'" class="'+(on[e]?'on':'')+'"'+(can?'':' disabled')+'>'+(e=='logo'?LOGO:e)+(n?'<small>'+n+'</small>':'')+'</button>'}).join('');
 var who=SB.admin&&rx.length?'<div class="rxw">'+rx.map(function(r){return esc(d.nm[r.user_id]||'—')+' '+(r.emoji=='logo'?'':r.emoji)}).join(' · ')+'</div>':'';
 return'<div class="rx">'+btn+'</div>'+who}

function deco(h,items,t,d){var ps=h.split('<div class="cd">'),out=ps[0];
 for(var i=1;i<ps.length;i++){var it=items[i-1];if(!it){out+='<div class="cd">'+ps[i];continue}out+='<div class="cd">'+ps[i].replace(/<\/div>$/,'')+rxHtml(t,it.id,d)+'</div>'}return out}

A.react=function(a){var t=a.getAttribute('data-t'),id=a.getAttribute('data-id'),e=a.getAttribute('data-e');if(t=='feedback'&&!SB.admin)return;
 var p=a.classList.contains('on')?B.del('reactions','target=eq.'+t+'&target_id=eq.'+id+'&user_id=eq.'+SB.uid()+'&emoji=eq.'+encodeURIComponent(e)):B.post('reactions',{target:t,target_id:+id,user_id:SB.uid(),emoji:e},'return=minimal');
 p.then(function(){B.refreshView()}).catch(function(){B.toast(T('err_server'))})};

var rn=R.notices;
R.notices=function(){var r=rn.apply(this,arguments);return Promise.resolve(r).then(function(x){var an=W.__an||[];if(!x||x.h==null||!an.length)return x;
 return loadRx('announcement',an).then(function(d){x.h=deco(x.h,an,'announcement',d);return x})})};

var rf=R.fb;
R.fb=function(){var r=rf.apply(this,arguments);return Promise.resolve(r).then(function(x){if(!x||x.h==null)return x;
 return B.get('feedback?select=id&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=20').catch(function(){return[]}).then(function(items){return loadRx('feedback',items).then(function(d){x.h=deco(x.h,items,'feedback',d);return x})})})};

var ra=R.fbadm;
R.fbadm=function(){var r=ra.apply(this,arguments);return Promise.resolve(r).then(function(x){if(!x||x.h==null)return x;
 return B.get('feedback?select=id&order=created_at.desc&limit=100').catch(function(){return[]}).then(function(items){return loadRx('feedback',items).then(function(d){x.h=deco(x.h,items,'feedback',d);return x})})})};

var rl=R.leaderboard;
R.leaderboard=function(){var r=rl.apply(this,arguments);return Promise.resolve(r).then(function(x){if(!x||x.h==null)return x;
 var ps=x.h.split('<div class="li" style="display:flex;'),out=ps[0];
 for(var i=1;i<ps.length;i++){out+='<div data-a="lbprof" data-i="'+(i-1)+'" class="li" style="cursor:pointer;display:flex;'+ps[i].replace(/<small class="sm">([^<]*)<\/small>/,function(m,p){return'<small class="sm">'+mk(p)+'</small>'})}
 x.h=out;return x})};

A.lbprof=function(a){B.go('lbprof',{i:+a.getAttribute('data-i')})};
R.lbprof=function(p){var r=(W.__lb||[])[p.i];if(!r)return{t:L('profile','Profile'),h:B.empty('user',L('no_profile','Profile not found'))};
 var min=+r.minutes||0,cor=+r.correct||0,fs=Math.floor(min/30),fa=Math.floor(cor/10),tot=(+r.coins)||fs+fa;
 function tile(i,v,l){return'<div class="stt"><b>'+i+' '+esc(v)+'</b><span>'+esc(l)+'</span></div>'}
 var h='<div class="cd" style="text-align:center">'+(B.av?B.av(r.avatar||0,96):'')+'<h2 style="margin:10px 0 4px">'+esc(r.full_name||'—')+'</h2><div class="sm" style="white-space:pre-wrap;word-break:break-word">'+esc(r.bio||L('no_bio','No bio yet'))+'</div></div>'
 +'<div class="sts">'+tile('🪙',tot,L('coins','Coins'))+tile('⏱',tm(min),L('study_time','Study time'))+tile('✓',cor,L('correct','Correct answers'))+tile('🏅','#'+r.rank,L('rank','Rank'))+'</div>'
 +'<div class="cd"><h3>'+esc(L('coin_from','Where coins come from'))+'</h3><div class="sm" style="margin-bottom:10px">'+esc(L('coin_rule','1 coin per 30 study minutes + 1 coin per 10 correct answers'))+'</div><div class="li" style="cursor:default"><div class="b"><b>⏱ '+esc(L('study','Study'))+'</b></div><b>'+fs+'</b></div><div class="li" style="cursor:default"><div class="b"><b>✓ '+esc(L('answers','Correct answers'))+'</b></div><b>'+fa+'</b></div></div>';
 return{t:r.full_name||L('profile','Profile'),h:h}};
})();
