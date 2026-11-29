(function(){var W=window,D=document,B=W.BDU,K='bdu_tg',FB='https://t.me/bdupremiumexamappsupport_bot',cfg={};
try{cfg=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
var st=D.createElement('style');st.textContent='#tgx{margin-top:18px;display:flex;flex-direction:column;gap:10px}#tgx .tgh{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6B6F95;text-align:center}.tgb{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid #E3E6F3;color:#141A52;text-decoration:none;box-shadow:0 6px 16px rgba(20,26,82,.06)}.tgi{flex:0 0 40px;height:40px;border-radius:12px;background:#2AABEE;color:#fff;display:flex;align-items:center;justify-content:center}.tgt{flex:1;display:flex;flex-direction:column;min-width:0}.tgt b{font-size:15px}.tgt small{font-size:12px;color:#6B6F95}.tgo{font-size:22px;color:#8A8FB5}';D.head.appendChild(st);
function TG(v){v=(v||'').trim();return v?(/^https?:/.test(v)?v:'https://t.me/'+v.replace(/^@/,'')):''}
var ICO='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>';
function btn(u,t,s){return '<a class="tgb" href="'+u+'" target="_blank" rel="noopener"><span class="tgi">'+ICO+'</span><span class="tgt"><b>'+t+'</b><small>'+s+'</small></span><span class="tgo">&#8250;</span></a>'}
function html(){var am=!!(B&&B.am&&B.am()),c=TG(cfg.tg_channel),s=TG(cfg.tg_support)||FB,L=am?['ቴሌግራም','ዋና የቴሌግራም ቻናል','ዝማኔዎች፣ ማስታወሻዎችና ማስታወቂያዎች','በቴሌግራም ድጋፍ','ለእርዳታ ይንኩ']:['Telegram','Main Telegram channel','Updates, notes and announcements','Support on Telegram','Tap here if you need help'];
return '<div id="tgx"><div class="tgh">'+L[0]+'</div>'+(c?btn(c,L[1],L[2]):'')+btn(s,L[3],L[4])+'</div>'}
function put(){var au=D.getElementById('au');if(!au)return;var o=D.getElementById('tgx');if(!D.getElementById('au-sw')){if(o)o.remove();return}if(!o)au.insertAdjacentHTML('beforeend',html())}
function refresh(){var o=D.getElementById('tgx');if(o)o.outerHTML=html()}
var au=D.getElementById('au');if(au)new MutationObserver(put).observe(au,{childList:true});
put();
if(B&&B.get)B.get('settings?select=key,value&key=in.(tg_channel,tg_support)').then(function(r){r.forEach(function(x){cfg[x.key]=x.value});try{localStorage.setItem(K,JSON.stringify(cfg))}catch(e){}refresh()}).catch(function(){});
})();
