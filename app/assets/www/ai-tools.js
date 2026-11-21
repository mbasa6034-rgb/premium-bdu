(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,S=B.S,T=B.T,esc=B.esc,ic=B.ic,I=W.I18N;
function L(k,en){var x=T(k);return x==k?en:x}
var GR={theta:'θ',alpha:'α',beta:'β',gamma:'γ',delta:'δ',lambda:'λ',mu:'μ',sigma:'σ',omega:'ω',pi:'π',infty:'∞',times:'×',cdot:'×',div:'÷',pm:'±',le:'≤',ge:'≥',neq:'≠',approx:'≈'};
function clean(s){return String(s==null?'':s).replace(/\\\(|\\\)|\\\[|\\\]|\$\$?/g,'').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,'($1)/($2)').replace(/\\sqrt\{([^{}]*)\}/g,'√($1)').replace(/\\text\{([^{}]*)\}/g,'$1').replace(/\\([a-zA-Z]+)/g,function(m,g){return GR[g]||m}).replace(/\^2\b/g,'²').replace(/\^3\b/g,'³').replace(/\\[,;!]/g,' ').replace(/[{}]/g,'')}
function fmt(s){return esc(clean(s)).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#+\s*(.+)$/gm,'<b>$1</b>')}
function show(el,text){el.innerHTML='<div class="cd nt" style="white-space:pre-wrap;line-height:1.7">'+fmt(text)+'</div>'}
function canAI(){return !!(SB_admin()||(S.prof&&S.prof.is_premium)||Object.keys(S.own||{}).length)}
function SB_admin(){return !!(W.SB&&W.SB.admin)}
function noPremium(){B.toast(L('ai_premium','AI is for premium users. Unlock a subject to use it.'))}
B.aiShow=show;B.aiClean=clean;B.canAI=canAI;B.aiNoPremium=noPremium;
B.aiBar=function(ctx){return'<div class="row" style="margin:8px 0"><button class="bt gh sm" data-a="ask" data-ctx="'+esc(ctx)+'">'+ic('star',18)+esc(L('ask_ai','Ask AI'))+'</button></div>'};
A.ask=function(a){S.askctx=a.getAttribute('data-ctx')||'';B.go('ask')};
R.ask=function(){if(!canAI())return{t:L('ask_ai','Ask AI'),h:B.empty('star',L('ai_premium','AI is for premium users. Unlock a subject to use it.'))};
 return{t:L('ask_ai','Ask AI'),h:'<textarea class="in" id="aq" rows="4" placeholder="'+esc(L('ask_ph','Ask anything about this topic...'))+'" style="min-height:110px"></textarea><button class="bt gd" style="margin-top:12px" data-a="askgo">'+ic('send',20)+esc(L('send','Send'))+'</button><div id="ar" style="margin-top:12px"></div>'}};
A.askgo=function(a){if(!canAI())return noPremium();var q=((B.$('#aq')||{}).value||'').trim(),el=B.$('#ar');if(!q)return B.toast(L('ask_empty','Write your question first'));
 el.innerHTML='<div class="sk"></div>';a.disabled=true;
 B.fn('ai',{action:'ask',q:'Explain step by step with clear headings and short points: '+q,context:S.askctx||'',lang:I.lang}).then(function(r){show(el,r.text||'')}).catch(function(e){if(e&&e.s==403)return noPremium();el.innerHTML='<div class="sm">'+esc(L('ai_fail','AI is unavailable right now. Try again.'))+'</div>'}).then(function(){a.disabled=false})};
})();
