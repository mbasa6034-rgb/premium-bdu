(function(){
var W=window,B=W.BDU,esc=B.esc,ic=B.ic,SB=W.SB,$=B.$,A=B.A,R=B.R,MAX=10;
function L(k,en){var x=B.T(k);return x==k?en:x}
var PRE=[['Groq','https://api.groq.com/openai/v1/chat/completions','openai/gpt-oss-120b'],['Gemini','https://generativelanguage.googleapis.com/v1beta/openai/chat/completions','gemini-2.5-flash'],['OpenRouter','https://openrouter.ai/api/v1/chat/completions','openrouter/auto'],['Mistral','https://api.mistral.ai/v1/chat/completions','mistral-small-latest'],['Custom','','']];
var orig=R.tools;
R.tools=function(){var r=orig();if(SB.admin)r.h='<button class="li" data-a="open_keys"><div class="avt">'+ic('shield')+'</div><div class="b"><b>'+esc(L('ai_keys','AI API keys'))+'</b></div>'+ic('chev')+'</button>'+r.h;return r};
A.open_keys=function(){B.go('keys')};

R.keys=function(){return B.get('ai_keys?select=id,name,model,key,enabled&order=created_at.asc').catch(function(){return[]}).then(function(rows){
 var list=rows.map(function(k){return'<div class="li" style="display:block"><div class="row"><b style="flex:1">'+esc(k.name)+'</b><span class="bdg'+(k.enabled?' ok':'')+'">'+esc(k.enabled?L('on','On'):L('off','Off'))+'</span></div><div class="sm">'+esc(k.model)+' · ••••'+esc(String(k.key||'').slice(-4))+'</div><div class="row" style="margin-top:8px"><button class="bt gh sm" data-a="keytog" data-id="'+esc(k.id)+'" data-v="'+(k.enabled?0:1)+'">'+esc(k.enabled?L('disable','Disable'):L('enable','Enable'))+'</button><button class="bt dn sm" data-a="keydel" data-id="'+esc(k.id)+'">'+esc(L('delete','Delete'))+'</button></div></div>'}).join('');
 var full=rows.length>=MAX;
 return{t:L('ai_keys','AI API keys'),h:'<div class="cd"><b>'+rows.length+' / '+MAX+' '+esc(L('keys_used','keys used'))+'</b><div class="sm">'+esc(L('keys_note','The AI tries enabled keys in order and skips any that reach their daily limit.'))+'</div></div>'+list+'<div class="cd"><h3>'+esc(L('add_key','Add a key'))+'</h3><select class="in" id="k_p">'+PRE.map(function(p,i){return'<option value="'+i+'">'+esc(p[0])+'</option>'}).join('')+'</select><input class="in" id="k_n" placeholder="'+esc(L('key_name','Name, e.g. Groq 3'))+'" maxlength="40"><input class="in" id="k_u" placeholder="https://…" type="url"><input class="in" id="k_m" placeholder="Model"><input class="in" id="k_k" placeholder="API key" autocomplete="off"><button class="bt" data-a="keyadd"'+(full?' disabled':'')+'>'+ic('plus',20)+esc(L('add','Add'))+'</button>'+(full?'<p class="sm" style="color:var(--er);margin-top:8px">'+esc(L('keys_max','You have reached the maximum of 10 keys. Delete one to add another.'))+'</p>':'')+'</div>',after:function(){var s=$('#k_p');var set=function(){var p=PRE[+s.value];$('#k_u').value=p[1];$('#k_m').value=p[2];if(p[0]!='Custom'&&!$('#k_n').value)$('#k_n').value=p[0]};s.onchange=set;set()}}})};

A.keyadd=function(){var n=$('#k_n').value.trim(),u=$('#k_u').value.trim(),m=$('#k_m').value.trim(),k=$('#k_k').value.trim();
 if(!n||!u||!m||!k)return B.toast(L('key_need','Fill in every field'));
 if(!/^https:\/\//.test(u))return B.toast(L('need_https','Link must start with https://'));
 B.post('ai_keys',{name:n,url:u,model:m,key:k,enabled:true},'return=minimal').then(function(){B.toast(L('saved','Saved'));B.refreshView()}).catch(function(){B.toast(L('keys_max','Could not save. The maximum is 10 keys.'))})};
A.keytog=function(a){B.patch('ai_keys','id=eq.'+a.getAttribute('data-id'),{enabled:a.getAttribute('data-v')=='1'}).then(function(){B.refreshView()}).catch(function(){B.toast(L('err_server','Something went wrong'))})};
A.keydel=function(a){B.confirm(L('delete','Delete'),L('sure','Are you sure?'),L('delete','Delete'),true).then(function(y){if(y)B.del('ai_keys','id=eq.'+a.getAttribute('data-id')).then(function(){B.refreshView()})})};
})();
