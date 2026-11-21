(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,T=B.T,esc=B.esc,ic=B.ic,I=W.I18N;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
function card(c,i){return'<div class="cd"><b>'+esc(c.front)+'</b><div class="nt" style="white-space:pre-wrap">'+esc(c.back)+'</div>'+(i==null?'':'<button class="bt dn sm" style="margin-top:8px" data-a="carddel" data-i="'+i+'">'+esc(L('delete','Delete'))+'</button>')+'</div>'}
R.tools=wrap(R.tools,function(r){if(!r||r.h==null)return r;r.h='<button class="li" data-a="cardgen"><div class="avt">'+ic('star')+'</div><div class="b"><b>'+esc(L('ai_cards','AI flashcards'))+'</b></div>'+ic('chev')+'</button>'+r.h;return r});
A.cardgen=function(){B.go('cardgen')};
R.cardgen=function(){return B.kv.get('ai_cards').catch(function(){return null}).then(function(v){var saved=v||[],ok=B.canAI?B.canAI():true;
 if(!ok)return{t:L('ai_cards','AI flashcards'),h:B.empty('star',L('ai_premium','AI is for premium users. Unlock a subject to use it.'))};
 return{t:L('ai_cards','AI flashcards'),h:'<input class="in" id="ct" placeholder="'+esc(L('card_ph','e.g. Einstein relativity, Ohm law'))+'"><button class="bt gd" data-a="cardgo">'+ic('star',20)+esc(L('generate','Generate'))+'</button><div id="cr" style="margin-top:12px"></div><h3 style="margin-top:16px">'+esc(L('my_cards','My cards'))+' ('+saved.length+')</h3>'+(saved.length?saved.map(function(c,i){return card(c,i)}).join(''):B.empty('book',L('no_cards','No cards saved yet')))}})};
A.cardgo=function(a){if(B.canAI&&!B.canAI())return B.aiNoPremium();var t=((B.$('#ct')||{}).value||'').trim(),el=B.$('#cr');if(!t)return B.toast(L('card_need','Type a topic first'));
 el.innerHTML='<div class="sk"></div>';a.disabled=true;
 B.fn('ai',{action:'cards',topic:t,lang:I.lang}).then(function(r){var cs=r.cards||[];if(!cs.length)throw new Error('empty');S.newCards=cs;
  el.innerHTML=cs.map(function(c){return card(c,null)}).join('')+'<button class="bt gd" data-a="cardsave">'+ic('check',20)+esc(L('save_all','Save all'))+'</button>'})
  .catch(function(e){if(e&&e.s==403)return B.aiNoPremium();el.innerHTML='<div class="sm">'+esc(L('ai_fail','AI is unavailable right now. Try again.'))+'</div>'}).then(function(){a.disabled=false})};
A.cardsave=function(){B.kv.get('ai_cards').catch(function(){return null}).then(function(v){return B.kv.set('ai_cards',(v||[]).concat(S.newCards||[]))}).then(function(){S.newCards=null;B.toast(L('saved','Saved'));B.refreshView()})};
A.carddel=function(a){var i=+a.getAttribute('data-i');B.kv.get('ai_cards').then(function(v){v=v||[];v.splice(i,1);return B.kv.set('ai_cards',v)}).then(function(){B.refreshView()})};
})();
