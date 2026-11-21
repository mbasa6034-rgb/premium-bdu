(function(){
var W=window,B=W.BDU,esc=B.esc,ic=B.ic,SB=W.SB,$=B.$,A=B.A,R=B.R,T=B.T;
function L(k,en){var x=T(k);return x==k?en:x}

var oc=R.cards;
R.cards=function(){return oc().then(function(r){r.h+='<div class="cd"><h3>'+esc(L('ai_cards','Generate with AI'))+'</h3><input class="in" id="ai_t" placeholder="'+esc(L('ai_topic','Topic, e.g. Einstein relativity'))+'" maxlength="120"><button class="bt" data-a="aicards">'+ic('star',20)+esc(L('generate','Generate'))+'</button><p class="sm" style="margin-top:8px">'+esc(L('ai_cards_note','Cards are saved to your phone and work offline.'))+'</p></div>';return r})};
A.aicards=function(){var t=$('#ai_t').value.trim();if(!t)return B.toast(L('ai_topic_need','Type a topic first'));
 B.toast(L('generating','Generating…'));
 B.fn('ai',{action:'cards',topic:t,lang:B.am()?'am':'en'}).then(function(j){var cs=(j&&j.cards)||[];if(!cs.length)throw 0;
  return B.kv.get('cards').then(function(v){v=v||[];var now=Date.now();cs.forEach(function(c){v.push({q:String(c.q).slice(0,200),a:String(c.a).slice(0,600),due:now,ivl:0,ease:2.5})});return B.kv.set('cards',v)}).then(function(){B.toast(L('cards_added','Cards added'));B.refreshView()})
 }).catch(function(){B.toast(L('ai_unavailable','AI is unavailable right now. Try again later.'))})};

var ob=R.buy;
R.buy=function(p){return ob(p).then(function(r){return B.get('payments?select=id,status,total,created_at&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=5').catch(function(){return[]}).then(function(ps){
 var h=ps.length?'<div class="cd"><div class="row"><h3 style="flex:1">'+esc(L('pay_status','Payment status'))+'</h3><button class="bt gh sm" data-a="paycheck">'+ic('refresh',18)+esc(L('check_status','Check status'))+'</button></div>'+ps.map(function(x){var cls=x.status=='approved'?'ok':x.status=='declined'?'er':'g';return'<div class="row" style="padding:6px 0;border-bottom:1px solid var(--ln)"><span class="sm" style="flex:1">'+esc(B.date(x.created_at))+' · '+esc(B.money(x.total))+'</span><span class="bdg '+cls+'">'+esc(T('st_'+x.status))+'</span></div>'}).join('')+'</div>':'';
 r.h=h+r.h;return r})})};
A.paycheck=function(){B.get('payments?select=status&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1').catch(function(){return[]}).then(function(ps){
 var s=ps[0]?ps[0].status:'none';
 B.toast(s=='pending'?L('still_pending','Still waiting for approval'):s=='approved'?L('is_approved','Approved. Your access is updated.'):s=='declined'?L('is_declined','Declined. You can send a new receipt.'):L('no_payment','No payment yet'));
 B.refreshView()})};
})();
