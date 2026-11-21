(function(){
var W=window,B=W.BDU,R=B.R,T=B.T,esc=B.esc;
function L(k,en){var x=T(k);return x==k?en:x}
var U={
length:{n:'Length',u:{m:1,km:1e3,cm:.01,mm:.001,um:1e-6,nm:1e-9,mi:1609.344,yd:.9144,ft:.3048,in:.0254,nmi:1852}},
area:{n:'Area',u:{m2:1,km2:1e6,cm2:1e-4,ha:1e4,acre:4046.8564224,ft2:.09290304,mi2:2589988.110336}},
volume:{n:'Volume',u:{m3:1,L:.001,mL:1e-6,cm3:1e-6,gal:.003785411784,ft3:.028316846592}},
mass:{n:'Mass',u:{kg:1,g:.001,mg:1e-6,t:1000,lb:.45359237,oz:.028349523125}},
time:{n:'Time',u:{s:1,ms:.001,min:60,h:3600,day:86400,week:604800,year:31557600}},
speed:{n:'Speed',u:{'m/s':1,'km/h':1/3.6,mph:.44704,knot:.514444}},
energy:{n:'Energy',u:{J:1,kJ:1e3,cal:4.184,kcal:4184,kWh:3.6e6,eV:1.602176634e-19}},
power:{n:'Power',u:{W:1,kW:1e3,MW:1e6,hp:745.7}},
pressure:{n:'Pressure',u:{Pa:1,kPa:1e3,bar:1e5,atm:101325,psi:6894.757,mmHg:133.322}},
force:{n:'Force',u:{N:1,kN:1e3,lbf:4.448222,dyn:1e-5}},
data:{n:'Digital data',u:{bit:.125,B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776}},
angle:{n:'Angle',u:{rad:1,deg:Math.PI/180,grad:Math.PI/200}},
frequency:{n:'Frequency',u:{Hz:1,kHz:1e3,MHz:1e6,GHz:1e9}},
temp:{n:'Temperature',u:{C:1,F:1,K:1}}};
var US={k:'length',f:'m',t:'km',v:'1'};
function toBase(v,c,u){if(c=='temp')return u=='C'?v:u=='F'?(v-32)*5/9:v-273.15;return v*U[c].u[u]}
function fromBase(b,c,u){if(c=='temp')return u=='C'?b:u=='F'?b*9/5+32:b+273.15;return b/U[c].u[u]}
function res(){var v=+US.v;if(US.v===''||isNaN(v))return'—';var r=fromBase(toBase(v,US.k,US.f),US.k,US.t);return isFinite(r)?String(Number(r.toPrecision(8))):'—'}
function opts(c,sel){return Object.keys(U[c].u).map(function(x){return'<option value="'+esc(x)+'"'+(x==sel?' selected':'')+'>'+esc(x)+'</option>'}).join('')}
function out(){B.$('#ur').textContent=res();B.$('#ul').textContent=US.f+' → '+US.t}
R.units=function(){return{t:L('units','Unit converter'),h:'<select class="in" id="uk">'+Object.keys(U).map(function(k){return'<option value="'+k+'"'+(k==US.k?' selected':'')+'>'+esc(U[k].n)+'</option>'}).join('')+'</select><input class="in" id="uv" type="number" inputmode="decimal" value="'+esc(US.v)+'"><div class="row"><select class="in" id="uf" style="margin:0">'+opts(US.k,US.f)+'</select><select class="in" id="ut" style="margin:0">'+opts(US.k,US.t)+'</select></div><div class="cd" style="text-align:center"><h2 id="ur" style="margin:0">'+esc(res())+'</h2><div class="sm" id="ul">'+esc(US.f+' → '+US.t)+'</div></div>',
 after:function(){
  B.$('#uk').onchange=function(){US.k=this.value;var ks=Object.keys(U[US.k].u);US.f=ks[0];US.t=ks[1]||ks[0];US.v='1';B.refreshView()};
  B.$('#uv').oninput=function(){US.v=this.value;out()};
  B.$('#uf').onchange=function(){US.f=this.value;out()};
  B.$('#ut').onchange=function(){US.t=this.value;out()};
 }}};
})();
