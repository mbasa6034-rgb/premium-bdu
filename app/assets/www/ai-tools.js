(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,SB=W.SB,T=B.T,esc=B.esc,ic=B.ic,I=W.I18N;
function L(k,en){var x=T(k);return x==k?en:x}
var GR={theta:'θ',alpha:'α',beta:'β',gamma:'γ',delta:'δ',lambda:'λ',mu:'μ',sigma:'σ',omega:'ω',pi:'π',infty:'∞',times:'×',cdot:'×',div:'÷',pm:'±',le:'≤',ge:'≥',neq:'≠',approx:'≈'};
function clean(s){return String(s==null?'':s).replace(/\\\(|\\\)|\\\[|\\\]|\$\$?/g,'').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,'($1)/($2)').replace(/\\sqrt\{([^{}]*)\}/g,'√($1)').replace(/\\text\{([^{}]*)\}/g,'$1').replace(/\\([a-zA-Z]+)/g,function(m,g){return GR[g]||m}).replace(/\^2\b/g,'²').replace(/\^3\b/g,'³').replace(/\\[,;!]/g,' ').replace(/[{}]/g,'')}
function fmt(s){return esc(clean(s)).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#+\s*(.+)$/gm,'<b>$1</b>')}
function show(el,text){el.innerHTML='<div class="cd nt" style="font-family:Georgia,\'Noto Sans Ethiopic\',serif;white-space:pre-wrap;line-height:1.9;font-size:16px">'+fmt(text)+'</div>'}
function canAI(){return !!((W.SB&&W.SB.admin)||(S.prof&&S.prof.is_premium)||Object.keys(S.own||{}).length)}
function noPremium(){B.toast(L('ai_premium','AI is for premium users. Unlock a subject to use it.'))}
B.aiShow=show;B.aiClean=clean;B.canAI=canAI;B.aiNoPremium=noPremium;
B.aiBar=function(ctx){return'<div class="row" style="margin:8px 0"><button class="bt gh sm" data-a="ask" data-ctx="'+esc(ctx)+'">'+ic('star',18)+esc(L('ask_ai','Ask AI'))+'</button></div>'};
function ask(q,el,btn,mode){el.innerHTML='<div class="sk"></div>';if(btn)btn.disabled=true;
 B.fn('ai',{action:'ask',q:q,context:S.askctx||'',mode:mode||S.askmode||'detail',lang:I.lang}).then(function(r){S.lastAns=r.text||'';show(el,S.lastAns);
  el.insertAdjacentHTML('beforeend','<button class="bt gh sm" style="margin-top:8px" data-a="simpler">'+ic('star',18)+esc(L('explain_simple','Explain more simply'))+'</button>')})
  .catch(function(e){if(e&&e.s==403)return noPremium();el.innerHTML='<div class="sm">'+esc(L('ai_fail','AI is unavailable right now. Try again.'))+'</div>'})
  .then(function(){if(btn)btn.disabled=false})}
A.ask=function(a){S.askctx=a.getAttribute('data-ctx')||'';B.go('ask')};
A.askmode=function(a){S.askmode=a.getAttribute('data-v');B.refreshView()};
A.askgo=function(a){if(!canAI())return noPremium();var q=((B.$('#aq')||{}).value||'').trim();if(!q)return B.toast(L('ask_empty','Write your question first'));ask(q,B.$('#ar'),a)};
A.simpler=function(a){if(!S.lastAns)return;ask('Rewrite this explanation in simpler words and keep the key idea:\n\n'+S.lastAns,B.$('#ar'),a,'simple')};
R.ask=function(){if(!canAI())return{t:L('ask_ai','Ask AI'),h:B.empty('star',L('ai_premium','AI is for premium users. Unlock a subject to use it.'))};
 var m=S.askmode||'detail';
 return{t:L('ask_ai','Ask AI'),h:'<div class="chips"><button class="chip'+(m=='detail'?' on':'')+'" data-a="askmode" data-v="detail">'+esc(L('mode_detail','Detailed'))+'</button><button class="chip'+(m=='simple'?' on':'')+'" data-a="askmode" data-v="simple">'+esc(L('mode_simple','Simple'))+'</button></div><textarea class="in" id="aq" rows="4" placeholder="'+esc(L('ask_ph','Ask anything about this topic...'))+'" style="min-height:110px"></textarea><button class="bt gd" style="margin-top:12px" data-a="askgo">'+ic('send',20)+esc(L('send','Send'))+'</button><div id="ar" style="margin-top:12px"></div>'}};
})();
