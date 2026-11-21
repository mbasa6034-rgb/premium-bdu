(function(){
var W=window,B=W.BDU,esc=B.esc,ic=B.ic,SB=W.SB,S=B.S,$=B.$,A=B.A,R=B.R;
function L(k,en){var x=B.T(k);return x==k?en:x}
function item(a,i,k,en){return'<button class="li" data-a="'+a+'"><div class="avt">'+ic(i)+'</div><div class="b"><b>'+esc(L(k,en))+'</b></div>'+ic('chev')+'</button>'}

var orig=R.tools;
R.tools=function(){var r=orig();r.h=item('open_prog','chart','progress','Progress')+item('open_plan','clock','plan','Exam countdown & plan')+item('open_cards','edit','flashcards','Flashcards')+item('open_grade','star','grade','Grade planner')+item('open_sci','grid','sci_units','Science unit converter')+r.h;return r};
A.open_prog=function(){B.go('progress')};A.open_plan=function(){B.go('plan')};A.open_cards=function(){B.go('cards')};A.open_grade=function(){B.go('grade')};A.open_sci=function(){B.go('sciunits')};

R.progress=function(){return B.get('practice_attempts?select=course_id,chapter_id,score,total&user_id=eq.'+SB.uid()+'&limit=2000').catch(function(){return[]}).then(function(at){
 var done={},sc={};at.forEach(function(x){done[x.chapter_id]=1;var k=x.course_id;sc[k]=sc[k]||{s:0,t:0};sc[k].s+=x.score||0;sc[k].t+=x.total||0});
 var h=S.courses.map(function(c){var chs=S.chs.filter(function(x){return x.course_id==c.id});if(!chs.length)return'';var n=chs.filter(function(x){return done[x.id]}).length,p=Math.round(n*100/chs.length),s=sc[c.id],avg=s&&s.t?Math.round(s.s*100/s.t)+'%':'—';
  return'<div class="li" style="display:block"><div class="row"><b style="flex:1">'+esc(B.nm(c))+'</b><span class="bdg">'+p+'%</span></div><div class="bar" style="margin:8px 0"><i style="width:'+p+'%"></i></div><div class="sm">'+n+'/'+chs.length+' '+esc(L('chapters_done','chapters practised'))+' · '+esc(L('avg_score','Average'))+': '+avg+'</div></div>'}).join('');
 return{t:L('progress','Progress'),h:h||B.empty('chart',L('no_data','No data yet'))}})};

R.plan=function(){return Promise.all([B.kv.get('exams'),B.get('practice_attempts?select=chapter_id&user_id=eq.'+SB.uid()+'&limit=2000').catch(function(){return[]})]).then(function(r){
 var ex=(r[0]||[]).map(function(e,i){return{e:e,i:i}}).sort(function(a,b){return a.e.d<b.e.d?-1:1});var now=Date.now();
 var list=ex.map(function(o){var days=Math.ceil((new Date(o.e.d+'T00:00:00').getTime()-now)/864e5);return'<div class="li" style="display:block"><div class="row"><b style="flex:1">'+esc(o.e.t)+'</b><span class="bdg '+(days<=7?'er':'g')+'">'+(days<0?esc(L('passed','Passed')):days+' '+esc(L('days_left','days left')))+'</span><button class="ib f0" data-a="exdel" data-i="'+o.i+'" aria-label="Delete">'+ic('trash',18)+'</button></div><div class="sm">'+esc(o.e.d)+'</div></div>'}).join('');
 var done={};r[1].forEach(function(x){done[x.chapter_id]=1});
 var weak=S.courses.map(function(c){var chs=S.chs.filter(function(x){return x.course_id==c.id});return{c:c,p:chs.length?chs.filter(function(x){return done[x.id]}).length/chs.length:1}}).filter(function(x){return x.p<1}).sort(function(a,b){return a.p-b.p})[0];
 var focus=weak?'<div class="cd"><b>'+esc(L('today_focus','Today, focus on'))+': '+esc(B.nm(weak.c))+'</b><div class="sm">'+esc(L('plan_hint','Aim for 45 minutes with one practice set.'))+'</div></div>':'';
 return{t:L('plan','Exam countdown & plan'),h:focus+'<div class="cd"><h3>'+esc(L('add_exam','Add an exam'))+'</h3><input class="in" id="ex_t" placeholder="'+esc(L('exam_name','Exam name'))+'" maxlength="60"><input class="in" id="ex_d" type="date"><button class="bt" data-a="exadd">'+ic('plus',20)+esc(L('add','Add'))+'</button></div>'+(list||B.empty('clock',L('no_exams','No exams added yet')))}})};
A.exadd=function(){var t=$('#ex_t').value.trim(),d=$('#ex_d').value;if(!t||!d)return B.toast(L('exam_need','Enter a name and a date'));B.kv.get('exams').then(function(v){v=v||[];v.push({t:t,d:d});return B.kv.set('exams',v)}).then(function(){B.refreshView()})};
A.exdel=function(a){var i=+a.getAttribute('data-i');B.kv.get('exams').then(function(v){v=v||[];v.splice(i,1);return B.kv.set('exams',v)}).then(function(){B.refreshView()})};

R.grade=function(){return{t:L('grade','Grade planner'),h:'<div class="cd"><label class="lb" for="g_c">'+esc(L('pts_so_far','Points you have so far'))+'</label><input class="in" id="g_c" type="number" placeholder="e.g. 45"><label class="lb" for="g_w">'+esc(L('final_weight','Final exam weight (%)'))+'</label><input class="in" id="g_w" type="number" placeholder="e.g. 50"><label class="lb" for="g_t">'+esc(L('target_total','Target total (%)'))+'</label><input class="in" id="g_t" type="number" placeholder="e.g. 70"><button class="bt" data-a="gcalc">'+esc(L('calculate','Calculate'))+'</button><div id="g_r" class="cd" style="margin-top:12px"></div></div>'}};
A.gcalc=function(){var c=+$('#g_c').value||0,w=+$('#g_w').value,t=+$('#g_t').value,o=$('#g_r');
 if(!(w>0&&w<=100)){o.innerHTML=esc(L('weight_err','Enter a weight between 1 and 100'));return}
 var need=(t-c)/(w/100);
 if(need<=0)o.innerHTML=esc(L('reached','You have already reached your target.'));
 else if(need>100)o.innerHTML=esc(L('impossible','Not possible: you would need '))+need.toFixed(1)+'%';
 else o.innerHTML='<b>'+need.toFixed(1)+'%</b> '+esc(L('needed_final','needed on the final exam'))};

R.cards=function(){return B.kv.get('cards').then(function(v){v=v||[];var now=Date.now(),due=v.filter(function(c){return c.due<=now}).length;
 return{t:L('flashcards','Flashcards'),h:'<div class="cd"><b>'+due+' '+esc(L('due_now','due now'))+' · '+v.length+' '+esc(L('total_cards','total'))+'</b><button class="bt" style="margin-top:12px" data-a="cardrev"'+(due?'':' disabled')+'>'+esc(L('review','Review'))+'</button></div><div class="cd"><h3>'+esc(L('new_card','New card'))+'</h3><input class="in" id="c_q" placeholder="'+esc(L('front','Front (term or question)'))+'" maxlength="200"><textarea class="in" id="c_a" placeholder="'+esc(L('back','Back (answer or formula)'))+'" maxlength="600"></textarea><button class="bt gh" data-a="cardadd">'+ic('plus',20)+esc(L('add','Add'))+'</button></div>'}})};
A.cardadd=function(){var q=$('#c_q').value.trim(),a=$('#c_a').value.trim();if(!q||!a)return B.toast(L('card_need','Fill in both sides'));B.kv.get('cards').then(function(v){v=v||[];v.push({q:q,a:a,due:Date.now(),ivl:0,ease:2.5});return B.kv.set('cards',v)}).then(function(){B.toast(L('saved','Saved'));B.refreshView()})};
R.cardrev=function(){return B.kv.get('cards').then(function(v){v=v||[];var i=v.findIndex(function(c){return c.due<=Date.now()});
 if(i<0)return{t:L('flashcards','Flashcards'),h:B.empty('check',L('all_done','All done for now'))};
 var c=v[i];return{t:L('review','Review'),h:'<div class="cd" style="min-height:180px;display:grid;place-items:center;text-align:center"><h2>'+esc(c.q)+'</h2><div id="ca" class="nt" style="display:none;margin-top:16px;white-space:pre-wrap">'+esc(c.a)+'</div></div><button class="bt gh" id="cs" data-a="cardshow">'+esc(L('show_answer','Show answer'))+'</button><div class="row" id="cr" style="display:none;margin-top:8px"><button class="bt gh" data-a="cardgrade" data-i="'+i+'" data-v="0">'+esc(L('again','Again'))+'</button><button class="bt gh" data-a="cardgrade" data-i="'+i+'" data-v="1">'+esc(L('hard','Hard'))+'</button><button class="bt" data-a="cardgrade" data-i="'+i+'" data-v="2">'+esc(L('good','Good'))+'</button><button class="bt gd" data-a="cardgrade" data-i="'+i+'" data-v="3">'+esc(L('easy','Easy'))+'</button></div>'}})};
A.cardshow=function(){$('#ca').style.display='';$('#cr').style.display='';$('#cs').style.display='none'};
A.cardgrade=function(a){var i=+a.getAttribute('data-i'),g=+a.getAttribute('data-v');B.kv.get('cards').then(function(v){v=v||[];var c=v[i];if(!c)return;var now=Date.now();
 if(g==0){c.ivl=0;c.due=now+6e5}
 else{c.ease=Math.max(1.3,c.ease+[0,-.15,0,.15][g]);c.ivl=c.ivl<1?[0,1,1,3][g]:c.ivl*c.ease*[0,1.2,1,1.3][g];c.due=now+c.ivl*864e5}
 return B.kv.set('cards',v)}).then(function(){B.go('cardrev',{},1)})};

var SU={
length:{n:'Length',u:{m:1,km:1e3,cm:1e-2,mm:1e-3,um:1e-6,nm:1e-9,in:.0254,ft:.3048,yd:.9144,mi:1609.344,nmi:1852,ly:9.4607e15}},
area:{n:'Area',u:{m2:1,km2:1e6,cm2:1e-4,mm2:1e-6,ha:1e4,acre:4046.8564224,ft2:.09290304}},
volume:{n:'Volume',u:{m3:1,L:1e-3,mL:1e-6,gal:.003785411784,ft3:.028316846592}},
mass:{n:'Mass',u:{kg:1,g:1e-3,mg:1e-6,t:1e3,lb:.45359237,oz:.0283495,u:1.66053907e-27}},
time:{n:'Time',u:{s:1,ms:1e-3,us:1e-6,ns:1e-9,min:60,h:3600,day:86400,year:31557600}},
speed:{n:'Speed',u:{'m/s':1,'km/h':1/3.6,mph:.44704,knot:.514444}},
force:{n:'Force',u:{N:1,kN:1e3,dyn:1e-5,lbf:4.4482216,kgf:9.80665}},
pressure:{n:'Pressure',u:{Pa:1,kPa:1e3,MPa:1e6,bar:1e5,atm:101325,mmHg:133.322,psi:6894.757}},
energy:{n:'Energy',u:{J:1,kJ:1e3,cal:4.184,kcal:4184,eV:1.602176634e-19,kWh:3.6e6,BTU:1055.06}},
power:{n:'Power',u:{W:1,kW:1e3,MW:1e6,hp:745.7}},
current:{n:'Electric current',u:{A:1,mA:1e-3,uA:1e-6}},
voltage:{n:'Voltage',u:{V:1,mV:1e-3,kV:1e3}},
resistance:{n:'Resistance',u:{ohm:1,kohm:1e3,Mohm:1e6,mohm:1e-3}},
capacitance:{n:'Capacitance',u:{F:1,mF:1e-3,uF:1e-6,nF:1e-9,pF:1e-12}},
charge:{n:'Charge',u:{C:1,mAh:3.6,Ah:3600}},
frequency:{n:'Frequency',u:{Hz:1,kHz:1e3,MHz:1e6,GHz:1e9,rpm:1/60}},
angle:{n:'Angle',u:{rad:1,deg:Math.PI/180,grad:Math.PI/200}},
density:{n:'Density',u:{'kg/m3':1,'g/cm3':1e3,'kg/L':1e3}},
temp:{n:'Temperature',u:{C:1,F:1,K:1}}};
var SC={k:'length',f:'m',t:'km',v:'1'};
function conv(v,k,f,t){if(k=='temp'){var c=f=='C'?v:f=='F'?(v-32)*5/9:v-273.15;return t=='C'?c:t=='F'?c*9/5+32:c+273.15}var u=SU[k].u;return v*u[f]/u[t]}
R.sciunits=function(){var c=SU[SC.k];
 var opt=function(sel){return Object.keys(c.u).map(function(x){return'<option value="'+esc(x)+'"'+(x==sel?' selected':'')+'>'+esc(x)+'</option>'}).join('')};
 return{t:L('sci_units','Science unit converter'),h:'<select class="in" id="sk">'+Object.keys(SU).map(function(k){return'<option value="'+k+'"'+(k==SC.k?' selected':'')+'>'+esc(SU[k].n)+'</option>'}).join('')+'</select><div class="row"><input class="in" id="sv" type="number" value="'+esc(SC.v)+'" style="margin:0;flex:1"><select class="in" id="sf" style="margin:0;flex:1">'+opt(SC.f)+'</select></div><div class="row" style="margin-top:12px"><select class="in" id="st" style="margin:0;flex:1">'+opt(SC.t)+'</select><div class="cd" id="sr" style="margin:0;flex:1;text-align:center"></div></div>',after:function(){
  var upd=function(){SC.v=$('#sv').value;SC.f=$('#sf').value;SC.t=$('#st').value;var v=+SC.v;$('#sr').innerHTML=SC.v!==''&&isFinite(v)?'<b>'+String(+conv(v,SC.k,SC.f,SC.t).toPrecision(8))+'</b> '+esc(SC.t):'—'};
  upd();
  $('#sk').onchange=function(){SC.k=this.value;var ks=Object.keys(SU[SC.k].u);SC.f=ks[0];SC.t=ks[1]||ks[0];SC.v='1';B.refreshView()};
  ['sv','sf','st'].forEach(function(id){$('#'+id).oninput=$('#'+id).onchange=upd})}}};
})();
