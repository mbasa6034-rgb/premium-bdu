(function(){
var W=window,D=document,B=W.BDU,T=B.T,esc=B.esc,ic=B.ic,SB=W.SB,S=B.S,$=B.$,A=B.A,R=B.R;
function L(k,en){var x=T(k);return x==k?en:x}
function addI(k,en,am){var d=W.I18N_DATA;if(d){d.en[k]=d.en[k]||en;d.am[k]=d.am[k]||am||en}}
addI('avatar','Profile picture','የመገለጫ ምስል');addI('change_avatar','Change profile picture','የመገለጫ ምስል ቀይር');addI('nav_pnotes','Premium Note','ፕሪሚየም ማስታወሻ');addI('pay_method','Payment method','የክፍያ መንገድ');addI('acc_no','Account number','የአካውንት ቁጥር');addI('acc_name','Account name','የአካውንት ስም');addI('acc_soon','Account details will be added soon. Choose another method.','የአካውንት መረጃ በቅርቡ ይጨመራል። ሌላ መንገድ ይምረጡ።');addI('err_method','Choose a payment method first','መጀመሪያ የክፍያ መንገድ ይምረጡ');addI('pnotes_empty','Unlock a subject to see its premium notes here.','ማስታወሻ ለማየት የትምህርት ዓይነት ይክፈቱ።');
function lsg(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function item(a,i,k,en,x){return'<button class="li" data-a="'+a+'"><div class="avt">'+ic(i)+'</div><div class="b"><b>'+esc(L(k,en))+'</b></div>'+(x||ic('chev'))+'</button>'}
var css=D.createElement('style');
css.textContent='html.a11y-big #app{zoom:1.25}html.a11y-hc{--bg:#fff;--cd:#fff;--ink:#000;--sub:#000;--ln:#000}html.a11y-hc .li,html.a11y-hc .cd,html.a11y-hc .bt,html.a11y-hc .chip,html.a11y-hc .in{border-width:2px}html.a11y-hc[data-theme=dark]{--bg:#000;--cd:#000;--ink:#fff;--sub:#fff;--ln:#fff}@media (prefers-color-scheme:dark){html.a11y-hc:not([data-theme=light]){--bg:#000;--cd:#000;--ink:#fff;--sub:#fff;--ln:#fff}}.cbtn{min-height:48px;border-radius:12px;background:var(--cd);border:1px solid var(--ln);color:var(--ink);font-weight:700;font-size:16px}.cbtn.on{background:var(--pr);color:#fff}.calc-g{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px}';
D.head.appendChild(css);
function applyA11y(){var r=D.documentElement;r.classList.toggle('a11y-big',lsg('bdu_a_big','0')=='1');r.classList.toggle('a11y-hc',lsg('bdu_a_hc','0')=='1');var m=$('#mn');if(m)m.setAttribute('aria-live',lsg('bdu_a_sr','0')=='1'?'polite':'off')}
applyA11y();

var oc=A.chap;A.chap=function(a){try{B.rpc('log_event',{p_type:'view_ch',p_data:{c:+a.getAttribute('data-id')}}).catch(function(){})}catch(e){}return oc(a)};

R.tools=function(){return{t:T('tools'),h:item('open_notices','bell','ads_board','Ads board',S.unread?'<i class="bdg er">'+S.unread+'</i>':'')+item('open_gpa','chart','gpa','GPA calculator')+item('open_buy','crown','nav_premium','Premium')+item('open_formulas','edit','formulas','Formula sheet')+item('open_calc','grid','calc','Scientific calculator')+item('open_units','tag','units','Unit converter')+item('open_a11y','eye','a11y','Accessibility')+item('open_search','search','search','Search')+item('open_bm','bookmark','bookmarks','Bookmarks')+item('open_log','list','changelog','Changelog')+item('open_about','info','about','About')+item('open_terms','file','terms','Terms')+item('open_priv','shield','privacy','Privacy')+(SB.admin?item('open_an','star','analytics','Analytics'):'')+'<p class="sm" style="text-align:center;margin-top:16px">v'+esc(S.U.info.v||'—')+' ('+(S.U.info.b||0)+')</p>'}};
A.open_formulas=function(){B.go('formulas')};A.open_buy=function(){B.go('buy')};A.open_calc=function(){B.go('calc')};A.open_units=function(){B.go('units')};A.open_a11y=function(){B.go('a11y')};A.open_an=function(){B.go('adm_an')};

R.formulas=function(){return B.kv.get('formulas').then(function(f){f=f||[];return{t:L('formulas','Formula sheet'),h:'<div class="cd"><input class="in" id="ft" placeholder="'+esc(L('formula_title','Title'))+'" maxlength="60"><input class="in" id="ff" placeholder="'+esc(L('formula_text','e.g. $F=ma$'))+'" maxlength="200"><button class="bt" data-a="fsave">'+ic('plus',20)+esc(L('add','Add'))+'</button></div>'+(f.length?f.map(function(x,i){return'<div class="cd"><div class="row"><b style="flex:1">'+esc(x.t)+'</b><button class="ib f0" data-a="fdel" data-i="'+i+'" aria-label="'+esc(L('delete','Delete'))+'">'+ic('trash',20)+'</button></div><div class="nt" style="overflow-x:auto">'+esc(x.f)+'</div></div>'}).join(''):B.empty('edit',L('formula_empty','No formulas yet')))}})};
A.fsave=function(){var t=$('#ft').value.trim(),f=$('#ff').value.trim();if(!t||!f)return B.toast(L('formula_need','Enter a title and a formula'));B.kv.get('formulas').then(function(v){v=v||[];v.push({t:t,f:f});return B.kv.set('formulas',v)}).then(function(){B.refreshView()})};
A.fdel=function(a){var i=+a.getAttribute('data-i');B.kv.get('formulas').then(function(v){v=v||[];v.splice(i,1);return B.kv.set('formulas',v)}).then(function(){B.refreshView()})};

function calc(src,deg){
 var s=src.replace(/π/g,'pi').replace(/×/g,'*').replace(/÷/g,'/').replace(/\s+/g,'').toLowerCase();
 var tk=s.match(/asin|acos|atan|sin|cos|tan|sqrt|abs|ln|log|pi|\d+\.?\d*|[-+*\/^()]|e/g)||[];
 if(tk.join('')!==s)throw 0;
 var i=0,P=deg?Math.PI/180:1,Q=deg?180/Math.PI:1;
 var F={sin:function(x){return Math.sin(x*P)},cos:function(x){return Math.cos(x*P)},tan:function(x){return Math.tan(x*P)},asin:function(x){return Math.asin(x)*Q},acos:function(x){return Math.acos(x)*Q},atan:function(x){return Math.atan(x)*Q},sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10};
 function st(t){return t!=null&&(/^\d/.test(t)||t=='('||t=='pi'||t=='e'||!!F[t])}
 function ex(){var v=tm();while(tk[i]=='+'||tk[i]=='-'){var o=tk[i++],r=tm();v=o=='+'?v+r:v-r}return v}
 function tm(){var v=pw();for(;;){var t=tk[i];if(t=='*'){i++;v*=pw()}else if(t=='/'){i++;v/=pw()}else if(st(t)){v*=pw()}else return v}}
 function pw(){var b=un();if(tk[i]=='^'){i++;return Math.pow(b,pw())}return b}
 function un(){if(tk[i]=='-'){i++;return-un()}return pr()}
 function pr(){var t=tk[i++];if(t=='('){var v=ex();if(tk[i++]!=')')throw 0;return v}if(t=='pi')return Math.PI;if(t=='e')return Math.E;if(F[t]){if(tk[i++]!='(')throw 0;var a=ex();if(tk[i++]!=')')throw 0;return F[t](a)}if(t&&/^\d/.test(t))return+t;throw 0}
 var v=ex();if(i!==tk.length||!isFinite(v))throw 0;return v}
var CX={x:'',r:''};
function degOn(){return lsg('bdu_deg','1')=='1'}
function run(){try{if(!CX.x)return'';return String(Math.round(calc(CX.x,degOn())*1e10)/1e10)}catch(e){return L('calc_err','Error')}}
var CR=[['sin(','cos(','tan(','ln(','log('],['sqrt(','π','e','^','('],[')','7','8','9','÷'],['4','5','6','×','⌫'],['1','2','3','-','C'],['0','.','+','=','DEG']];
R.calc=function(){return{t:L('calc','Scientific calculator'),h:'<div class="cd" style="text-align:end;min-height:90px"><div class="sm" style="word-break:break-all">'+esc(CX.x||'0')+'</div><h2 style="margin:6px 0 0;word-break:break-all">'+esc(CX.r)+'</h2></div><div class="calc-g">'+CR.map(function(row){return row.map(function(k){var lab=k=='DEG'?(degOn()?'DEG':'RAD'):k;return'<button class="cbtn'+(k=='='?' on':'')+'" data-a="cb" data-v="'+esc(k)+'">'+esc(lab)+'</button>'}).join('')}).join('')+'</div>'}};
A.cb=function(a){var v=a.getAttribute('data-v');
 if(v=='=')CX.r=run();else if(v=='C'){CX.x='';CX.r=''}else if(v=='⌫')CX.x=CX.x.slice(0,-1);else if(v=='DEG')lss('bdu_deg',degOn()?'0':'1');else{CX.x+=v;CX.r=''}
 B.refreshView()};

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
var PM=[['telebirr','Telebirr'],['cbebirr','CBE Birr'],['mpesa','M-Pesa'],['cbe','Commercial Bank of Ethiopia'],['abyssinia','Bank of Abyssinia'],['awash','Awash Bank'],['dashen','Dashen Bank'],['zemen','Zemen Bank'],['oromia','Oromia Bank'],['coop','Cooperative Bank of Oromia'],['nib','Nib International Bank'],['hibret','Hibret Bank'],['wegagen','Wegagen Bank'],['lion','Lion International Bank'],['enat','Enat Bank'],['united','United Bank'],['addis','Addis International Bank'],['siinqee','Siinqee Bank'],['berhan','Berhan Bank'],['bunna','Bunna Bank'],['debub','Debub Global Bank'],['amhara','Amhara Bank'],['tsehay','Tsehay Bank'],['amole','Amole'],['hellocash','HelloCash']];
function trackOk(c){var t=c.tracks;if(SB.admin||!t||!S.track)return true;if(typeof t=='string')t=t.replace(/[{}"]/g,'').split(',');return t.indexOf('all')>=0||t.indexOf(S.track)>=0}
function quoteT(ids){var sub=0;ids.forEach(function(i){sub+=+(S.co[i]||{}).price||0});var best=null;(S.tiers||[]).forEach(function(x){if(ids.length>=x.min_subjects&&(!best||x.min_subjects>best.min_subjects))best=x});var pct=best?+best.percent:0;return{sub:sub,pct:pct,tot:Math.round(sub*(100-pct))/100}}
function sumHtml(q){return'<table class="tb"><tr><td>'+esc(T('subtotal'))+'</td><td>'+B.money(q.sub)+'</td></tr><tr><td>'+esc(T('discount'))+' ('+q.pct+'%)</td><td>−'+B.money(q.sub-q.tot)+'</td></tr><tr><td>'+esc(T('total'))+'</td><td style="font-size:18px">'+B.money(q.tot)+'</td></tr></table>'}
function pmAcc(id){var v=(S.cfg['pay_'+id]||'').replace(/account\s*(name|number)\s*:/ig,'').trim(),i=v.indexOf('|');var a=i<0?v:v.slice(0,i),h=i<0?'':v.slice(i+1);return{a:a.replace(/\D/g,''),h:h.replace(/\s+/g,' ').trim()}}
function pmView(){var l=$('#pml'),d=$('#pmd'),qe=$('#pmq');if(!l)return;var q=(qe.value||'').toLowerCase();
 l.innerHTML=PM.filter(function(m){return m[1].toLowerCase().indexOf(q)>=0}).map(function(m){var on=S.bank==m[0];return'<button class="li'+(on?' on':'')+'" data-a="pm" data-v="'+m[0]+'"><div class="avt">'+esc(m[1].charAt(0))+'</div><div class="b"><b>'+esc(m[1])+'</b></div>'+(on?ic('check',20):ic('chev'))+'</button>'}).join('')||B.empty('search',T('no_results'));
 var nm=PM.filter(function(m){return m[0]==S.bank})[0];
 if(!nm){d.innerHTML='';return}
 var acc=pmAcc(S.bank);
 d.innerHTML='<div class="cd" style="margin-top:12px"><div class="sm">'+esc(T('pay_to'))+'</div><h3 style="margin:4px 0 12px">'+esc(nm[1])+'</h3>'+(acc.a?'<div class="sm">'+esc(L('acc_no','Account number'))+'</div><div class="row" style="margin:4px 0 12px"><b class="allow-copy" style="font-size:20px;flex:1;word-break:break-all">'+esc(acc.a)+'</b><button class="bt gh sm" data-a="pmcopy" data-v="'+esc(acc.a)+'">'+ic('copy',18)+esc(T('copy'))+'</button></div><div class="sm">'+esc(L('acc_name','Account name'))+'</div><div style="font-weight:600">'+esc(acc.h)+'</div>':'<p class="sm">'+esc(L('acc_soon','Account details will be added soon. Choose another method.'))+'</p>')+'</div>'}
A.pm=function(a){S.bank=a.getAttribute('data-v');pmView()};
A.pmcopy=function(a){B.copy(a.getAttribute('data-v'))};
var sendOld=A.send;A.send=function(a){if(!S.bank)return B.toast(T('err_method'));return sendOld(a)};
R.buy=function(p){if(p&&p.pre)S.sel[p.pre]=1;
 return B.get('payments?select=*&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1').catch(function(){return[]}).then(function(pm){
  var last=pm[0],pend=last&&last.status=='pending',q=quoteT(Object.keys(S.sel).map(Number)),list=S.courses.filter(function(c){return trackOk(c)&&!S.access(c)}),h='';
  if(last)h+='<div class="cd"><div class="row"><b>'+esc(T('last_payment'))+'</b><span class="bdg f0 '+(last.status=='approved'?'ok':last.status=='declined'?'er':'g')+'">'+esc(T('st_'+last.status))+'</span></div><div class="sm">'+B.money(last.total)+' · '+B.date(last.created_at)+'</div></div>';
  if(!list.length)return{t:T('nav_premium'),h:h+B.empty('check',T('all_unlocked'))};
  h+='<h2>'+esc(T('pick_subjects'))+'</h2>'+list.map(function(c){var on=!!S.sel[c.id];return'<label class="ck'+(on?' on':'')+'"><input type="checkbox" data-a="tog" data-id="'+c.id+'"'+(on?' checked':'')+'><div style="flex:1"><b>'+esc(B.nm(c))+'</b><div class="sm">'+esc(T('year_n',{n:c.year})+' · '+T('sem_n',{n:c.semester}))+'</div></div><span class="bdg g">'+esc(B.money(c.price))+'</span></label>'}).join('');
  h+='<div class="cd" id="sum">'+sumHtml(q)+'</div>';
  h+='<div class="cd"><h3>'+esc(L('pay_method','Payment method'))+'</h3><input class="in" id="pmq" placeholder="'+esc(T('search'))+'" autocomplete="off"><div id="pml"></div><div id="pmd"></div></div>';
  h+='<div id="rc"></div><button class="bt gh" data-a="rcpick" '+(pend?'disabled':'')+'>'+ic('image',20)+esc(T('choose_receipt'))+'</button><button class="bt gd" style="margin-top:8px" data-a="send" '+(pend?'disabled':'')+'>'+ic('send',20)+esc(T('send_approval'))+'</button>'+(pend?'<p class="sm" style="margin-top:8px">'+esc(T('pending_note'))+'</p>':'');
  S.pendingPay=pend;
  return{t:T('nav_premium'),h:h,after:function(){var qe=$('#pmq');if(qe)qe.oninput=pmView;pmView()}}})};
R.pnotes=function(){var l=S.courses.filter(function(c){return trackOk(c)&&S.access(c)});
 return{t:T('nav_pnotes'),h:l.length?l.map(function(c){return'<button class="li" data-a="subj" data-id="'+c.id+'"><div class="avt">'+ic('book')+'</div><div class="b"><b>'+esc(B.nm(c))+'</b><small>'+esc(T('year_n',{n:c.year})+' · '+T('sem_n',{n:c.semester}))+'</small></div>'+ic('chev')+'</button>'}).join(''):'<div class="em">'+ic('crown',48)+'<p>'+esc(L('pnotes_empty','Unlock a subject to see its premium notes here.'))+'</p><button class="bt gd" data-a="open_buy">'+esc(T('nav_premium'))+'</button></div>'}};
var AV=[['🦁','#F4A261'],['🐯','#E76F51'],['🦊','#E9C46A'],['🐼','#A8DADC'],['🐨','#B8C0FF'],['🐸','#8BC34A'],['🐵','#C9ADA7'],['🦉','#9D8DF1'],['🦅','#7FB3D5'],['🐬','#5DADE2'],['🦋','#CDB4DB'],['🐢','#95D5B2'],['🐙','#F28BAF'],['🦄','#FFAFCC'],['🚀','#BDE0FE'],['⚡','#FFD166'],['🧠','#FF9F9F'],['📘','#A0C4FF'],['🎓','#CAFFBF'],['🔬','#FDFFB6']];
function avHtml(i,size){var a=AV[i]||AV[0];return'<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:'+a[1]+';display:grid;place-items:center;font-size:'+Math.round(size*.5)+'px;flex:none">'+a[0]+'</div>'}
function avInitial(nm,size){return'<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:var(--pr);color:#fff;display:grid;place-items:center;font-weight:700;font-size:'+Math.round(size*.45)+'px;flex:none">'+esc((nm||'?').charAt(0))+'</div>'}
A.avset=function(a){var i=+a.getAttribute('data-v');B.patch('profiles','id=eq.'+SB.uid(),{avatar:i}).then(function(){S.prof.avatar=i;B.toast(T('saved'));B.go('me',{},1)}).catch(function(){B.toast(T('err_server'))})};
A.avpick=function(){B.go('avpick')};
R.avpick=function(){return{t:L('avatar','Profile picture'),h:'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">'+AV.map(function(a,i){return'<button class="cd" style="margin:0;padding:10px;display:grid;place-items:center" data-a="avset" data-v="'+i+'" aria-label="'+(i+1)+'">'+avHtml(i,56)+'</button>'}).join('')+'</div>'}};
R.me=function(){var st=R.settings(),pr=S.prof||{},nm=pr.full_name||SB.name||'',ph=pr.phone||SB.phone||'';
 var av=pr.avatar!=null?avHtml(pr.avatar,64):avInitial(nm,64);
 return{t:T('nav_me'),h:'<div class="cd"><div class="row"><button data-a="avpick" style="all:unset;cursor:pointer">'+av+'</button><div style="flex:1;min-width:0;margin-inline-start:12px"><b>'+esc(nm)+'</b><div class="sm allow-copy">'+esc(ph)+'</div><div class="sm">'+esc((pr.campus||'')+(pr.field_of_study?' · '+pr.field_of_study:''))+'</div></div></div><button class="bt gh sm" style="margin-top:12px" data-a="avpick">'+esc(L('change_avatar','Change profile picture'))+'</button></div>'+item('open_stats','chart','nav_stats','Stats')+item('open_bm','bookmark','bookmarks','Bookmarks')+st.h+(SB.admin?item('open_an','star','analytics','Analytics'):'')+'<button class="bt dn" style="margin-top:16px" data-a="logout">'+ic('logout',20)+esc(T('logout'))+'</button>'}};
})();
