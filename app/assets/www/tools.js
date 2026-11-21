(function(){
var W=window,D=document,B=W.BDU,T=B.T,esc=B.esc,ic=B.ic,SB=W.SB,S=B.S,$=B.$,A=B.A,R=B.R;
function L(k,en){var x=T(k);return x==k?en:x}
function addI(k,en,am){var d=W.I18N_DATA;if(d){d.en[k]=d.en[k]||en;d.am[k]=d.am[k]||am||en}}
addI('avatar','Profile picture','የመገለጫ ምስል');addI('change_avatar','Change profile picture','የመገለጫ ምስል ቀይር');addI('nav_pnotes','Premium Note','ፕሪሚየም ማስታወሻ');addI('pay_method','Payment method','የክፍያ መንገድ');addI('acc_no','Account number','የአካውንት ቁጥር');addI('acc_name','Account name','የአካውንት ስም');addI('acc_soon','Account details will be added soon.','የአካውንት መረጃ በቅርቡ ይጨመራል።');addI('err_method','Choose a payment method first','መጀመሪያ የክፍያ መንገድ ይምረጡ');addI('pnotes_empty','Unlock a subject to see its premium notes here.','ማስታወሻ ለማየት የትምህርት ዓይነት ይክፈቱ።');addI('admin','Admin','አስተዳዳሪ');
function lsg(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function fv(id){var e=$('#'+id);return e?e.value.trim():''}
function item(a,i,k,en,x){return'<button class="li" data-a="'+a+'"><div class="avt">'+ic(i)+'</div><div class="b"><b>'+esc(L(k,en))+'</b></div>'+(x||ic('chev'))+'</button>'}
var css=D.createElement('style');
css.textContent='#mn>*{animation:none!important}html.a11y-big #app{zoom:1.25}html.a11y-hc{--bg:#fff;--cd:#fff;--ink:#000;--sub:#000;--ln:#000}html.a11y-hc .li,html.a11y-hc .cd,html.a11y-hc .bt,html.a11y-hc .chip,html.a11y-hc .in{border-width:2px}html.a11y-hc[data-theme=dark]{--bg:#000;--cd:#000;--ink:#fff;--sub:#fff;--ln:#fff}@media (prefers-color-scheme:dark){html.a11y-hc:not([data-theme=light]){--bg:#000;--cd:#000;--ink:#fff;--sub:#fff;--ln:#fff}}.calc-g{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px}.cbtn{min-height:46px;border-radius:12px;background:var(--cd);border:1px solid var(--ln);color:var(--ink);font-weight:600;font-size:15px;padding:0}.cbtn.fn{font-size:13px}.cbtn.op{background:var(--pr);color:#fff;border-color:transparent}.cbtn.w2{grid-column:span 2}.calc-d{min-height:110px;text-align:end;display:flex;flex-direction:column;justify-content:flex-end}.calc-h{font-size:12px;color:var(--sub)}.calc-x{word-break:break-all;font-size:18px;color:var(--sub);min-height:24px}.calc-r{word-break:break-all;font-size:34px;font-weight:700;margin-top:4px}.calc-hist{margin-top:8px}';
D.head.appendChild(css);
function applyA11y(){var r=D.documentElement;r.classList.toggle('a11y-big',lsg('bdu_a_big','0')=='1');r.classList.toggle('a11y-hc',lsg('bdu_a_hc','0')=='1');var m=$('#mn');if(m)m.setAttribute('aria-live',lsg('bdu_a_sr','0')=='1'?'polite':'off')}
applyA11y();

S.load=function(){var uid=SB.uid();
 return Promise.all([B.cached('prof','profiles?select=*&id=eq.'+uid),B.cached('courses','courses?select=*&order=year,semester,sort,id'),B.cached('own','purchases?select=course_id&user_id=eq.'+uid),B.cached('tiers','discount_tiers?select=*&order=min_subjects'),B.cached('cfg','settings?select=key,value&limit=500'),B.cached('bm','bookmarks?select=chapter_id&user_id=eq.'+uid)]).then(function(r){
  S.prof=r[0][0]||{};S.courses=r[1];S.own={};r[2].forEach(function(x){S.own[x.course_id]=1});S.tiers=r[3];S.cfg={};r[4].forEach(function(x){S.cfg[x.key]=x.value});S.bm={};r[5].forEach(function(x){S.bm[x.chapter_id]=1});S.co={};S.courses.forEach(function(c){S.co[c.id]=c});
  return B.cached('trk','field_tracks?select=track&field_of_study=eq.'+B.enc(S.prof.field_of_study||'')).then(function(t){S.track=(t[0]||{}).track||''});
 }).then(function(){
  B.kv.keys().then(function(k){S.dl={};k.forEach(function(x){if(String(x).indexOf('ch:')==0)S.dl[String(x).slice(3)]=1})}).catch(function(){});
  B.cached('chs','chapters?select=*&order=course_id,no&limit=5000').then(function(c){S.chs=c;S.ch={};c.forEach(function(x){S.ch[x.id]=x});B.refreshView()}).catch(function(){});
 });
};

A.open_formulas=function(){B.go('formulas')};A.open_buy=function(){B.go('buy')};A.open_calc=function(){B.go('calc')};A.open_units=function(){B.go('units')};A.open_a11y=function(){B.go('a11y')};A.open_an=function(){B.go('adm_an')};A.open_contact=function(){B.go('page',{k:'contact'})};
R.tools=function(){return{t:T('tools'),h:item('open_notices','bell','ads_board','Ads board',S.unread?'<i class="bdg er">'+S.unread+'</i>':'')+item('open_gpa','chart','gpa','GPA calculator')+item('open_buy','crown','nav_premium','Premium')+item('open_formulas','edit','formulas','Formula sheet')+item('open_calc','grid','calc','Scientific calculator')+item('open_units','tag','units','Unit converter')+item('open_a11y','eye','a11y','Accessibility')+item('open_search','search','search','Search')+item('open_bm','bookmark','bookmarks','Bookmarks')+item('open_log','list','changelog','Changelog')+item('open_about','info','about_us','About us')+item('open_contact','send','contact_us','Contact us')+item('open_terms','file','terms','Terms')+item('open_priv','shield','privacy','Privacy')+(SB.admin?item('open_an','star','analytics','Analytics'):'')+'<p class="sm" style="text-align:center;margin-top:16px">v'+esc(S.U.info.v||'—')+' ('+(S.U.info.b||0)+')</p>'}};

R.formulas=function(){return B.kv.get('formulas').then(function(f){f=f||[];return{t:L('formulas','Formula sheet'),h:'<div class="cd"><input class="in" id="ft" placeholder="'+esc(L('formula_title','Title'))+'" maxlength="60"><input class="in" id="ff" placeholder="'+esc(L('formula_text','e.g. $F=ma$'))+'" maxlength="200"><button class="bt" data-a="fsave">'+ic('plus',20)+esc(L('add','Add'))+'</button></div>'+(f.length?f.map(function(x,i){return'<div class="cd"><div class="row"><b style="flex:1">'+esc(x.t)+'</b><button class="ib f0" data-a="fdel" data-i="'+i+'" aria-label="'+esc(L('delete','Delete'))+'">'+ic('trash',20)+'</button></div><div class="nt" style="overflow-x:auto">'+esc(x.f)+'</div></div>'}).join(''):B.empty('edit',L('formula_empty','No formulas yet')))}})};
A.fsave=function(){var t=$('#ft').value.trim(),f=$('#ff').value.trim();if(!t||!f)return B.toast(L('formula_need','Enter a title and a formula'));B.kv.get('formulas').then(function(v){v=v||[];v.push({t:t,f:f});return B.kv.set('formulas',v)}).then(function(){B.refreshView()})};
A.fdel=function(a){var i=+a.getAttribute('data-i');B.kv.get('formulas').then(function(v){v=v||[];v.splice(i,1);return B.kv.set('formulas',v)}).then(function(){B.refreshView()})};

var ERR='Error',CX={x:'',r:'',ans:0,hist:[]},OPS=['+','-','−','×','÷','^','%','!','²'];
function degOn(){return lsg('bdu_deg','1')=='1'}
function memV(){return +lsg('bdu_mem','0')||0}
function fmt(v){if(!isFinite(v))throw 0;var a=Math.abs(v);if(a!==0&&(a>=1e12||a<1e-9))return v.toExponential(8).replace('e','E');return String(parseFloat(v.toPrecision(12)))}
function fac(n){if(n<0||n%1||n>170)throw 0;var r=1;for(var k=2;k<=n;k++)r*=k;return r}
function evalX(src,deg){
 var s=src.replace(/π/g,'pi').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/²/g,'^2').replace(/\s+/g,'');
 var tk=s.match(/(?:\d+\.?\d*|\.\d+)(?:E[-+]?\d+)?|asin|acos|atan|sin|cos|tan|sqrt|ln|log|pi|ans|e|[-+*\/^()!%]/g)||[];
 if(!tk.length||tk.join('')!==s)throw 0;
 var i=0,P=deg?Math.PI/180:1,Q=deg?180/Math.PI:1;
 var F={sin:function(x){return Math.sin(x*P)},cos:function(x){return Math.cos(x*P)},tan:function(x){return Math.tan(x*P)},asin:function(x){return Math.asin(x)*Q},acos:function(x){return Math.acos(x)*Q},atan:function(x){return Math.atan(x)*Q},sqrt:Math.sqrt,ln:Math.log,log:Math.log10};
 function nx(){return tk[i]}
 function starts(t){return t!=null&&(/^[\d.]/.test(t)||t=='('||t=='pi'||t=='e'||t=='ans'||!!F[t])}
 function ex(){var v=tm();while(nx()=='+'||nx()=='-'){var o=tk[i++],r=tm();v=o=='+'?v+r:v-r}return v}
 function tm(){var v=un();for(;;){var t=nx();if(t=='*'){i++;v*=un()}else if(t=='/'){i++;v/=un()}else if(starts(t))v*=un();else return v}}
 function un(){if(nx()=='-'){i++;return-un()}if(nx()=='+'){i++;return un()}return pw()}
 function pw(){var b=pf();if(nx()=='^'){i++;return Math.pow(b,un())}return b}
 function pf(){var v=pr();for(;;){var t=nx();if(t=='!'){i++;v=fac(v)}else if(t=='%'){i++;v/=100}else return v}}
 function pr(){var t=tk[i++];if(t=='('){var v=ex();if(tk[i++]!=')')throw 0;return v}if(t=='pi')return Math.PI;if(t=='e')return Math.E;if(t=='ans')return CX.ans;if(F[t]){if(tk[i++]!='(')throw 0;var a=ex();if(tk[i++]!=')')throw 0;return F[t](a)}if(t&&/^[\d.]/.test(t))return parseFloat(t.replace('E','e'));throw 0}
 var v=ex();if(i!==tk.length||!isFinite(v))throw 0;return v}
function run(){try{var v=evalX(CX.x,degOn());CX.ans=v;return fmt(v)}catch(e){return ERR}}
function curVal(){try{return evalX(CX.x,degOn())}catch(e){return null}}
function feed(t){if(CX.r!==''){CX.x=OPS.indexOf(t)>=0?'ans':'';CX.r=''}CX.x+=t}
var KEYS=[['MC','mc','fn'],['MR','mr','fn'],['M+','m+','fn'],['M−','m-','fn'],['AC','ac','fn'],
['DEG','deg','fn'],['(','(','fn'],[')',')','fn'],['⌫','bs','fn'],['÷','÷','op'],
['sin','sin(','fn'],['cos','cos(','fn'],['tan','tan(','fn'],['ln','ln(','fn'],['log','log(','fn'],
['sin⁻¹','asin(','fn'],['cos⁻¹','acos(','fn'],['tan⁻¹','atan(','fn'],['√','sqrt(','fn'],['x²','²','fn'],
['xʸ','^','fn'],['n!','!','fn'],['1/x','inv','fn'],['π','π','fn'],['e','e','fn'],
['7','7',''],['8','8',''],['9','9',''],['×','×','op'],['%','%','fn'],
['4','4',''],['5','5',''],['6','6',''],['−','−','op'],['±','neg','fn'],
['1','1',''],['2','2',''],['3','3',''],['+','+','op'],['Ans','ans','fn'],
['0','0','w2'],['.','.',''],['EXP','E','fn'],['=','=','op']];
R.calc=function(){var hist=CX.hist.slice(0,4).map(function(h,i){return'<button class="li" style="min-height:40px;padding:6px 12px" data-a="hist" data-i="'+i+'"><div class="b"><small>'+esc(h.x)+'</small><b>'+esc(h.r)+'</b></div></button>'}).join('');
 var g=KEYS.map(function(k){return'<button class="cbtn '+k[2]+'" data-a="cb" data-v="'+esc(k[1])+'">'+esc(k[0]=='DEG'?(degOn()?'DEG':'RAD'):k[0])+'</button>'}).join('');
 return{t:L('calc','Scientific calculator'),h:'<div class="cd calc-d"><div class="calc-h">'+(memV()?'M · ':'')+(degOn()?'DEG':'RAD')+'</div><div class="calc-x">'+esc(CX.x||'0')+'</div><div class="calc-r">'+esc(CX.r)+'</div></div>'+(hist?'<div class="calc-hist">'+hist+'</div>':'')+'<div class="calc-g">'+g+'</div>'}};
A.cb=function(a){var v=a.getAttribute('data-v');
 if(v=='mc')lss('bdu_mem','0');
 else if(v=='mr')feed('('+memV()+')');
 else if(v=='m+'||v=='m-'){var c=curVal();if(c!=null)lss('bdu_mem',String(memV()+(v=='m+'?c:-c)))}
 else if(v=='ac'){CX.x='';CX.r=''}
 else if(v=='bs'){if(CX.r!==''){CX.x='';CX.r=''}else CX.x=CX.x.slice(0,-1)}
 else if(v=='deg')lss('bdu_deg',degOn()?'0':'1');
 else if(v=='='){if(CX.x){var r=run();CX.r=r;if(r!=ERR){CX.hist.unshift({x:CX.x,r:r});CX.hist=CX.hist.slice(0,5)}}}
 else if(v=='neg'){CX.x=CX.x.charAt(0)=='-'?CX.x.slice(1):'-'+CX.x;CX.r=''}
 else if(v=='inv'){CX.x='1/('+(CX.x||'ans')+')';CX.r=''}
 else feed(v);
 B.refreshView()};
A.hist=function(a){var h=CX.hist[+a.getAttribute('data-i')];if(h){CX.x=h.x;CX.r=''}B.refreshView()};

var UN={length:{name:'Length',u:{m:1,km:1e3,cm:.01,mm:.001,mi:1609.344,ft:.3048,in:.0254,yd:.9144}},mass:{name:'Mass',u:{kg:1,g:.001,mg:1e-6,lb:.45359237,oz:.0283495,ton:1000}},energy:{name:'Energy',u:{J:1,kJ:1e3,cal:4.184,kcal:4184,kWh:3.6e6,eV:1.602176634e-19}},power:{name:'Power',u:{W:1,kW:1e3,MW:1e6,hp:745.7}},pressure:{name:'Pressure',u:{Pa:1,kPa:1e3,bar:1e5,atm:101325,psi:6894.757,mmHg:133.322}},volume:{name:'Volume',u:{m3:1,L:.001,mL:1e-6,gal:.00378541,ft3:.0283168}},time:{name:'Time',u:{s:1,min:60,h:3600,day:86400}},speed:{name:'Speed',u:{'m/s':1,'km/h':.277778,mph:.44704,knot:.514444}},temp:{name:'Temperature',u:{C:1,F:1,K:1}}};
function toBase(v,c,u){if(c=='temp')return u=='C'?v:u=='F'?(v-32)*5/9:v-273.15;return v*UN[c].u[u]}
function fromBase(b,c,u){if(c=='temp')return u=='C'?b:u=='F'?b*9/5+32:b+273.15;return b/UN[c].u[u]}
var UC={k:'length',f:'m',t:'km',v:'1'};
R.units=function(){var c=UN[UC.k];var opt=function(sel){return Object.keys(c.u).map(function(x){return'<option'+(x==sel?' selected':'')+' value="'+esc(x)+'">'+esc(x)+'</option>'}).join('')};
 return{t:L('units','Unit converter'),h:'<select class="in" id="uk">'+Object.keys(UN).map(function(k){return'<option'+(k==UC.k?' selected':'')+' value="'+k+'">'+esc(UN[k].name)+'</option>'}).join('')+'</select><div class="row"><input class="in" id="uv" type="number" value="'+esc(UC.v)+'" style="margin:0;flex:1"><select class="in" id="uf" style="margin:0;flex:1">'+opt(UC.f)+'</select></div><div class="row" style="margin-top:12px"><select class="in" id="ut" style="margin:0;flex:1">'+opt(UC.t)+'</select><div class="cd" id="ur" style="margin:0;flex:1;text-align:center"></div></div>',after:function(){
  var calcU=function(){UC.v=$('#uv').value;UC.f=$('#uf').value;UC.t=$('#ut').value;var v=+UC.v;$('#ur').innerHTML='<b>'+(isFinite(v)?String(+fromBase(toBase(v,UC.k,UC.f),UC.k,UC.t).toPrecision(8)):'—')+'</b> '+esc(UC.t)};
  calcU();
  $('#uk').onchange=function(){UC.k=this.value;var ks=Object.keys(UN[UC.k].u);UC.f=ks[0];UC.t=ks[1]||ks[0];UC.v='1';B.refreshView()};
  ['uv','uf','ut'].forEach(function(id){$('#'+id).oninput=$('#'+id).onchange=calcU})}}};

R.a11y=function(){var sw=function(k,lab){return'<div class="li" style="min-height:56px"><div class="b"><b>'+esc(lab)+'</b></div><label class="sw"><input type="checkbox" data-a="a11y" data-k="'+k+'"'+(lsg('bdu_a_'+k,'0')=='1'?' checked':'')+'><i></i></label></div>'};
 return{t:L('a11y','Accessibility'),h:sw('big',L('large_text','Large text'))+sw('hc',L('high_contrast','High contrast'))+sw('sr',L('screen_reader','Screen reader announcements'))+'<p class="sm" style="margin-top:12px">'+esc(L('a11y_note','Works with Android TalkBack too. Turn TalkBack on in your phone settings.'))+'</p>'}};
A.a11y=function(a){lss('bdu_a_'+a.getAttribute('data-k'),a.checked?'1':'0');applyA11y()};

R.adm_an=function(){return Promise.all([B.get('events?select=data&type=eq.view_ch&order=created_at.desc&limit=5000'),B.get('practice_attempts?select=chapter_id&limit=5000')]).then(function(r){
 var views={},done={};r[0].forEach(function(e){var c=e.data&&e.data.c;if(c)views[c]=(views[c]||0)+1});r[1].forEach(function(x){done[x.chapter_id]=(done[x.chapter_id]||0)+1});
 var ids=Object.keys(views).sort(function(a,b){return views[b]-views[a]}).slice(0,20);
 var list=ids.map(function(id){var v=views[id],d=done[id]||0,pct=Math.min(100,Math.round(d*100/v)),c=S.ch[id]||{title:'#'+id};return'<div class="li" style="display:block"><div class="row"><b style="flex:1">'+esc(B.nm(c))+'</b><span class="bdg">'+v+' '+esc(L('views','views'))+'</span></div><div class="bar" style="margin:8px 0"><i style="width:'+pct+'%"></i></div><div class="sm">'+pct+'% '+esc(L('practice_done','practice done'))+(v>=5&&pct<40?' · ⚠ '+esc(L('dropoff','drop-off risk')):'')+'</div></div>'}).join('');
 return{t:L('analytics','Analytics'),h:(list||B.empty('chart',L('no_data','No data yet')))+'<p class="sm" style="margin-top:12px">'+esc(L('an_note','Views = chapter opens. Practice done = finished practice runs. A low % means students leave before practising.'))+'</p>'}})};

var PM=[['telebirr','Telebirr'],['cbe','Commercial Bank of Ethiopia (CBE)'],['abyssinia','Bank of Abyssinia']];
function trackOk(c){var t=c.tracks;if(SB.admin||!t||!S.track)return true;if(typeof t=='string')t=t.replace(/[{}"]/g,'').split(',');return t.indexOf('all')>=0||t.indexOf(S.track)>=0}
function quoteT(ids){var sub=0;ids.forEach(function(i){sub+=+(S.co[i]||{}).price||0});var best=null;(S.tiers||[]).forEach(function(x){if(ids.length>=x.min_subjects&&(!best||x.min_subjects>best.min_subjects))best=x});var pct=best?+best.percent:0;return{sub:sub,pct:pct,tot:Math.round(sub*(100-pct))/100}}
function sumHtml(q){return'<table class="tb"><tr><td>'+esc(T('subtotal'))+'</td><td>'+B.money(q.sub)+'</td></tr><tr><td>'+esc(T('discount'))+' ('+q.pct+'%)</td><td>−'+B.money(q.sub-q.tot)+'</td></tr><tr><td>'+esc(T('total'))+'</td><td style="font-size:18px">'+B.money(q.tot)+'</td></tr></table>'}
function pmAcc(id){var v=(S.cfg['pay_'+id]||'').replace(/account\s*(name|number)\s*:/ig,'').trim(),i=v.indexOf('|');var a=i<0?v:v.slice(0,i),h=i<0?'':v.slice(i+1);return{a:a.replace(/\D/g,''),h:h.replace(/\s+/g,' ').trim()}}
function pmView(){var l=$('#pml'),d=$('#pmd');if(!l)return;
 l.innerHTML=PM.map(function(m){var on=S.bank==m[0];return'<button class="li'+(on?' on':'')+'" data-a="pm" data-v="'+m[0]+'"><div class="avt">'+esc(m[1].charAt(0))+'</div><div class="b"><b>'+esc(m[1])+'</b></div>'+(on?ic('check',20):ic('chev'))+'</button>'}).join('');
 var nm=PM.filter(function(m){return m[0]==S.bank})[0];
 if(!nm){d.innerHTML='';return}
 var acc=pmAcc(S.bank);
 d.innerHTML='<div class="cd" style="margin-top:12px"><div class="sm">'+esc(T('pay_to'))+'</div><h3 style="margin:4px 0 12px">'+esc(nm[1])+'</h3>'+(acc.a?'<div class="sm">'+esc(L('acc_no','Account number'))+'</div><div class="row" style="margin:4px 0 12px"><b class="allow-copy" style="font-size:20px;flex:1;word-break:break-all">'+esc(acc.a)+'</b><button class="bt gh sm" data-a="pmcopy" data-v="'+esc(acc.a)+'">'+ic('copy',18)+esc(T('copy'))+'</button></div><div class="sm">'+esc(L('acc_name','Account name'))+'</div><div style="font-weight:600">'+esc(acc.h)+'</div>':'<p class="sm">'+esc(L('acc_soon','Account details will be added soon.'))+'</p>')+'</div>'}
A.pm=function(a){S.bank=a.getAttribute('data-v');pmView()};
A.pmcopy=function(a){B.copy(a.getAttribute('data-v'))};
var sendOld=A.send;A.send=function(a){if(!S.bank)return B.toast(L('err_method','Choose a payment method first'));return sendOld(a)};
R.buy=function(p){if(p&&p.pre)S.sel[p.pre]=1;
 return B.get('payments?select=*&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1').catch(function(){return[]}).then(function(pm){
  var last=pm[0],pend=last&&last.status=='pending',q=quoteT(Object.keys(S.sel).map(Number)),list=S.courses.filter(function(c){return trackOk(c)&&!S.access(c)}),h='';
  if(last)h+='<div class="cd"><div class="row"><b>'+esc(T('last_payment'))+'</b><span class="bdg f0 '+(last.status=='approved'?'ok':last.status=='declined'?'er':'g')+'">'+esc(T('st_'+last.status))+'</span></div><div class="sm">'+B.money(last.total)+' · '+B.date(last.created_at)+'</div></div>';
  if(!list.length)return{t:T('nav_premium'),h:h+B.empty('check',T('all_unlocked'))};
  h+='<h2>'+esc(T('pick_subjects'))+'</h2>'+list.map(function(c){var on=!!S.sel[c.id];return'<label class="ck'+(on?' on':'')+'"><input type="checkbox" data-a="tog" data-id="'+c.id+'"'+(on?' checked':'')+'><div style="flex:1"><b>'+esc(B.nm(c))+'</b><div class="sm">'+esc(T('year_n',{n:c.year})+' · '+T('sem_n',{n:c.semester}))+'</div></div><span class="bdg g">'+esc(B.money(c.price))+'</span></label>'}).join('');
  h+='<div class="cd" id="sum">'+sumHtml(q)+'</div>';
  h+='<div class="cd"><h3>'+esc(L('pay_method','Payment method'))+'</h3><div id="pml"></div><div id="pmd"></div></div>';
  h+='<div id="rc"></div><button class="bt gh" data-a="rcpick" '+(pend?'disabled':'')+'>'+ic('image',20)+esc(T('choose_receipt'))+'</button><button class="bt gd" style="margin-top:8px" data-a="send" '+(pend?'disabled':'')+'>'+ic('send',20)+esc(T('send_approval'))+'</button>'+(pend?'<p class="sm" style="margin-top:8px">'+esc(T('pending_note'))+'</p>':'');
  S.pendingPay=pend;
  return{t:T('nav_premium'),h:h,after:pmView}})};
R.pnotes=function(){var l=S.courses.filter(function(c){return trackOk(c)&&S.access(c)});
 return{t:T('nav_pnotes'),h:l.length?l.map(function(c){return'<button class="li" data-a="subj" data-id="'+c.id+'"><div class="avt">'+ic('book')+'</div><div class="b"><b>'+esc(B.nm(c))+'</b><small>'+esc(T('year_n',{n:c.year})+' · '+T('sem_n',{n:c.semester}))+'</small></div>'+ic('chev')+'</button>'}).join(''):'<div class="em">'+ic('crown',48)+'<p>'+esc(L('pnotes_empty','Unlock a subject to see its premium notes here.'))+'</p><button class="bt gd" data-a="open_buy">'+esc(T('nav_premium'))+'</button></div>'}};

var PT={
about:['About us',[
['What is BDU PREMIUM?','BDU PREMIUM is a study companion built for Bahir Dar University students. It brings your course notes, past exams, practice quizzes and study tools into one fast app that works on your phone.'],
['What you can do','• Read chapters organised by year, semester and subject.\n• Download chapters for offline study.\n• Practise with quizzes and track your progress in Stats.\n• Use AI summaries, glossaries and a tutor to understand hard topics.\n• Tools: GPA calculator, formula sheet, scientific calculator and unit converter.\n• Premium Note: full premium notes for the subjects you unlock.\n• Notices and updates delivered to you as notifications.'],
['Free and premium','The first chapter of every subject is free. Unlock a subject, or go Premium, to read the rest. Payments are made by bank transfer or mobile money, and an admin checks each receipt before access is granted.'],
['Our mission','Make quality study material affordable and easy to reach for every BDU student, and help students study smarter.'],
['Who it is for','Bahir Dar University students from first year to graduation, across all campuses and fields of study.']]],
terms:['Terms and conditions',[
['1. Acceptance','By creating an account or using BDU PREMIUM you agree to these Terms and Conditions. If you do not agree, do not use the app.'],
['2. Accounts','You must give accurate information (full name, phone number, campus and field of study). You are responsible for keeping your account secure and for all activity under it. One account per person.'],
['3. Content and intellectual property','All notes, exams, quizzes, AI outputs and app design belong to BDU PREMIUM or its licensors. Purchased content is licensed for your personal study only. Do not copy, resell, share, upload, scrape or publish content, or share your account.'],
['4. Premium access and payments','Subject and Premium access is granted after an admin verifies your payment. Prices and discounts are shown in the app and may change.'],
['5. Refunds','Digital content is available as soon as payment is approved, so payments are non-refundable except when you were charged twice or a payment was approved in error. Contact support within 7 days to request a review.'],
['6. AI features','AI summaries, glossaries and tutor answers are study aids and can contain mistakes. Check important information against your course material and your instructors.'],
['7. Acceptable use','Do not misuse the app, attempt to break its security, impersonate others, post abusive content, or interfere with other users or the service.'],
['8. Availability','We work to keep the app available and fast but do not guarantee uninterrupted service. Features may change.'],
['9. Termination','We may suspend or close accounts that break these terms. You may stop using the app at any time.'],
['10. Limitation of liability','To the extent allowed by law, BDU PREMIUM is provided "as is". We are not liable for indirect losses, exam results or losses from using the service.'],
['11. Changes','We may update these terms. Continued use after an update means you accept the new terms. Material changes are announced in the app.'],
['12. Governing law','These terms are governed by the laws of the Federal Democratic Republic of Ethiopia.'],
['13. Contact','Questions about these terms can be sent through Contact us in the app.']]],
privacy:['Privacy policy',[
['1. Who we are','BDU PREMIUM is a study app for Bahir Dar University students. This policy explains what personal data we collect, why we collect it, and your choices.'],
['2. Data we collect','Account data: full name, phone number, campus, field of study and avatar choice.\nLearning data: chapters opened, quiz scores and attempts, bookmarks, offline downloads and study progress.\nPayment data: subjects selected, payment method, amount and the receipt image you upload. We do not store card numbers or bank passwords.\nDevice data: a notification token so we can send announcements and updates, your language and theme, and app version.\nAI data: questions and requests you send to the AI features.'],
['3. How we use data','To run your account, give access to purchased content, verify payments, show your progress in Stats, send notices and updates, prevent abuse, and fix bugs and improve content.'],
['4. Sharing','We do not sell your personal data. We share data only with providers needed to run the app: our database and hosting provider (Supabase), our push notification service (Google Firebase Cloud Messaging), and our AI provider (Groq) for AI features. Payment receipts are seen only by authorised admins. We may disclose data when the law requires it.'],
['5. Storage and security','Data is protected with access controls and row-level security, so you can only read and change your own records. Admins see only what they need to verify payments and manage content. No system is perfectly secure, so please keep your phone and account protected.'],
['6. Retention','We keep account and learning data while your account is active. Payment records are kept for accounting and audit purposes. You can ask us to delete your account.'],
['7. Your rights','You can view and update your profile in the app, turn off notifications in your phone settings, and request access, correction or deletion by contacting us.'],
['8. Children','The app is intended for university students. Anyone under 18 should use it with a parent or guardian\'s permission.'],
['9. Local storage','The app stores your settings, offline content and login session on your device so it opens faster and works offline.'],
['10. Changes','We may update this policy and will announce material changes in the app.'],
['11. Contact','Use Contact us in the app for privacy questions or requests.']]]
};
function TG(v){v=(v||'').trim();if(!v)return'';return /^https?:/.test(v)?v:'https://t.me/'+v.replace(/^@/,'')}
var TGL='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>';
function tgBtn(url,label,sub){return'<a class="li" href="'+esc(url)+'" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><div class="avt">'+TGL+'</div><div class="b"><b>'+esc(label)+'</b><small>'+esc(sub)+'</small></div>'+ic('chev')+'</a>'}
R.page=function(p){var k=p.k,cfg=S.cfg||{};
 if(k=='contact'){var ch=TG(cfg.tg_channel),sp=TG(cfg.tg_support);
  return{t:L('contact_us','Contact us'),h:'<div class="cd"><h3>'+esc(L('contact_us','Contact us'))+'</h3><p class="sm">'+esc(L('contact_intro','Stay updated or get help. Tap a button below.'))+'</p></div>'+(ch?tgBtn(ch,L('tg_channel','Main Telegram channel'),L('tg_channel_sub','Updates, notes and announcements')):'')+(sp?tgBtn(sp,L('tg_support','Support on Telegram'),L('tg_support_sub','Tap here if you need help')):'')+(cfg.contact_phone?'<div class="cd"><b>'+esc(L('phone','Phone'))+'</b><div class="allow-copy" style="margin-top:6px">'+esc(cfg.contact_phone)+'</div></div>':'')+(!ch&&!sp&&!cfg.contact_phone?'<div class="cd sm">'+esc(L('contact_none','Contact details are not set yet.'))+'</div>':'')}}
 var sec=PT[k],ov=(B.am()&&cfg[k+'_am'])||cfg[k];
 if(!sec)return{t:T(k),h:'<div class="cd nt" style="white-space:pre-wrap">'+esc(ov||'')+'</div>'};
 var body=ov?'<div class="cd nt" style="white-space:pre-wrap">'+esc(ov)+'</div>':sec[1].map(function(s){return'<div class="cd"><h3>'+esc(s[0])+'</h3><div class="nt" style="white-space:pre-wrap">'+esc(s[1])+'</div></div>'}).join('');
 return{t:k=='about'?L('about_us','About us'):sec[0],h:body+(k=='about'?'<p class="sm" style="text-align:center">BDU PREMIUM · v'+esc(S.U.info.v||'—')+'</p>':'')}};

var AV=[['🦁','#F4A261'],['🐯','#E76F51'],['🦊','#E9C46A'],['🐼','#A8DADC'],['🐨','#B8C0FF'],['🐸','#8BC34A'],['🐵','#C9ADA7'],['🦉','#9D8DF1'],['🦅','#7FB3D5'],['🐬','#5DADE2'],['🦋','#CDB4DB'],['🐢','#95D5B2'],['🐙','#F28BAF'],['🦄','#FFAFCC'],['🚀','#BDE0FE'],['⚡','#FFD166'],['🧠','#FF9F9F'],['📘','#A0C4FF'],['🎓','#CAFFBF'],['🔬','#FDFFB6']];
function avHtml(i,size){var a=AV[i]||AV[0];return'<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:'+a[1]+';display:grid;place-items:center;font-size:'+Math.round(size*.5)+'px;flex:none">'+a[0]+'</div>'}
function avInitial(nm,size){return'<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:var(--pr);color:#fff;display:grid;place-items:center;font-weight:700;font-size:'+Math.round(size*.45)+'px;flex:none">'+esc((nm||'?').charAt(0))+'</div>'}
A.avset=function(a){var i=+a.getAttribute('data-v');B.patch('profiles','id=eq.'+SB.uid(),{avatar:i}).then(function(){S.prof.avatar=i;B.toast(T('saved'));B.go('me',{},1)}).catch(function(){B.toast(T('err_server'))})};
A.avpick=function(){B.go('avpick')};
R.avpick=function(){return{t:L('avatar','Profile picture'),h:'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">'+AV.map(function(a,i){return'<button class="cd" style="margin:0;padding:10px;display:grid;place-items:center" data-a="avset" data-v="'+i+'" aria-label="'+(i+1)+'">'+avHtml(i,56)+'</button>'}).join('')+'</div>'}};
R.me=function(){var st=R.settings(),pr=S.prof||{},nm=pr.full_name||SB.name||'',ph=pr.phone||SB.phone||'';
 var av=pr.avatar!=null?avHtml(pr.avatar,64):avInitial(nm,64);
 return{t:T('nav_me'),h:'<div class="cd"><div class="row"><button data-a="avpick" style="all:unset;cursor:pointer">'+av+'</button><div style="flex:1;min-width:0;margin-inline-start:12px"><b>'+esc(nm)+'</b><div class="sm allow-copy">'+esc(ph)+'</div><div class="sm">'+esc((pr.campus||'')+(pr.field_of_study?' · '+pr.field_of_study:''))+'</div></div></div><button class="bt gh sm" style="margin-top:12px" data-a="avpick">'+esc(L('change_avatar','Change profile picture'))+'</button></div>'+item('open_stats','chart','nav_stats','Stats')+item('open_bm','bookmark','bookmarks','Bookmarks')+st.h+(SB.admin?item('open_an','star','analytics','Analytics'):'')+(SB.admin?item('open_admin','shield','admin','Admin'):'')+'<button class="bt dn" style="margin-top:16px" data-a="logout">'+ic('logout',20)+esc(T('logout'))+'</button>'}};

A.rsave=function(){var c={id:1,version:fv('r_v'),build:+fv('r_b')||0,min_build:+fv('r_m')||0,apk_url:fv('r_u'),apk_sha256:fv('r_h'),changelog:fv('r_c'),changelog_am:fv('r_ca')||null},cur=0;
 if(c.apk_url&&!/^https:\/\//.test(c.apk_url))return B.toast(L('need_https','APK link must start with https://'));
 B.get('app_config?select=build&id=eq.1').catch(function(){return[]}).then(function(r){cur=(r[0]||{}).build||0;return B.post('app_config?on_conflict=id',c,'resolution=merge-duplicates,return=minimal')}).then(function(){
  if(c.apk_url&&c.build>cur)return B.post('events',{type:'release',data:{version:c.version}},'return=minimal').catch(function(){});
 }).then(function(){B.toast(T('saved'));B.refreshView()}).catch(function(){B.toast(T('err_server'))})};
})();
